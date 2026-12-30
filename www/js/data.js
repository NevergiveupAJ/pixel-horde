/* =====================================================================
   PIXEL HORDE — GAME DATA
   Everything from Neon Swarm lives here as plain lists, so you can add
   or tune operators, weapons, perks, shop items and levels by editing
   one line each.
   ===================================================================== */

/* ---- OPERATORS ----
   health, speed (Neon Swarm units), weapon = default gun id.
   look = how the pixel sprite is drawn:
     head: helmet | nvg | riot | heavy | hood | ghillie | skull | bald | shemagh | balaclava | sapper | medic |
           furhood | boonie | cowboy | hardhat | cap | beret | beanie | pony
     hc = headgear colour, top, vest, pants, boots, skin, acc = accent colour, build = body size (0.9 - 1.25)
   locked + unlockScore: locked until you score that much in one run (or buy it in the shop).
   pair: a partner covers your back and shoots the other way. */
var CHARS=[
 {id:'raider',name:'Raider',health:110,speed:165,weapon:'ak74u',look:{head:'helmet',hc:'#5d6b3c',top:'#8a7d5a',vest:'#4b5530',pants:'#5a5440',boots:'#2a251d',skin:'#c99b78',acc:'#c9b26a'}},
 {id:'sentinel',name:'Sentinel',health:150,speed:145,weapon:'m27iar',look:{head:'helmet',hc:'#3b4250',top:'#2d3a55',vest:'#4a5262',pants:'#2a3142',boots:'#1b1d22',skin:'#a87a5a',acc:'#6df0ff',build:1.08}},
 {id:'vip',name:'VIP Special: AJ',health:130,speed:190,weapon:'barrett',pair:true,locked:true,unlockScore:600,
  look:{head:'beanie',hc:'#1a1a1f',top:'#16161b',vest:'#2a2a31',pants:'#1f2027',boots:'#0f0f12',skin:'#8d5f45',acc:'#ffd84d'},
  partner:{name:'Nova',look:{head:'pony',hc:'#2a1a14',top:'#1d1a22',vest:'#3a2f46',pants:'#24202b',boots:'#0f0f12',skin:'#c48d6a',acc:'#ffd84d'}}},
 {id:'shade',name:'Shade',health:70,speed:215,weapon:'mp7',look:{head:'hood',hc:'#1b1a24',top:'#24222e',vest:'#3a2d52',pants:'#1d1c25',boots:'#111',skin:'#b98a6c',acc:'#b36bff'}},
 {id:'ghillie',name:'Ghillie',health:75,speed:170,weapon:'dragunov',look:{head:'ghillie',hc:'#4c6a2c',top:'#5a7434',vest:'#3d5426',pants:'#4a5a30',boots:'#2a2a1a',skin:'#b48a68',acc:'#7c9a3c'}},
 {id:'riot',name:'Riot',health:170,speed:135,weapon:'riotshield',look:{head:'riot',hc:'#1d2128',top:'#252a33',vest:'#3a404c',pants:'#1f232b',boots:'#121418',skin:'#c99b78',acc:'#ffd84d',build:1.12}},
 {id:'vanguard',name:'Vanguard',health:100,speed:175,weapon:'devgru',look:{head:'nvg',hc:'#7a6a4a',top:'#8b7a55',vest:'#5a4e35',pants:'#6b5f45',boots:'#2a241b',skin:'#c99b78',acc:'#4dffb8'}},
 {id:'ghost',name:'Ghost',health:80,speed:205,weapon:'mp5',look:{head:'skull',hc:'#15161a',top:'#22252c',vest:'#2f333c',pants:'#1c1e24',boots:'#0f1013',skin:'#e8e4d8',acc:'#e8e4d8'}},
 {id:'brute',name:'Brute',health:160,speed:140,weapon:'ak47',look:{head:'bald',hc:'#3a2a20',top:'#5a4a3a',vest:'#3d4a2c',pants:'#3a3a30',boots:'#22201a',skin:'#c48a64',acc:'#a83a3a',build:1.2}},
 {id:'desertfox',name:'Desert Fox',health:105,speed:175,weapon:'scarl',look:{head:'shemagh',hc:'#cbb48a',top:'#b89f74',vest:'#8a7350',pants:'#9a8460',boots:'#4a3a28',skin:'#b07a56',acc:'#a8442a'}},
 {id:'phantom',name:'Phantom',health:75,speed:210,weapon:'pm9',look:{head:'balaclava',hc:'#3a3d45',top:'#30333b',vest:'#46494f',pants:'#2a2c32',boots:'#121316',skin:'#3a3d45',acc:'#ff3b4b'}},
 {id:'sapper',name:'Sapper',health:140,speed:150,weapon:'ksg12',look:{head:'sapper',hc:'#4a5a3a',top:'#5a6a46',vest:'#c46a2a',pants:'#4a503a',boots:'#2a2620',skin:'#c99b78',acc:'#ffb43e',build:1.06}},
 {id:'medic',name:'Medic',health:115,speed:170,weapon:'g36c',look:{head:'medic',hc:'#e6e6e6',top:'#4a6a7a',vest:'#e8e8e8',pants:'#3a4a55',boots:'#1d2024',skin:'#d6a882',acc:'#e0303a'}},
 {id:'frost',name:'Frost',health:95,speed:185,weapon:'acr68',look:{head:'furhood',hc:'#e8eef4',top:'#dfe7ee',vest:'#8fa4b8',pants:'#c9d3dd',boots:'#4a5560',skin:'#d9b08c',acc:'#8fe8ff'}},
 {id:'recon',name:'Recon',health:100,speed:180,weapon:'hk416c',look:{head:'boonie',hc:'#5a6440',top:'#68704a',vest:'#4a5234',pants:'#575e3f',boots:'#2a2a1e',skin:'#a87a5a',acc:'#d9c25a'}},
 {id:'drifter',name:'Drifter',health:100,speed:175,weapon:'mk14',look:{head:'cowboy',hc:'#6a4a2a',top:'#7a5a3a',vest:'#4a3424',pants:'#3a3a4a',boots:'#2a1a10',skin:'#c99b78',acc:'#d9a84a'}},
 {id:'engineer',name:'Engineer',health:110,speed:165,weapon:'p90',look:{head:'hardhat',hc:'#f2c12e',top:'#e07a2a',vest:'#3a4a5a',pants:'#2f3f55',boots:'#2a2620',skin:'#d6a882',acc:'#f2c12e'}},
 {id:'tank',name:'Tank',health:190,speed:120,weapon:'pkp',look:{head:'heavy',hc:'#3d4a32',top:'#4a5a3a',vest:'#2f3a26',pants:'#3a4530',boots:'#1d2018',skin:'#c99b78',acc:'#ff9a3e',build:1.25}},
 {id:'striker_c',name:'Striker',health:105,speed:180,weapon:'hk416delta',look:{head:'cap',hc:'#c0303a',top:'#2b2f3a',vest:'#3d4250',pants:'#2a2d36',boots:'#141519',skin:'#b07a56',acc:'#c0303a'}},
 {id:'warlord',name:'Warlord',health:150,speed:160,weapon:'l118a',look:{head:'beret',hc:'#8a1f2a',top:'#3a4a32',vest:'#2a3424',pants:'#323f2a',boots:'#18190f',skin:'#c48a64',acc:'#ffd84d',build:1.1}}
];

