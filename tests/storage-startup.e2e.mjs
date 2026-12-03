import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

let browser;
let server;
let url;

before(async () => {
    const html = await readFile(new URL('../index.html', import.meta.url));
    server = createServer((request, response) => {
        if (request.url === '/_vercel/insights/script.js') {
            return response.writeHead(200, { 'Content-Type': 'application/javascript' }).end();
        }
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    url = `http://127.0.0.1:${server.address().port}`;
    browser = await chromium.launch();
});

after(async () => {
    try {
        await browser?.close();
    } finally {
        server?.close();
    }
});

for (const fixture of [
    { name: 'malformed leaderboard JSON', key: 'leaderboard', value: '{not-json' },
    { name: 'malformed music setting JSON', key: 'musicOn', value: '{not-json' },
    { name: 'malformed sound setting JSON', key: 'sfxOn', value: '{not-json' },
    { name: 'valid wrong-shaped leaderboard JSON', key: 'leaderboard', value: JSON.stringify({ score: 42 }) },
]) {
    test(`startup recovers from ${fixture.name}`, async () => {
        const context = await browser.newContext();
        try {
            await context.addInitScript(({ key, value }) => localStorage.setItem(key, value), fixture);
            const page = await context.newPage();
            const pageErrors = [];
            page.on('pageerror', error => pageErrors.push(error.message));

            await page.goto(url, { waitUntil: 'domcontentloaded' });
            await page.locator('#loadingScreen').waitFor({ state: 'hidden', timeout: 3000 });
            await page.getByRole('button', { name: 'START GAME' }).waitFor({ timeout: 1000 });

            const result = await page.evaluate(() => ({
                loadingVisible: getComputedStyle(document.getElementById('loadingScreen')).display !== 'none',
                startVisible: getComputedStyle(document.getElementById('startButton')).display !== 'none',
                leaderboardVisible: getComputedStyle(document.getElementById('leaderboardDisplay')).display !== 'none',
                leaderboardChildren: document.getElementById('leaderboardDisplay').children.length,
            }));
            assert.deepEqual(pageErrors, []);
            assert.equal(result.loadingVisible, false);
            assert.equal(result.startVisible, true);
            assert.equal(result.leaderboardVisible, true);
            assert.equal(result.leaderboardChildren, 0);
        } finally {
            await context.close();
        }
    });
}
