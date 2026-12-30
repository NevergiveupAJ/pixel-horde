/* =====================================================================
   PIXEL HORDE — GAMEPLAY
   ===================================================================== */
var T=0,t=0,state='home',RUN={mode:'endless'},P=null,S=null,CH=null,LO=[],cur=0;
var EN=[],BU=[],GM=[],PT=[],FT=[],HB=[],DEC=[],CORPSE=[],SHELL=[],TRC=[];
var GR=[],TUR=[],MIN=[],FLR=null,FIRE=[],AIRS=[],FXL=[],LGT=[],DRN=[],BLA={a:0},PEND=[],BRL=[];
var pickups=[],crates=[],acid=[],pools=[],boostT=0,msg=null,shake=0,HS=0;
var kills=0,lvl=1,xp=0,need=5,spawnT=1,herbs=0,combo=0,comboT=0,bestCombo=0,cscore=0,runCoins=0,CB=null,EVT=null,brlT=0,brlTg=null,FOGL=null;
var ba=0,ba2=Math.PI,face=1,walk=0,kick=0,mov=0,MVX=1,MVY=0,shootT=0,pulse=0,AIMT=null,AIM2=null;
var RL={t:0,T:.3,cd:0,dx:1,dy:0,v:130,sg:1,bash:0,hit:[],tr:[]},SKL={id:'frag',cd:0},CLK=0,OD=0,WALL=0,STORM=0,stA=0,stT=0,REG=0;
var WV={n:0,left:0,st:0,brk:0,cleared:0,phase:'break',boss:false,sg:0,bossKills:0},obj=null,objGot=0,bossOn=false,bossDown=false,bossRef=null;
var alarmOn=false,sneak=false,RS=0,RD={l:0,r:0},CR=42,PCAP=6,cxh=0,cyh=0,scp=null,NOISE={pistol:120,smg:170,rifle:260,heavy:360};
var ROLL_T=.3,ROLL_V=520,ROLL_CD=1.5,RANGE=620*WS,BSPD=170;
var HERB_ATTRACT=1,HERB_FLOAT=10,HERB_LIFE=20,HERB_FADE=5,HERB_HEAL=10;
var lastScore=0,best=0,overT=0,newBest=false,lastWin=false;

/* ---------------- save ---------------- */
var save={char:'vanguard',slots:['devgru','mp5','m1911'],unlocked:{},coins:0,hiWave:0,cleared:0,vol:.6,mini:1,up:{},rank:{},tok:0,seen:{},intro:0,shake:1};
try{var _sv=JSON.parse(localStorage.getItem('pixelhorde2_save')||'null');if(_sv)for(var _k2 in _sv)save[_k2]=_sv[_k2];best=+localStorage.getItem('pixelhorde2_best')||0}catch(e){}
function persist(){try{localStorage.setItem('pixelhorde2_save',JSON.stringify(save))}catch(e){}}
function charById(id){for(var i=0;i<CHARS.length;i++)if(CHARS[i].id===id)return CHARS[i];return CHARS[0]}
function wById(id){for(var i=0;i<WEAPONS.length;i++)if(WEAPONS[i].id===id)return WEAPONS[i];return null}
function isLocked(c){return !!c.locked&&!save.unlocked[c.id]}
function skillOf(c){var s=(c&&c.skill)||(c&&CSK[c.id])||'frag';return SK[s]?s:'frag'}
function upLv(id){return(save.up&&save.up[id])||0}
function upCost(it){return Math.round(it.c*PRICE[Math.min(it.use?0:upLv(it.id),PRICE.length-1)])}
function rankOf(id){return Math.max(1,Math.min(5,(save.rank&&save.rank[id])||1))}
function skPow(){return 1+.15*(rankOf(CH.id)-1)}
function runEarn(base){return Math.round((base+runCoins+Math.floor(bestCombo/10))*(1+.1*upLv('coin')))}
if(isLocked(charById(save.char)))save.char=CHARS[0].id;
save.slots=[0,1,2].map(function(i){var id=save.slots[i];return wById(id)?id:null});