/* ---- WEAPONS ----
   cat: rifle, smg, pistol, heavy.  damage per bullet, fireRate = shots per second, ammo = magazine, reload = seconds.
   pierce = extra zombies a bullet passes through.  pellets = bullets per shot (shotguns).
   gun = how the pixel gun is drawn: rifle | smg | pistol | mg | sniper | shotgun | shield.  c = body colour. */
var WEAPONS=[
 {id:'devgru',name:'HK416D DEVGRU',cat:'rifle',damage:1.2,fireRate:3.8,ammo:30,reload:1.5,gun:'rifle',c:'#8a7a55'},
 {id:'m4a1',name:'M4A1',cat:'rifle',damage:1,fireRate:3.5,ammo:30,reload:1.6,gun:'rifle',c:'#2b2d33'},
 {id:'m16a4',name:'M16A4',cat:'rifle',damage:1.3,fireRate:3,ammo:30,reload:1.8,gun:'rifle',c:'#24262b'},
 {id:'scarl',name:'SCAR-L',cat:'rifle',damage:1.4,fireRate:3.2,ammo:30,reload:1.9,gun:'rifle',c:'#b39a6a'},
 {id:'type95',name:'Type 95',cat:'rifle',damage:1.1,fireRate:3.6,ammo:30,reload:1.7,gun:'rifle',c:'#3a3f34'},
 {id:'g36c',name:'G36C',cat:'rifle',damage:0.9,fireRate:4,ammo:30,reload:1.5,gun:'rifle',c:'#3a3d40'},
 {id:'acr68',name:'ACR 6.8',cat:'rifle',damage:1.5,fireRate:3,ammo:30,reload:1.9,gun:'rifle',c:'#5a5e66'},
 {id:'mk14',name:'MK14',cat:'rifle',damage:2.2,fireRate:2,ammo:20,reload:2.2,gun:'sniper',c:'#4a4033'},
 {id:'ak47',name:'AK-47',cat:'rifle',damage:1.6,fireRate:3,ammo:30,reload:2,gun:'rifle',c:'#8a5a30'},
 {id:'ak74u',name:'AK-74u',cat:'rifle',damage:1,fireRate:4,ammo:30,reload:1.7,gun:'smg',c:'#7a4f2c'},
 {id:'hk416c',name:'HK416C',cat:'rifle',damage:1,fireRate:4,ammo:30,reload:1.5,gun:'smg',c:'#2e3036'},
 {id:'m27iar',name:'HK M27 IAR',cat:'rifle',damage:1.3,fireRate:3.4,ammo:30,reload:1.8,gun:'rifle',c:'#6a6048'},
 {id:'hk416delta',name:'TM HK416D Delta',cat:'rifle',damage:1.2,fireRate:3.6,ammo:30,reload:1.6,gun:'rifle',c:'#33363d'},
 {id:'p90',name:'P90',cat:'smg',damage:0.6,fireRate:8,ammo:50,reload:1.9,gun:'smg',c:'#3a3d33'},
 {id:'mp5',name:'MP5',cat:'smg',damage:0.6,fireRate:7,ammo:35,reload:1.5,gun:'smg',c:'#26282d'},
 {id:'pm9',name:'PM-9',cat:'smg',damage:0.6,fireRate:7.5,ammo:32,reload:1.4,gun:'smg',c:'#30333a'},
 {id:'mp7',name:'MP7',cat:'smg',damage:0.55,fireRate:8,ammo:40,reload:1.6,gun:'smg',c:'#2a2c31'},
 {id:'mp7camo',name:'MP7 Camo',cat:'smg',damage:0.75,fireRate:8,ammo:40,reload:1.4,gun:'smg',c:'#5a6a3a'},
 {id:'pp90m1',name:'PP90M1',cat:'smg',damage:0.5,fireRate:9,ammo:60,reload:2,gun:'smg',c:'#3a3a3a'},
 {id:'cm901',name:'CM901',cat:'pistol',damage:1.1,fireRate:2.8,ammo:12,reload:1.1,gun:'pistol',c:'#3a3d44'},
 {id:'m1911',name:'Colt M1911',cat:'pistol',damage:1.3,fireRate:2.5,ammo:8,reload:1.1,gun:'pistol',c:'#8a8f99'},
 {id:'security9',name:'Ruger Security-9',cat:'pistol',damage:1,fireRate:3,ammo:15,reload:1.1,gun:'pistol',c:'#2a2c31'},
 {id:'sr1911',name:'Ruger SR1911',cat:'pistol',damage:1.4,fireRate:2.4,ammo:8,reload:1.1,gun:'pistol',c:'#b8bcc4'},
 {id:'pkp',name:'PKP Pecheneg',cat:'heavy',damage:1,fireRate:6,ammo:100,reload:4.5,gun:'mg',c:'#2c2e2a'},
 {id:'l86',name:'L86 LSW',cat:'heavy',damage:0.9,fireRate:5.5,ammo:75,reload:4,gun:'mg',c:'#3a3d36'},
 {id:'mg36',name:'MG36',cat:'heavy',damage:0.9,fireRate:6,ammo:100,reload:4.2,gun:'mg',c:'#3a3d40'},
 {id:'m60e4',name:'M60E4',cat:'heavy',damage:1.2,fireRate:5.5,ammo:100,reload:4.8,gun:'mg',c:'#33352f'},
 {id:'barrett',name:'Barrett .50 cal',cat:'heavy',damage:6,fireRate:0.8,ammo:5,reload:2.6,pierce:3,gun:'sniper',c:'#5a5040'},
 {id:'l118a',name:'L118A',cat:'heavy',damage:5,fireRate:1,ammo:5,reload:2.4,pierce:2,gun:'sniper',c:'#4a5a3a'},
 {id:'msr',name:'MSR',cat:'heavy',damage:4,fireRate:1.2,ammo:6,reload:2.2,pierce:2,gun:'sniper',c:'#6a6050'},
 {id:'dragunov',name:'Dragunov',cat:'heavy',damage:3,fireRate:1.6,ammo:10,reload:2.2,pierce:1,gun:'sniper',c:'#7a4a28'},
 {id:'as50',name:'AS50',cat:'heavy',damage:5,fireRate:1,ammo:10,reload:2.8,pierce:2,gun:'sniper',c:'#2c2e33'},
 {id:'rsass',name:'RSASS',cat:'heavy',damage:2.5,fireRate:2,ammo:20,reload:2.2,pierce:1,gun:'sniper',c:'#9a8a66'},
 {id:'usas12',name:'USAS-12',cat:'heavy',damage:0.6,fireRate:2,ammo:20,reload:2.8,pellets:5,gun:'shotgun',c:'#2c2e33'},
 {id:'ksg12',name:'KSG-12',cat:'heavy',damage:0.7,fireRate:1.4,ammo:14,reload:2.6,pellets:6,gun:'shotgun',c:'#3a3d44'},
 {id:'striker',name:'Striker',cat:'heavy',damage:0.6,fireRate:2.5,ammo:12,reload:2.8,pellets:5,gun:'shotgun',c:'#33363b'},
 {id:'model1887',name:'Model 1887',cat:'heavy',damage:0.9,fireRate:0.8,ammo:6,reload:2.4,pellets:7,gun:'shotgun',c:'#8a5a30'},
 {id:'riotshield',name:'Riot Shield',cat:'heavy',damage:0.7,fireRate:1.2,ammo:12,reload:1.8,pellets:5,gun:'shield',c:'#2a2d33'}
];
var TABS=[['rifle','Rifles'],['smg','SMGs'],['pistol','Pistols'],['heavy','Heavy']];

