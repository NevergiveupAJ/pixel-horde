/* =====================================================================
   PIXEL HORDE — STORY SCENES, THE INTRO FIGHT SCENE, THE ENDING
   ===================================================================== */
var ST=null;
function speakerOf(id){
  if(id==='hq')return{name:'Overwatch',look:'radio'};
  if(id==='doc')return{name:'Dr. Maren',look:SPEAKERS.doc.look,key:'doc'};
  if(id==='nova'){var v=charById('vip');return{name:'Nova',look:v.partner.look,key:'vipp'}}
  var c=charById(id);return{name:c.name.replace('VIP Special: ',''),look:c.look,key:c.id,w:wById(c.weapon)};
}
function storyChapter(ch,kind,cb){
  var s=STORY[ch-1],lines=(s&&s[kind])||[];if(!lines.length){cb();return}
  ST={lines:lines,i:0,chars:0,cb:cb,titleT:0,title:kind==='i'?['Chapter '+ch,CH_DATA[ch-1][0]]:['Chapter '+ch+' complete',CH_DATA[ch-1][0]],kind:kind};
  go('story');
}
function advanceStory(){
  if(state==='intro'){if(CINE&&CINE.t>CINE.end-1)endIntro();return}
  if(state==='ending'){if(ST&&ST.et>6)go('home');return}
  if(!ST)return;
  if(ST.titleT<2.2){ST.titleT=2.2;return}
  var L=ST.lines[ST.i];if(ST.chars<L[1].length){ST.chars=L[1].length;return}
  ST.i++;ST.chars=0;if(ST.i>=ST.lines.length){var cb=ST.cb;ST=null;cb()}
}
function updStory(dt){
  T+=dt;
  if(state==='intro'){updCine(dt);return}
  if(state==='ending'){if(ST)ST.et+=dt;return}
  if(!ST)return;ST.titleT+=dt;
  if(ST.titleT>=2.2){var L=ST.lines[ST.i];if(L&&ST.chars<L[1].length){var b=ST.chars|0;ST.chars+=dt*42;if((ST.chars|0)!==b&&(b%3===0))sfx('type')}}
}
function drawStory(){
  drawBackdrop(.5);if(!ST)return;
  var bh=Math.round(VH*.09);g.fillStyle='#000';g.fillRect(0,0,VW,bh+SAFE.t);g.fillRect(0,VH-bh-SAFE.b,VW,bh+SAFE.b);
  button('Skip',VW-SAFE.r-30,SAFE.t+2,26,11,{col:'#1a1a24',edge:'#5a5e70'},function(){var cb=ST.cb;ST=null;cb()});
  if(ST.titleT<2.2){var a=Math.min(1,ST.titleT*2,(2.2-ST.titleT)*3);g.globalAlpha=a;txt(ST.title[0],VW/2,VH*.38,'#ffc24b',tw(ST.title[0],2)<VW-8?2:1,1);
    var ls=wrap(ST.title[1],VW-16,2);if(tw(ST.title[1],2)>VW*2)ls=wrap(ST.title[1],VW-16,1);var sc2=tw(ls[0],2)<=VW-12?2:1;ls.forEach(function(l,i){txt(l,VW/2,VH*.38+16+i*(sc2*5+4),'#ffffff',sc2,1)});g.globalAlpha=1;return}
  var L=ST.lines[ST.i],sp=speakerOf(L[0]),boxH=Math.max(44,Math.min(64,VH*.28|0)),by=VH-bh-SAFE.b-boxH-4,W2=Math.min(VW-8,300),x0=Math.round(VW/2-W2/2);
  /* the speaker stands in the scene */
  var stand=Math.round(by-4);
  if(sp.look==='radio'){g.globalAlpha=.9;icon('radio',VW/2-10,stand-30,'#4dffb8',3);g.globalAlpha=1;if((T*4|0)%2)txt('Incoming transmission',VW/2,stand-6,'#4dffb8',1,1)}
  else{var Sp=opSprites(sp.look,sp.key),fr=Sp.idle[(T*2|0)%2],sc=VH>260?3:2;g.fillStyle='rgba(0,0,0,.4)';g.fillRect(VW/2-12,stand-2,24,3);g.drawImage(fr.r,Math.round(VW/2-fr.w*sc/2),stand-fr.h*sc,fr.w*sc,fr.h*sc);
    if(sp.w){var o=g;var c2=cnv(40,24);g=c2.getContext('2d');drawGun(18,10,-.15,sp.w,0,0);g=o;g.drawImage(c2,Math.round(VW/2-14*sc+8*sc),stand-fr.h*sc+(9-10)*sc,40*sc,24*sc)}
    var lt=g.createRadialGradient(VW/2,stand-20,4,VW/2,stand-20,70);lt.addColorStop(0,'rgba(255,220,160,.12)');lt.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lt;g.fillRect(0,0,VW,VH)}
  panel(x0,by,W2,boxH,'#0d1020','#2bd4ff');
  var ps=26;g.drawImage(portrait(sp.look,ps),x0+4,by+4);g.strokeStyle='#2bd4ff';g.strokeRect(x0+3.5,by+3.5,ps+1,ps+1);
  txt(sp.name,x0+ps+9,by+4,'#ffc24b',1,0,null);
  var shown=L[1].slice(0,ST.chars|0),lines=wrap(L[1],W2-ps-14),acc=0;
  lines.forEach(function(l,i){var part=shown.slice(acc,acc+l.length);acc+=l.length+1;txt(part,x0+ps+9,by+13+i*7,'#e8eaf0',1,0,null)});
  if(ST.chars>=L[1].length&&(T*2|0)%2)txt('Tap >',x0+W2-4,by+boxH-8,'#6df0ff',1,2,null);
  txt((ST.i+1)+'/'+ST.lines.length,x0+4,by+boxH-8,'#4a5070',1,0,null);
}