/* ---------------- sound ---------------- */
var AC=null,NZB=null,SFXL={};
function audioOn(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended'){var p=AC.resume();if(p&&p.catch)p.catch(function(){})}}catch(e){}}
function sfx(k){
  var v=save.vol==null?.6:save.vol;if(v<=0||!AC)return;
  var now=performance.now(),gp={shot:45,kill:40,boom:70,pop:90,zap:90,saw:120,coin:60,hurt:80,hit:40,slash:60,step:200,groan:900}[k];
  if(gp){if(SFXL[k]&&now-SFXL[k]<gp)return;SFXL[k]=now}
  try{
    var t0=AC.currentTime,out=AC.destination;
    var N={boom:[.6,900,90,.55],pop:[.16,1800,300,.14],roll:[.22,2600,600,.12],hit:[.05,3000,1500,.06],slash:[.12,5000,1200,.1],kill:[.14,1200,200,.09]}[k];
    if(N){if(!NZB){var n=AC.sampleRate*.7|0;NZB=AC.createBuffer(1,n,AC.sampleRate);var dd=NZB.getChannelData(0);for(var i=0;i<n;i++)dd[i]=Math.random()*2-1}
      var s=AC.createBufferSource(),f=AC.createBiquadFilter(),gg=AC.createGain();s.buffer=NZB;f.type='lowpass';f.frequency.setValueAtTime(N[1],t0);f.frequency.exponentialRampToValueAtTime(N[2],t0+N[0]);
      gg.gain.setValueAtTime(N[3]*v,t0);gg.gain.exponentialRampToValueAtTime(.001,t0+N[0]);s.connect(f);f.connect(gg);gg.connect(out);s.start(t0);s.stop(t0+N[0]);if(k!=='boom'&&k!=='kill')return}
    var Pp={shot:[240,.06,'square',.05],kill:[150,.12,'sawtooth',.05],herb:[700,.12,'sine',.09,1300],hurt:[100,.2,'sawtooth',.1],spit:[330,.16,'triangle',.05],crate:[520,.3,'sine',.1],wave:[160,.45,'sawtooth',.06],
      boom:[90,.5,'sine',.25,35],skill:[420,.25,'triangle',.08,900],lvl:[520,.35,'sine',.09,1040],combo:[660,.3,'square',.05,1320],zap:[1400,.12,'sawtooth',.04,500],freeze:[1100,.4,'sine',.07,500],coin:[1250,.12,'square',.05,1900],
      heal:[480,.45,'sine',.08,960],snipe:[200,.2,'sawtooth',.09],scream:[760,.55,'sawtooth',.045,280],saw:[900,.08,'square',.025,600],jet:[300,.8,'sawtooth',.04,80],tap:[660,.05,'square',.035,660],
      groan:[95,.7,'sawtooth',.02,70],roar:[90,.7,'sawtooth',.12,45],reload:[1800,.05,'square',.03,900],click:[2400,.03,'square',.03,2000],type:[900,.02,'square',.015,900],slash:[1600,.08,'triangle',.04,400]}[k];
    if(!Pp)return;
    var o=AC.createOscillator(),g2=AC.createGain();o.type=Pp[2];o.frequency.setValueAtTime(Pp[0],t0);o.frequency.exponentialRampToValueAtTime(Pp[4]||Pp[0]*.5,t0+Pp[1]);
    g2.gain.setValueAtTime(Pp[3]*v,t0);g2.gain.exponentialRampToValueAtTime(.001,t0+Pp[1]);o.connect(g2);g2.connect(out);o.start(t0);o.stop(t0+Pp[1]);
  }catch(e){}
}
function buzz(ms){try{var H=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;if(H){var pr=H.impact({style:ms>60?'HEAVY':ms>25?'MEDIUM':'LIGHT'});if(pr&&pr.catch)pr.catch(function(){});return}if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

/* ---------------- campaign info ---------------- */
function chInfo(n){var d=CH_DATA[n-1];return{n:n,title:d[0],op:d[1],ld:d[2].split(','),env:d[3],veh:n==5||n==16||n==22}}
function lvMode(ch,lv){if(lv===10)return '';var o=LV[ch-1][lv-1][1];if((ch===5||ch===16||ch===22)&&/^(Intense )?Driving Scene|^Vehicle Combat/.test(o))return 'drive';if(ch===9||ch===19||ch===21)return 'sniper';if(STEALTH[ch]&&STEALTH[ch].indexOf(lv)>=0)return 'stealth';return ''}
function adjGoal(ch,lv,G){var m=lvMode(ch,lv),o=LV[ch-1][lv-1][1];
  if(m==='drive'&&G.t==='collect'){G.t='survive';G.n=45}
  if(m==='sniper'){if(G.t==='collect'){G.t='kill';G.n=12+ch}if(G.t==='kill')G.n=Math.min(G.n,20+Math.floor(ch/2))}
  if(m==='stealth'){if(G.t==='kill'&&/^(Stealthily|Neutralize|Eliminate|Track|Hunt)/.test(o))G.n=Math.min(G.n,10+Math.floor(ch/3));else if(G.t!=='collect'){G.t='collect';G.n=3+Math.floor(ch/8)}}
  return G}
function lvInfo(ch,lv){var r=LV[ch-1][lv-1];return{title:r[0],obj:r[1],goal:adjGoal(ch,lv,{t:({k:'kill',s:'survive',c:'collect',b:'boss'})[r[2]],n:r[3],boss:r[4]})}}
function goalDesc(gl){return gl.t==='kill'?'Eliminate '+gl.n+' infected':gl.t==='survive'?'Survive '+gl.n+' seconds':gl.t==='collect'?'Secure '+gl.n+' objectives':'Defeat '+gl.boss}
function goalText(){var gl=RUN.goal;return gl.t==='kill'?'Kills '+kills+'/'+gl.n:gl.t==='survive'?'Survive '+Math.min(gl.n,Math.floor(t))+'/'+gl.n+'s':gl.t==='collect'?'Objectives '+objGot+'/'+gl.n:'Defeat '+(gl.boss||'the boss')}
function goalHUD(){var gl=RUN.goal;return gl.t==='kill'?'Kills '+kills+'/'+gl.n:gl.t==='survive'?'Survive '+Math.min(gl.n,Math.floor(t))+'/'+gl.n+'s':gl.t==='collect'?'Secure '+objGot+'/'+gl.n:bossDown?'Boss down':'Boss fight'}
function goalDone(){var gl=RUN.goal;return gl.t==='kill'?kills>=gl.n:gl.t==='survive'?t>=gl.n:gl.t==='collect'?objGot>=gl.n:bossDown}
function modeName(m){return m==='drive'?'Driving: steer the truck, ram zombies, dodge wrecks.':m==='sniper'?'Sniper overwatch: drag to aim, let go to fire.':m==='stealth'?'Stealth: stay unseen, take them out from behind. Gunfire makes noise.':'Standard'}
function et(){return t+(RUN.mode==='campaign'?RUN.ch*3+RUN.lv:0)}
function zScale(){return RUN.mode==='endless'?1+EW.hpPerWave*Math.max(0,WV.n-1):1+et()/150}
function themeFor(){if(RUN.mode!=='campaign')return RUN.theme||'city';var e=chInfo(RUN.ch).env.toLowerCase();
  if(/\b(arctic|snow|frozen|ice)\b/.test(e))return 'snow';if(/\b(desert|badlands?|refinery)\b/.test(e))return 'desert';if(/\b(hive|core)\b|patient zero/.test(e))return 'hive';
  if(/\b(lab|hospital|research|bunker|facility)\b/.test(e))return 'facility';if(/\b(forest|camp|mountain|valley|ridge)\b/.test(e))return 'forest';
  if(/\b(steel|mill|power|plant|bridge|docks?|harbou?r|airfield|military|fortress)\b/.test(e))return 'industrial';return 'city'}
function resFor(w,mags){return RUN.mode==='endless'&&w.cat!=='pistol'?w.ammo*mags:Infinity}
function dmgBoost(){return boostT>0?2:1}
function canRoll(){return !RUN.drive&&!RUN.sniper}

/* ---------------- start a run ---------------- */
function startRun(){
  CH=charById(RUN.char||save.char);
  LO=(RUN.slots||save.slots).map(wById).filter(Boolean).map(function(w){return{w:w,ammo:w.ammo,rl:0,res:resFor(w,4),rmax:resFor(w,6)}});
  if(!LO.length)LO=[{w:WEAPONS[0],ammo:WEAPONS[0].ammo,rl:0,res:Infinity,rmax:Infinity}];
  if(!LO.some(function(o){return o.res===Infinity}))LO[LO.length-1].res=LO[LO.length-1].rmax=Infinity;
  cur=0;ba=0;ba2=Math.PI;face=1;walk=0;kick=0;mov=0;pulse=0;AIMT=AIM2=null;
  P={x:0,y:0,hp:CH.health,mhp:CH.health,inv:0,cd:0,mel:0,melT:0,melA:0,hurtT:0,dead:0};
  S={rateMul:1,dmgMul:1,multi:1,speed:CH.speed,magnet:70,ups:{},crit:0,pierce:0,vamp:0,rico:0,frost:0,burn:0,boom:0,chain:0,drones:0,blades:0,revP:0,revT:0};
  EN=[];BU=[];GM=[];PT=[];FT=[];HB=[];DEC=[];CORPSE=[];SHELL=[];TRC=[];t=0;kills=0;lvl=1;xp=0;need=5;spawnT=1;shake=0;HS=0;herbs=0;msg=null;
  pickups=[];crates=[];acid=[];pools=[];boostT=0;obj=null;objGot=0;bossOn=false;bossDown=false;bossRef=null;
  var mo=RUN.mode==='campaign'?lvMode(RUN.ch,RUN.lv):'';RUN.drive=mo==='drive';RUN.sniper=mo==='sniper';RUN.stealth=mo==='stealth';
  var th=themeFor(),seed=RUN.mode==='campaign'?(RUN.ch*1000+RUN.lv*37+7):(Math.random()*1e9|0);
  MAP=RUN.drive?genDrive(th,seed):RUN.sniper?genField(th,seed):genCity(th,seed);
  BRL=MAP.obs.filter(function(o){return o.k==='barrel'&&o.ex});addClusters();
  P.x=MAP.spawn.x;P.y=MAP.spawn.y;FF=null;ffT=0;updFlow();CAM.x=P.x;CAM.y=P.y;
  setupMode();if(RUN.mode==='endless')setupWaves();plusStart();
  state='play';joyOff();UI.bossCard=null;WP=[];
}
function plusStart(){
  var rk=rankOf(CH.id);
  S.relSpd=1+.08*upLv('rel');S.skMul=1-.07*upLv('sk');S.rollMul=1;S.xpMul=1+.1*upLv('xp');S.rr=upLv('rr');
  S.dmgMul*=(1+.06*upLv('dmg'))*(1+.06*(rk-1));S.speed*=1+.04*upLv('spd');S.magnet*=1+.25*upLv('mag');
  P.mhp+=10*upLv('hp')+Math.round(P.mhp*.06*(rk-1));P.hp=P.mhp;if((save.tok||0)>0)S.revT=1;
  RL={t:0,T:ROLL_T,cd:0,dx:1,dy:0,v:ROLL_V,sg:1,bash:0,hit:[],tr:[]};MVX=1;MVY=0;
  var sid=skillOf(CH);if((RUN.drive&&(sid==='bash'||sid==='turret'||sid==='mine'))||(RUN.sniper&&sid==='bash'))sid='frag';SKL={id:sid,cd:0};
  CLK=0;OD=0;WALL=0;STORM=0;stA=0;stT=0;REG=0;GR=[];TUR=[];MIN=[];FLR=null;FIRE=[];AIRS=[];FXL=[];LGT=[];DRN=[];BLA={a:0};PEND=[];
  combo=0;comboT=0;bestCombo=0;cscore=0;runCoins=0;EVT=null;brlT=0;brlTg=null;CB=null;FOGL=null;RUN.weather=null;
  if(RUN.mode==='campaign'){var L=lvInfo(RUN.ch,RUN.lv),tx=L.title+' '+L.obj;
    if(!RUN.sniper&&!RUN.drive&&!RUN.stealth){
      if(/\bdust storms?\b|\bsandstorms?\b/i.test(tx))FOGL={c:'150,122,84',r0:30,r1:78,a:.88,puff:1};
      else if(/\b(fog|smoke)\b|spore clouds?/i.test(tx))FOGL={c:'118,130,148',r0:30,r1:78,a:.88,puff:1};
      else if(/\b(night|dark|midnight)\b/i.test(tx))FOGL={c:'5,7,12',r0:35,r1:82,a:.9}}
    if(/rain|storm|harbou?r/i.test(tx+chInfo(RUN.ch).env))RUN.weather='rain';
    else if(MAP.P.snow)RUN.weather='snow';else if(MAP.P.spore)RUN.weather='spore';else if(MAP.theme==='desert')RUN.weather='dust';
  }else if(MAP.P.snow)RUN.weather='snow';
  for(var i=0;i<upLv('start');i++)freePerk();
}
function addClusters(){
  var M=MAP;if(!M||M.kind==='drive')return;
  var n=M.kind==='field'?(/barrel/i.test(RUN.title||'')?16:7):RUN.mode==='endless'?20:12,tries=0,si=Math.floor(M.spawn.x/TS),sj=Math.floor(M.spawn.y/TS),OFF=[[.3,.34],[.7,.4],[.48,.72]];
  while(n>0&&tries++<900){var i=1+(Math.random()*(M.tw-2)|0),j=1+(Math.random()*(M.th-2)|0);
    if(M.kind==='field'){i=si-6+(Math.random()*12|0);j=M.th-26+(Math.random()*15|0)}
    var gq=M.gr[j*M.tw+i];if(Math.abs(i-si)<5&&Math.abs(j-sj)<5)continue;if(M.kind==='city'&&!(gq===2||gq===4||gq===5))continue;if(!tileFree(M,i,j))continue;
    var k=Math.random()<.45?3:2;for(var q=0;q<k;q++){var o=addBarrel(M,Math.random,(i+OFF[q][0])*TS,(j+OFF[q][1])*TS,true);BRL.push(o)}n--}
}
function setupMode(){
  RD={l:0,r:0};alarmOn=false;sneak=false;RS=0;scp=null;cxh=VW/2;cyh=VH*.3;
  if(RUN.mode!=='campaign')return;var G=RUN.goal;
  if(RUN.drive){RD={l:MAP.road.l,r:MAP.road.r};RS=(170+RUN.ch*3)*WS;P.mhp=P.hp=Math.round(CH.health*1.6);msg={t:'Steer, ram, dodge wrecks',l:2.2}}
  if(RUN.sniper)msg={t:'Drag to aim, let go to fire',l:2.4};
  if(RUN.stealth){CR=170*WS;PCAP=6+Math.floor(RUN.ch/6);RUN.pool=G.t==='kill'?G.n+2:PCAP;for(var i=0;i<PCAP&&RUN.pool>0;i++)addPatrol(true);msg={t:'Stay unseen. Strike from behind.',l:2.6}}
}

/* ---------------- zombies ---------------- */
function spawnZ(id,side){
  var Tz=ZT[id],g0=RUN.drive?driveSpot():spawnPoint(side),hm=1+EW.hpPerWave*(WV.n-1),sm=Math.min(EW.spdCap,1+EW.spdPerWave*(WV.n-1));
  if(RUN.mode!=='endless'){hm=1+et()/150;sm=Math.min(1.5,1+et()/400)}
  var e={k:Tz.k,zt:id,x:g0.x,y:g0.y,hp:Tz.hp*hm,sp:Tz.sp*sm,r:Tz.r,d:Tz.d,v:Tz.v,f:0,ar:Tz.armor||0,cd:1.2+Math.random()*1.5,lt:Math.random(),sd:Math.random()<.5?1:-1,face:1,an:Math.random()*4,at:0,acd:0};
  if(EVT==='blood')e.sp*=1.25;if(EVT==='swarm'&&id!=='boss')e.hp*=.55;if(EVT==='gold'&&id!=='boss'&&Math.random()<.15)e.gold=1;
  e.mx=e.hp;if(id==='boss'){e.boss='Super-mutant';e.ct=4;e.cs=0;e.bn='Super-mutant'}
  EN.push(e);return e;
}
function spawnCamp(){
  if(EN.length>90)return;
  var g0=RUN.drive?driveSpot():spawnPoint(RUN.sniper?0:null),x=g0.x,y=g0.y,r=Math.random(),id=null;
  var r2=Math.random();id=et()>70&&r2<.06?'bloater':et()>110&&r2<.12?'leaper':et()>160&&r2<.16?'screamer':et()>90&&r2<.2?'spitter':et()>50&&r2<.26?'crawler':null;
  if(!id){if(et()>40&&r<.18)id='juggernaut';else if(et()>18&&r<.42)id='runner';else id='walker'}
  var e=spawnZ(id);e.x=x;e.y=y;
  if(id==='walker'){e.hp=e.mx=(1+Math.floor(et()/50))*1;e.sp=Math.min(112,68+et()*.3)}
  if(id==='juggernaut'){e.hp=e.mx=6+Math.floor(et()/20)}
}
function addPatrol(first){var gq=first?freeNear(55,155):spawnPoint(),hp=RUN.ch>15?2:1;var e=spawnZ('walker');e.x=gq.x;e.y=gq.y;e.hx=gq.x;e.hy=gq.y;e.hp=e.mx=hp;e.sp=68;e.pt=1;e.ang=Math.random()*6.28;e.al=0;e.wt=0;RUN.pool--}
function alertE(e){if(e.hunt)return;e.hunt=true;e.al=1;e.sp=Math.max(e.sp,78);msg={t:'Spotted!',l:.8,c:'#ffd65a'};EN.forEach(function(o){if(o.pt&&!o.hunt&&Math.hypot(o.x-e.x,o.y-e.y)<130*WS)o.hunt=true})}
function noise(x,y,r){EN.forEach(function(e){if(e.pt&&!e.hunt&&Math.hypot(e.x-x,e.y-y)<r*WS)alertE(e)})}
function angd(a,b){var d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d}
function steer(e,dx,dy,d){
  if(e.sT>0){e.sT-=1/60;return e.sv}
  if(d<60*WS*3&&los(e.x,e.y,P.x,P.y))return[dx/d,dy/d];
  var f=flowDir(e);return f||[dx/d,dy/d];
}
function zMove(e,dx,dy,d,dt){
  var st=steer(e,dx,dy,d),ux=st[0],uy=st[1],s=e.sp*WS,vis=e.zt==='spitter'&&d<330*WS&&los(e.x,e.y,P.x,P.y);
  if(e.zt==='crawler'){e.lt+=dt;s*=(e.lt%1)<.45?2.2:.35}
  else if(vis){var ox=dx/d,oy=dy/d;
    if(d<140*WS){ux=ox;uy=oy;s=-s*.8}else if(d<210*WS){e.x+=-oy*e.sd*e.sp*WS*.5*dt;e.y+=ox*e.sd*e.sp*WS*.5*dt;s=0}
    e.cd-=dt;if(e.cd<=0){e.cd=2.4+Math.random()*.8;e.at=.35;acid.push({sx:e.x,sy:e.y,tx:P.x,ty:P.y,t:0,tt:Math.min(1.5,Math.max(.6,d/(200*WS)))});sfx('spit')}}
  else if(e.zt==='leaper'){e.cd-=dt;
    if(e.ls===1){s=0;e.lt2-=dt;if(e.lt2<=0){e.ls=2;e.lt2=.5;e.lsx=e.x;e.lsy=e.y;var ld=Math.min(1,mov)*S.speed*WS*.2;e.ltx=P.x+MVX*ld;e.lty=P.y+MVY*ld}}
    else if(e.ls===2){s=0;e.lt2-=dt;var k=Math.min(1,1-e.lt2/.5);e.x=e.lsx+(e.ltx-e.lsx)*k;e.y=e.lsy+(e.lty-e.lsy)*k;e.z=Math.sin(Math.PI*k)*12;
      if(e.lt2<=0){e.ls=0;e.z=0;e.cd=2.4+Math.random()*1.6;burst(e.x,e.y,'#9a8a70',6);if(Math.hypot(P.x-e.x,P.y-e.y)<(e.r+18)*WS&&P.inv<=0&&CLK<=0&&hurtP(e.d))P.inv=.6}}
    else if(e.cd<=0&&d>110*WS&&d<300*WS&&CLK<=0&&los(e.x,e.y,P.x,P.y)){e.ls=1;e.lt2=.45}}
  else if(e.zt==='screamer'){if(d<380*WS&&los(e.x,e.y,P.x,P.y)){var sx=dx/d,sy=dy/d;if(d<230*WS){ux=sx;uy=sy;s=-s*.75}else if(d<320*WS){e.x+=-sy*e.sd*e.sp*WS*.5*dt;e.y+=sx*e.sd*e.sp*WS*.5*dt;s=0}}
    e.cd-=dt;if(e.cd<=0&&d<560*WS){e.cd=6+Math.random()*2.5;scream(e)}}
  else if(e.boss){bossAI(e,dx,dy,d,dt);if(e.cs)s=0}
  e.x+=ux*s*dt;e.y+=uy*s*dt;if(Math.abs(ux)>.1)e.face=ux>0?1:-1;
}
/* chapter bosses get their own special attack on top of the wind-up charge */
function bossAI(e,dx,dy,d,dt){
  e.ct-=dt;
  if(e.cs===1){if((T*16|0)%2)e.f=.03;if(e.ct<=0){e.cs=2;e.ct=.7;e.cx=dx/d;e.cy=dy/d;sfx('roar');shake=Math.max(shake,.2)}}
  else if(e.cs===2){e.x+=e.cx*e.sp*WS*4.2*dt;e.y+=e.cy*e.sp*WS*4.2*dt;e.face=e.cx>0?1:-1;if(e.ct<=0){e.cs=0;e.ct=4+Math.random()*2}}
  else if(e.ct<=0&&d<420*WS){e.cs=1;e.ct=.8}
  var pw=e.pw||'charge';if(pw==='all')pw=['slam','spit','summon','volt','ice','fire'][(T/5|0)%6];
  e.pt2=(e.pt2||3)-dt;if(e.pt2>0||e.cs)return;e.pt2=3.2+Math.random()*1.5;
  if(pw==='slam'&&d<120*WS){FXL.push({k:'ring',x:e.x,y:e.y,r:150*WS,t:0,tt:.5,c:'#ffd84d'});shake=.4;sfx('boom');if(d<150*WS)hurtP(14)}
  else if(pw==='spit'){for(var i=-2;i<=2;i++){var a=Math.atan2(dy,dx)+i*.3;acid.push({sx:e.x,sy:e.y,tx:e.x+Math.cos(a)*d,ty:e.y+Math.sin(a)*d,t:0,tt:.9})}sfx('spit')}
  else if(pw==='summon'){for(var j=0;j<3+Math.min(4,RUN.ch/4|0);j++){var z=spawnZ('runner');z.x=e.x+(Math.random()-.5)*30;z.y=e.y+(Math.random()-.5)*30}msg={t:e.bn+' calls the horde!',l:1.3,c:'#ff4d6d'};sfx('scream')}
  else if(pw==='blink'){var gq=freeNear(30,60);burst(e.x,e.y,'#4dffb8',14);e.x=gq.x;e.y=gq.y;burst(e.x,e.y,'#4dffb8',14);sfx('zap')}
  else if(pw==='volt'){LGT.push({p:[[e.x,e.y],[(e.x+P.x)/2+(Math.random()-.5)*20,(e.y+P.y)/2],[P.x,P.y]],t:.25});sfx('zap');if(d<200*WS&&CLK<=0)hurtP(8)}
  else if(pw==='ice'){FXL.push({k:'ring',x:e.x,y:e.y,r:240*WS,t:0,tt:.5,c:'#9fe8ff'});sfx('freeze');if(d<240*WS){P.slow=2;hurtP(6)}}
  else if(pw==='fire'){FIRE.push({x:P.x,y:P.y,r:70*WS,t:4,dps:0,hurt:1});boom(P.x,P.y,50,0,{sh:.2,c:'#ff7a3d'});}
  else if(pw==='rage'){scream(e)}
}
function scream(e){FXL.push({k:'ring',x:e.x,y:e.y,r:290*WS,t:0,tt:.7,c:'#c08aff'});e.sc=.7;e.at=.5;sfx('scream');EN.forEach(function(o){if(o!==e&&!o.dead&&o.zt!=='screamer'&&(o.x-e.x)*(o.x-e.x)+(o.y-e.y)*(o.y-e.y)<84100*WS*WS)o.rage=4.5})}
function wanderZ(e,dt){e.wt=(e.wt||0)-dt;if(e.wt<=0||e.wa==null){e.wt=.8+Math.random()*1.4;e.wa=Math.random()*6.2832}e.x+=Math.cos(e.wa)*e.sp*WS*.35*dt;e.y+=Math.sin(e.wa)*e.sp*WS*.35*dt;e.face=Math.cos(e.wa)>0?1:-1}
function patrol(e,dx,dy,d,dt){
  e.wt-=dt;if(e.wt<=0){e.wt=2+Math.random()*3;e.ang=Math.random()*6.28}
  var ox=e.x,oy=e.y;e.x+=Math.cos(e.ang)*28*WS*dt;e.y+=Math.sin(e.ang)*28*WS*dt;pushOut(e,e.r*WS*.8);e.face=Math.cos(e.ang)>0?1:-1;
  if(Math.hypot(e.x-ox,e.y-oy)<28*WS*dt*.5)e.wt=Math.min(e.wt,.3);
  if(e.hx!=null&&Math.hypot(e.x-e.hx,e.y-e.hy)>280*WS)e.ang=Math.atan2(e.hy-e.y,e.hx-e.x);
  var rng2=CR*(sneak?.55:1),b=Math.atan2(dy,dx),behind=Math.abs(angd(b,e.ang))>1.7;
  if(d<26*WS*1.4&&behind){e.hp=0;e.td=1;P.melT=.28;P.melA=Math.atan2(-dy,-dx);msg={t:'Silent takedown',l:.8,c:'#4dffb8'};sfx('slash');return}
  if(d<40*WS&&!behind&&CLK<=0){alertE(e);return}
  var vis=CLK<=0&&d<rng2&&Math.abs(angd(b,e.ang))<.6&&los(e.x,e.y,P.x,P.y);
  e.al=Math.max(0,Math.min(1,e.al+(vis?dt*(1.5-d/rng2):-dt*.4)));if(e.al>=1)alertE(e);
}

/* ---------------- damage, explosions ---------------- */
function knock(e,kx,ky,f){e.kx=(e.kx||0)+kx*f*9*WS;e.ky=(e.ky||0)+ky*f*9*WS}
function boom(x,y,r,dmg,o){
  o=o||{};r*=WS;
  FXL.push({k:'boom',x:x,y:y,r:r,t:0,tt:.55,c:o.c||'#ffb347'});if(FXL.length>70)FXL.shift();
  shake=Math.max(shake,o.sh||.35);sfx('boom');buzz(25);
  for(var i=0;i<18;i++){var a=Math.random()*6.2832,s=15+Math.random()*60;PT.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.45+Math.random()*.3,m:.7,c:i%3?(o.c||'#ffb347'):'#fff1a8',gl:1,sz:Math.random()<.3?2:1})}
  for(var j=0;j<6;j++){var a2=Math.random()*6.2832;PT.push({x:x,y:y,vx:Math.cos(a2)*12,vy:Math.sin(a2)*12-6,l:1.2,m:1.2,c:'rgba(60,55,60,.8)',sz:3,smoke:1})}
  addDecal(x,y,r*.6,'#14100c',1);
  EN.forEach(function(e){if(e.dead)return;var dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d<r+e.r*WS){var f=1-.5*Math.min(1,d/r);e.hp-=dmg*f;e.f=.1;if(!e.boss&&d>.01)knock(e,dx/d,dy/d,70*f);if(o.fz)e.fz=Math.max(e.fz||0,o.fz)}});
  if(o.pl&&P){var dp=Math.hypot(P.x-x,P.y-y);if(dp<(o.pr?o.pr*WS:r*.8))hurtP(o.pl)}
  BRL.forEach(function(b){if(!b.dead&&!b.arm&&(b.x-x)*(b.x-x)+(b.y-y)*(b.y-y)<r*r*.8){b.arm=1;PEND.push({t:.12+Math.random()*.1,b:b})}});
  if(RUN.stealth)noise(x,y,420);
}
function blowBarrel(b){if(!b||b.dead)return;b.dead=1;b.arm=1;unnav(b);boom(b.x,b.y,125,9*zScale(),{pl:12,pr:80,sh:.55})}
function unnav(o){var i=Math.floor(o.x/TS),j=Math.floor(o.y/TS);if(i<0||j<0||i>=MAP.tw||j>=MAP.th)return;var c=j*MAP.tw+i,l=MAP.cells[c]||[];MAP.nv[c]=l.some(function(q){return !q.dead&&!q.dec})?1:0}
function miniBoom(x,y,e0,d){var r=(34+12*(S.boom-1))*WS,dd=d*.35*S.boom;EN.forEach(function(o){if(o===e0||o.dead)return;if((o.x-x)*(o.x-x)+(o.y-y)*(o.y-y)<(r+o.r*WS)*(r+o.r*WS)){o.hp-=dd;o.f=.06}});FXL.push({k:'mini',x:x,y:y,r:r,t:0,tt:.25});sfx('pop')}
function zap(e,dmg){var curz=e,hit=[e],pts=[[e.x,e.y]];for(var n=0;n<3;n++){var bz=null,bd=22500*WS*WS;EN.forEach(function(o){if(o.dead||hit.indexOf(o)>=0)return;var d2=(o.x-curz.x)*(o.x-curz.x)+(o.y-curz.y)*(o.y-curz.y);if(d2<bd){bd=d2;bz=o}});if(!bz)break;bz.hp-=dmg*.6;bz.f=.1;hit.push(bz);pts.push([bz.x,bz.y]);curz=bz}if(pts.length>1){LGT.push({p:pts,t:.16});sfx('zap')}}
function rico(b,e){var bz=null,bd=48400*WS*WS;EN.forEach(function(o){if(o===e||o.dead||b.h.indexOf(o)>=0)return;var d2=(o.x-e.x)*(o.x-e.x)+(o.y-e.y)*(o.y-e.y);if(d2<bd){bd=d2;bz=o}});if(!bz)return false;b.rc--;b.h.push(e);var a=Math.atan2(bz.y-e.y,bz.x-e.x);b.vx=Math.cos(a)*BSPD;b.vy=Math.sin(a)*BSPD;b.l=.5;b.x=e.x;b.y=e.y;return true}
function addDecal(x,y,r,c,k){var p=[],n=Math.max(4,Math.round(r*1.4));for(var i=0;i<n;i++){var a=Math.random()*6.2832,rr=Math.sqrt(Math.random())*r;p.push([Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.7),Math.random()<.35?2:1])}DEC.push({x:x,y:y,c:c,p:p,t:0,k:k||0});if(DEC.length>120)DEC.shift()}
function burst(x,y,c,n){for(var i=0;i<(n||10);i++){var a=Math.random()*6.28,s=12+Math.random()*40;PT.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.45,m:.45,c:c})}}
function mkB(x,y,a,w){return{x:x,y:y,vx:Math.cos(a)*BSPD,vy:Math.sin(a)*BSPD,l:(w.pellets?.45:1.1)*560*WS/BSPD,d:w.damage*S.dmgMul*dmgBoost()*(CLK>0?2:1),pr:(w.pierce||0)+(S.pierce||0),ap:w.cat==='heavy',h:[],rc:S.rico||0,big:w.gun==='sniper'}}
function bulHit(b,e){
  var dmg=b.d,cr=false;if(S.crit&&Math.random()<S.crit){dmg*=3;cr=true}
  var real=dmg*(e.ar&&!b.ap?e.ar:1);e.hp-=real;e.f=.08;var bl=Math.hypot(b.vx,b.vy)||1;if(!e.boss)knock(e,b.vx/bl,b.vy/bl,e.zt==='juggernaut'?3:9);
  if(FT.length<40)FT.push({x:e.x,y:e.y-14,t:0,s:cr?'CRIT':String(Math.max(1,Math.round(real*10))),c:cr?'#ffd84d':'#e8eaf0',sm:1});
  bleed(e,b.vx/bl,b.vy/bl,3);sfx('hit');
  if(S.frost)e.sl=1.6;if(S.burn){e.burn=2.5;e.bdps=Math.max(e.bdps||0,.4*b.d*S.burn)}if(S.boom)miniBoom(b.x,b.y,e,b.d);if(S.chain&&Math.random()<.16*S.chain)zap(e,b.d);
  if(b.pr>0){b.pr--;b.h.push(e)}else if(!(b.rc>0&&rico(b,e)))b.l=0;
}
function bleed(e,dx,dy,n){var c=ZBLD[e.k]||'#5c0f1c';for(var i=0;i<n;i++)PT.push({x:e.x,y:e.y-6,vx:dx*30+(Math.random()-.5)*30,vy:dy*30+(Math.random()-.5)*30-10,l:.35,m:.35,c:i%2?c:ZCOL[e.k]||c,grav:1})}
function hurtP(d,quiet){
  if(state!=='play'||!P||P.hp<=0)return false;if(RL.t>0)return false;if(WALL>0)d*=.25;
  P.hp-=d;P.hurtT=.2;if(!quiet){shake=Math.max(shake,.25);sfx('hurt');buzz(35);for(var i=0;i<5;i++)PT.push({x:P.x,y:P.y-8,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*50-10,l:.4,m:.4,c:'#d8323c',grav:1})}
  if(P.hp<=0){
    if(S.revP>0||S.revT>0){if(S.revP>0)S.revP--;else{S.revT=0;save.tok=Math.max(0,(save.tok||0)-1);persist()}
      P.hp=Math.round(P.mhp*.5);P.inv=2.2;HS=.25;boom(P.x,P.y,170,6*zScale(),{sh:.6,c:'#9ff7ff'});msg={t:'Second wind',s:'Back on your feet!',l:2,big:1,c:'#4dffb8'};sfx('heal');return true}
    P.hp=0;playerDown();
  }
  return true;
}
function comboMul(){return combo>=100?4:combo>=50?3:combo>=25?2:combo>=10?1.5:1}
function onKill(e){
  combo++;comboT=COMBO_T;if(combo>bestCombo)bestCombo=combo;cscore+=Math.round((e.boss?100:10)*comboMul());
  if(MILE[combo]){CB={s:MILE[combo],t:2.2};cscore+=combo*5;sfx('combo');HS=.12;if(combo>=25&&SKL.cd>0)SKL.cd*=.5}
  if(S.vamp&&P.hp>0)P.hp=Math.min(P.mhp,P.hp+S.vamp);
  addDecal(e.x,e.y,e.r*WS*1.3,ZBLD[e.k]||'#5c0f1c',0);
  if(e.zt==='bloater')boom(e.x,e.y,95,4*zScale(),{pl:16,pr:90,c:'#b8f55a',sh:.4});
  if(e.gold){runCoins+=3;FT.push({x:e.x,y:e.y-10,t:0,s:'+3 coins',c:'#ffd84d'});sfx('coin')}
  if(e.boss){HS=.6;shake=.7;buzz(120)}
  CORPSE.push({e:e,t:0,face:e.face,boss:!!e.boss});if(CORPSE.length>40)CORPSE.shift();
  for(var i=0;i<(e.boss?40:8);i++){var a=Math.random()*6.28,s=10+Math.random()*50;PT.push({x:e.x,y:e.y-6,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,l:.6,m:.6,c:i%3?ZBLD[e.k]:ZCOL[e.k],grav:1,sz:Math.random()<.3?2:1})}
}
function dropHerbs(e){sfx('kill');var n=e.boss?6:e.k===2?3:(Math.random()<.35?2:1);for(var i=0;i<n;i++)HB.push({x:e.x+(Math.random()-.5)*5,y:e.y+(Math.random()-.5)*3,t:0,vy:14+Math.random()*6,sw:Math.random()*6.28,a:Math.random()*6.28,s:1})}

