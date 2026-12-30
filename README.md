# Pixel Horde

*Survive the night.* A pixel-art zombie survival shooter for iPhone, Android and the web. Neon Swarm is merged into it: 20 operators, 38 weapons, 14 skills, a 240-level campaign with a story, Endless survival, a shop and a leaderboard.

**Start with `STATUS.md`.** It says what's finished, what isn't, and how it was checked.

## Play it
- **On claude.ai:** https://claude.ai/artifact/NqnYm1ZSVbACNvBwcKHjaY (private to the owner; the online leaderboard only works here)
- **On your computer:** open `www/index.html` in Chrome or Safari. No build step.

Controls: drag anywhere to move, aiming and shooting are automatic. Keyboard: WASD move, Space or Shift dodge, E skill, 1-3 guns, M map, P pause.

## Folders
```
www/              the whole game (plain HTML + JavaScript, works offline)
  index.html
  js/data.js      operators, weapons, perks, shop, zombies, 240 levels, story script
  js/art.js       pixel font, icons, operator/zombie/boss sprites and animation frames
  js/world.js     maps, collision, pathfinding, night lighting, minimap
  js/game.js      gameplay: combat, skills, perks, waves, campaign goals, special modes
  js/render.js    drawing the battle and the HUD
  js/story.js     story scenes, the intro fight scene, the ending
  js/ui.js        menus, input, main loop (loads last)
assets/           app icon and splash screen
tools/            smoke_test.py (runs the game in a headless browser)
docs/             PHONE_APP.txt (turning it into an iPhone/Android app), code_guide.md
AGENTS.md         rules for Claude and ChatGPT working on this repo
```

## Test it
```
pip install playwright && python -m playwright install chromium
python3 tools/smoke_test.py
```
It plays every mode with a bot and fails if anything throws an error.

## Phone app
It's a Capacitor 8 project. See `docs/PHONE_APP.txt`. App ID: `com.ajplays.pixelhorde`.