/* ---- OPERATOR SKILLS (cd = seconds to recharge) ---- */
var SK={
 frag:{n:'Frag Grenade',i:'frag',cd:8,d:'Throws a grenade into the biggest group of zombies.'},
 air:{n:'Airstrike',i:'air',cd:18,d:'Six bombs fall in a line where you are aiming.'},
 turret:{n:'Auto Turret',i:'turret',cd:18,d:'Drops a turret that shoots zombies for 10 seconds.'},
 heal:{n:'Field Medkit',i:'heal',cd:15,d:'Heals 45% of your health, then more over 4 seconds.'},
 bash:{n:'Shield Bash',i:'bash',cd:7,d:'Charge forward, smashing zombies out of the way.'},
 wall:{n:'Iron Wall',i:'wall',cd:14,d:'For 6 seconds take 75% less damage and shove zombies back.'},
 cryo:{n:'Cryo Blast',i:'cryo',cd:14,d:'Freezes every zombie near you for 3 seconds.'},
 cloak:{n:'Cloak',i:'cloak',cd:14,d:'Invisible for 5 seconds. Zombies lose you. Double damage.'},
 od:{n:'Overdrive',i:'od',cd:15,d:'6 seconds of faster shooting and running. No ammo used.'},
 eye:{n:'Deadeye',i:'eye',cd:12,d:'Instantly shoots up to 6 zombies you can see.'},
 mine:{n:'Mine Field',i:'mine',cd:14,d:'Drops 3 mines around you that blow up zombies.'},
 flare:{n:'Decoy Flare',i:'flare',cd:15,d:'Throws a flare that pulls zombies to it, then explodes.'},
 fire:{n:'Firebomb',i:'firebomb',cd:12,d:'Sets the biggest group of zombies on fire for 5 seconds.'},
 storm:{n:'Bullet Storm',i:'storm',cd:14,d:'You and your partner spray bullets in a full circle for 3 seconds.'}
};
var CSK={raider:'frag',sentinel:'turret',vip:'storm',shade:'cloak',ghillie:'eye',riot:'bash',vanguard:'od',ghost:'cloak',brute:'frag',desertfox:'fire',phantom:'cloak',sapper:'mine',medic:'heal',frost:'cryo',recon:'air',drifter:'flare',engineer:'turret',tank:'wall',striker_c:'od',warlord:'air'};

/* ---- LEVEL-UP PERKS.  r = rarity (0 common, 1 rare, 2 epic).  mx = most picks per run. ---- */
var UP=[
 {n:'Rapid fire',i:'rate',r:0,d:'Shoot 20% faster',mx:5,f:function(){S.rateMul*=1.2}},
 {n:'Power shot',i:'dmg',r:0,d:'+25% damage',mx:5,f:function(){S.dmgMul*=1.25}},
 {n:'Swift legs',i:'spd',r:0,d:'Move 10% faster',mx:4,f:function(){S.speed*=1.1}},
 {n:'Gem magnet',i:'mag',r:0,d:'Pull gems from farther away',mx:4,f:function(){S.magnet*=1.5}},
 {n:'Repair',i:'hp',r:0,d:'+20 max HP and heal 40',f:function(){if((S.ups.Repair||0)<=6)P.mhp+=20;P.hp=Math.min(P.mhp,P.hp+40)}},
 {n:'Fast hands',i:'rel',r:0,d:'Reload 33% faster',mx:3,f:function(){S.relSpd*=1.33}},
 {n:'Skill tech',i:'sk',r:0,d:'Skill recharges 15% faster',mx:4,f:function(){S.skMul*=.85}},
 {n:'Nimble',i:'roll',r:0,d:'Dodge recharges 25% faster',mx:3,ok:function(){return canRoll()},f:function(){S.rollMul*=.75}},
 {n:'Multi-shot',i:'multi',r:1,d:'+1 bullet per shot',mx:5,f:function(){S.multi=Math.min(6,S.multi+1)}},
 {n:'Piercing rounds',i:'pierce',r:1,d:'Bullets go through 1 more zombie',mx:3,f:function(){S.pierce++}},
 {n:'Critical eye',i:'crit',r:1,d:'+12% chance to deal 3x damage',mx:4,f:function(){S.crit+=.12}},
 {n:'Vampire rounds',i:'vamp',r:1,d:'Each kill heals 1 HP',mx:3,f:function(){S.vamp++}},
 {n:'Ricochet',i:'rico',r:1,d:'Bullets bounce to another zombie',mx:2,f:function(){S.rico++}},
 {n:'Frost rounds',i:'cryo',r:1,d:'Hits slow zombies down',mx:1,f:function(){S.frost=1}},
 {n:'Fire rounds',i:'firebomb',r:1,d:'Hits set zombies on fire',mx:2,f:function(){S.burn++}},
 {n:'Explosive rounds',i:'boom',r:2,d:'Bullets blow up when they hit',mx:2,f:function(){S.boom++}},
 {n:'Chain lightning',i:'od',r:2,d:'Hits can zap 3 nearby zombies',mx:2,f:function(){S.chain++}},
 {n:'Attack drone',i:'drone',r:2,d:'A drone flies with you and shoots',mx:3,f:function(){S.drones++}},
 {n:'Saw blades',i:'saw',r:2,d:'Saws spin around you and cut zombies',mx:3,f:function(){S.blades++}},
 {n:'Second wind',i:'life',r:2,d:'Come back once with half health',mx:1,f:function(){S.revP++}}
];

/* ---- SHOP.  c = price of level 1; later levels cost more (PRICE). ---- */
var SHOP=[
 {id:'hp',n:'Toughness',i:'hp',d:'+10 max health',mx:5,c:80},
 {id:'dmg',n:'Firepower',i:'dmg',d:'+6% damage',mx:5,c:100},
 {id:'spd',n:'Agility',i:'spd',d:'+4% move speed',mx:5,c:80},
 {id:'rel',n:'Quick Reload',i:'rel',d:'Reload 8% faster',mx:5,c:70},
 {id:'sk',n:'Skill Mastery',i:'sk',d:'Skill recharges 7% faster',mx:5,c:100},
 {id:'xp',n:'Fast Learner',i:'xp',d:'+10% XP from gems',mx:5,c:90},
 {id:'mag',n:'Magnet',i:'mag',d:'+25% gem pickup range',mx:3,c:60},
 {id:'coin',n:'Coin Hunter',i:'coin',d:'+10% coins from every run',mx:5,c:120},
 {id:'rr',n:'Reroll',i:'dice',d:'+1 perk reroll in every run',mx:3,c:150},
 {id:'start',n:'Head Start',i:'gift',d:'Start every run with a free rare perk',mx:2,c:400},
 {id:'life',n:'Extra Life',i:'life',d:'Come back once with half health. Used up when it saves you.',mx:1,c:200,use:1}
];
var PRICE=[1,2,3.5,5.5,8],RANKC=[250,500,900,1500],AJC=1500;