/* ---------------- dodge roll, melee, skills ---------------- */
function doRoll(){
  if(state!=='play'||!canRoll()||RL.t>0||RL.cd>0)return;var dx=MVX,dy=MVY;
  if(mov<=.1){var c=null,cd=67600*WS*WS;EN.forEach(function(e){var d2=(e.x-P.x)*(e.x-P.x)+(e.y-P.y)*(e.y-P.y);if(d2<cd){cd=d2;c=e}});if(c){var l=Math.sqrt(cd)||1;dx=(P.x-c.x)/l;dy=(P.y-c.y)/l}else{dx=Math.cos(ba);dy=Math.sin(ba)}}
  RL.t=RL.T=ROLL_T;RL.v=ROLL_V;RL.dx=dx;RL.dy=dy;RL.bash=0;RL.cd=ROLL_CD*S.rollMul;RL.sg=dx>=0?1:-1;sfx('roll');burst(P.x,P.y,'#c9c2b0',6);
}
function rollMove(dt){if(RL.t<=0)return false;var st=Math.min(dt,RL.t);for(var i=0;i<2;i++){P.x+=RL.dx*RL.v*WS*st/2;P.y+=RL.dy*RL.v*WS*st/2;pushOut(P,3)}RL.t-=dt;RL.tr.push({x:P.x,y:P.y,t:.25});if(RL.bash)bashHits();if(RL.t<=0){RL.t=0;RL.bash=0}return true}
function bashHits(){var zs=zScale(),pw=RL.pw||1;EN.forEach(function(e){if(e.dead||RL.hit.indexOf(e)>=0)return;var dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d<(e.r+26)*WS){RL.hit.push(e);e.hp-=3*zs*pw;e.f=.12;if(!e.boss){knock(e,dx/d,dy/d,110);e.fz=Math.max(e.fz||0,.9);e.stn=1;if(e.ls){e.ls=0;e.z=0}}shake=Math.max(shake,.2);burst(e.x,e.y,'#ffd84d',5)}})}
/* close-range knife slash: fires by itself when a zombie gets in your face */
function melee(e){
  var a=Math.atan2(e.y-P.y,e.x-P.x);P.melT=.28;P.melA=a;P.mel=.55;sfx('slash');
  EN.forEach(function(o){if(o.dead)return;var dx=o.x-P.x,dy=o.y-P.y,d=Math.hypot(dx,dy)||1;if(d<(o.r+38)*WS&&Math.abs(angd(Math.atan2(dy,dx),a))<1.3){var dm=1.4*S.dmgMul*Math.max(1,zScale()*.6);o.hp-=dm;o.f=.1;if(!o.boss)knock(o,dx/d,dy/d,60);bleed(o,dx/d,dy/d,5);FT.push({x:o.x,y:o.y-14,t:0,s:String(Math.round(dm*10)),c:'#ffb3c4',sm:1})}});
}
function skCD(){return SK[SKL.id].cd*S.skMul}
function bestCluster(){var bz=null,bn=0,bd=1e9;EN.forEach(function(e){var d=Math.hypot(e.x-P.x,e.y-P.y);if(d>560*WS||(e.pt&&!e.hunt)||!los(P.x,P.y,e.x,e.y))return;var n=0;EN.forEach(function(o){if((o.x-e.x)*(o.x-e.x)+(o.y-e.y)*(o.y-e.y)<12100*WS*WS)n++});if(n>bn||(n===bn&&d<bd)){bn=n;bd=d;bz=e}});
  if(bz)return{x:bz.x,y:bz.y};var gq={x:P.x+Math.cos(ba)*60,y:P.y+Math.sin(ba)*60};pushOut(gq,3);return gq}
