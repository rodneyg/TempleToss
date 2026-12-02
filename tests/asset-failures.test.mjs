import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { openGame } from './touch-loop.mjs';

let browser;
let server;
let url;

before(async () => {
    const html = await readFile(new URL('../index.html', import.meta.url));
    server = createServer((req, res) => {
        // Any local asset other than the page itself is missing.
        if (req.url === '/') res.writeHead(200, { 'Content-Type': 'text/html' }).end(html);
        else res.writeHead(404).end();
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    url = `http://127.0.0.1:${server.address().port}/`;
    browser = await chromium.launch();
});

after(async () => {
    await browser?.close();
    server?.close();
});

// Starts a run, jumps, tosses, and checks nothing threw.
async function assertPlayable(page, pageErrors) {
    await openGame(page, url);
    await page.locator('#startButton').click();
    await page.locator('#controls').waitFor({ timeout: 5000 });
    const before = await page.locator('#player').evaluate(el => el.style.top);
    await page.keyboard.press('ArrowUp');
    await page.waitForFunction(
        start => document.getElementById('player').style.top !== start, before, { timeout: 5000 });
    await page.locator('#tossButton').click();
    await page.locator('.projectile').first().waitFor({ timeout: 5000 });
    assert.deepEqual(pageErrors, [], 'Asset failures must not cause uncaught errors');
}

async function newPage(t, setup) {
    const context = await browser.newContext();
    t.after(() => context.close());
    await setup?.(context);
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    return { context, page, pageErrors };
}

test('The game stays playable when the AudioContext constructor throws', async t => {
    const { page, pageErrors } = await newPage(t, context => context.addInitScript(() => {
        window.AudioContext = function () { throw new Error('audio device unavailable'); };
        window.webkitAudioContext = window.AudioContext;
    }));
    await assertPlayable(page, pageErrors);
});

test('The game stays playable when audio nodes cannot be created', async t => {
    const { page, pageErrors } = await newPage(t, context => context.addInitScript(() => {
        const Real = window.AudioContext;
        window.AudioContext = class extends Real {
            createGain() { throw new Error('no gain nodes'); }
            createOscillator() { throw new Error('no oscillators'); }
        };
        window.webkitAudioContext = window.AudioContext;
    }));
    await assertPlayable(page, pageErrors);
});

test('The game stays playable when the audio context cannot resume', async t => {
    const { page, pageErrors } = await newPage(t, context => context.addInitScript(() => {
        const Real = window.AudioContext;
        window.AudioContext = class extends Real {
            resume() { return Promise.reject(new Error('autoplay blocked')); }
        };
        window.webkitAudioContext = window.AudioContext;
    }));
    await assertPlayable(page, pageErrors);
});

test('The game stays playable when icons, fonts and other external requests fail', async t => {
    const failed = [];
    const { context, page, pageErrors } = await newPage(t);
    await context.route(requestUrl => {
        const { origin, pathname } = new URL(requestUrl);
        return origin !== new URL(url).origin || pathname !== '/';
    }, route => {
        failed.push(new URL(route.request().url()).pathname);
        return route.abort('failed');
    });
    await assertPlayable(page, pageErrors);
    assert.ok(failed.some(path => path.includes('css2')), 'Expected the font request to fail');
});

test('The game stays playable with no Web Audio and every external asset failing', async t => {
    const { context, page, pageErrors } = await newPage(t, ctx => ctx.addInitScript(() => {
        window.AudioContext = undefined;
        window.webkitAudioContext = undefined;
    }));
    await context.route(requestUrl => new URL(requestUrl).pathname !== '/', route => route.abort('failed'));
    await assertPlayable(page, pageErrors);
});
