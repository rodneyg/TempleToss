# Temple Toss

![Temple Toss main menu](docs/screenshots/menu.png)

*Start a run from the temple menu.*

![Temple Toss gameplay in progress](docs/screenshots/gameplay.png)

*An active run with the score and touch controls visible.*

Temple Toss is an exciting HTML5 side-scrolling adventure game where you control a character running through an ancient temple. Your goal is to avoid obstacles, collect power-ups, and hit targets to score as many points as possible. The game is designed to be played directly in a web browser with no additional software required.

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [How to Play](#how-to-play)
- [Setup](#setup)
- [Development](#development)
- [Changelog](CHANGELOG.md)
- [Future Plans](#future-plans)
- [Credits](#credits)
- [Feedback and Issues](#feedback-and-issues)

## Overview

In *Temple Toss*, you navigate through a mystical temple filled with obstacles, power-ups, and targets. The game combines fast-paced running, jumping, and tossing mechanics to create an engaging experience. As you progress, you can collect power-ups to activate special abilities like the **Super Jump**, which allows you to reach higher targets and avoid obstacles more effectively.

The game features a **beautiful temple-themed background**, complete with stars, clouds, and a dynamic ground pattern.

## Key Features

### Gameplay Mechanics:
- **Jump** to avoid obstacles and collect power-ups.
- **Toss** projectiles to hit targets and score points.
- **Super Jump**: Activated by collecting yellow orbs, this temporary power-up lets you jump higher and doubles the points you earn for hitting targets.

### Audio:
- Music and sound effects have separate toggles. Both default to on. Your first tap, click, or keypress enables Web Audio in supported browsers. Music and the run pause while the tab is hidden. If audio setup fails, the game plays silently.

### Visuals:
- **Temple-themed background** with stars, clouds, and a ground pattern. These effects animate during play when your device allows motion. They stay still in menus, on the results screen, and when reduced motion is enabled.
- **Player character** with a dynamic shadow effect.
- **Distinct visual designs** for obstacles, power-ups, and targets.

### Scoring:
- Earn points by clearing obstacles and hitting targets.
- Bonus points for hitting **high targets** and during **super jump mode**.

### Leaderboard:
- The results screen shows your run score and personal best. A **local leaderboard** tracks the **top 5 scores** with player names.
- The game uses local storage for scores and audio settings and session storage for your player name. If the browser blocks storage, your current scores, settings, and name stay available until you reload or close the page.

### Analytics:
- Vercel Web Analytics is off by default. The game skips the script request and event queue.
- After Web Analytics is enabled for the Vercel project and the script endpoint is available, uncomment the single script tag with `id="vercel-analytics"` in `index.html`.
- When enabled, the game counts anonymous run starts (`game_start`) and finishes (`game_over`). The only event property is the input mode, `touch` or `keyboard`. Mouse starts count as `keyboard`. The game still plays if the analytics script is blocked.
- Home screen installs are counted as `app_installed`. See [docs/USAGE.md](docs/USAGE.md) for how to enable it and read weekly actives, runs and installs.

### Mobile Compatibility:
- During a run, phones show Jump, Toss, and left and right arrow buttons in portrait and landscape. The game keeps the score and controls clear of screen cutouts. On compact touch screens, the leaderboard appears in the menu and on the results screen when scores have been saved. During a run, the score stays visible and the leaderboard is hidden.

## How to Play

### Start the Game:
Select **Start Game** to begin. After a run, you can select **Play Again** or **Main Menu**. If you earn a spot on the leaderboard, the game reuses the name you entered earlier in the tab. If it asks for a name, enter up to 24 characters and select **Save Score**, **Play Again**, or **Main Menu** to save the score. A blank name is saved as **Player**.

With a keyboard, focus moves to **Jump** when a run starts and to the **Game Over!** heading when it ends. Saving a score moves focus to **Play Again**. Returning to the menu moves it to **Start Game**.

### Controls:
- **Jump**. Press Space, W, or the up arrow, or use the Jump button. Hold to jump higher.
- **Toss**. Press T, click Toss, or tap Toss. Press Space when Toss has keyboard focus. On a phone, you can tap Toss with another finger while holding a steering arrow.
- **Move left or right in the air**. Hold A or D, the left or right arrow key, or an on-screen arrow on a touch device.
- **Audio toggles**. Use the speaker button for music or the headphones button for sound effects. You can also focus either button with Tab and activate it with Enter or Space.

### Gameplay:
- Avoid **triangular obstacles** by jumping over them.
- Collect **yellow orbs** for 10 seconds of **super jump mode**, which allows for higher jumps.
- Hit **bullseye targets** with your body or projectiles to score points.
- The game **ends when you collide** with an obstacle.

### Scoring:
- Points are awarded for:
  - Clearing an obstacle once it scrolls offscreen (**+5**)
  - Hitting targets (**+10** or **+20** for high targets)
- In **super jump mode**, points for hitting targets are **doubled**. This stacks with the streak score multiplier.

### Target streaks

Hit targets with consecutive tosses to build a streak. A missed toss or an unhit target scrolling offscreen resets your current streak. The HUD shows your current streak, your best streak for the run, and the powers you have active.

- **3 hits** widen targets for 8 seconds.
- **5 hits** double target points for 10 seconds.
- **10 hits** slow targets and obstacles for 8 seconds and grant three spread tosses. A spread toss counts as a miss only if all three projectiles miss.

## Setup

- **Requirements**: A modern web browser (e.g., **Chrome, Firefox, Edge**).
- **Installation**: No game installation is required. To play from a local checkout, open `index.html` in a modern browser.
- **Playing the Game**: Click **"START GAME"** to begin. Use the controls to navigate through the temple and score points.

## Development

### Technology Stack:
- Developed using **HTML5, CSS, and JavaScript**.
- Utilizes the **requestAnimationFrame API** for smooth animations.

### Browser tests:

Run `npm ci` and `npx playwright install chromium`, then run `npm run lint` and `npm test`. The tests cover touch play in both orientations, desktop keyboard and mouse play, scoring, and streak powers. Run `npm run test:e2e` for the iPhone SE and Pixel 7 touch controls, the compact-screen streak HUD and replay checks, obstacle hitboxes, and short-screen target and rotation checks. Set `BROWSER=webkit` to run `tests/se-gaps.e2e.mjs` in the Safari engine.

### Current State:
- The game includes **core mechanics** such as jumping, tossing, obstacle avoidance, power-up collection, and target hitting.
- **Visual and audio elements** are implemented, with **toggle options** for user preference.
- A **local leaderboard** tracks the top 5 scores.

## Future Plans

As the author, I have **ambitious plans** to elevate *Temple Toss* into a world-class game. Here are some features planned for future updates:

### Gameplay Enhancements:
- Add new **power-ups** (e.g., **speed boosts, shields**) and **obstacles** for variety.
- Introduce **levels with increasing difficulty** and unique themes.

### Competitive Features:
- Integrate a **worldwide live leaderboard** using a backend service (e.g., **Firebase**).
- Add **daily challenges and achievements** for replayability.

### Visual and Audio Polish:
- Enhance **player animations** (e.g., running, tossing).
- Improve the **particle effects** for target streak milestones.
- Include **thematic sound effects** and voiceovers for key events.

### Social Sharing:
- Implement **social media sharing** for scores and achievements (Twitter/X, Facebook, Instagram).
- Add **"Challenge a Friend"** feature to encourage competition.
- Include **quick share links** for bragging rights.

### Monetization:
- Introduce optional **in-game purchases** (e.g., **cosmetics, power-ups**).
- Add **rewarded video ads** for extra lives or currency.

## Credits

- **Game Design and Development**: *Rodney Gainous Jr.*
- **Music and sound effects**: Synthesized in the browser with Web Audio

## Feedback and Issues

If you encounter any **bugs** or have **suggestions for improvements**, I’d love to hear from you! Please:

- [Open an issue on GitHub](https://github.com/rodneyg/TempleToss/issues).
- Contact me directly at **[rodney.gainous@gmail.com](mailto:rodney.gainous@gmail.com)**.

### itch.io HTML5 package

Run `python3 scripts/package-itch.py [output.zip]` to create a minimal HTML5 upload ZIP. The ZIP includes the entry page and its local icons, keeps `index.html` at the root, and omits the commented Vercel analytics script.
See `itch/listing.md` for a draft listing.

## Status

<!-- STATUS:START -->
Pull requests follow the PR standard (rules/PR_STANDARD_RULE.md in agent-queue).
<!-- STATUS:END -->

## What's new

<!-- WHATS-NEW:START -->
- 2026-12-07 test(controls): cover multi-touch release and cancel on hold buttons
- 2026-12-05 feat(analytics): count home screen installs and document how to read usage
- 2026-12-04 fix(pr-standard): close checker bypasses and add regression tests
- 2026-12-04 ci(pr-standard): adopt the shared PR standard and README blocks
<!-- WHATS-NEW:END -->