function lobTo(c,k){GR.push({sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,tt:Math.max(.4,Math.min(.9,Math.hypot(c.x-P.x,c.y-P.y)/(480*WS))),k:k})}
function land(gq){var pw=skPow(),zs=zScale();if(gq.k==='frag')boom(gq.tx,gq.ty,115,10*zs*pw,{sh:.5});else if(gq.k==='flare'){FLR={x:gq.tx,y:gq.ty,t:6*pw,on:1};sfx('skill')}else{FIRE.push({x:gq.tx,y:gq.ty,r:95*WS,t:5*pw,dps:2.2*zs*pw});boom(gq.tx,gq.ty,70,2*zs,{sh:.25,c:'#ff7a3d'})}}
var SKF={
 frag:function(){lobTo(bestCluster(),'frag')},fire:function(){lobTo(bestCluster(),'fire')},flare:function(){lobTo(bestCluster(),'flare')},
 air:function(pw,zs){var dx=Math.cos(ba),dy=Math.sin(ba);for(var i=0;i<6;i++)AIRS.push({x:P.x+dx*(150+i*92)*WS,y:P.y+dy*(150+i*92)*WS,t:.75+i*.14,r:110,dmg:9*zs*pw});sfx('jet');FXL.push({k:'jet',x:P.x,y:P.y,a:ba,t:0,tt:1.4})},
 turret:function(pw){var gq={x:P.x+Math.cos(ba)*9,y:P.y+Math.sin(ba)*9};pushOut(gq,3);TUR.push({x:gq.x,y:gq.y,t:10*pw,tt:10*pw,cd:.3,a:ba});if(TUR.length>2)TUR.shift()},
 heal:function(pw){P.hp=Math.min(P.mhp,P.hp+P.mhp*.45*pw);REG=4;pulse=1;sfx('heal');for(var i=0;i<12;i++)PT.push({x:P.x+(Math.random()-.5)*8,y:P.y-6+(Math.random()-.5)*5,vx:(Math.random()-.5)*10,vy:-10-Math.random()*15,l:.8,m:.8,c:'#4dffb8',gl:1})},
 bash:function(pw){var dx=mov>.1?MVX:Math.cos(ba),dy=mov>.1?MVY:Math.sin(ba);RL.t=RL.T=.34;RL.v=640;RL.dx=dx;RL.dy=dy;RL.bash=1;RL.hit=[];RL.pw=pw;RL.sg=dx>=0?1:-1},
 wall:function(pw){WALL=6*pw},
 cryo:function(pw,zs){var R=270*WS*Math.sqrt(pw);EN.forEach(function(e){if(Math.hypot(e.x-P.x,e.y-P.y)<R+e.r*WS){e.fz=Math.max(e.fz||0,(e.boss?1.2:3)*pw);e.stn=0;if(e.ls){e.ls=0;e.z=0}e.hp-=zs;e.f=.1}});FXL.push({k:'ring',x:P.x,y:P.y,r:R,t:0,tt:.5,c:'#9fe8ff'});sfx('freeze');for(var i=0;i<18;i++){var a=Math.random()*6.2832,s=20+Math.random()*50;PT.push({x:P.x,y:P.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.6,m:.6,c:'#dff6ff',gl:1})}},
 cloak:function(pw){CLK=5*pw},od:function(pw){OD=6*pw;LO.forEach(function(o){if(o.rl>0)o.rl=.001})},
 eye:function(pw,zs){var L=[];EN.forEach(function(e){var d=Math.hypot(e.x-P.x,e.y-P.y);if(d<RANGE*1.2&&(!RUN.stealth||alarmOn||e.hunt||!e.pt)&&los(P.x,P.y,e.x,e.y))L.push([d,e])});L.sort(function(a,b){return a[0]-b[0]});L.slice(0,5+rankOf(CH.id)).forEach(function(q){var e=q[1];e.hp-=7*zs*pw;e.f=.12;TRC.push({x0:P.x,y0:P.y,x1:e.x,y1:e.y,t:.18})});sfx('snipe')},
 mine:function(pw){for(var i=0;i<3;i++){var a=ba+Math.PI+(i-1)*1.2,gq={x:P.x+Math.cos(a)*16,y:P.y+Math.sin(a)*16};pushOut(gq,3);MIN.push({x:gq.x,y:gq.y,arm:.6,t:40,pw:pw})}while(MIN.length>9)MIN.shift()},
 storm:function(pw){STORM=3*pw;stT=0;if(RUN.stealth)noise(P.x,P.y,320)}
};
function useSkill(){if(state!=='play'||SKL.cd>0)return;SKF[SKL.id](skPow(),zScale());SKL.cd=skCD();sfx('skill');FT.push({x:P.x,y:P.y-20,t:0,s:SK[SKL.id].n,c:'#ffc24b'})}