/* ---------------- THE INTRO FIGHT SCENE ---------------- */
var CINE=null;
function cineMap(){
  var M=newMap(70,18,'city','city'),R=rng(99),i,j;
  for(j=0;j<18;j++)for(i=0;i<70;i++)M.gr[j*70+i]=j>=7&&j<=10?1:(j===6||j===11)?2:0;
  for(i=0;i<70;i+=6+(R()*3|0)){addBld(M,R,i,1,4+(R()*2|0),3);addBld(M,R,i+1,13,4,3)}
  for(i=3;i<70;i+=7){addLamp(M,i*TS,6.3*TS);addLamp(M,(i+3)*TS,11.7*TS)}
  addCar(M,R,14*TS,7*TS,16*TS,8*TS);addCar(M,R,47*TS,9*TS,49*TS,10*TS);
  for(var q=0;q<3;q++)addBarrel(M,R,(33.3+q*.4)*TS,(8.4+(q%2)*.6)*TS,true);
  scatterDecals(M,R);M.spawn={x:10*TS,y:8.5*TS};return M;
}
function cineOp(id,x,y){var c=charById(id);return{id:id,look:c.look,key:c.id,x:x,y:y,tx:x,ty:y,face:1,aim:0,mv:0,walk:0,kick:0,w:wById(c.weapon),rl:-1,melT:0,melA:0,cd:0,fire:false,dash:0,roll:null}}
function cineZ(zt,x,y){var d=ZT[zt];return{zt:zt,k:d.k,x:x,y:y,hp:zt==='juggernaut'?7:2,mx:zt==='juggernaut'?7:2,face:-1,an:Math.random()*4,at:0,f:0,sp:zt==='runner'?26:zt==='juggernaut'?9:12}}
function startIntro(replay){
  var M=cineMap();
  CINE={M:M,t:0,ts:1,cam:120,camT:120,cap:null,capT:0,ops:[],zs:[],bu:[],gr:[],evi:0,end:29,replay:replay,title:0};
  for(var i=0;i<18;i++)CINE.zs.push(cineZ(Math.random()<.25?'runner':'walker',390+Math.random()*150,7.2*TS+Math.random()*3.6*TS));
  PT=[];CORPSE=[];DEC=[];FXL=[];
  CINE.ev=[
   [0,function(){CINE.cap=PROLOGUE[0]}],[2.8,function(){CINE.cap=PROLOGUE[1];CINE.zs.forEach(function(z){z.go=1;z.sp*=.5})}],[5.6,function(){CINE.cap=PROLOGUE[2];CINE.flash=.5;sfx('zap')}],
   [8.4,function(){CINE.cap=PROLOGUE[3];CINE.camT=330;CINE.zs.forEach(function(z){z.go=1;z.sp=z.zt==='runner'?26:12})}],
   [10.6,function(){CINE.cap='Task Force Last Light';var v=cineOp('vanguard',220,8.6*TS),r=cineOp('riot',212,10*TS),a=cineOp('raider',208,7.3*TS);v.tx=292;r.tx=300;a.tx=284;CINE.ops=[v,r,a];sfx('wave')}],
   [12.4,function(){CINE.cap=null;CINE.ops[0].fire=true;CINE.ops[2].fire=true;for(var i=0;i<8;i++)CINE.zs.push(Object.assign(cineZ('walker',420+Math.random()*60,7.2*TS+Math.random()*3.6*TS),{go:1}))}],
   [14.6,function(){var r=CINE.ops[1];r.dash=.4;r.fire=false;sfx('roll');CINE.cap='Shield bash'}],
   [16.2,function(){CINE.cap=null;var a=CINE.ops[2],c=cineCluster();CINE.gr.push({sx:a.x,sy:a.y,tx:c.x,ty:c.y,t:0,tt:.6});sfx('skill')}],
   [18.0,function(){var l=Object.assign(cineZ('leaper',CINE.ops[0].x+70,CINE.ops[0].y-6),{go:0,jump:0});CINE.zs.push(l);CINE.leaper=l}],
   [18.6,function(){var l=CINE.leaper;l.jump=.5;l.jx=l.x;l.jy=l.y}],
   [18.75,function(){var v=CINE.ops[0];v.roll=0;v.rollT=.3;v.fire=false;sfx('roll')}],
   [19.15,function(){var v=CINE.ops[0];v.melT=.28;v.melA=Math.atan2(CINE.leaper.y-v.y,CINE.leaper.x-v.x);sfx('slash');cineKill(CINE.leaper,1);CINE.cap='Close quarters';v.fire=true}],
   [20.4,function(){CINE.cap=null;var j=Object.assign(cineZ('juggernaut',440,8.7*TS),{go:1});CINE.zs.push(j);for(var i=0;i<10;i++)CINE.zs.push(Object.assign(cineZ(Math.random()<.4?'runner':'walker',420+Math.random()*80,7.2*TS+Math.random()*3.6*TS),{go:1}));CINE.ops[1].fire=true;sfx('roar')}],
   [22.6,function(){CINE.camT=360;CINE.cap='Every bullet counts'}],
   [23.4,function(){var v=CINE.ops[0];v.aim=Math.atan2(8.7*TS-v.y,33.5*TS-v.x);CINE.bu.push({x:v.x+6,y:v.y,vx:Math.cos(v.aim)*240,vy:Math.sin(v.aim)*240,l:1,barrel:1});v.kick=1;sfx('snipe')}],
   [25.2,function(){CINE.cap=null;CINE.title=.01;sfx('boom');shake=.6}]
  ];
  go('intro');
}
function cineCluster(){var best=null,bn=-1;CINE.zs.forEach(function(z){if(z.dead)return;var n=0;CINE.zs.forEach(function(o){if(!o.dead&&Math.hypot(o.x-z.x,o.y-z.y)<26)n++});if(n>bn){bn=n;best=z}});return best?{x:best.x,y:best.y}:{x:400,y:136}}
function cineKill(z,slash){if(z.dead)return;z.dead=1;CORPSE.push({e:z,t:0,face:z.face});addDecal(z.x,z.y,3,ZBLD[z.k],0);for(var i=0;i<10;i++)PT.push({x:z.x,y:z.y-6,vx:(Math.random()-.5)*50+(slash?20:0),vy:-Math.random()*40,l:.6,m:.6,c:i%2?ZBLD[z.k]:ZCOL[z.k],grav:1});sfx('kill')}
function cineBoom(x,y,r){FXL.push({k:'boom',x:x,y:y,r:r,t:0,tt:.55,c:'#ffb347'});shake=.5;sfx('boom');for(var i=0;i<20;i++){var a=Math.random()*6.28,s=15+Math.random()*60;PT.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.6,m:.6,c:i%3?'#ffb347':'#fff1a8',gl:1})}addDecal(x,y,r*.5,'#14100c',1);
  CINE.zs.forEach(function(z){if(!z.dead&&Math.hypot(z.x-x,z.y-y)<r+4){z.hp-=6;z.kx=(z.x-x)*3;if(z.hp<=0)cineKill(z)}});CINE.ts=.35;CINE.slow=.7}