/* ---- COMBOS, WAVE EVENTS ---- */
var COMBO_T=2.6;
var MILE={10:'Killing spree!',25:'Rampage!',50:'Unstoppable!',100:'Godlike!',150:'Legendary!',200:'Beyond godlike!'};
var EVTS={
 blood:{n:'Blood moon',s:'Faster zombies. Double XP gems.',c:'#ff4d6d'},
 fog:{n:'Fog',s:'You can barely see. Watch your radar.',c:'#a9bdd0'},
 gold:{n:'Gold rush',s:'Golden zombies drop coins.',c:'#ffd84d'},
 swarm:{n:'Swarm',s:'Lots more zombies, but weaker.',c:'#ffa94d'}
};

/* ---- ENDLESS SURVIVAL ---- */
var EW={base:20,perWave:5,hpPerWave:.10,spdPerWave:.05,spdCap:2,breakTime:6,bossFrom:20,bossEvery:10,crateEvery:5,boostTime:15,maxAlive:45};

/* ---- ZOMBIE TYPES (wave-1 values). from = first endless wave. w = spawn weight. ---- */
var ZT={
 walker:    {k:0,hp:2,  sp:60, r:13,d:10,v:1, from:1, w:10},
 runner:    {k:1,hp:1.5,sp:125,r:9, d:8, v:1, from:6, w:4},
 crawler:   {k:4,hp:2,  sp:80, r:10,d:8, v:1, from:6, w:3},
 spitter:   {k:5,hp:3,  sp:55, r:12,d:8, v:2, from:11,w:2.5},
 juggernaut:{k:2,hp:7,  sp:40, r:22,d:20,v:3, from:11,w:1.5,armor:.5},
 bloater:   {k:6,hp:4,  sp:46, r:16,d:14,v:2, from:8, w:2},
 leaper:    {k:8,hp:2.5,sp:80, r:11,d:12,v:2, from:10,w:2.5},
 screamer:  {k:7,hp:3,  sp:66, r:12,d:6, v:3, from:14,w:1.2},
 boss:      {k:3,hp:120,sp:42, r:36,d:30,v:15}
};
var ZCOL=['#ff4d6d','#ffa94d','#b36bff','#ff2e63','#f2d14b','#7be04f','#c6e04f','#9a5cff','#ff6a3d'];
var ZBLD=['#5c0f1c','#6a2a12','#3a1f4a','#5a0820','#5a4a12','#2f5a14','#3d5a10','#3b1a5a','#5c1a0f'];

/* ---- CAMPAIGN CHAPTERS: title, operator, loadout, environment ---- */
var CH_DATA=[
['Outbreak at Sector Zero','raider','ak74u,m1911','Subterranean Bio-Research Lab B4'],
['Lockdown Protocol','riot','riotshield,model1887,cm901','City Outer Wall Checkpoints'],
['Nightfall Scouting','ghost','hk416c,mp7camo','Dark Urban Slums'],
['The VIP Extraction','vip','hk416delta,sr1911','Downtown Commercial Center'],
['Highway to Hell','drifter','model1887,striker,security9','Interstate Highway System'],
['Dust and Fire','desertfox','acr68,p90','Desert Badlands and Refinery'],
['Subzero Siege','frost','g36c,mp5','Arctic Outpost Base'],
['Steel Barrier','tank','m60e4,ksg12','Fortified Suspension Bridge'],
['Eyes in the Sky','ghillie','barrett,dragunov','Mountain Ridge and Valley Base'],
['Heavy Breach','vanguard','devgru,usas12','Subterranean Bunker Complex'],
['Shadow Operations','shade','pm9,mp7','Enemy PMC Research Facility'],
['Gridlock Protocol','engineer','type95,pp90m1','Urban Power Grid Plant'],
['Overwhelming Force','brute','pkp,mg36','Industrial Steel Mill'],
['Fortified Frontline','sentinel','m27iar,l86','Abandoned Airfield Perimeter'],
['Critical Care','medic','scarl,m1911','Quarantine Metro Hospital'],
['Demolition Derby','sapper','ak47,ksg12','Suburbs and Highway Loop'],
['Silent Hunters','phantom','mp7camo,sr1911','Overgrown Forest and Camp'],
['Vanguard Pursuit','striker_c','m4a1,mp5','Downtown Financial District'],
['Long-Range Lockdown','recon','l118a,msr','Rainy Harbour Docks'],
['Command Commandos','warlord','m16a4,mk14','Military Base Fortress'],
['Sniper Alley','ghillie','as50,rsass','Ruined Capitol City Plaza'],
['Highway Convoy Assault','drifter','usas12,striker','Mega-Highway Bridge and Ruins'],
['Hive Extraction','tank','pkp,riotshield','The Hive Core Entrance'],
['Neon Swarm Extinction','vip','devgru,barrett,m1911','The Heart of Patient Zero Core']
];
var STEALTH={3:[1,2,3,4,5,7,8],11:[1,2,3,5,6,7],17:[1,2,3,4,6,7,8]};