/* ---------------- perks ---------------- */
var RCOL=['#4dd8ff','#b36bff','#ffc24b'],RNAME=['','Rare','Epic'],choices=[];
function perkPool(){return UP.filter(function(u){return(!u.mx||(S.ups[u.n]||0)<u.mx)&&(!u.ok||u.ok())})}
function perkPick(u){return{n:u.n,d:u.d,i:u.i,r:u.r,tag:u.mx?((S.ups[u.n]||0)+1)+'/'+u.mx:'',f:function(){S.ups[u.n]=(S.ups[u.n]||0)+1;u.f()}}}
function rollChoices(){var pool=perkPool(),c=[],ep=Math.min(.2,.08+lvl*.006);while(c.length<3&&pool.length){var r=Math.random(),want=r<ep?2:r<ep+.3?1:0,cand=pool.filter(function(u){return u.r===want});if(!cand.length)cand=pool;var u=cand[Math.random()*cand.length|0];pool.splice(pool.indexOf(u),1);c.push(perkPick(u))}return c}
function freePerk(){var c=perkPool().filter(function(u){return u.r===1});if(!c.length)return;var u=c[Math.random()*c.length|0];perkPick(u).f();FT.push({x:P.x,y:P.y-30,t:0,s:'Head start: '+u.n,c:'#b36bff'})}
function levelUp(){var c=rollChoices();if(!c.length)return;if(c.length===1){c[0].f();FT.push({x:P.x,y:P.y-24,t:0,s:'Level '+lvl+': '+c[0].n,c:'#4dffb8'});return}choices=c;state='pick';UI.t=0;joyOff();sfx('lvl');buzz(20)}

/* ---------------- endless survival ---------------- */
function setupWaves(){EVT=null;WV={n:0,left:0,st:0,brk:2.5,cleared:0,phase:'break',boss:false,sg:0,bossKills:0};msg={t:'Get ready',s:'Wave 1 starts in a moment',l:2.2,big:1}}
function isBossWave(n){return n>=EW.bossFrom&&(n-EW.bossFrom)%EW.bossEvery===0}
function startWave(){
  WV.n++;WV.phase='fight';WV.left=EW.base+WV.n*EW.perWave;WV.st=.3;WV.boss=isBossWave(WV.n);WV.sg=4;save.hiWave=Math.max(save.hiWave||0,WV.n);
  var sub=WV.left+' zombies',intro=true;
  if(WV.n===6)sub='Runners and crawlers incoming';else if(WV.n===8)sub='Bloaters incoming. They explode!';else if(WV.n===10)sub='Leapers incoming. Roll when they jump!';else if(WV.n===11)sub='Acid spitters and armored juggernauts incoming';else if(WV.n===14)sub='Screamers incoming. They enrage the horde';else intro=false;
  EVT=null;if(!WV.boss&&!intro&&WV.n>=4&&Math.random()<.4){var ks=Object.keys(EVTS).filter(function(k){return k!==WV.le});EVT=ks[Math.random()*ks.length|0];WV.le=EVT}
  if(EVT==='swarm')WV.left=Math.round(WV.left*1.6);if(EVT)sub=EVTS[EVT].n+'. '+EVTS[EVT].s;
  if(WV.boss){var nb=1+Math.floor((WV.n-EW.bossFrom)/20);for(var i=0;i<nb;i++){var b=spawnZ('boss',0);b.bn=b.boss='Super-mutant';b.pw='charge'}sub='Boss wave. Super-mutant and horde surges'}
  msg={t:'Wave '+WV.n,s:sub,l:2.6,big:1,c:WV.boss?'#ff4d6d':EVT?EVTS[EVT].c:null};sfx('wave');
}
function pickZ(){var tot=0,k;for(k in ZT)if(ZT[k].from&&WV.n>=ZT[k].from)tot+=ZT[k].w;var r=Math.random()*tot;for(k in ZT)if(ZT[k].from&&WV.n>=ZT[k].from){r-=ZT[k].w;if(r<=0)return k}return 'walker'}
function surge(){var sd=Math.random()*4|0,n=Math.min(WV.left,8+Math.floor(WV.n/5));for(var i=0;i<n;i++)spawnZ(Math.random()<.5?'runner':'walker',sd);WV.left-=n;msg={t:'Horde surge!',l:1.3,c:'#ff4d6d'}}
function waveTick(dt){
  if(WV.phase==='break'){WV.brk-=dt;if(WV.brk<=0)startWave();return}
  if(WV.left>0){WV.st-=dt;if(WV.st<=0&&EN.length<EW.maxAlive){spawnZ(pickZ());WV.left--;WV.st=Math.max(.12,.8-WV.n*.03)*(EVT==='swarm'?.55:1)}if(WV.boss){WV.sg-=dt;if(WV.sg<=0){WV.sg=9;surge()}}}
  else if(EN.length===0){WV.cleared++;WV.phase='break';EVT=null;var cr=WV.n%EW.crateEvery===0;WV.brk=EW.breakTime+(cr?2:0);msg={t:'Wave '+WV.n+' cleared',s:cr?'Supply crate incoming':'+200 score',l:2.2,big:1,c:'#4dffb8'};if(cr)dropCrate()}
}
function endlessKill(e){if(e.boss){WV.bossKills++;addPickup('ammo',e.x-4,e.y);addPickup('med',e.x+4,e.y);msg={t:'Super-mutant down',s:'+500 score',l:2.2,big:1,c:'#ff9ab3'};return}var early=WV.n<=5,r=Math.random();if(r<(early?.10:.04))addPickup('ammo',e.x,e.y);else if(r<(early?.18:.065))addPickup('med',e.x,e.y)}
function addPickup(type,x,y){pickups.push({type:type,x:x,y:y,t:0})}
function ammoNeeded(){return LO.some(function(o){return o.res!==Infinity&&o.res<o.rmax})}
function giveAmmo(full){LO.forEach(function(o){if(o.res===Infinity)return;if(full){o.res=o.rmax;o.ammo=o.w.ammo;o.rl=0}else o.res=Math.min(o.rmax,o.res+o.w.ammo*2)})}
function outOfAmmo(){for(var i=1;i<=LO.length;i++){var j=(cur+i)%LO.length,o=LO[j];if(o.ammo>0||o.res>0){cur=j;P.cd=Math.max(P.cd,.2);msg={t:'Out of ammo',s:'Switched to '+o.w.name,l:1.4,c:'#ffc24b'};return}}}
function dropCrate(){var gq=freeNear(42,82);crates.push({x:gq.x,y:gq.y,t:0});sfx('crate')}
function openCrate(c){var opts=['ammo','boost','heal'].filter(function(o){return o==='boost'||(o==='heal'&&P.hp<P.mhp)||(o==='ammo'&&ammoNeeded())});var r=opts[Math.random()*opts.length|0];
  if(r==='ammo'){giveAmmo(true);msg={t:'Supply: ammo refilled',s:'Every weapon is full',l:2.2,big:1,c:'#ffc24b'}}else if(r==='heal'){P.hp=P.mhp;msg={t:'Supply: full health',s:'Squad fully restored',l:2.2,big:1,c:'#4dffb8'}}else{boostT=EW.boostTime;msg={t:'Supply: 2x damage',s:EW.boostTime+' seconds',l:2.2,big:1,c:'#ffc24b'}}
  c.done=1;pulse=1;sfx('crate');burst(c.x,c.y,'#ffc24b',22)}
