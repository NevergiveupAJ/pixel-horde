"""Pixel Horde smoke test: plays every screen and mode with a bot in headless Chromium.
Exit code 0 = all good. Usage: python3 tools/smoke_test.py [--shots]
Set CHROME=/path/to/chrome to use an installed Chrome instead of Playwright's Chromium."""
import asyncio, json, os, sys, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'www' / 'index.html').as_uri()
SHOTS = '--shots' in sys.argv
OUT = ROOT / 'test-shots'

BOT = """(args)=>{const [secs,god]=args;
 for(let i=0;i<60*secs;i++){
   if(state==='pick'){choices[0].f();state='play'}
   if(state!=='play')break;
   if(god)P.hp=P.mhp;
   let nz=null,nd=1e9;EN.forEach(e=>{const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<nd){nd=d;nz=e}});
   let dx,dy;if(nz&&nd<40){dx=P.x-nz.x;dy=P.y-nz.y}else if(obj){dx=obj.x-P.x;dy=obj.y-P.y}else if(crates.length){dx=crates[0].x-P.x;dy=crates[0].y-P.y}else{dx=Math.cos(T*.5);dy=Math.sin(T*.5)}
   const l=Math.hypot(dx,dy)||1;joy.id=1;joy.dx=dx/l;joy.dy=dy/l;
   if(SKL.cd<=0&&EN.length>4)useSkill();
   if(RUN.sniper&&EN.length){const e=EN[0];cxh=e.x-CAM.x+VW/2;cyh=e.y-CAM.y+VH/2-6;sniperShot()}
   update(1/60);
 }
 joyOff();return {state,kills,t:Math.round(t),win:lastWin};}"""

async def main():
    errs, fails = [], []
    async with async_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if os.environ.get('CHROME'): kw['executable_path'] = os.environ['CHROME']
        b = await p.chromium.launch(**kw)
        for name, vw, vh in [('phone', 390, 844), ('sideways', 844, 390)]:
            ctx = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=3, is_mobile=True, has_touch=True)
            pg = await ctx.new_page()
            pg.on('pageerror', lambda e, n=name: errs.append(f'[{n}] {e}'))
            pg.on('console', lambda m, n=name: errs.append(f'[{n}] {m.type}: {m.text}') if m.type == 'error' else None)
            await pg.goto(URL); await pg.wait_for_timeout(800)
            async def shot(tag):
                if SHOTS:
                    OUT.mkdir(exist_ok=True); await pg.wait_for_timeout(120); await pg.screenshot(path=str(OUT / f'{name}_{tag}.png'))
            await pg.evaluate("()=>{while(CINE&&CINE.t<26){updCine(1/60)}}"); await shot('intro')
            await pg.evaluate("()=>endIntro()")
            for tag, js in [('home', "go('home')"), ('ops', 'openOps()'), ('arm', 'openArm()'), ('camp', 'openCamp()'), ('camp1', 'openCamp();UI.campCh=1;UI.selLv=1'),
                            ('shop', "go('shop')"), ('set', "UI.from='home';go('set')"), ('board', "UI.boardMode='view';go('board')")]:
                await pg.evaluate('()=>{' + js + '}'); await pg.wait_for_timeout(150); await shot(tag)
            await pg.evaluate("()=>{storyChapter(4,'i',function(){go('home')});advanceStory();}"); await shot('story')
            tests = [('endless', "RUN={mode:'endless'};startRun()", 30, 0), ('camp_1_1', 'startCampaign(1,1)', 90, 0),
                     ('stealth', 'save.seen.c3=1;startCampaign(3,1)', 90, 0), ('sniper', 'save.seen.c9=1;startCampaign(9,2)', 90, 1),
                     ('drive', 'save.seen.c5=1;startCampaign(5,1)', 60, 0), ('boss', 'startCampaign(1,10)', 120, 1)]
            for tag, js, secs, god in tests:
                await pg.evaluate("()=>{ST=null;" + js + ";if(state==='story'){ST=null;startRun()}}")
                r = await pg.evaluate(BOT, [secs, god]); await shot(tag)
                print(name, tag, json.dumps(r))
                if tag != 'endless' and not r['win']: fails.append(f'[{name}] {tag} not won: {r}')
            for sk in ['frag', 'air', 'turret', 'heal', 'bash', 'wall', 'cryo', 'cloak', 'od', 'eye', 'mine', 'flare', 'fire', 'storm']:
                await pg.evaluate("(sk)=>{RUN={mode:'endless'};startRun();WV.n=8;for(let i=0;i<10;i++)spawnZ('walker');SKL.id=sk;SKL.cd=0;useSkill();for(let i=0;i<120;i++)update(1/60)}", sk)
            await pg.evaluate("()=>{RUN={mode:'endless'};startRun();P.inv=0;RL.t=0;hurtP(9999);for(let i=0;i<120;i++)update(1/60)}"); await shot('over')
            await ctx.close()
        await b.close()
    for e in errs: print('ERROR', e)
    for f in fails: print('FAIL', f)
    print('PASS' if not errs and not fails else 'FAILED')
    sys.exit(1 if errs or fails else 0)

asyncio.run(main())