/* ---- CAMPAIGN LEVELS (from your design document): title, objective, goal (k eliminate, s survive seconds, c secure objectives, b boss), amount, boss name ---- */
var LV=[[["Containment Breach","Escape cell block B4. Neutralize 30 infected science personnel and breach security doors.","k",30],["The Server Corridor","Download infected genome files from 3 terminals while clearing crawler swarms.","c",3],["Power Station Beta","Re-establish main power. Hold control desk for 90 seconds against 3 waves.","s",90],["Decontamination Chamber","Flush out toxic bio-gas while surviving acid-spit mutated guards.","k",29],["Armory Checkpoint","Loot ammo reserves, swap to Colt M1911 backup, and take out the infected officer.","c",3],["Ventilation Shaft Escape","Ascend through ventilation shafts; shoot down falling crawlers from above.","k",35],["The Underground Sub-Levels","Secure the freight elevator bay and clear out dormant feeding packs.","c",3],["Maintenance Tunnel Ambush","Sprint 200 meters down maintenance tunnels ahead of an advancing swarm wall.","s",65],["Sub-Surface Lift Defense","Defend the rising elevator platform against leaping mutant variants.","s",68],["Breach to the Surface","Destroy the locked hatch and execute Chapter Boss: Alpha Glitch Mutant.","b",1,"Alpha Glitch Mutant"]],[["Barricade Alpha","Hold the main police perimeter line with Riot Shield.","s",45],["Chokepoint","Funnel incoming swarms into narrow alleys; clear with shotgun blasts.","k",25],["Civilian Escort","Protect evacuation buses from fast-moving runner hordes.","s",51],["Wall Breach","Re-secure broken wall barriers before heavy infected breach through.","k",31],["Supply Depot Defense","Defend ammo crates against 4 relentless waves.","s",100],["Tear Gas Sweep","Flush infected out of smoke-filled security checkpoints.","k",37],["Rooftop Holdout","Eliminate infected climbing drainpipes and ladders.","k",40],["Heavy Rampart","Push through a heavily infested freeway overpass block.","k",43],["Gate Override","Manually turn gate cranks while repelling endless swarm units.","k",46],["Last Stand at Wall 4","Eliminate Chapter Boss: The Brawler Juggernaut.","b",1,"The Brawler Juggernaut"]],[["In The Shadows","Infiltrate occupied city blocks without triggering widespread hordes.","c",3],["Alleyway Sweep","Stealthily execute blind-spot infected guards using silenced fire.","k",27],["Radio Tower Alpha","Secure comms tower to locate surviving squads.","c",3],["Search and Retrieve","Recover medical supply drops from infected courtyards.","c",3],["Thermal Detection","Navigate zero-visibility fog using night vision goggles.","k",36],["Roof Jumper","Traverse across apartment rooftops while clearing stalkers.","k",39],["Subway Infiltration","Deep dive into abandoned train systems.","k",42],["Signal Jammer","Plant frequency jammers to disrupt hive telepathy.","c",3],["Exfiltration Waypoint","Clear the landing pad area for drop ships.","k",48],["Shadow Boss","Defeat Chapter Boss: Stalker Phantom.","b",1,"Stalker Phantom"]],[["Executive Suite","Extract high-value target (AJ) from infected penthouse.","c",3],["Elevator Shaft Drop","Rappel down elevator shafts while clearing floor breaches.","c",3],["Hotel Lobby Warzone","Battle through a massive multi-level hotel atrium.","k",32],["Courtyard Blitz","Escort VIP across an open plaza under sniper fire.","s",56],["Parking Garage Maze","Navigate dark underground parking structures.","k",38],["Armored Transport Rush","Advance toward armored transport vehicles.","k",41],["Bank Vault Refuge","Hold out inside secure vault doors until medical teams arrive.","s",65],["Skybridge Breach","Cross glass skybridges while eliminating flying mutants.","k",47],["Helipad Defense","Hold rooftop helipad for 2 minutes against swarms.","s",120],["Chopper Escort Boss","Cover chopper takeoff against Mutated Leviathan Fly.","b",1,"Mutated Leviathan Fly"]],[["Pedal to the Metal","Driving Scene. Drive truck while shooting Model 1887 out driver window at pursuers.","s",45],["Overpass Ambush","Driving Scene. Dodge falling debris while shooting leaping zombies off hood.","s",45],["Toll Booth Massacre","Vehicle Stop & Clear. Ram toll gates, hop out to clear 50 infected around stranded bus.","k",50],["Tanker Truck Slalom","Driving Scene. Drive around burning oil tankers; shoot biker zombies on dirt bikes.","s",45],["Tunnel Run","Driving Scene. Speed through dark tunnel shooting ceiling crawlers.","s",45],["Bridge Bottleneck","Vehicle Combat. Operate vehicle heavy gunner seat to blast giant juggernauts.","s",45],["Train Derailment Zone","Driving Scene. Drift past derailed train cars while shooting spitters.","s",45],["Helicopter Escort","Vehicle Combat. Match speed with rescue chopper while clearing highway roadblocks.","s",45],["Swarm Surge","Intense Driving Scene. Ram straight through thousands of sprinting zombies at high speed.","s",45],["Outpost Rampage","Crash through military outpost gates and crush Chapter Boss: The Highway Behemoth.","b",1,"The Highway Behemoth"]],[["Dust Storm Blitz","Fight through low-visibility sandstorms.","k",30],["Oil Field Outpost","Secure desert oil pumps from horde takeover.","c",3],["Pipeline Patrol","Clear 500 meters of fuel pipelines.","k",36],["Refinery Siege","Defend chemical tanks from explosive kamikaze zombies.","s",58],["Canyon Ambush","Escape narrow canyon passes blocked by rockfalls.","s",61],["Pumping Station","Restore pressure systems while fighting underwater mutations.","c",3],["Flaring Tower Holdout","Ascend gas flare tower to signal air support.","k",48],["Dune Buggy Chase","Pursue infected runner packs across open sand dunes.","k",51],["Scrapland Breach","Reclaim abandoned desert military depot.","c",3],["Refinery Overlord","Defeat Chapter Boss: Pyro Mutant.","b",1,"Pyro Mutant"]],[["Frozen Horizon","Navigate severe snowstorms and icy footing.","k",32],["Radar Dome Defense","Protect satellite dishes from frozen runners.","s",53],["Ice Cave Breach","Clear subterranean glacier tunnels.","k",38],["Cryo-Lab Infiltration","Recover frozen virus samples from lab.","c",3],["Avalanche Sprint","Race down mountain path ahead of triggered avalanche.","s",62],["Substation Power Up","Defend main power generators in sub-zero temp.","s",65],["Icebreaker Ship Siege","Clear infected crew from trapped research vessel.","k",50],["Hangar Clearout","Secure airbase hangars for cargo plane landing.","c",3],["Permafrost Breach","Blast through frozen ice walls using explosives.","k",56],["Frost Titan","Defeat Chapter Boss: Cryo Juggernaut.","b",1,"Cryo Juggernaut"]],[["Bridge Rampart","Hold outer barricades with M60E4 heavy fire.","s",51],["Support Cable Run","Climb suspension cables to clear snipers.","k",37],["Car Pileup Sweep","Clear 100 infected trapped between abandoned cars.","k",100],["Lower Deck Clearance","Drop into lower maintenance decks to plant charges.","k",43],["Tower Defense","Hold elevator shaft tower against 5 waves.","s",125],["Artillery Escort","Protect mobile artillery platform moving across span.","s",66],["Fog Horizon","Eliminate heavy armored units moving through sea fog.","k",52],["Structural Repair","Protect Engineer squad while repairing bridge struts.","s",72],["Final Span Push","Drive heavy horde back off the bridge entrance.","k",58],["Bridge Breaker","Defeat Chapter Boss: Goliath Titan.","b",1,"Goliath Titan"]],[["Nest Setup","Secure high-altitude vantage sniper perch.","c",4],["Cover Fire","Provide overwatch for allied squad advancing through valley.","k",39],["High Caliber Threat","Eliminate giant spitters before they destroy team vehicles.","k",42],["Thermal Precision","Eliminate thermal targets in pitch black valley.","k",45],["Counter Sniper","Neutralize infected human snipers operating high towers.","k",48],["Explosive Barrels","Trigger hazard barrels to wipe out 100+ swarm units.","k",100],["Ridge Retreat","Fall back to secondary nest while fighting off flankers.","k",54],["Helicopter Sniper","Snipe infected targets from hovering chopper seat.","k",57],["Valley Chokepoint","Single-handedly hold mountain pass using Barrett .50 cal.","k",60],["Valley Overlord","Defeat Chapter Boss: The Apex Abomination.","b",1,"The Apex Abomination"]],[["Blast Door Entry","Blow up bunker blast doors using breaching charges.","c",4],["Room Clearance","CQC sweep of subterranean living quarters.","k",41],["Armory Reclamation","Secure high-grade munitions storage.","c",4],["Ventilation Purge","Clear out bio-growth clogging main fans.","k",47],["Command Center","Restore bunker central intelligence systems.","c",4],["Flooded Sector","Navigate waist-deep water while fighting aquatic mutations.","k",53],["Reactor Core Holdout","Defend nuclear reactor console against 4 waves.","s",100],["Laboratory Sweep","Destroy virus cloning tanks.","k",59],["Escape Tunnel Breach","Open back door exit route for strike team.","c",4],["Bunker Core Boss","Defeat Chapter Boss: Mutated Commandant.","b",1,"Mutated Commandant"]],[["Infiltration","Breach high-tech perimeter fences silently.","k",40],["Data Theft","Steal viral weaponization blueprints from server rooms.","c",4],["Guarded Halls","Navigate patrol zones filled with infected security.","k",46],["Laser Grid Bypass","Disable security laser grids while under attack.","c",4],["Sample Recovery","Secure Patient Zero original blood vial.","c",4],["Sub-Level Stealth","Move through dark biological incubation chambers.","k",55],["Sabotage","Plant explosive charges on virus centrifuges.","c",4],["Roof Extraction","Sprint to roof while facility alarm sounds.","s",75],["Zipline Escape","Zipline between buildings while firing SMGs.","k",64],["Facility Guardian","Defeat Chapter Boss: Cybernetic Hunter.","b",1,"Cybernetic Hunter"]],[["Power Plant Entry","Secure exterior transformer station.","c",4],["Turret Setup","Deploy auto-turrets to defend turbine halls.","c",4],["Grid Reroute","Re-route electrical current to shock approaching swarms.","c",4],["Cooling Tower Rampage","Battle through interior cooling tower walkways.","k",51],["Control Room Siege","Hold main switchboard against 5 massive waves.","s",125],["High Voltage Trap","Lure heavy zombies into electrifying traps.","k",57],["Coal Yard Sweep","Clear vast outdoor coal yards.","k",60],["Substation Overload","Prevent infected from destroying backup generators.","k",63],["City Grid Activation","Activate main city power grid to power defenses.","c",4],["Power Core Boss","Defeat Chapter Boss: Volt Fiend.","b",1,"Volt Fiend"]],[["Molten Factory","Fight through scorching hot steel manufacturing floors.","k",44],["Endless Lead","Mow down 200+ approaching zombies with PKP Pecheneg.","k",120],["Conveyor Belt Rampage","Move along assembly lines while clearing spawns.","k",50],["Foundry Holdout","Protect smelting equipment against swarm waves.","s",65],["Crane Walkway","Traverse high overhead crane tracks.","k",56],["Scrap Yard Push","Blast through crushed car piles and scrap heaps.","k",59],["Blast Furnace","Activate furnace heat vents to incinerate incoming horde.","c",4],["Warehouse Siege","Hold high-capacity storage facility against heavy mutants.","s",77],["Train Yard Clearance","Clear industrial supply trains.","k",68],["Steel Titan Boss","Defeat Chapter Boss: Ironclad Berserker.","b",1,"Ironclad Berserker"]],[["Tarmac Defense","Hold open runway against fast-moving open ground swarms.","s",57],["Control Tower Guard","Provide suppressive fire from air traffic tower.","k",49],["Hangar 1 Breach","Clear out infected maintenance crews inside hangars.","k",52],["Fuel Depot Hold","Protect jet fuel storage tanks from exploding infected.","s",66],["Perimeter Trench","Fight inside mud trenches surrounding airfield.","k",58],["Cargo Plane Defense","Defend C-130 cargo plane during engine warmup.","s",72],["Runway Sweep","Clear debris and zombies off landing strip.","k",64],["Radar Station","Secure perimeter radar arrays.","c",4],["Final Perimeter","Hold the last defensive line before takeoff.","s",81],["Airfield Boss","Defeat Chapter Boss: Swarm Stalker Dread.","b",1,"Swarm Stalker Dread"]],[["ER Ward Breach","Clear emergency room intake area.","k",48],["ICU Sweep","Rescue surviving medical staff trapped in intensive care.","c",4],["Vaccine Extraction","Retrieve experimental antiviral serums from lab freezers.","c",4],["Pharmacy Escort","Protect supply runners securing medical drugs.","s",67],["Surgical Suite Defense","Defend operating rooms during critical triage.","s",70],["Morgue Clearance","Clear resurrected infected trapped in basement morgue.","k",63],["Roof Dropzone","Hold hospital helipad for medical evac chopper.","s",76],["Quarantine Zone Clear","Burn out bio-contaminated wards.","k",69],["Ambulance Bay Push","Escort ambulance convoy out of hospital gates.","s",82],["Hospital Overlord","Defeat Chapter Boss: Infected Patient Zero.","b",1,"Infected Patient Zero"]],[["Bomb Rigging","Driving Scene. Drive explosive-rigged truck into infected suburban cluster.","s",56],["Barricade Ramming","Driving Scene. Smash through infected barricades while firing shotguns.","s",56],["Suburban Chaos","Driving Scene. Navigate winding suburban cul-de-sacs clearing yard swarms.","s",56],["Convoy Shield","Vehicle Combat. Cover support vehicles from side-door vehicle mounting.","s",56],["Bridge Destruction","Vehicle Stop. Plant explosives on highway overpass to sever horde trail.","c",3],["Gas Station Detonation","Driving Scene. Fire at gas pumps to trigger giant explosions behind vehicle.","s",56],["Off-Road Rush","Driving Scene. Drive through dirt tracks and fields dodging giant mutations.","s",56],["Tunnel Detonation","Driving Scene. Collapse tunnel behind vehicle using timer explosives.","s",56],["Industrial Ram","Driving Scene. Drive directly into core nest entry gates.","s",56],["The Big Bang","Detonate bomb truck at hive center; eliminate Chapter Boss: The Hive Queen.","b",1,"The Hive Queen"]],[["Forest Infiltration","Move through dense forest without alerting wild runner packs.","k",52],["Camp Clearance","Neutralize infected survivor camps silently.","k",55],["Ranger Tower","Secure lookout towers to map forest terrain.","c",5],["Night Vision Hunt","Track mutated alpha beasts using night vision.","k",61],["Swamp Crossing","Wade through thick swamps infested with underwater stalkers.","k",64],["Ruined Outpost","Secure abandoned military research tents.","c",5],["Silent Takedowns","Eliminate 20 heavy targets using silenced weapons only.","k",20],["Ravine Sprint","Pass through narrow ravine chokepoints.","k",73],["Log Cabin Defense","Hold fortified cabin against midnight attack.","s",84],["Forest Stalker Boss","Defeat Chapter Boss: Mutated Forest Wendigo.","b",1,"Mutated Forest Wendigo"]],[["Skyscraper Entrance","Spearhead assault into corporate headquarters.","k",54],["Floor-by-Floor Sweep","Clear floors 1 through 10 of infected office workers.","k",10],["Atrium Warzone","Battle through multi-tier interior balconies.","k",60],["Server Farm Raid","Secure corporate master servers.","c",5],["Skybridge Push","Assault cross-building skybridge against heavy fire.","k",66],["Executive Floor","Secure high-level executive suites.","c",5],["Elevator Shaft Combat","Fight off crawlers while riding glass elevators.","k",72],["Roof Breach","Blast open rooftop access doors.","c",5],["Helipad Assault","Reclaim rooftop helipad from flying variants.","c",5],["Corporate Boss","Defeat Chapter Boss: Executive Mutation.","b",1,"Executive Mutation"]],[["Crane Nest","Climb shipping container cranes to establish sniper perch.","k",56],["Docks Overwatch","Protect assault team clearing shipping docks below.","s",65],["Container Maze","Snipe infected moving through metal shipping container lanes.","k",62],["Storm Sniper","Eliminate targets through torrential rain and heavy wind.","k",65],["Ship Deck Clearance","Provide long-range fire onto cargo ship decks.","k",68],["Spotter Duty","Mark high-priority targets for heavy mortar strikes.","c",5],["Pier Defense","Hold harbor pier landing against water-emerging hordes.","s",80],["Warehouse Roof","Relocate to warehouse roof to cover extraction boat.","c",5],["Lighthouse Siege","Defend lighthouse base against heavy swarm waves.","s",86],["Harbour Titan","Defeat Chapter Boss: Kraken Mutated Beast.","b",1,"Kraken Mutated Beast"]],[["Fortress Gates","Retake main gates of army headquarters.","c",5],["Tactical Push","Lead multi-squad tactical maneuvers through parade grounds.","k",61],["Barracks Clear","Sweep barracks facilities for trapped soldiers.","k",64],["Command Bunker","Infiltrate war room command centers.","c",5],["Motor Pool Reclamation","Secure tanks and heavy armored transport.","c",5],["Communications Array","Re-establish satellite uplinks across the nation.","c",5],["Armory Holdout","Protect master armory from massive breaching horde.","s",81],["Officers Quarter","Clear infected high-ranking military commanders.","k",79],["Airfield Reclamation","Take back base airfield for final assault loading.","c",5],["Fortress Overlord","Defeat Chapter Boss: General Swarm.","b",1,"General Swarm"]],[["Capitol Perch","Position on Capitol dome roof.","c",5],["Avenue Sweep","Clear 1,000 meters of open city avenues.","k",63],["Elite Hunter","Hunt down 10 specialized controller-type infected.","k",10],["Plaza Overwatch","Cover ground team planting bio-bombs in central plaza.","s",73],["Rooftop Duel","Engage in sniper duel against spitters and mutated shooters.","k",72],["Monument Holdout","Cover team retreating to national monument base.","s",79],["Armor Piercing","Use AS50 heavy rounds to breach heavy tank infected.","k",78],["Smoke Clearance","Target infected through battlefield smoke screens.","k",81],["Final Overwatch","Secure the approach to Patient Zero hive lair.","c",5],["Capitol Titan","Defeat Chapter Boss: The Mind Controller.","b",1,"The Mind Controller"]],[["Convoy Escort","Driving Scene. Lead 5-vehicle cure payload convoy down mega-highway.","s",62],["Side-by-Side Combat","Driving Scene. Ram infected vehicles off bridge while shooting USAS-12 out window.","s",62],["Blockade Smash","Driving Scene. Use heavy vehicle ram to smash through 20-car blockades.","s",62],["Airborne Mutants","Vehicle Combat. Shoot flying mutations attacking payload truck roof.","s",62],["Bridge Breakdown","Vehicle Stop. Fix lead convoy vehicle axle while under intense attack.","s",62],["Speed Trap","Driving Scene. Maintain 80+ MPH speed to outrun giant underground worm unit.","s",62],["Fire Highway","Driving Scene. Drive through burning chemical spills on highway deck.","s",62],["Final Ramp","Driving Scene. Jump broken bridge span at top speed.","s",62],["Hive Entrance Storm","Driving Scene. Drive convoy straight into Hive Core gates.","s",62],["Highway Extinction","Crush and shoot Chapter Boss: The Colossal Highway Leviathan.","b",1,"The Colossal Highway Leviathan"]],[["Hive Exterior","Push through thick bio-organic outer walls.","k",64],["Shield Wall","Use Riot Shield to advance down narrow bio-organic corridors.","k",67],["Incubation Chamber","Destroy hundreds of unhatched zombie egg pods.","k",70],["Organic Tunnels","Blast through pulsating organic doors using heavy suppressive fire.","k",73],["Spore Cloud Clearance","Advance through poisonous bio-spore clouds.","k",76],["Central Artery","Fight up giant blood-artery structures.","k",79],["Guard Defense","Eliminate royal elite guards protecting the core inner chamber.","k",82],["Cure Payload Guard","Hold position while engineers set up antiviral bomb.","s",87],["Core Breach","Blast open final chamber doors to Patient Zero.","c",5],["Core Guardian","Defeat Chapter Boss: The Hive Dreadnought.","b",1,"The Hive Dreadnought"]],[["The Final Ground","Enter the ultimate epicenter of the Neon Swarm virus.","c",5],["All-Out War","Fight alongside all 18 Operators deployed across the arena.","k",69],["Antiviral Uplink","Defend upload dish for 3 minutes while cure transmits nationwide.","s",180],["Phase 1 Mutants","Destroy first wave of super-mutated Alpha elites.","k",75],["Core Power Drain","Destroy 4 bio-reactors supplying Patient Zero with shield power.","c",4],["The Ultimate Swarm","Survive 500+ endless swarm units entering the chamber.","k",120],["Heavy Arsenal","Switch to Barrett .50 cal to target exposed core weak points.","k",84],["Final Stand","Hold the center console with sidearm Colt M1911 after primary ammo depletes.","s",88],["The Purge Signal","Trigger the global antiviral pulse.","c",5],["Extinction","FINAL BOSS. Eliminate Patient Zero Prime Core to eradicate the Neon Swarm forever.","b",1,"Patient Zero Prime Core"]]];