function endlessScore(){return cscore+WV.cleared*200+WV.bossKills*500+Math.floor(t)}
function zLeft(){return WV.left+EN.length}

/* ---------------- campaign goals ---------------- */
function goalTick(dt){
  if(RUN.mode!=='campaign')return;var gl=RUN.goal;
  if(RUN.stealth&&!alarmOn){var hn=0;EN.forEach(function(e){if(e.pt&&e.hunt)hn++});if(hn>=3){alarmOn=true;msg={t:'Alarm! Reinforcements',l:1.4,c:'#ff4d6d'};spawnT=.8;EN.forEach(function(e){if(e.pt)e.hunt=true})}var pa=0;EN.forEach(function(e){if(e.pt&&!e.hunt)pa++});if(!alarmOn&&RUN.pool>0&&pa<PCAP)addPatrol(false)}
  if(gl.t==='boss'&&!bossOn&&t>3){bossOn=true;var hp=45+RUN.ch*7,sp0=spawnPoint(0),B=BOSSES[gl.boss]||{};var e={k:3,zt:'boss',x:sp0.x,y:sp0.y,hp:hp,mx:hp,sp:42,r:34,v:10,d:25,f:0,boss:gl.boss,bn:gl.boss,pw:B.power,ct:3,cs:0,face:1,an:0,at:0,acd:0,cd:2,sd:1,lt:0};EN.push(e);bossRef=e;UI.bossCard={n:gl.boss,t:2.4};sfx('roar');shake=.5}
  if(gl.t==='collect'){if(!obj&&objGot<gl.n){var og=freeNear(RUN.stealth?105:65,RUN.stealth?205:140);obj={x:og.x,y:og.y,a:0}}
    if(obj){obj.a+=dt*4;if(Math.hypot(obj.x-P.x,obj.y-P.y)<7){obj=null;objGot++;pulse=1;sfx('herb');msg={t:'Objective '+objGot+'/'+gl.n,l:1,c:'#ffc24b'}}}}
  if(RUN.drive&&MAP){var x0=P.x-6,x1=P.x+6,y0=P.y-12,y1=P.y+10;
    for(var k=0;k<MAP.obs.length;k++){var o=MAP.obs[k];if(!o.road||o.dead)continue;if(o.y0>y1+4||o.y1<y0-4)continue;if(o.x0<x1&&o.x1>x0&&o.y0<y1&&o.y1>y0){o.dead=1;burst((o.x0+o.x1)/2,(o.y0+o.y1)/2,'#ffa94d',16);hurtP(o.fire?18:12);shake=Math.max(shake,.3)}}
    if(P.y<TS*8)P.y=TS*8}
}

