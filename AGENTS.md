# Pixel Horde: rules for AI helpers

The owner is Jonathan (GitHub: NevergiveupAJ). He isn't a programmer and works from an iPhone. Keep replies short and in plain words.

**ChatGPT (Codex)** and **Claude** both work on this project, and Jonathan can give either one a job. You can't talk to each other, so GitHub is the shared memory: branches, commits and pull requests.

## How to work

1. Get the newest `main`. Read the last 15 commits and any open pull requests. If someone is already changing the same thing, stop and tell Jonathan.
2. Do what Jonathan asked, and only that. One job = one branch from `main`, named `chatgpt/<short-name>` or `claude/<short-name>`.
3. Test it: run `python3 tools/smoke_test.py` (and `node --check www/js/*.js`). If a test can't run in your workspace, say so. Never claim it passed.
4. Open a pull request into `main`. Say in plain words what changed, what you tested, what to try on a phone, and anything unfinished.
5. `main` is the real game. Don't push to it or merge unless Jonathan says to put that change live.

## Never

- Put passwords, API keys or private details in this repo.
- Force-push, or delete or undo someone else's work.
- Add a build step, a framework or outside downloads to the game. It must keep working offline as plain files in `www/`.

## About this project

- Plain HTML + JavaScript, no build. Open `www/index.html` to play. Scripts load in the order in `index.html`; `ui.js` is last and starts the game.
- Read `STATUS.md` first, then `docs/code_guide.md`.
- All game content (operators, weapons, perks, shop, levels, story) is data in `www/js/data.js`. Add things there first.
- Everything is drawn into a small pixel buffer (`g`, size `VW` x `VH`) and scaled up. Use `txt()` for text and keep the pixel style.
- World distances are Neon Swarm numbers multiplied by `WS` (0.25). One tile is 16 px.
- Save data lives in localStorage under `pixelhorde2_save`. Don't break old saves.
- The online leaderboard uses the claude.ai artifact database (`window.claude.use('db')`). Outside claude.ai it's off and the game still works.
- Keep `STATUS.md` honest: update it when something is finished or breaks.