/* ---- CHAPTER BOSSES: body = brute | beast | flyer | core, power = their special attack ---- */
var BOSSES={
 'Alpha Glitch Mutant':{body:'brute',c:'#4dffb8',power:'blink'},
 'The Brawler Juggernaut':{body:'brute',c:'#8a8f99',power:'slam'},
 'Stalker Phantom':{body:'beast',c:'#6d6a80',power:'blink'},
 'Mutated Leviathan Fly':{body:'flyer',c:'#7be04f',power:'spit'},
 'The Highway Behemoth':{body:'brute',c:'#a8442a',power:'charge'},
 'Pyro Mutant':{body:'brute',c:'#ff7a3d',power:'fire'},
 'Cryo Juggernaut':{body:'brute',c:'#8fe8ff',power:'ice'},
 'Goliath Titan':{body:'brute',c:'#6a6a5a',power:'slam'},
 'The Apex Abomination':{body:'beast',c:'#b05aa0',power:'spit'},
 'Mutated Commandant':{body:'brute',c:'#4a5a3a',power:'summon'},
 'Cybernetic Hunter':{body:'beast',c:'#2bd4ff',power:'volt'},
 'Volt Fiend':{body:'flyer',c:'#ffe25a',power:'volt'},
 'Ironclad Berserker':{body:'brute',c:'#b5562d',power:'charge'},
 'Swarm Stalker Dread':{body:'beast',c:'#3a2a40',power:'summon'},
 'Infected Patient Zero':{body:'brute',c:'#e0e0d0',power:'spit'},
 'The Hive Queen':{body:'core',c:'#ff4dd8',power:'summon'},
 'Mutated Forest Wendigo':{body:'beast',c:'#8a7a5a',power:'blink'},
 'Executive Mutation':{body:'brute',c:'#2a2d36',power:'volt'},
 'Kraken Mutated Beast':{body:'core',c:'#2d6aa8',power:'spit'},
 'General Swarm':{body:'brute',c:'#3a4a32',power:'summon'},
 'The Mind Controller':{body:'core',c:'#9a5cff',power:'rage'},
 'The Colossal Highway Leviathan':{body:'beast',c:'#5a3a2a',power:'charge'},
 'The Hive Dreadnought':{body:'brute',c:'#6e2c4c',power:'slam'},
 'Patient Zero Prime Core':{body:'core',c:'#4dffb8',power:'all'}
};