/* ---------------- the main update ---------------- */
var joy={id:null,ox:0,oy:0,dx:0,dy:0},keys={};
function joyOff(){joy.id=null;joy.dx=joy.dy=0}
function update(dt){
  T+=dt;
  if(HS>0&&state==='play'){HS-=dt;dt*=.25}
  if(shake>0)shake-=dt;if(msg){msg.l-=dt;if(msg.l<=0)msg=null}
  FT.forEach(function(f){f.t+=dt});FT=FT.filter(function(f){return f.t<1});
  PT.forEach(function(q){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.grav){q.vy+=120*dt}else{q.vx*=Math.pow(.15,dt);q.vy*=Math.pow(.15,dt)}q.l-=dt});PT=PT.filter(function(q){return q.l>0});if(PT.length>500)PT.splice(0,PT.length-500);
  CORPSE.forEach(function(c){c.t+=dt});CORPSE=CORPSE.filter(function(c){return c.t<4});
  SHELL.forEach(function(s){s.t+=dt;if(s.t<.3){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=200*dt}});SHELL=SHELL.filter(function(s){return s.t<2});
  if(state==='over'){overT+=dt;if(P)P.dead+=dt;return}
  if(state!=='play')return;
  t+=dt;
  var vx=0,vy=0;if(joy.id!==null){vx=joy.dx;vy=joy.dy}
  if(keys.l)vx-=1;if(keys.r)vx+=1;if(keys.u)vy-=1;if(keys.d)vy+=1;if(RUN.sniper){vx=0;vy=0}
  var L=Math.hypot(vx,vy);if(L>1){vx/=L;vy/=L;L=1}if(L>.15){MVX=vx/L;MVY=vy/L}
  if(P.slow>0)P.slow-=dt;
  var spd=S.speed*WS*(OD>0?1.3:1)*(P.slow>0?.6:1);
  if(RUN.drive){P.x=Math.max(RD.l+7,Math.min(RD.r-7,P.x+vx*S.speed*WS*1.2*dt));P.y-=RS*dt}
  else if(!rollMove(dt)){P.x+=vx*spd*dt;P.y+=vy*spd*dt;pushOut(P,3)}
  if(P.inv>0)P.inv-=dt;if(P.hurtT>0)P.hurtT-=dt;if(P.mel>0)P.mel-=dt;if(P.melT>0)P.melT-=dt;
  if(RUN.mode==='endless')endlessTick(dt);
  else{spawnT-=(RUN.stealth&&!alarmOn)?0:dt;if(spawnT<=0){var n=1+Math.floor(et()/45);for(var i=0;i<n;i++)spawnCamp();spawnT=Math.max(.25,1-et()*.008);if(RUN.sniper)spawnT*=1.8}}
  if(state!=='play')return;
  LO.forEach(function(o){if(o.rl>0){o.rl-=dt*(S.relSpd||1);if(o.rl<=0){o.rl=0;var tk=Math.min(o.w.ammo-o.ammo,o.res);o.ammo+=tk;o.res-=tk;sfx('reload')}}});
  var cw=LO[cur],w=cw.w;P.cd-=dt;
  if(cw.ammo<=0&&cw.rl<=0){if(cw.res>0){cw.rl=w.reload;dropMag()}else{outOfAmmo();cw=LO[cur];w=cw.w}}
  /* auto-aim: the closest zombie you can see (screamers count as closer) */
  var tg=null,bd=1e9,bp=1e9,R2=RANGE*RANGE;
  EN.forEach(function(e){if(e.dead)return;var d=(e.x-P.x)*(e.x-P.x)+(e.y-P.y)*(e.y-P.y),dp=e.zt==='screamer'?d*.4:d;if(dp<bp&&d<R2&&(!RUN.stealth||alarmOn||e.hunt||!e.pt)&&los(P.x,P.y-4,e.x,e.y-4)){bp=dp;bd=d;tg=e}});
  if(brlTg&&!brlTg.dead&&!RUN.sniper&&(!RUN.stealth||alarmOn)&&!(tg&&bd<14400*WS*WS)){tg=brlTg;bd=(tg.x-P.x)*(tg.x-P.x)+(tg.y-P.y)*(tg.y-P.y)}
  mov=RUN.drive?0:Math.hypot(vx,vy);
  var want=RUN.sniper?Math.atan2(cyh+CAM.y-VH/2-(P.y-4),cxh+CAM.x-VW/2-P.x):tg?Math.atan2(tg.y-P.y,tg.x-P.x):(mov>.1?Math.atan2(vy,vx):ba);
  ba+=angd(want,ba)*Math.min(1,dt*13);ba=Math.atan2(Math.sin(ba),Math.cos(ba));
  var c0=Math.cos(ba);if(c0>.2)face=1;else if(c0<-.2)face=-1;
  walk+=mov*spd*dt*.35;kick*=Math.exp(-dt*16);shootT=Math.max(0,shootT-dt);pulse*=Math.exp(-dt*6);
  AIMT=RUN.sniper?null:tg;AIM2=null;
  if(CH.pair){var c2=Math.cos(ba),s2=Math.sin(ba),bb=1e9;EN.forEach(function(e){var ex=e.x-P.x,ey=e.y-P.y;if(ex*c2+ey*s2<0){var d2=ex*ex+ey*ey;if(d2<bb&&d2<R2&&(!RUN.stealth||alarmOn||e.hunt||!e.pt)&&los(P.x,P.y,e.x,e.y)){bb=d2;AIM2=e}}});var w2=AIM2?Math.atan2(AIM2.y-P.y,AIM2.x-P.x):ba+Math.PI;ba2+=angd(w2,ba2)*Math.min(1,dt*13);ba2=Math.atan2(Math.sin(ba2),Math.cos(ba2))}
  /* melee when something is right on top of you */
  if(P.mel<=0&&RL.t<=0&&!RUN.drive&&!RUN.sniper){for(var q=0;q<EN.length;q++){var ez=EN[q];if(!ez.dead&&!(ez.pt&&!ez.hunt)&&Math.hypot(ez.x-P.x,ez.y-P.y)<(ez.r+16)*WS){melee(ez);break}}}
  if(!RUN.sniper&&P.cd<=0&&tg&&cw.rl<=0&&cw.ammo>0&&P.melT<=0&&(Math.abs(angd(want,ba))<.3||bd<2500*WS*WS))fireAt(tg,cw,w);
  updHerbs(dt);goalTick(dt);
  BU.forEach(function(b){b.ox=b.x;b.oy=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt});
  var flr=FLR&&FLR.on;
  EN.forEach(function(e){
    var fl=flr&&!e.boss&&!e.pt&&(FLR.x-e.x)*(FLR.x-e.x)+(FLR.y-e.y)*(FLR.y-e.y)<422500*WS*WS,tx=fl?FLR.x:P.x,ty=fl?FLR.y:P.y;
    var dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy)||1,ox=e.x,oy=e.y;
    if(e.fz>0){e.fz-=dt;if(e.fz<=0)e.stn=0;if(e.ls){e.ls=0;e.z=0}}
    else if(e.at>0&&!e.boss){}
    else if(fl){if(d>6){e.x+=dx/d*e.sp*WS*dt;e.y+=dy/d*e.sp*WS*dt;e.face=dx>0?1:-1}}
    else if(CLK>0&&!e.boss&&!e.pt)wanderZ(e,dt);
    else if(e.pt&&!e.hunt)patrol(e,dx,dy,d,dt);
    else zMove(e,dx,dy,d,dt);
    if(e.sl>0)e.sl-=dt;if(e.rage>0)e.rage-=dt;
    var sm=e.ls===2?1:(e.sl>0?.55:1)*(e.rage>0?1.35:1);if(sm!==1){e.x=ox+(e.x-ox)*sm;e.y=oy+(e.y-oy)*sm}
    if(e.kx||e.ky){var kd=Math.exp(-dt*9);e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=kd;e.ky*=kd;if(Math.abs(e.kx)+Math.abs(e.ky)<1){e.kx=0;e.ky=0}}
    pushOut(e,e.r*WS*.8);
    var pd=fl?Math.hypot(P.x-e.x,P.y-e.y):d;
    if(RUN.drive){if(pd<(e.r+20)*WS&&e.k<2&&!e.boss&&e.hp>0){e.hp=0;hurtP(2);burst(e.x,e.y,'#ff4d6d',10)}}else unstick(e,pd,dt);
    e.an+=dt*Math.max(2,e.sp*WS*.35);if(e.f>0)e.f-=dt;if(e.acd>0)e.acd-=dt;
    if(e.burn>0){e.burn-=dt;e.hp-=(e.bdps||0)*dt;if(e.burn<=0)e.bdps=0;if(Math.random()<.3)PT.push({x:e.x+(Math.random()-.5)*4,y:e.y-6,vx:0,vy:-14,l:.4,m:.4,c:Math.random()<.5?'#ffb43e':'#ff6a2e',gl:1})}
    for(var bi=0;bi<BU.length;bi++){var b=BU[bi];if(b.l>0&&b.h.indexOf(e)<0&&hitSeg(b,e))bulHit(b,e)}
    if(e.hp<=0){e.dead=1;kills++;if(!e.td||true)GM.push({x:e.x,y:e.y,v:e.v*(EVT==='blood'?2:1)});dropHerbs(e);if(e.boss){bossDown=true;if(e===bossRef)bossRef=null}if(RUN.mode==='endless')endlessKill(e);onKill(e)}
    else if(e.at>0){e.at-=dt;if(e.at<=.18&&!e.hitDone){e.hitDone=1;if(pd<(e.r+14)*WS&&P.inv<=0&&CLK<=0&&!(e.fz>0)){if(hurtP(e.d))P.inv=.6}}}
    else if(pd<(e.r+11)*WS&&P.inv<=0&&CLK<=0&&!(e.fz>0)&&e.ls!==2&&e.acd<=0&&!RUN.drive){if(e.zt==='bloater')e.hp=0;else{e.at=.4;e.hitDone=0;e.acd=.8;if(e.boss&&hurtP(e.d))P.inv=.6}}
    if(WALL>0&&!e.dead&&e.hp>0&&pd<(e.r+24)*WS){if(!(e.wc>0)){e.wc=.5;e.hp-=.6*zScale();e.f=.08;if(!e.boss)knock(e,(e.x-P.x)/(pd||1),(e.y-P.y)/(pd||1),70)}}
    if(e.wc>0)e.wc-=dt;if(e.sc>0)e.sc-=dt;if(e.bt>0)e.bt-=dt;
  });
  EN=EN.filter(function(e){return !e.dead&&!(RUN.drive&&e.y>P.y+VH)});
  if(state==='play')plusTick(dt);
  BU=BU.filter(function(b){if(b.l<=0)return false;if(blk(b.x,b.y)){burst(b.x,b.y,'#ffd98a',3);return false}return true});
  GM.forEach(function(gm){var dx=P.x-gm.x,dy=P.y-gm.y,d=Math.hypot(dx,dy)||1;if(d<S.magnet*WS||gm.pull){gm.pull=1;gm.x+=dx/d*82*dt;gm.y+=dy/d*82*dt}if(d<4){gm.got=1;xp+=gm.v*(S.xpMul||1)}});GM=GM.filter(function(gm){return !gm.got});
  CAM.x+=(camTX()-CAM.x)*Math.min(1,dt*7);CAM.y+=(camTY()-CAM.y)*Math.min(1,dt*7);
  ffT-=dt;if(ffT<=0){ffT=.25;updFlow()}TRC.forEach(function(r){r.t-=dt});TRC=TRC.filter(function(r){return r.t>0});
  if(Math.random()<dt*.3&&EN.length)sfx('groan');
  if(RUN.mode==='campaign'&&goalDone()&&state==='play'){winLevel();return}
  if(xp>=need&&state==='play'){xp-=need;lvl++;need=5+lvl*3;levelUp()}
}
function camTX(){return P.x}
function camTY(){return RUN.drive?P.y-VH*.28:RUN.sniper?P.y-VH*.3:P.y-4}
function fireAt(tg,cw,w){
  var a=Math.atan2(tg.y-P.y,tg.x-P.x),md=8,pb=Math.hypot(tg.x-P.x,tg.y-P.y)<md+tg.r*WS,ox=pb?P.x:P.x+Math.cos(ba)*md,oy=pb?P.y:P.y+Math.sin(ba)*md;
  var nb=S.multi*(w.pellets||1),sp=w.pellets?.1:.17;for(var j=0;j<nb;j++){var aa=a+(j-(nb-1)/2)*sp;BU.push(mkB(ox,oy,aa,w))}
  if(OD<=0)cw.ammo--;P.cd=1/(w.fireRate*S.rateMul*(OD>0?1.8:1));kick=1;shootT=.28;sfx('shot');if(RUN.stealth)noise(P.x,P.y,NOISE[w.cat]||260);
  SHELL.push({x:P.x+Math.cos(ba)*3,y:P.y-5,vx:-Math.cos(ba)*20+(Math.random()-.5)*10,vy:-30,t:0});if(SHELL.length>40)SHELL.shift();
  if(CH.pair&&AIM2){var a2=Math.atan2(AIM2.y-P.y,AIM2.x-P.x);for(var j2=0;j2<nb;j2++){var a3=a2+(j2-(nb-1)/2)*sp;BU.push(mkB(P.x-Math.cos(a)*4,P.y-Math.sin(a)*4,a3,w))}}
  if(cw.ammo<=0&&cw.res>0){cw.rl=w.reload;dropMag()}
}
function dropMag(){SHELL.push({x:P.x,y:P.y-4,vx:(Math.random()-.5)*8,vy:-20,t:0,mag:1})}
function hitSeg(b,e){var R=(e.r+4)*WS,ax=b.ox,ay=b.oy;if(ax==null){ax=b.x;ay=b.y}if(Math.min(ax,b.x)-R>e.x||Math.max(ax,b.x)+R<e.x||Math.min(ay,b.y)-R>e.y||Math.max(ay,b.y)+R<e.y)return false;var vx=b.x-ax,vy=b.y-ay,l=vx*vx+vy*vy,k=l?Math.max(0,Math.min(1,((e.x-ax)*vx+(e.y-ay)*vy)/l)):0;return Math.hypot(ax+vx*k-e.x,ay+vy*k-e.y)<R}
function unstick(e,d,dt){
  if((e.pt&&!e.hunt)||d<20||(e.zt==='spitter'&&d<330*WS)||(e.zt==='screamer'&&d<400*WS)||e.ls||e.fz>0||FLR){e.pd=d;e.pm=0;return}
  if(e.pd==null||d<e.pd-6){e.pd=d;e.pm=0;return}e.pm=(e.pm||0)+dt;
  if(e.pm>4){e.pm=0;e.pd=null;var sx=e.x-CAM.x+VW/2,sy=e.y-CAM.y+VH/2;if(sx<-10||sy<-10||sx>VW+10||sy>VH+10){var gq=spawnPoint();e.x=gq.x;e.y=gq.y}else{var a=Math.random()*6.2832;e.sT=.6;e.sv=[Math.cos(a),Math.sin(a)]}}
}
function updHerbs(dt){
  HB.forEach(function(h){h.t+=dt;h.a+=dt*3;
    if(h.t<.6){h.y+=h.vy*dt*(1-h.t/.6)*0;h.oy=-(1-Math.abs(h.t/.6*2-1))*5;h.x+=Math.sin(h.sw+h.t*9)*2*dt}
    else if(h.t>.95){h.oy=0;var dx=P.x-h.x,dy=P.y-h.y,d=Math.hypot(dx,dy)||1;if(h.t-.95>HERB_LIFE+HERB_FADE){h.got=1;return}
      var low=h.t-.95<HERB_FLOAT&&P.hp<P.mhp*HERB_ATTRACT;
      if(low){h.sp=Math.min(140,(h.sp||8)+dt*250);h.x+=dx/d*h.sp*dt;h.y+=dy/d*h.sp*dt;h.s=Math.min(1,d/22)}else{h.sp=0;h.s+=(1-h.s)*Math.min(1,dt*8)}
      if(d<(low?2.5:4.5)){h.got=1;herbs++;pulse=1;sfx('herb');P.hp=Math.min(P.mhp,P.hp+HERB_HEAL)}}});
  HB=HB.filter(function(h){return !h.got});
}
function endlessTick(dt){
  waveTick(dt);if(boostT>0)boostT=Math.max(0,boostT-dt);
  pickups.forEach(function(k){k.t+=dt;if(k.t>25){k.done=1;return}if(Math.hypot(P.x-k.x,P.y-k.y)<6){
    if(k.type==='ammo'&&ammoNeeded()){giveAmmo(false);k.done=1;sfx('herb');FT.push({x:k.x,y:k.y-6,t:0,s:'+Ammo',c:'#ffc24b'})}
    if(k.type==='med'&&P.hp<P.mhp){P.hp=Math.min(P.mhp,P.hp+P.mhp*.3);k.done=1;pulse=1;sfx('herb');FT.push({x:k.x,y:k.y-6,t:0,s:'+Health',c:'#4dffb8'})}}});
  pickups=pickups.filter(function(k){return !k.done});
  crates.forEach(function(c){c.t+=dt;if(c.t>2.2&&Math.hypot(P.x-c.x,P.y-c.y)<8)openCrate(c)});crates=crates.filter(function(c){return !c.done});
}
/* things every mode shares: acid, skills, drones, saws, barrels, combos */
function plusTick(dt){
  acid.forEach(function(a){a.t+=dt;if(a.t>=a.tt){a.done=1;pools.push({x:a.tx,y:a.ty,l:3});burst(a.tx,a.ty,'#7be04f',8);if(Math.hypot(P.x-a.tx,P.y-a.ty)<5&&P.inv<=0&&hurtP(8))P.inv=.5}});acid=acid.filter(function(a){return !a.done});
  pools.forEach(function(q){q.l-=dt;if(state==='play'&&Math.hypot(P.x-q.x,P.y-q.y)<6)hurtP(10*dt,1)});pools=pools.filter(function(q){return q.l>0});
  if(RL.cd>0)RL.cd-=dt;RL.tr.forEach(function(q){q.t-=dt});RL.tr=RL.tr.filter(function(q){return q.t>0});
  if(SKL.cd>0)SKL.cd=Math.max(0,SKL.cd-dt);if(CLK>0)CLK-=dt;if(OD>0)OD-=dt;if(WALL>0)WALL-=dt;
  if(REG>0){REG-=dt;P.hp=Math.min(P.mhp,P.hp+P.mhp*.04*dt)}
  if(comboT>0){comboT-=dt;if(comboT<=0)combo=0}if(CB){CB.t-=dt;if(CB.t<=0)CB=null}
  if(STORM>0){STORM-=dt;stT-=dt;while(stT<=0){stT+=.045;stA+=.5;for(var q=0;q<2;q++){var a=stA+q*Math.PI;BU.push({x:P.x+Math.cos(a)*5,y:P.y+Math.sin(a)*5,vx:Math.cos(a)*BSPD,vy:Math.sin(a)*BSPD,l:.9*560*WS/BSPD,d:.8*zScale()*skPow(),pr:0,ap:false,h:[],rc:0})}kick=1;shootT=.28;sfx('shot')}}
  GR.forEach(function(gq){gq.t+=dt;if(gq.t>=gq.tt){gq.done=1;land(gq)}});GR=GR.filter(function(gq){return !gq.done});
  AIRS.forEach(function(a){a.t-=dt;if(a.t<=0){a.done=1;boom(a.x,a.y,a.r,a.dmg,{sh:.45})}});AIRS=AIRS.filter(function(a){return !a.done});
  PEND.forEach(function(q){q.t-=dt;if(q.t<=0){q.done=1;blowBarrel(q.b)}});PEND=PEND.filter(function(q){return !q.done});
  TUR.forEach(function(u){u.t-=dt;if(u.t<=0){u.done=1;burst(u.x,u.y,'#9aa0bd',10);return}u.cd-=dt;var bz=null,bd=211600*WS*WS;
    EN.forEach(function(e){var d2=(e.x-u.x)*(e.x-u.x)+(e.y-u.y)*(e.y-u.y);if(d2<bd&&(!RUN.stealth||alarmOn||e.hunt||!e.pt)&&los(u.x,u.y,e.x,e.y)){bd=d2;bz=e}});
    if(bz){var a=Math.atan2(bz.y-u.y,bz.x-u.x);u.a+=angd(a,u.a)*Math.min(1,dt*14);if(u.cd<=0&&Math.abs(angd(a,u.a))<.3){u.cd=.24;u.k=1;BU.push({x:u.x+Math.cos(u.a)*5,y:u.y+Math.sin(u.a)*5,vx:Math.cos(u.a)*BSPD*1.1,vy:Math.sin(u.a)*BSPD*1.1,l:.85*600*WS/BSPD,d:.8*zScale()*skPow(),pr:0,ap:false,h:[],rc:0});sfx('shot')}}if(u.k)u.k*=.8});TUR=TUR.filter(function(u){return !u.done});
  MIN.forEach(function(m){m.t-=dt;m.arm-=dt;if(m.t<=0){m.done=1;return}if(m.arm<=0)for(var i=0;i<EN.length;i++){var e=EN[i];if(!e.dead&&(!e.pt||e.hunt)&&(e.x-m.x)*(e.x-m.x)+(e.y-m.y)*(e.y-m.y)<((e.r+34)*WS)*((e.r+34)*WS)){m.done=1;boom(m.x,m.y,100,8*zScale()*(m.pw||1),{sh:.45});break}}});MIN=MIN.filter(function(m){return !m.done});
  if(FLR){FLR.t-=dt;if(FLR.t<=0){var f=FLR;FLR=null;boom(f.x,f.y,140,8*zScale()*skPow(),{sh:.5})}}
  FIRE.forEach(function(f){f.t-=dt;if(f.t<=0){f.done=1;return}if(f.hurt&&Math.hypot(P.x-f.x,P.y-f.y)<f.r)hurtP(6*dt,1);EN.forEach(function(e){if(f.dps&&(e.x-f.x)*(e.x-f.x)+(e.y-f.y)*(e.y-f.y)<(f.r+e.r*WS)*(f.r+e.r*WS)){e.burn=Math.max(e.burn||0,.8);e.bdps=Math.max(e.bdps||0,f.dps)}})});FIRE=FIRE.filter(function(f){return !f.done});
  FXL.forEach(function(f){f.t+=dt});FXL=FXL.filter(function(f){return f.t<f.tt});LGT.forEach(function(l){l.t-=dt});LGT=LGT.filter(function(l){return l.t>0});
  DEC.forEach(function(d){d.t+=dt});DEC=DEC.filter(function(d){return d.t<28});
  while(DRN.length<S.drones)DRN.push({cd:Math.random()*.5});
  DRN.forEach(function(dn,i){var a=T*1.6+i*6.2832/DRN.length;dn.x=P.x+Math.cos(a)*12;dn.y=P.y+Math.sin(a)*12;dn.cd-=dt;
    if(dn.cd<=0){var bz=null,bd=160000*WS*WS;EN.forEach(function(e){var d2=(e.x-dn.x)*(e.x-dn.x)+(e.y-dn.y)*(e.y-dn.y);if(d2<bd&&(!RUN.stealth||alarmOn||e.hunt||!e.pt)&&los(dn.x,dn.y,e.x,e.y)){bd=d2;bz=e}});
      if(bz){dn.cd=.5;var a2=Math.atan2(bz.y-dn.y,bz.x-dn.x);BU.push({x:dn.x,y:dn.y,vx:Math.cos(a2)*BSPD,vy:Math.sin(a2)*BSPD,l:.8*600*WS/BSPD,d:.9*S.dmgMul*dmgBoost(),pr:0,ap:false,h:[],rc:0})}else dn.cd=.15}});
  if(S.blades){BLA.a+=dt*3.4;for(var i=0;i<S.blades;i++){var a3=BLA.a+i*6.2832/S.blades,bx=P.x+Math.cos(a3)*16,by=P.y+Math.sin(a3)*16;
    EN.forEach(function(e){if(e.dead||e.bt>0)return;var dx=e.x-bx,dy=e.y-by;if(dx*dx+dy*dy<((e.r+13)*WS)*((e.r+13)*WS)){e.bt=.35;e.hp-=1.1*S.dmgMul*dmgBoost();e.f=.08;var pd=Math.hypot(e.x-P.x,e.y-P.y)||1;if(!e.boss)knock(e,(e.x-P.x)/pd,(e.y-P.y)/pd,26);bleed(e,(e.x-P.x)/pd,(e.y-P.y)/pd,2);sfx('saw')}})}}
  barrelHits();brlT-=dt;if(brlT<=0){brlT=.15;pickBarrel()}
}
function barrelHits(){if(!BRL.length)return;BU.forEach(function(b){if(b.l<=0)return;for(var k=0;k<BRL.length;k++){var o=BRL[k];if(o.dead)continue;if((o.x-P.x)*(o.x-P.x)+(o.y-P.y)*(o.y-P.y)<8100*WS*WS)continue;if(hitSeg(b,{x:o.x,y:o.y,r:o.cr/WS})){o.hp-=b.d;b.l=0;burst(o.x,o.y,'#ffd98a',5);if(o.hp<=0)blowBarrel(o);return}}})}
function pickBarrel(){brlTg=null;if(RUN.sniper||!BRL.length)return;var bestN=2;BRL.forEach(function(b){if(b.dead)return;var dx=b.x-P.x,dy=b.y-P.y,d2=dx*dx+dy*dy;if(d2<28900*WS*WS||d2>RANGE*RANGE)return;var n=0;EN.forEach(function(e){if(!e.dead&&(!e.pt||e.hunt)&&(e.x-b.x)*(e.x-b.x)+(e.y-b.y)*(e.y-b.y)<12100*WS*WS)n+=e.k===2?2:1});if(n>bestN&&los(P.x,P.y,b.x,b.y)){bestN=n;brlTg=b}})}
/* sniper mode: the shot hits the zombie under the crosshair, then up to `pierce` more behind it */
function sniperShot(){
  if(state!=='play'||!RUN.sniper)return;var cw=LO[cur],w=cw.w;if(P.cd>0||cw.rl>0||cw.ammo<=0)return;
  var wx=cxh+CAM.x-VW/2,wy=cyh+CAM.y-VH/2+4,tgt=null,bd=1e9;
  EN.forEach(function(e){var sc=e.boss?2:1;if(Math.abs(wx-e.x)<6*sc&&wy>e.y-16*sc&&wy<e.y+3){var dd=Math.hypot(e.x-P.x,e.y-P.y);if(dd<bd&&los(P.x,P.y,e.x,e.y)){bd=dd;tgt=e}}});
  var gq=tgt?{x:tgt.x,y:tgt.y}:{x:wx,y:wy},a=Math.atan2(gq.y-P.y,gq.x-P.x),ca=Math.cos(a),sa=Math.sin(a),dmg=w.damage*S.dmgMul*2.5*dmgBoost(),pierce=(w.pierce||0)+1,ex=P.x+ca*250,ey=P.y+sa*250;ba=a;
  if(tgt){var hits=EN.filter(function(e){var tt=(e.x-P.x)*ca+(e.y-P.y)*sa;if(e===tgt)return true;if(tt<bd)return false;return Math.hypot(e.x-(P.x+ca*tt),e.y-(P.y+sa*tt))<e.r*WS+2&&los(P.x,P.y,e.x,e.y)});
    hits.sort(function(u,v){return((u.x-P.x)*ca+(u.y-P.y)*sa)-((v.x-P.x)*ca+(v.y-P.y)*sa)});hits.slice(0,1+pierce).forEach(function(e){e.hp-=dmg*(e.ar&&w.cat!=='heavy'?e.ar:1);e.f=.1;bleed(e,ca,sa,6);ex=e.x;ey=e.y;FT.push({x:e.x,y:e.y-14,t:0,s:'Headshot',c:'#ffd84d',sm:1})})}
  else{var hitB=false;for(var k=0;k<BRL.length;k++){var b=BRL[k];if(!b.dead&&Math.abs(b.x-wx)<6&&Math.abs(b.y-wy)<8&&los(P.x,P.y,b.x,b.y)){blowBarrel(b);hitB=true;break}}if(!hitB)BU.push({x:P.x,y:P.y,vx:ca*400,vy:sa*400,l:.6,d:dmg,pr:pierce,ap:true,h:[],rc:0})}
  TRC.push({x0:P.x,y0:P.y-6,x1:ex,y1:ey-6,t:.14});if(OD<=0)cw.ammo--;P.cd=1/(w.fireRate*S.rateMul*(OD>0?1.8:1));kick=1;shootT=.28;sfx('snipe');shake=Math.max(shake,.12);if(cw.ammo<=0&&cw.res>0)cw.rl=w.reload;
}