function updCine(dt){
  var C=CINE;if(!C)return;if(C.slow>0){C.slow-=dt;if(C.slow<=0)C.ts=1}var d=dt*C.ts;C.t+=d;
  while(C.evi<C.ev.length&&C.t>=C.ev[C.evi][0]){C.ev[C.evi][1]();C.evi++}
  C.cam+=(C.camT-C.cam)*Math.min(1,d*1.2);if(C.flash>0)C.flash-=dt;if(C.title)C.title+=dt;if(shake>0)shake-=dt;
  C.ops.forEach(function(o){
    o.kick*=Math.exp(-d*16);o.cd-=d;if(o.melT>0)o.melT-=d;
    if(o.rollT>0){o.rollT-=d;o.roll=1-o.rollT/.3;o.x-=40*d;o.y+=20*d;if(o.rollT<=0){o.roll=null;o.y-=6}}
    if(o.dash>0){o.dash-=d;o.x+=150*d;o.mv=1;o.walk+=d*20;C.zs.forEach(function(z){if(!z.dead&&Math.abs(z.x-o.x)<12&&Math.abs(z.y-o.y)<10){z.kx=90;z.hp-=1;z.f=.1;if(z.hp<=0)cineKill(z)}});if(o.dash<=0)o.tx=o.x;return}
    var dx=o.tx-o.x,dy=o.ty-o.y,dd=Math.hypot(dx,dy);if(dd>1){o.x+=dx/dd*48*d;o.y+=dy/dd*48*d;o.mv=1;o.walk+=d*12;o.face=dx>0?1:-1;o.aim=Math.atan2(dy,dx)}else o.mv=0;
    if(o.fire&&o.roll==null){var t0=null,bd=1e9;C.zs.forEach(function(z){if(z.dead||z.x<o.x)return;var e=Math.hypot(z.x-o.x,z.y-o.y);if(e<bd&&e<150){bd=e;t0=z}});
      if(t0){var a=Math.atan2(t0.y-o.y,t0.x-o.x);o.aim+=angd(a,o.aim)*Math.min(1,d*14);o.face=1;if(o.cd<=0){o.cd=1/o.w.fireRate*(o.id==='riot'?1:.8);var n=o.w.pellets||1;for(var i=0;i<n;i++){var aa=o.aim+(i-(n-1)/2)*.1;C.bu.push({x:o.x+Math.cos(aa)*8,y:o.y+Math.sin(aa)*8,vx:Math.cos(aa)*200,vy:Math.sin(aa)*200,l:.8,d:o.w.damage})}o.kick=1;sfx('shot');SHELL.push({x:o.x,y:o.y-5,vx:-20,vy:-30,t:0})}}}
  });
  C.bu.forEach(function(b){b.ox=b.x;b.oy=b.y;b.x+=b.vx*d;b.y+=b.vy*d;b.l-=d;
    if(b.barrel){if(Math.hypot(b.x-33.5*TS,b.y-8.7*TS)<8){b.l=0;C.M.obs.forEach(function(o){if(o.k==='barrel')o.dead=1});cineBoom(33.5*TS,8.7*TS,38);setTimeout(function(){if(CINE)cineBoom(35*TS,8*TS,30)},140)}return}
    C.zs.forEach(function(z){if(b.l>0&&!z.dead&&Math.hypot(z.x-b.x,z.y-b.y)<5){z.hp-=b.d;z.f=.04;z.kx=(z.kx||0)+10;b.l=0;for(var i=0;i<3;i++)PT.push({x:z.x,y:z.y-6,vx:30+Math.random()*20,vy:(Math.random()-.5)*30,l:.3,m:.3,c:ZBLD[z.k],grav:1});if(z.hp<=0)cineKill(z)}})});
  C.bu=C.bu.filter(function(b){return b.l>0});
  C.gr.forEach(function(q){q.t+=d;if(q.t>=q.tt){q.done=1;cineBoom(q.tx,q.ty,34)}});C.gr=C.gr.filter(function(q){return !q.done});
  C.zs.forEach(function(z){if(z.dead)return;if(z.f>0)z.f-=d;
    if(z.jump>0){z.jump-=d;var k=1-z.jump/.5,v=C.ops[0];z.x=z.jx+(v.x+8-z.jx)*k;z.y=z.jy+(v.y-z.jy)*k;z.z=Math.sin(Math.PI*k)*14;z.face=-1;if(z.jump<=0)z.z=0;return}
    if(z.kx){z.x+=z.kx*d;z.kx*=Math.exp(-d*8);if(Math.abs(z.kx)<1)z.kx=0}
    if(!z.go)return;var tgt=null,bd=1e9;C.ops.forEach(function(o){var e=Math.hypot(o.x-z.x,o.y-z.y);if(e<bd){bd=e;tgt=o}});
    if(tgt&&bd<11){if(z.at<=0)z.at=.4;}else{var tx=tgt?tgt.x:0,ty=tgt?tgt.y:z.y;var dx=tx-z.x,dy=ty-z.y,dd=Math.hypot(dx,dy)||1;z.x+=dx/dd*z.sp*d;z.y+=dy/dd*z.sp*d*.6;z.face=dx>0?1:-1}
    if(z.at>0){z.at-=d;if(z.at<=0&&tgt&&bd<12){tgt.hurt=.15}}z.an+=d*Math.max(2,z.sp*.3)});
  C.ops.forEach(function(o){if(o.hurt>0)o.hurt-=d});
  PT.forEach(function(q){q.x+=q.vx*d;q.y+=q.vy*d;if(q.grav)q.vy+=120*d;else{q.vx*=Math.pow(.15,d);q.vy*=Math.pow(.15,d)}q.l-=d});PT=PT.filter(function(q){return q.l>0});
  CORPSE.forEach(function(c){c.t+=d});FXL.forEach(function(f){f.t+=d});FXL=FXL.filter(function(f){return f.t<f.tt});
  SHELL.forEach(function(s){s.t+=d;if(s.t<.3){s.x+=s.vx*d;s.y+=s.vy*d;s.vy+=200*d}});SHELL=SHELL.filter(function(s){return s.t<2});
  if(Math.random()<d*.4)sfx('groan');
}
function endIntro(){save.intro=1;persist();CINE=null;PT=[];CORPSE=[];DEC=[];FXL=[];SHELL=[];go('home')}
function drawIntro(){
  var C=CINE;if(!C){go('home');return}
  var M0=MAP;MAP=C.M;var sx=shake>0?Math.round((Math.random()*2-1)*2):0,ox=Math.round(C.cam-VW/2)+sx,oy=Math.round(8.7*TS-VH/2);
  drawGround(ox,oy);
  for(var i=0;i<DEC.length;i++){var dd=DEC[i];g.globalAlpha=dd.k?.55:.75;g.fillStyle=dd.c;dd.p.forEach(function(pp){g.fillRect(Math.round(dd.x-ox)+pp[0],Math.round(dd.y-oy)+pp[1],pp[2],pp[2])})}g.globalAlpha=1;
  var list=[];objItems(ox,oy,list);
  C.zs.forEach(function(z){if(!z.dead)list.push({y:z.y,e:z,f:function(it,a,b){drawZ(it.e,a,b)}})});
  CORPSE.forEach(function(c){list.push({y:c.e.y-1,c:c,f:function(it,a,b){drawCorpse(it.c,a,b)}})});
  C.ops.forEach(function(o){list.push({y:o.y,o:o,f:function(it,a,b){var q=it.o,mz=drawOpAt({look:q.look,key:q.key,face:q.face,aim:q.aim,mv:q.mv,walk:q.walk,kick:q.kick,w:q.w,rl:-1,melT:q.melT,melA:q.melA,roll:q.roll,hurt:q.hurt>0&&(T*20|0)%2},q.x-a,q.y-b);if(mz&&q.kick>.5){g.fillStyle='#fff3a0';g.fillRect(mz[0]-1,mz[1]-1,3,3);q.muz=mz}else q.muz=null;
    if(q.id==='riot'&&q.dash>0){g.fillStyle='rgba(255,194,75,.5)';g.fillRect(Math.round(q.x-a)-12,Math.round(q.y-b)-10,8,1)}}})});
  list.sort(function(a,b){return a.y-b.y});list.forEach(function(it){it.f(it,ox,oy)});
  SHELL.forEach(function(s){g.fillStyle='#d9b44a';g.fillRect(Math.round(s.x-ox),Math.round(s.y-oy),1,1)});
  C.bu.forEach(function(b){var x=Math.round(b.x-ox),y=Math.round(b.y-oy)-6;g.fillStyle='#f4b41a';g.fillRect(x-2,y,2,1);g.fillStyle='#fff6c0';g.fillRect(x,y,1,1)});
  C.gr.forEach(function(q){var k=q.t/q.tt,x=Math.round(q.sx+(q.tx-q.sx)*k-ox),y=Math.round(q.sy+(q.ty-q.sy)*k-oy-Math.sin(Math.PI*k)*24);g.fillStyle=OLC;g.fillRect(x-2,y-2,4,4);g.fillStyle='#556b2f';g.fillRect(x-1,y-1,2,2)});
  PT.forEach(function(q){if(q.gl)return;g.globalAlpha=Math.max(0,Math.min(1,q.l/q.m*2));g.fillStyle=q.c;g.fillRect(Math.round(q.x-ox),Math.round(q.y-oy),q.sz||1,q.sz||1)});g.globalAlpha=1;
  var L=[];C.ops.forEach(function(o){L.push({x:o.x-ox,y:o.y-oy-6,r:60});if(o.muz)L.push({x:o.muz[0],y:o.muz[1],r:26})});MAP.lamps.forEach(function(l){L.push({x:l.x-ox,y:l.y-oy-10,r:34,a:.85})});FXL.forEach(function(f){L.push({x:f.x-ox,y:f.y-oy,r:f.r*2.6*(1-f.t/f.tt)+8})});
  lightPass(L,C.t<10.6?.88:.8);
  C.zs.forEach(function(z){var Sp=z._S;if(z.dead||!Sp||z._sx==null)return;g.fillStyle=z.f>0?'#fff':'#ff3b30';Sp.eyes.forEach(function(ey){var xx=z.face<0?(Sp.w-1-ey[0]):ey[0];g.fillRect(z._sx+xx*(z._sc||1),z._sy+ey[1]*(z._sc||1),z._sc||1,z._sc||1)})});
  FXL.forEach(function(f){var k=f.t/f.tt,X=f.x-ox,Y=f.y-oy,R=f.r*(.4+.8*Math.min(1,k*2.2));g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,1-k*1.3);var gr=g.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'#fff8d6');gr.addColorStop(.35,f.c);gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(X-R,Y-R,R*2,R*2);g.globalCompositeOperation='source-over';g.globalAlpha=1});
  PT.forEach(function(q){if(!q.gl)return;g.globalAlpha=Math.max(0,Math.min(1,q.l/q.m*2));g.fillStyle=q.c;g.fillRect(Math.round(q.x-ox),Math.round(q.y-oy),1,1)});g.globalAlpha=1;
  if(C.flash>0){g.fillStyle='rgba(77,255,184,'+C.flash*.5+')';g.fillRect(0,0,VW,VH)}
  MAP=M0;
  /* letterbox + captions */
  var bh=Math.round(VH*.12);g.fillStyle='#000';g.fillRect(0,0,VW,bh+SAFE.t);g.fillRect(0,VH-bh-SAFE.b,VW,bh+SAFE.b);
  if(C.cap){var ls=wrap(C.cap,VW-16);ls.forEach(function(l,i){txt(l,VW/2,VH-bh-SAFE.b+4+i*7,'#e8e4d8',1,1,null)})}
  if(C.ts<1){txt('Slow motion',SAFE.l+4,SAFE.t+bh+3,'#ffc24b',1,0)}
  if(C.title){var k=Math.min(1,C.title*3),sc=Math.max(2,Math.min(6,Math.floor(VW*.55/tw('PIXEL')))),y=Math.round(VH*.28-(1-k)*30);g.globalAlpha=k;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,y-8,VW,sc*14+28);logo(y,sc);txt('Operation Last Light',VW/2,y+sc*12+6,'#cfc8ad',1,1);
    if(C.title>1.2&&(T*2|0)%2)txt('Tap to continue',VW/2,y+sc*12+16,'#ffd23e',1,1);g.globalAlpha=1}
  button(C.replay?'Close':'Skip',VW-SAFE.r-30,SAFE.t+2,26,11,{col:'#1a1a24',edge:'#5a5e70'},endIntro);
}