/* =====================================================================
   STORY: "OPERATION LAST LIGHT"
   Speakers: an operator id, 'nova' (AJ's partner), 'hq' (Overwatch radio), 'doc' (Dr. Ilse Maren).
   ===================================================================== */
var SPEAKERS={hq:{name:'Overwatch',look:'radio'},doc:{name:'Dr. Maren',look:{head:'doc',hc:'#9a8a7a',top:'#e8e8e8',vest:'#d8dde2',pants:'#3a4a55',boots:'#222',skin:'#e2b896',acc:'#6df0ff'}},nova:{name:'Nova'}};
var PROLOGUE=[
 'Port Halcyon. 2:13 AM.',
 'Helix Biotech promised a cure for everything.',
 'Then the lights in Sector Zero turned neon.',
 '300 nights later, the city belongs to the Horde.'
];
var STORY=[
 {i:[['hq','Raider, you are the only one who made it out of the cells. Lab B4 is crawling.'],['raider','Then I crawl faster. Where is the exit?'],['doc','This is Dr. Ilse Maren. Do not let them bite you. The Neon strain rewrites a person in minutes.']],
  o:[['raider','Surface. Never thought I would miss the rain.'],['hq','Get to the wall. The city is closing its gates.']]},
 {i:[['riot','Wall 4 is the last gate still standing.'],['hq','Hold it until the last civilian bus is through.'],['riot','Shield up. Nobody else gets left behind.']],
  o:[['riot','Gate sealed. Whatever is outside stays outside.'],['doc','Not everyone outside is lost. I am picking up a signal from downtown.']]},
 {i:[['ghost','The slums are dark. Good. So am I.'],['doc','The signal is a medical beacon. Someone in there has a heartbeat the virus cannot touch.'],['hq','Find it. Quietly. Wake the slums and we lose them both.']],
  o:[['ghost','Beacon traced. Penthouse, Helix Tower. The name on the tag reads AJ.']]},
 {i:[['hq','Target is AJ. Bitten twice. Still human.'],['vip','Took you long enough. I am not leaving without her.'],['nova','And I am not leaving without my rifle.'],['doc','His blood is fighting the Neon strain. He might be the cure. Bring them out alive.']],
  o:[['vip','The chopper is gone. What now?'],['drifter','Now you ride with me.']]},
 {i:[['drifter','Interstate 9. Two hundred miles of wrecks and teeth.'],['hq','The lab at Kestrel Refinery can study AJ\'s blood. Get him there.'],['drifter','Hold on to something.']],
  o:[['drifter','Behemoth is toast. Smell that? Gasoline and sunrise.']]},
 {i:[['desertfox','The refinery is overrun, but the generators still turn.'],['doc','I need that power for the centrifuge. Keep the horde off the tanks.']],
  o:[['desertfox','Pyro is down. The fire is ours now.'],['doc','AJ\'s antibodies are real, but too weak. I need the original strain. Arctic Outpost North froze a sample.']]},
 {i:[['frost','Minus forty. The infected slow down in the cold.'],['hq','So do you. Move.']],
  o:[['frost','Sample recovered. Patient Zero\'s blood, frozen solid.'],['doc','Patient Zero... Helix gave him a name. They knew from the start.']]},
 {i:[['tank','One bridge. One convoy. One very big gun.'],['hq','Hold the span until the lab convoy crosses.']],
  o:[['tank','The bridge held. The Titan did not.']]},
 {i:[['ghillie','Nest is set. Wind from the east.'],['hq','Squads are moving through the valley. You are their only eyes.']],
  o:[['ghillie','Valley is clear. The base is ours.']]},
 {i:[['vanguard','Helix built a bunker under the valley. The doors are sealed from the inside.'],['hq','Breach it. We need to know what they knew.']],
  o:[['vanguard','The Commandant\'s journal. Helix released Neon on purpose. A field test.'],['doc','Then the cure is also the proof.']]},
 {i:[['shade','Helix contractors still guard their research. Infected or not.'],['doc','Their servers hold the weapon blueprints. And Patient Zero\'s original vial.']],
  o:[['shade','Got the vial. And something worse. The hive has a core. Patient Zero is still alive inside it.']]},
 {i:[['engineer','The cure synthesizer needs the whole city grid.'],['hq','Then turn the lights back on, Engineer.']],
  o:[['engineer','Grid is live. Port Halcyon has power for the first time in 300 nights.']]},
 {i:[['brute','Containment pods need steel. The mill is still hot.'],['hq','The horde is drawn to the heat. Expect company.'],['brute','Good. I brought plenty of bullets.']],
  o:[['brute','Pods forged. The Berserker is scrap.']]},
 {i:[['sentinel','The airfield is the only way to fly the lab gear in.'],['hq','Cargo plane lands in five. Keep the runway clean.']],
  o:[['sentinel','The bird is on the ground. Gear is unloading.']]},
 {i:[['medic','Metro Hospital. If we make the cure anywhere, it is here.'],['doc','AJ\'s blood, the frozen strain and the vial. Mix them and pray.']],
  o:[['medic','The first dose works. The infected... they are just people again.'],['doc','We need enough for the whole city. That means killing the source.']]},
 {i:[['sapper','Suburban nest. The Queen is laying faster than we can shoot.'],['hq','Then do not shoot. Drive the bomb truck in.']],
  o:[['sapper','Boom. The Queen is gone. The nest is ash.']]},
 {i:[['phantom','The hive trail runs through the forest. Something big hunts there.'],['hq','Track it. Do not fight it until you have to.']],
  o:[['phantom','Wendigo down. The trail leads back downtown. To Helix Tower.']]},
 {i:[['striker_c','Helix Tower. The CEO never left the building.'],['doc','Victor Hale. He injected himself to evolve.']],
  o:[['striker_c','Hale is finished. His last words: the core is under the harbour.']]},
 {i:[['recon','Harbour docks. The rain is heavy. The targets are heavier.'],['hq','Cover the strike team. They need the docks to reach the hive tunnels.']],
  o:[['recon','The Kraken is sunk. The tunnels are open.']]},
 {i:[['warlord','Every operator, every gun, every vehicle. We take back Fort Ardent, and we take it tonight.']],
  o:[['warlord','Fort Ardent is ours. Load the cure payload.']]},
 {i:[['ghillie','Capitol plaza. Something is commanding the horde from here.'],['doc','A controller strain. Kill it and the horde loses its voice.']],
  o:[['ghillie','Mind Controller silenced. The horde is scattered. This is our window.']]},
 {i:[['drifter','Same truck. Bigger payload. Missed me?'],['vip','Just drive.']],
  o:[['drifter','Leviathan down. Hive gates ahead.']]},
 {i:[['tank','The hive breathes. I can hear it.'],['hq','Push to the core chamber. The engineers need a clear path for the antiviral bomb.']],
  o:[['tank','The Dreadnought is down. The core door is open.']]},
 {i:[['vip','It ends where it started. With me.'],['nova','With us.'],['doc','Patient Zero\'s core is shielded. Destroy the reactors, then hit the heart.']],
  o:[['vip','It is over.'],['doc','The purge signal is spreading. Every infected in Port Halcyon is waking up.'],['nova','Look. The sun.']]}
];
var EPILOGUE=['The first sunrise in 300 nights.','There is no curfew anymore.','Thank you for playing Pixel Horde.'];