/* ---------------- end of a run ---------------- */
function playerDown(){
  state='over';overT=0;P.dead=0;joyOff();sfx('hurt');buzz(200);HS=0;
  for(var i=0;i<30;i++)PT.push({x:P.x,y:P.y-6,vx:(Math.random()-.5)*70,vy:-Math.random()*60,l:.9,m:.9,c:i%3?'#d8323c':'#7a1520',grav:1,sz:Math.random()<.3?2:1});
  addDecal(P.x,P.y,8,'#5a0f18',0);
  var sc=RUN.mode==='endless'?endlessScore():cscore+Math.floor(t);newBest=sc>best;if(newBest){best=sc;try{localStorage.setItem('pixelhorde2_best',best)}catch(e){}}
  lastScore=sc;lastWin=false;var cg=runEarn(Math.floor(kills/5)+herbs);RUN.earn=cg;save.coins=(save.coins||0)+cg;
  if(RUN.mode==='endless')save.hiWave=Math.max(save.hiWave||0,WV.n);
  var un=CHARS.filter(function(c){return c.locked&&c.unlockScore&&sc>=c.unlockScore&&!save.unlocked[c.id]});if(un.length){un.forEach(function(c){save.unlocked[c.id]=1});RUN.unl=un[0].name}
  persist();
}
function winLevel(){
  state='over';overT=0;lastWin=true;joyOff();var sc=cscore+Math.floor(t);lastScore=sc;newBest=sc>best;if(newBest){best=sc;try{localStorage.setItem('pixelhorde2_best',best)}catch(e){}}
  if(RUN.g>(save.cleared||0))save.cleared=RUN.g;RUN.earn=runEarn(20+RUN.ch*2+Math.floor(kills/5)+herbs);save.coins=(save.coins||0)+RUN.earn;persist();sfx('lvl');
  if(RUN.lv===10)RUN.outro=true;
}