/* ---------------- THE ENDING ---------------- */
function startEnding(){ST={et:0};go('ending')}
function drawEnding(){
  var k=Math.min(1,ST.et/6);drawBackdrop(0,true);
  var gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,'rgba(255,170,90,'+(.15+.5*k)+')');gr.addColorStop(.6,'rgba(255,110,120,'+(.1+.3*k)+')');gr.addColorStop(1,'rgba(30,10,40,.4)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  var sy=VH*.35+40*(1-k);g.fillStyle='rgba(255,236,170,'+(.4+.5*k)+')';g.beginPath();g.arc(VW/2,sy,14,0,6.2832);g.fill();
  EPILOGUE.forEach(function(l,i){var a=Math.max(0,Math.min(1,ST.et-1.5-i*1.6));if(a<=0)return;g.globalAlpha=a;txt(l,VW/2,VH*.52+i*12,i===1?'#ffffff':'#fff3c0',i===1&&tw(l,2)<VW-8?2:1,1);g.globalAlpha=1});
  var n=CHARS.length;CHARS.forEach(function(c,i){var x=((i/n)*(VW+40)+ST.et*12)%(VW+40)-20;opMini(c.look,c.id,x,VH-SAFE.b-14,1,1)});
  if(ST.et>6&&(T*2|0)%2)txt('Tap to return home',VW/2,VH-SAFE.b-40,'#ffffff',1,1);
}
