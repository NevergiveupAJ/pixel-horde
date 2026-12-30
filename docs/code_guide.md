# Code guide

Plain browser JavaScript, global functions and variables, no modules. Load order (see `www/index.html`):
`data.js` -> `art.js` -> `world.js` -> `game.js` -> `render.js` -> `story.js` -> `ui.js`.

## Where things live
- **Add an operator / weapon / perk / shop item / level:** `data.js` (CHARS, WEAPONS, UP, SHOP, LV, CH_DATA). Operator looks are a `look` object (head type + colours) drawn by `opBody()` in `art.js`.
- **Story text:** `STORY`, `PROLOGUE`, `EPILOGUE` in `data.js`. Speakers: an operator id, `nova`, `hq`, `doc`.
- **Bosses:** `BOSSES` in `data.js` (body + colour + special attack). Their AI is `bossAI()` in `game.js`.
- **Zombie behaviour:** `zMove()` in `game.js`. Stats: `ZT` in `data.js`. Sprites: `ZDEF` in `art.js`.
- **Skills:** `SK`/`CSK` in `data.js`, effects in `SKF` in `game.js`.
- **Endless waves:** `EW` in `data.js`, `waveTick()` in `game.js`.
- **Special campaign modes:** `lvMode()` decides drive / sniper / stealth; logic in `goalTick()`, `patrol()`, `sniperShot()`.
- **Maps and themes:** `THEMES`, `genCity()`, `genField()`, `genDrive()` in `world.js`. Pathfinding: `updFlow()` (flow field).
- **Drawing:** `renderPlay()` and `drawHUD()` in `render.js`. Lighting: `lightPass()` in `world.js`.
- **Menus and input:** `ui.js`. Screens are canvas-drawn; `button()` registers tap areas, `scrollBegin()/scrollEnd()` make scroll lists.
- **Game states:** `state` is one of home, ops, arm, camp, shop, set, board, story, intro, ending, play, pick, pause, over.

## Handy for testing (browser console)
`startRun()` after setting `RUN={mode:'endless'}`; `startCampaign(ch,lv)`; `update(1/60)` steps the game; `endIntro()` skips the intro.
