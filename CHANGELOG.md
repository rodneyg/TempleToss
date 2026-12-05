# Changelog

## 2026-12-05

- Count home screen installs when analytics is on, and document how to read weekly actives, runs and installs in docs/USAGE.md.

## 2026-12-02

- Keep playing when Web Audio setup fails or external asset requests are blocked. [PR #56](https://github.com/rodneyg/TempleToss/pull/56)

## 2026-11-29

- Prepare an itch.io HTML5 upload package and draft listing for game distribution. [PR #53](https://github.com/rodneyg/TempleToss/pull/53)
- Request only the Poppins font weights used by the game, avoiding an unused font download. [PR #54](https://github.com/rodneyg/TempleToss/pull/54)

## 2026-11-28

- Preserve the highest saved score when tabs or older saves have different results. Merge saved leaderboard entries without adding exact duplicates. [PR #50](https://github.com/rodneyg/TempleToss/pull/50)

## 2026-11-27

- Keep targets above the standing runner on short phone screens, so you no longer score without playing. Rotating your phone during a run now keeps the runner in the middle and keeps the same gap to the next obstacle. [PR #48](https://github.com/rodneyg/TempleToss/pull/48)
- Stop scoring as soon as an obstacle ends the run, so the score stays the same on the HUD and results screen. [PR #49](https://github.com/rodneyg/TempleToss/pull/49)
- Avoid false game-over collisions when you visibly clear an obstacle. [PR #45](https://github.com/rodneyg/TempleToss/pull/45)

## 2026-11-26

- Skip the Vercel Web Analytics script by default to avoid an HTTP 404 while the service is off. Analytics can be restored by uncommenting one line after the service is enabled.
- Play at the same speed on every display. Obstacles, jumps, and tosses no longer speed up on 90, 120, or 144 Hz screens, and slow down less when a device draws fewer frames. The music and sound effects buttons now stay on top of the menu and results panels on small screens.
- Adjust the loading bar and use smaller score and leaderboard text on screens 375 pixels wide or less. [PR #2](https://github.com/rodneyg/TempleToss/pull/2)
- Ignore invalid saved high scores and show only the top five valid leaderboard scores in order when the game loads. [PR #33](https://github.com/rodneyg/TempleToss/pull/33)
- Keep playing without sound if the browser cannot set up Web Audio. [PR #34](https://github.com/rodneyg/TempleToss/pull/34)

## 2026-11-24

- Land consecutive tosses to unlock wider targets, double target points, and a spread toss with slow motion. The game shows your current and best streak during each run. [PR #39](https://github.com/rodneyg/TempleToss/pull/39)

## 2026-11-23

- Hide the leaderboard during runs on compact touch screens to keep the playfield clear. You can still see it in the menu and on the results screen. [PR #29](https://github.com/rodneyg/TempleToss/pull/29)
- Keep clouds, stars, and ground still in menus and on the results screen. These effects also stay still during a run when your device is set to reduce motion. [PR #28](https://github.com/rodneyg/TempleToss/pull/28)
- Move keyboard focus to the active screen when you start, finish, replay, or return to the menu. Space on the focused Toss button tosses without jumping. [PR #27](https://github.com/rodneyg/TempleToss/pull/27)
- Start and play even when the browser blocks storage. Scores, audio settings, and your player name stay available while the page is open. [PR #26](https://github.com/rodneyg/TempleToss/pull/26)

## 2026-11-21

- Add Vercel Web Analytics support for anonymous run starts and finishes. Each event records only whether the run used touch or keyboard and mouse. The game plays the same if analytics is blocked. [PR #22](https://github.com/rodneyg/TempleToss/pull/22)
- Keep the game-over screen, score entry, and replay usable if local storage rejects a personal best or leaderboard write. The affected scores stay available until the page reloads or closes. [PR #24](https://github.com/rodneyg/TempleToss/pull/24)
- Make Jump, Toss, and menu buttons easier to read, and group the game screens in a named landmark for screen readers. [PR #23](https://github.com/rodneyg/TempleToss/pull/23)
- Show the game while web fonts load and make the music and sound effects buttons keyboard-accessible. [PR #10](https://github.com/rodneyg/TempleToss/pull/10)
- Add link previews, a favicon, and home screen icons. [PR #6](https://github.com/rodneyg/TempleToss/pull/6)
- Keep the loading title on one line on small phones. [PR #21](https://github.com/rodneyg/TempleToss/pull/21)

## 2026-11-20

- Play a full run on a phone in portrait or landscape. Tap Jump or Toss, hold Jump to go higher, and hold the left or right arrow to steer in the air. After a run, use the game-over screen to save a score that makes the leaderboard, play again, or return to the menu. [PR #4](https://github.com/rodneyg/TempleToss/pull/4)
- Start music and sound effects on the first interaction. Pause the run and audio while the tab is hidden. [PR #7](https://github.com/rodneyg/TempleToss/pull/7)
- Show the run score and save a new personal best on the results screen. [PR #12](https://github.com/rodneyg/TempleToss/pull/12)
- Count multiple target hits and cleared obstacles that happen in the same frame. [PR #20](https://github.com/rodneyg/TempleToss/pull/20)
- Start the game even when saved sound settings or leaderboard data are malformed. [PR #19](https://github.com/rodneyg/TempleToss/pull/19)
- Keep the score and leaderboard clear of phone cutouts and keep targets and power-ups visible when the screen rotates. [PR #11](https://github.com/rodneyg/TempleToss/pull/11)
- Toss with one finger while holding a steering arrow with another, and wrap long leaderboard names on narrow phones. [PR #18](https://github.com/rodneyg/TempleToss/pull/18)
