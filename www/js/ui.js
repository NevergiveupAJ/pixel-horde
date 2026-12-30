/* =====================================================================
   PIXEL HORDE — SCREENS, MENUS, INPUT, MAIN LOOP
   ===================================================================== */
var cv=document.getElementById('c'),cx=cv.getContext('2d'),probe=document.getElementById('probe');
var buf=document.createElement('canvas');g=buf.getContext('2d');
var PXS=3,VW=200,VH=300,DPR=1,SAFE={t:0,r:0,b:0,l:0};
var UI={t:0,scroll:{},regions:[],down:null,ox:0,oy:0,muz:null,bossCard:null,toast:null,clip:null,tab:'rifle',act:0,pv:null,selChar:null,campCh:0,selLv:0,shopTab:'up',boardMode:'view',from:'home'};
var btns=[];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,3);cv.width=Math.max(1,Math.round(innerWidth*DPR));cv.height=Math.max(1,Math.round(innerHeight*DPR));
  PXS=Math.max(1,Math.round(Math.min(cv.width,cv.height)/170));VW=Math.ceil(cv.width/PXS);VH=Math.ceil(cv.height/PXS);buf.width=VW;buf.height=VH;g.imageSmoothingEnabled=false;
  var cs=getComputedStyle(probe),k=DPR/PXS;SAFE={t:Math.ceil(parseFloat(cs.paddingTop)*k)||0,r:Math.ceil(parseFloat(cs.paddingRight)*k)||0,b:Math.ceil(parseFloat(cs.paddingBottom)*k)||0,l:Math.ceil(parseFloat(cs.paddingLeft)*k)||0};
  LC=null;
}
function toast(s){UI.toast={s:s,t:2.6}}
function go(st){state=st;UI.t=0;UI.down=null;joyOff();var nm=document.getElementById('nm');if(nm)nm.style.display=(st==='board'&&UI.boardMode==='over')?'block':'none'}

/* ---------------- drawing helpers ---------------- */
function panel(x,y,w,h,col,edge){g.fillStyle=OLC;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=col||'#141a2e';g.fillRect(x,y,w,h);if(edge){g.fillStyle=edge;g.fillRect(x,y,w,1)}}
/* button(label, x, y, w, h, options, onTap)  options: col, tc, sc, icon, ic, sub, dis, sel, gold */
function button(label,x,y,w,h,o,fn){
  o=o||{};x=Math.round(x);y=Math.round(y);var col=o.gold?'#3a3010':o.col||'#18203a',edge=o.gold?'#ffd84d':o.sel?'#4dffb8':o.edge||'#2bd4ff';
  if(o.dis){col='#16181f';edge='#2a2d38'}
  g.fillStyle=OLC;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=col;g.fillRect(x,y,w,h);g.fillStyle=edge;g.fillRect(x,y,w,1);if(o.sel||o.gold){g.fillRect(x,y,1,h);g.fillRect(x+w-1,y,1,h);g.fillRect(x,y+h-1,w,1)}
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,y+h-2,w-2,1);
  var sc=o.sc||1,tc=o.dis?'#5a5e70':o.tc||(o.gold?'#fff3c0':'#e8fbff'),ix=0;
  if(o.icon){icon(o.icon,x+4,y+Math.round((h-7)/2),o.ic||edge,1);ix=6}
  var ly=o.sub?y+Math.round((h-5*sc-8)/2):y+Math.round((h-5*sc)/2);
  if(label)txt(label,x+w/2+ix,ly,tc,sc,1);
  if(o.sub)txt(o.sub,x+w/2+ix,ly+5*sc+3,o.dis?'#4a4e60':'#8fb5cc',1,1,null);
  if(fn&&!o.dis)btns.push({x:x,y:y,w:w,h:h,fn:fn,pad:o.pad||1,clip:UI.clip});
  else if(fn&&o.dis&&o.why)btns.push({x:x,y:y,w:w,h:h,fn:function(){toast(o.why)},clip:UI.clip});
}
function scrollBegin(id,x,y,w,h,content){var mx=Math.max(0,content-h),off=clamp(UI.scroll[id]||0,0,mx);UI.scroll[id]=off;UI.regions.push({id:id,x:x,y:y,w:w,h:h,max:mx});g.save();g.beginPath();g.rect(x,y,w,h);g.clip();UI.clip={x:x,y:y,w:w,h:h};UI.cmax=mx;UI.coff=off;return y-off}
function scrollEnd(){g.restore();var c=UI.clip;UI.clip=null;if(UI.cmax>0){var th=Math.max(8,c.h*c.h/(c.h+UI.cmax)),ty=c.y+(c.h-th)*(UI.coff/UI.cmax);g.fillStyle='#2b3350';g.fillRect(c.x+c.w-2,c.y,1,c.h);g.fillStyle='#6df0ff';g.fillRect(c.x+c.w-2,Math.round(ty),1,Math.round(th))}}
function header(title,col){var y=SAFE.t+4;txt(title,VW/2,y,col||'#6df0ff',tw(title,2)<VW-10?2:1,1);return y+14}
function footer(btnsDef){var n=btnsDef.length,W2=Math.min(VW-12,240),gap=4,bw=(W2-gap*(n-1))/n|0,x=Math.round(VW/2-W2/2),y=VH-SAFE.b-20;btnsDef.forEach(function(b,i){button(b[0],x+i*(bw+gap),y,bw,16,b[2]||{},b[1])});return y-4}
function statBar(lbl,val,pct,x,y,w,col){txt(lbl,x,y,'#8b90a8',1,0,null);var bx=x+tw(lbl)+3,bw=w-(bx-x)-tw(val)-4;g.fillStyle='#1d2038';g.fillRect(bx,y+1,bw,3);g.fillStyle=col||'#6df0ff';g.fillRect(bx,y+1,Math.round(bw*clamp(pct,0,1)),3);txt(val,x+w,y,'#ffffff',1,2,null)}
function opMini(look,key,x,y,sc,anim){var Sp=opSprites(look,key),fr=anim?Sp.run[(T*8|0)%6]:Sp.idle[(T*2|0)%2];g.drawImage(fr.r,Math.round(x-fr.w*sc/2),Math.round(y-fr.h*sc),fr.w*sc,fr.h*sc);return fr}
function gunIcon(w,x,y,sc){/* draw the gun flat at a given scale using a small canvas */var key='gi'+w.id;var c=UI[key];if(!c){c=cnv(18,9);var o=g;g=c.getContext('2d');drawGun(2,4,0,w,0,0);g=o;UI[key]=c}g.drawImage(c,Math.round(x-9*sc),Math.round(y-4*sc),18*sc,9*sc)}

/* ---------------- menu backdrop: a live night street ---------------- */
var MENU=null;
function menuInit(){var M=genCity('city',4242);var Z=[];for(var i=0;i<22;i++)Z.push({zt:Math.random()<.2?'runner':'walker',k:Math.random()<.2?1:0,x:200+Math.random()*300,y:200+Math.random()*300,a:Math.random()*6.28,an:Math.random()*4,face:1,f:0,at:0});MENU={M:M,Z:Z,cx:336,cy:336}}
function drawBackdrop(dim,noZ){
  if(!MENU)menuInit();var M0=MAP;MAP=MENU.M;MENU.cx+=Math.cos(T*.05)*.15;MENU.cy+=Math.sin(T*.04)*.12;
  var ox=Math.round(MENU.cx-VW/2),oy=Math.round(MENU.cy-VH/2);drawGround(ox,oy);
  var list=[];objItems(ox,oy,list);if(!noZ)MENU.Z.forEach(function(z){z.a+=(Math.random()-.5)*.05;var ox2=z.x,oy2=z.y;z.x+=Math.cos(z.a)*.12;z.y+=Math.sin(z.a)*.12;pushOut(z,3);if(Math.hypot(z.x-ox2,z.y-oy2)<.05)z.a+=1;z.face=Math.cos(z.a)>0?1:-1;z.an+=.05;
    if(z.x<ox-20)z.x+=VW+40;if(z.x>ox+VW+20)z.x-=VW+40;if(z.y<oy-20)z.y+=VH+40;if(z.y>oy+VH+20)z.y-=VH+40;list.push({y:z.y,e:z,f:function(it,a,b){drawZ(it.e,a,b)}})});
  list.sort(function(a,b){return a.y-b.y});list.forEach(function(it){it.f(it,ox,oy)});
  var L=[];MAP.lamps.forEach(function(l){L.push({x:l.x-ox,y:l.y-oy-10,r:34,a:.85})});lightPass(L,.9);
  if(!noZ)MENU.Z.forEach(function(z){var Sp=z._S;if(!Sp||z._sx==null)return;g.fillStyle='#ff3b30';Sp.eyes.forEach(function(ey){var xx=z.face<0?(Sp.w-1-ey[0]):ey[0];g.fillRect(z._sx+xx,z._sy+ey[1],1,1)})});
  MAP.obs.forEach(function(o){if(o.k==='lamp'){var lx=Math.round(o.x-ox),ly=Math.round(o.y-oy)-20;g.fillStyle=MAP.P.lamp;g.fillRect(lx-1,ly,3,1)}});
  MAP=M0;if(dim){g.fillStyle='rgba(6,6,16,'+dim+')';g.fillRect(0,0,VW,VH)}
}
function logo(y,sc){
  txt('Pixel',VW/2,y,'#e8eaf0',sc,1);var y2=y+sc*7;txt('Horde',VW/2,y2,'#7cf06a',sc,1);
  var x=Math.round(VW/2-tw('HORDE',sc)/2),k=0;g.fillStyle='#4dbb3e';for(var n=0;n<5;n++){var q=GL['HORDE'[n]];if('OD'.indexOf('HORDE'[n])<0)for(var i=0;i<q.w;i++)if(q.rows[4][i]==='1'&&k++%2===0){var L=Math.round((1+(Math.sin(T*1.3+k*1.7)*.5+.5)*2.5)*sc*.7);g.fillRect(x+i*sc,y2+5*sc,sc,L)}x+=(q.w+1)*sc}
  return y2+sc*5+sc*3;
}

/* ---------------- HOME ---------------- */
function drawHome(){
  drawBackdrop(.35);
  var sc=Math.max(2,Math.min(6,Math.floor(VW*.55/tw('PIXEL')),Math.floor(VH*.09/5))),y=logo(SAFE.t+8,sc);
  txt('Operation Last Light',VW/2,y,'#cfc8ad',1,1);y+=10;
  var top=y,W2=Math.min(VW-12,230),x0=Math.round(VW/2-W2/2),c=charById(save.char),w=wById(c.weapon),sk=SK[skillOf(c)];
  var ch=6*24+14+30+44+20,yy=scrollBegin('home',0,top,VW,VH-top-SAFE.b-2,ch);
  /* stats row */
  var cw=(W2-8)/3|0;[['High score',best],['Coins',save.coins||0],['Best wave',save.hiWave||0]].forEach(function(s,i){var bx=x0+i*(cw+4);panel(bx,yy,cw,18,'#0d1226','#1e3a52');txt(s[0],bx+cw/2,yy+3,'#6d86a0',1,1,null);txt(s[1],bx+cw/2,yy+10,i===1?'#ffd84d':'#6df0ff',1,1,null)});yy+=24;
  /* operator card */
  panel(x0,yy,W2,40,'#0d1730','#2bd4ff');opMini(c.look,c.id,x0+14,yy+37,2,0);
  txt('Selected operator',x0+30,yy+3,'#6d86a0',1,0,null);txt(c.name,x0+30,yy+10,'#ffffff',1,0,null);
  statBar('HP',c.health,c.health/190,x0+30,yy+18,W2-36,'#ff4d6d');statBar('SPD',c.speed,c.speed/215,x0+30,yy+24,W2-36,'#6df0ff');
  if(w){g.save();gunIcon(w,x0+40,yy+33,1);g.restore();txt(w.name,x0+52,yy+31,'#e8fbff',1,0,null)}
  icon(sk.i,x0+W2-36,yy+29,'#ffd84d',1);txt('R'+rankOf(c.id),x0+W2-4,yy+31,'#ffd84d',1,2,null);
  btns.push({x:x0,y:yy,w:W2,h:40,fn:function(){openOps()},clip:UI.clip});yy+=46;
  var B=[['Campaign','24 chapters, 240 levels',function(){openCamp()},{col:'#0c2a3a',icon:'map'}],
    ['Endless survival','How long can you last?',function(){RUN={mode:'endless'};startRun()},{col:'#0c2a3a',icon:'skull'}],
    ['Shop','Upgrades, lives, ranks',function(){go('shop')},{gold:1,icon:'shop'}]];
  B.forEach(function(b){button(b[0],x0,yy,W2,20,Object.assign({sub:b[1]},b[3]),b[2]);yy+=24});
  var hw=(W2-4)/2|0;
  button('Operators',x0,yy,hw,18,{icon:'star'},function(){openOps()});button('Armory',x0+hw+4,yy,hw,18,{icon:'dmg'},function(){openArm()});yy+=22;
  button('Settings',x0,yy,hw,18,{icon:'gear'},function(){UI.from='home';go('set')});button('Leaderboard',x0+hw+4,yy,hw,18,{icon:'trophy'},function(){UI.boardMode='view';go('board')});yy+=22;
  button('Watch the intro',x0,yy,W2,16,{icon:'play',col:'#20142a',edge:'#b36bff'},function(){startIntro(true)});
  scrollEnd();
}

/* ---------------- OPERATORS ---------------- */
function openOps(){UI.selChar=save.char;go('ops')}
function drawOps(){
  drawBackdrop(.7);var y=header('Select operator'),cols=Math.max(3,Math.min(6,(VW-8)/54|0)),tw2=((Math.min(VW-8,cols*58))-(cols-1)*3)/cols|0,x0=Math.round(VW/2-(cols*tw2+(cols-1)*3)/2),th=40;
  var infoH=52,listH=VH-y-SAFE.b-24-infoH-4,rows=Math.ceil(CHARS.length/cols),yy=scrollBegin('ops',0,y,VW,listH,rows*(th+3));
  CHARS.forEach(function(c,i){var cx2=x0+(i%cols)*(tw2+3),cy2=yy+((i/cols)|0)*(th+3),lk=isLocked(c),on=c.id===UI.selChar;
    panel(cx2,cy2,tw2,th,on?'#132a3a':'#12172b',c.locked?'#c9a227':on?'#4dd8ff':'#252c4a');if(c.locked){g.fillStyle='#c9a227';g.fillRect(cx2,cy2,1,th);g.fillRect(cx2+tw2-1,cy2,1,th);g.fillRect(cx2,cy2+th-1,tw2,1)}
    if(c.pair)opMini(c.partner.look,c.id+'p',cx2+tw2/2-5,cy2+th-8,1,on);opMini(c.look,c.id,cx2+tw2/2+(c.pair?4:0),cy2+th-8,1.5,on);
    if(lk){g.fillStyle='rgba(10,10,20,.55)';g.fillRect(cx2,cy2,tw2,th);icon('lock',cx2+tw2-9,cy2+2,'#ffd84d',1)}
    txt(c.name.replace('VIP Special: ','VIP '),cx2+tw2/2,cy2+th-6,on?'#6df0ff':'#ffffff',1,1,null);
    btns.push({x:cx2,y:cy2,w:tw2,h:th,clip:UI.clip,fn:function(){if(lk){toast(c.unlockScore?'Locked. Score '+c.unlockScore+' in one run, or unlock it in the shop.':'Locked. Unlock it in the shop.');return}UI.selChar=c.id;sfx('click')}})});
  scrollEnd();
  var c=charById(UI.selChar),w=wById(c.weapon),sk=SK[skillOf(c)],iy=y+listH+3,W2=Math.min(VW-8,260),ix=Math.round(VW/2-W2/2);
  panel(ix,iy,W2,infoH,'#12172b','#252c4a');txt(c.name,ix+4,iy+3,'#ffffff',1,0,null);txt('Rank '+rankOf(c.id)+'/5',ix+W2-4,iy+3,'#ffd84d',1,2,null);
  statBar('Health',c.health,c.health/190,ix+4,iy+11,W2/2-8,'#ff4d6d');statBar('Speed',c.speed,c.speed/215,ix+W2/2+2,iy+11,W2/2-6,'#6df0ff');
  txt('Gun: '+(w?w.name:'none'),ix+4,iy+19,'#cfd3e6',1,0,null);icon(sk.i,ix+4,iy+26,'#ffd84d',1);txt(sk.n,ix+13,iy+27,'#ffd84d',1,0,null);
  wrap(sk.d,W2-8).slice(0,2).forEach(function(l,k){txt(l,ix+4,iy+35+k*7,'#9aa0bd',1,0,null)});
  footer([['Back',function(){go('home')},{col:'#252c4a'}],['Select',function(){if(UI.selChar!==save.char){var cc=charById(UI.selChar);if(wById(cc.weapon))setSlot(0,cc.weapon)}save.char=UI.selChar;persist();go('home')},{col:'#0c3a4a'}]]);
}
function setSlot(i,id){for(var k=0;k<3;k++)if(save.slots[k]===id)save.slots[k]=null;save.slots[i]=id}

/* ---------------- ARMORY ---------------- */
function openArm(){UI.act=0;UI.pv=save.slots[0]||WEAPONS[0].id;UI.tab=(wById(UI.pv)||WEAPONS[0]).cat;go('arm')}
function drawArm(){
  drawBackdrop(.7);var y=header('Tactical armory'),W2=Math.min(VW-8,280),x0=Math.round(VW/2-W2/2),tbw=(W2-9)/4|0;
  TABS.forEach(function(tb,i){button(tb[1],x0+i*(tbw+3),y,tbw,13,{col:tb[0]===UI.tab?'#0c3a4a':'#12172b',edge:tb[0]===UI.tab?'#4dd8ff':'#252c4a'},function(){UI.tab=tb[0];UI.scroll.arm=0})});y+=17;
  var list=WEAPONS.filter(function(w){return w.cat===UI.tab}),cols=Math.max(3,Math.min(6,W2/58|0)),cw=(W2-(cols-1)*3)/cols|0,chh=30;
  var slotsH=30,pvH=40,listH=VH-y-SAFE.b-24-slotsH-pvH-8,yy=scrollBegin('arm',0,y,VW,listH,Math.ceil(list.length/cols)*(chh+3));
  list.forEach(function(w,i){var bx=x0+(i%cols)*(cw+3),by=yy+((i/cols)|0)*(chh+3),eq=save.slots.indexOf(w.id)>=0,on=UI.pv===w.id;
    panel(bx,by,cw,chh,on?'#132a3a':'#12172b',eq?'#4dffb8':on?'#4dd8ff':'#252c4a');gunIcon(w,bx+cw/2,by+7,2);wrap(w.name,cw-4).slice(0,2).forEach(function(l,k){txt(l,bx+cw/2,by+chh-7-(Math.min(2,wrap(w.name,cw-4).length)-1-k)*6,eq?'#4dffb8':'#e8eaf0',1,1,null)});
    btns.push({x:bx,y:by,w:cw,h:chh,clip:UI.clip,fn:function(){UI.pv=w.id;if(save.slots[UI.act]===w.id)save.slots[UI.act]=null;else{setSlot(UI.act,w.id);var n=save.slots.indexOf(null);if(n>=0)UI.act=n}persist();sfx('reload')}})});
  scrollEnd();y+=listH+4;
  var pw=wById(UI.pv);panel(x0,y,W2,pvH,'#12172b','#252c4a');txt('Weapon preview',x0+4,y+3,'#6d86a0',1,0,null);
  if(pw){txt(pw.name,x0+W2-4,y+3,'#ffffff',1,2,null);gunIcon(pw,x0+22,y+24,2);var sx=x0+44,sw=W2-48;
    statBar('Dmg',pw.damage+(pw.pellets?'x'+pw.pellets:''),pw.damage*(pw.pellets||1)/6,sx,y+12,sw/2-3,'#ff5a4e');statBar('Rate',pw.fireRate+'/s',pw.fireRate/9,sx+sw/2+3,y+12,sw/2-3,'#ffd23e');
    statBar('Ammo',pw.ammo,pw.ammo/100,sx,y+20,sw/2-3,'#4dffb8');statBar('Reload',pw.reload+'s',1-pw.reload/5,sx+sw/2+3,y+20,sw/2-3,'#8fb3ff');if(pw.pierce||pw.pellets)txt(pw.pierce?'Pierces '+pw.pierce+' zombies':pw.pellets+' pellets per shot',sx,y+29,'#c78bff',1,0,null)}
  y+=pvH+4;var sw2=(W2-6)/3|0;
  ['Primary','Secondary','Sidearm'].forEach(function(lb,i){var w=wById(save.slots[i]),bx=x0+i*(sw2+3),on=i===UI.act;panel(bx,y,sw2,slotsH-2,on?'#2a2410':'#12172b',on?'#ffc24b':'#252c4a');txt(lb,bx+sw2/2,y+2,'#9aa0bd',1,1,null);if(w){gunIcon(w,bx+sw2/2,y+13,1);txt(w.name.length>10?w.name.slice(0,10):w.name,bx+sw2/2,y+20,'#e8eaf0',1,1,null)}else txt('Empty',bx+sw2/2,y+13,'#5a5e70',1,1,null);
    btns.push({x:bx,y:y,w:sw2,h:slotsH-2,fn:function(){UI.act=i;if(w){UI.pv=w.id;UI.tab=w.cat}}})});
  footer([['Back',function(){go('home')},{col:'#252c4a'}],['Save loadout',function(){if(!save.slots.some(Boolean)){toast('Pick at least one gun.');return}persist();go('home')},{col:'#0c3a4a'}]]);
}

/* ---------------- CAMPAIGN ---------------- */
function unl(gn){return gn<=(save.cleared||0)+1}
function openCamp(){UI.campCh=0;UI.selLv=0;go('camp')}
function drawCamp(){
  drawBackdrop(.72);var W2=Math.min(VW-8,280),x0=Math.round(VW/2-W2/2);
  if(!UI.campCh){
    var y=header('Campaign');txt((save.cleared||0)+'/240 levels cleared',VW/2,y-3,'#8fb5cc',1,1,null);y+=6;
    var cols=W2>200?2:1,cw=(W2-(cols-1)*4)/cols|0,chh=26,yy=scrollBegin('camp',0,y,VW,VH-y-SAFE.b-24,Math.ceil(24/cols)*(chh+4));
    for(var n=1;n<=24;n++)(function(n){var d=chInfo(n),open=n===1||unl((n-1)*10+1),done=Math.max(0,Math.min(10,(save.cleared||0)-(n-1)*10)),bx=x0+((n-1)%cols)*(cw+4),by=yy+(((n-1)/cols)|0)*(chh+4);
      panel(bx,by,cw,chh,open?'#12172b':'#0e1018',done>=10?'#4dffb8':open?'#2bd4ff':'#252c4a');var c=charById(d.op);if(open)opMini(c.look,c.id,bx+8,by+chh-2,1,0);else icon('lock',bx+5,by+9,'#5a5e70',1);
      txt('Chapter '+n,bx+18,by+3,open?'#6df0ff':'#4a4e60',1,0,null);txt(d.title,bx+18,by+10,open?'#ffffff':'#5a5e70',1,0,null);txt(done+'/10 cleared'+(d.veh?'  Vehicle':'')+(STEALTH[n]?'  Stealth':'')+((n===9||n===19||n===21)?'  Sniper':''),bx+18,by+18,'#8b90a8',1,0,null);
      btns.push({x:bx,y:by,w:cw,h:chh,clip:UI.clip,fn:function(){if(!open){toast('Clear the previous chapter first.');return}UI.campCh=n;UI.selLv=0}})})(n);
    scrollEnd();footer([['Back',function(){go('home')},{col:'#252c4a'}]]);return;
  }
  var d=chInfo(UI.campCh),y2=header('Ch '+UI.campCh+': '+d.title);txt(d.env,VW/2,y2-3,'#8fb5cc',1,1,null);y2+=6;
  var bw=(W2-16)/5|0;for(var lv=1;lv<=10;lv++)(function(lv){var gn=(UI.campCh-1)*10+lv,open=unl(gn),done=gn<=(save.cleared||0),bx=x0+((lv-1)%5)*(bw+4),by=y2+((lv-1)/5|0)*20;
    button(open?(done?lv+'✓':String(lv)):'',bx,by,bw,16,{col:UI.selLv===lv?'#0c3a4a':'#12172b',edge:done?'#4dffb8':UI.selLv===lv?'#4dd8ff':'#252c4a',tc:done?'#4dffb8':'#ffffff',dis:!open,why:'Clear the previous level first.'},function(){UI.selLv=lv});if(!open)icon('lock',bx+bw/2-3,by+4,'#5a5e70',1)})(lv);
  y2+=44;var op=charById(d.op),ld=d.ld.map(function(id){var w=wById(id);return w?w.name:id}).join(', '),ih=VH-y2-SAFE.b-26;
  var yy=scrollBegin('campi',0,y2,VW,ih,120);panel(x0,yy,W2,Math.max(ih,110),'#12172b','#252c4a');var ty=yy+4;
  if(UI.selLv){var L=lvInfo(UI.campCh,UI.selLv),m=lvMode(UI.campCh,UI.selLv);txt('Level '+UI.selLv+': '+L.title,x0+4,ty,'#ffffff',1,0,null);ty+=8;wrap(L.obj,W2-30).forEach(function(l){txt(l,x0+4,ty,'#cfd3e6',1,0,null);ty+=7});ty+=2;
    wrap('Goal: '+goalDesc(L.goal),W2-30).forEach(function(l){txt(l,x0+4,ty,'#ffc24b',1,0,null);ty+=7});ty+=1;wrap('Mode: '+modeName(m),W2-30).forEach(function(l){txt(l,x0+4,ty,m?'#b36bff':'#8fb5cc',1,0,null);ty+=7});ty+=2}
  opMini(op.look,op.id,x0+W2-12,yy+30,2,0);txt('Operator: '+op.name,x0+4,ty,'#6df0ff',1,0,null);ty+=8;wrap('Loadout: '+ld,W2-30).forEach(function(l){txt(l,x0+4,ty,'#9aa0bd',1,0,null);ty+=7});
  if(d.veh){ty+=2;wrap('Driving scenes use the truck. Vehicle stops are on foot.',W2-8).forEach(function(l){txt(l,x0+4,ty,'#8b90a8',1,0,null);ty+=7})}
  scrollEnd();
  var fb=[['Back',function(){UI.campCh=0},{col:'#252c4a'}],['Story',function(){storyChapter(UI.campCh,'i',function(){go('camp')})},{col:'#20142a',edge:'#b36bff'}]];
  if(UI.selLv)fb.push(['Start',function(){startCampaign(UI.campCh,UI.selLv)},{col:'#0c3a4a'}]);footer(fb);
}
function startCampaign(ch,lv){
  var d=chInfo(ch),L=lvInfo(ch,lv);RUN={mode:'campaign',ch:ch,lv:lv,g:(ch-1)*10+lv,goal:L.goal,title:L.title,char:d.op,slots:d.ld.concat([null,null,null]).slice(0,3)};
  if(lv===1&&!save.seen['c'+ch]){save.seen['c'+ch]=1;persist();storyChapter(ch,'i',function(){startRun()})}else startRun();
}

/* ---------------- SHOP ---------------- */
function spend(c){if((save.coins||0)<c){toast('You need '+(c-(save.coins||0))+' more coins.');return false}save.coins-=c;return true}
function buyUp(it){var lv=upLv(it.id),c=upCost(it);if(it.use?(save.tok||0)>0:lv>=it.mx)return;if(!spend(c))return;if(it.use)save.tok=(save.tok||0)+1;else{save.up=save.up||{};save.up[it.id]=lv+1}persist();sfx('coin');toast(it.n+(it.use?' ready for your next run.':' upgraded!'))}
function buyOp(c){var rk=rankOf(c.id),lk=isLocked(c),cost=lk?AJC:RANKC[rk-1];if(!lk&&rk>=5)return;if(!spend(cost))return;if(lk){save.unlocked[c.id]=1;toast(c.name+' unlocked!')}else{save.rank=save.rank||{};save.rank[c.id]=rk+1;toast(c.name+' is now rank '+(rk+1)+'!')}persist();sfx('coin')}
function drawShop(){
  drawBackdrop(.72);var y=header('Shop','#ffd84d'),W2=Math.min(VW-8,280),x0=Math.round(VW/2-W2/2),co=save.coins||0;
  icon('coin',VW/2-tw(co,2)/2-11,y+1,'#ffd84d',1);txt(co,VW/2,y,'#ffd84d',2,1);y+=15;
  var hw=(W2-4)/2|0;button('Upgrades',x0,y,hw,13,{col:UI.shopTab==='up'?'#3a3010':'#12172b',edge:UI.shopTab==='up'?'#ffd84d':'#252c4a'},function(){UI.shopTab='up';UI.scroll.shop=0});
  button('Operators',x0+hw+4,y,hw,13,{col:UI.shopTab==='op'?'#3a3010':'#12172b',edge:UI.shopTab==='op'?'#ffd84d':'#252c4a'},function(){UI.shopTab='op';UI.scroll.shop=0});y+=17;
  var rh=27,items=UI.shopTab==='up'?SHOP:CHARS,yy=scrollBegin('shop',0,y,VW,VH-y-SAFE.b-24,items.length*(rh+3)+(UI.shopTab==='op'?14:0));
  if(UI.shopTab==='op'){wrap('Each rank: +6% health, +6% damage, stronger skill. Tap a name to pick that operator.',W2).forEach(function(l,i){txt(l,VW/2,yy+i*7,'#9aa0bd',1,1,null)});yy+=14}
  items.forEach(function(it,i){var by=yy+i*(rh+3);panel(x0,by,W2,rh,'#12172b','#252c4a');var bw=50,bx=x0+W2-bw-3;
    if(UI.shopTab==='up'){var lv=upLv(it.id),own=it.use&&(save.tok||0)>0,max=!it.use&&lv>=it.mx,c=upCost(it);
      icon(it.i,x0+4,by+4,'#ffd84d',2);txt(it.n,x0+22,by+3,'#ffffff',1,0,null);wrap(it.d,bx-x0-26).slice(0,2).forEach(function(l,k){txt(l,x0+22,by+10+k*7,'#9aa0bd',1,0,null)});
      if(it.mx>1)for(var k=0;k<it.mx;k++){g.fillStyle=k<lv?'#ffd84d':'#252c4a';g.fillRect(x0+22+k*7,by+rh-3,5,1)}
      button(max?'Max':own?'Ready':c,bx,by+6,bw,14,{col:max||own?'#103044':co<c?'#2a2618':'#5a4810',edge:max||own?'#6df0ff':'#ffd84d',tc:co<c&&!max&&!own?'#a89a6a':'#fff3c0',icon:max||own?null:'coin',ic:'#ffd84d'},function(){buyUp(it)})}
    else{var s=SK[skillOf(it)],rk=rankOf(it.id),lk=isLocked(it),mx=!lk&&rk>=5,cost=lk?AJC:RANKC[rk-1];
      opMini(it.look,it.id,x0+10,by+rh-2,1,0);txt(it.name,x0+22,by+3,it.id===save.char?'#4dffb8':'#ffffff',1,0,null);icon(s.i,x0+22,by+11,'#ffd84d',1);txt(s.n+'  Rank '+rk+'/5',x0+31,by+12,'#9aa0bd',1,0,null);
      for(var k2=0;k2<5;k2++){g.fillStyle=k2<rk?'#ffd84d':'#252c4a';g.fillRect(x0+22+k2*7,by+rh-3,5,1)}
      btns.push({x:x0,y:by,w:bx-x0-2,h:rh,clip:UI.clip,fn:function(){if(isLocked(it)){toast('Unlock '+it.name+' first.');return}if(it.id!==save.char){if(wById(it.weapon))setSlot(0,it.weapon)}save.char=it.id;persist();toast(it.name+' selected')}});
      button(lk?'Unlock':mx?'Max':'Rank up',bx,by+3,bw,20,{sub:mx?'':String(cost),col:mx?'#103044':co<cost?'#2a2618':'#5a4810',edge:mx?'#6df0ff':'#ffd84d',tc:'#fff3c0'},function(){buyOp(it)})}});
  scrollEnd();footer([['Back',function(){go(UI.from==='over'?'over':'home');UI.from='home'},{col:'#252c4a'}]]);
}

/* ---------------- SETTINGS ---------------- */
function drawSet(){
  drawBackdrop(.75);var y=header('Settings'),W2=Math.min(VW-8,240),x0=Math.round(VW/2-W2/2);
  panel(x0,y,W2,30,'#12172b','#252c4a');txt('Sound effects volume',x0+4,y+3,'#ffffff',1,0,null);var v=save.vol==null?.6:save.vol;
  button('-',x0+4,y+12,16,14,{},function(){save.vol=Math.max(0,Math.round((v-.1)*10)/10);persist();sfx('herb')});button('+',x0+W2-20,y+12,16,14,{},function(){save.vol=Math.min(1,Math.round((v+.1)*10)/10);persist();sfx('herb')});
  bar(x0+24,y+17,W2-48,3,v,'#2bd4ff','#1d2038');txt(Math.round(v*100)+'%',VW/2,y+22,'#cfd3e6',1,1,null);y+=36;
  [['Minimap','mini'],['Screen shake','shake']].forEach(function(s){panel(x0,y,W2,20,'#12172b','#252c4a');txt(s[0],x0+4,y+8,'#ffffff',1,0,null);var on=save[s[1]]!==0;
    button('On',x0+W2-62,y+3,28,14,{col:on?'#0c3a4a':'#12172b',edge:on?'#4dd8ff':'#252c4a'},function(){save[s[1]]=1;persist()});button('Off',x0+W2-31,y+3,28,14,{col:!on?'#0c3a4a':'#12172b',edge:!on?'#4dd8ff':'#252c4a'},function(){save[s[1]]=0;persist()});y+=24});
  panel(x0,y,W2,34,'#12172b','#252c4a');txt('Progress',x0+4,y+3,'#ffffff',1,0,null);button(UI.rst?'Tap again to confirm':'Reset progress',x0+4,y+12,W2-8,16,{col:UI.rst?'#5a1018':'#252c4a',edge:'#ff4d6d'},function(){if(!UI.rst){UI.rst=3;return}UI.rst=0;save.coins=0;save.hiWave=0;save.cleared=0;save.unlocked={};save.up={};save.rank={};save.tok=0;save.seen={};best=0;try{localStorage.setItem('pixelhorde2_best',0)}catch(e){}persist();toast('Progress reset')});y+=40;
  wrap('Keyboard: WASD move, Space or Shift dodge, E skill, 1-3 guns, M map, P pause.',W2).forEach(function(l){txt(l,VW/2,y,'#6d7390',1,1,null);y+=7});
  footer([['Back',function(){go(UI.from||'home')},{col:'#252c4a'}]]);
}

/* ---------------- LEADERBOARD (shared database when published) ---------------- */
var DB=null,UID=null,canWrite=true,LB=[],dbErr='',lbSaved=false,lbMsg='';
function initDb(){if(!window.claude||!window.claude.use)return;Promise.resolve().then(async function(){
  try{var u=await window.claude.use('user');if(u){UID=await u.id();if(u.can&&u.can('data.write')===false)canWrite=false}
    DB=await window.claude.use('db');if(DB){DB.collection('scores').orderBy('score','desc').limit(10).onSnapshot(function(s){LB=s.docs.map(function(d){var x=d.data()||{};return{id:d.id,name:String(x.name||'Player').slice(0,12),score:+x.score||0}});dbErr=''},function(e){dbErr=(e&&e.code)||'error'})}}catch(e){DB=null}})}
async function submitScore(){
  if(!DB||!UID||!canWrite||lbSaved)return;var nm=document.getElementById('nm'),name=(nm.value||'').trim().slice(0,12)||'Player';try{localStorage.setItem('pixelhorde2_name',name)}catch(e){}
  try{var ref=DB.doc('scores/'+UID),c=await ref.get(),old=c.exists?(+c.data().score||0):0;
    if(lastScore>old){await ref.set({name:name,score:lastScore,at:Date.now()});lbMsg='Score saved!'}else{if(c.exists&&c.data().name!==name)await ref.update({name:name});lbMsg='Your best on the board is '+old+'.'}lbSaved=true}catch(e){lbMsg='Could not save: '+((e&&e.code)||'error')}
}
function drawBoard(){
  drawBackdrop(.78);var y=header('Leaderboard','#ffd84d'),W2=Math.min(VW-8,240),x0=Math.round(VW/2-W2/2);
  if(UI.boardMode==='over'){txt('Your score: '+lastScore,VW/2,y,'#ffffff',1,1);y+=9;var nm=document.getElementById('nm');if(nm)nm.style.top=Math.round(y*PXS/DPR)+'px';y+=Math.ceil(46*DPR/PXS)+2;
    button(lbSaved?'Saved':'Submit score',x0,y,W2,12,{dis:!(DB&&UID&&canWrite)||lbSaved},function(){submitScore()});y+=16}
  for(var i=0;i<10;i++){var r=LB[i];panel(x0,y,W2,11,r&&r.id===UID?'#123a2a':'#12172b',r&&r.id===UID?'#4dffb8':null);if(r){txt((i+1)+'. '+r.name,x0+4,y+3,'#ffffff',1,0,null);txt(r.score,x0+W2-4,y+3,'#ffd84d',1,2,null)}else txt((i+1)+'.',x0+4,y+3,'#3a4060',1,0,null);y+=13}
  var n=lbMsg||(!DB?'The online leaderboard works in the published version when you are signed in.':dbErr?'Leaderboard error: '+dbErr:UI.boardMode==='over'&&(!UID||!canWrite)?'Your access is view-only, so scores cannot be posted.':!LB.length?'No scores yet. Be the first!':'');
  wrap(n,W2).forEach(function(l){txt(l,VW/2,y+2,'#9aa0bd',1,1,null);y+=7});
  footer([['Back',function(){go(UI.boardMode==='over'?'over':'home')},{col:'#252c4a'}]]);
}

/* ---------------- IN-GAME OVERLAYS ---------------- */
function pauseGame(){if(state!=='play')return;go('pause')}
function drawPick(){
  g.fillStyle='rgba(7,8,15,.86)';g.fillRect(0,0,VW,VH);var W2=Math.min(VW-12,240),x0=Math.round(VW/2-W2/2),ch=34,gap=6,tot=3*ch+2*gap,y0=Math.round((VH-tot)/2+10);
  txt('Level '+lvl,VW/2,y0-24,'#4dffb8',2,1);txt('Pick a perk',VW/2,y0-10,'#9aa0bd',1,1);
  choices.forEach(function(c,i){var y=y0+i*(ch+gap),col=RCOL[c.r||0],a=Math.min(1,UI.t*4-i*.4);if(a<=0)return;y+=Math.round((1-a)*10);
    panel(x0,y,W2,ch,c.r===2?'#2a2210':c.r===1?'#1d1533':'#161a33',col);g.fillStyle=col;g.fillRect(x0,y+ch-1,W2,1);g.fillRect(x0,y,1,ch);g.fillRect(x0+W2-1,y,1,ch);
    icon(c.i,x0+6,y+10,col,2);txt(c.n,x0+26,y+5,'#ffffff',1,0,null);if(c.tag)txt(c.tag,x0+W2-4,y+5,col,1,2,null);if(c.r)txt(RNAME[c.r],x0+W2-4,y+ch-8,col,1,2,null);
    wrap(c.d,W2-34).slice(0,2).forEach(function(l,k){txt(l,x0+26,y+14+k*7,'#aab0c8',1,0,null)});
    if(UI.t>.35)btns.push({x:x0,y:y,w:W2,h:ch,fn:function(){c.f();state='play';sfx('lvl')}})});
  if(S.rr>0)button('Reroll ('+S.rr+')',VW/2-40,y0+tot+8,80,14,{gold:1,icon:'dice',ic:'#ffd84d'},function(){S.rr--;choices=rollChoices();UI.t=.3;sfx('lvl')});
}
function perkList(){var a=[];UP.forEach(function(u){var n=S&&S.ups&&S.ups[u.n];if(n)a.push([u.i,u.n+(n>1?' x'+n:''),RCOL[u.r]])});return a}
function drawPause(){
  g.fillStyle='rgba(7,8,15,.82)';g.fillRect(0,0,VW,VH);var W2=Math.min(VW-12,200),x0=Math.round(VW/2-W2/2),y=SAFE.t+Math.round(VH*.12);
  txt('Paused',VW/2,y,'#e8fbff',3,1);y+=20;txt(RUN.mode==='endless'?'Wave '+Math.max(1,WV.n)+'. '+fmtT(t)+' survived.':'Ch '+RUN.ch+'-'+RUN.lv+': '+RUN.title,VW/2,y,'#9aa0bd',1,1);y+=10;
  var pl=perkList();if(!pl.length){txt('No perks yet. Level up to pick some.',VW/2,y,'#6d7390',1,1);y+=10}
  else{var cols=Math.max(1,W2/98|0);pl.forEach(function(q,i){var px=x0+(i%cols)*(W2/cols),py=y+((i/cols)|0)*9;icon(q[0],px,py,q[2],1);txt(q[1],px+9,py+1,'#cfd3e6',1,0,null)});y+=Math.ceil(pl.length/cols)*9+4}
  [['Resume',function(){go('play')},{col:'#0c3a4a'}],['Settings',function(){UI.from='pause';go('set')}],['Restart',function(){startRun()}],['Quit to home',function(){go('home')},{col:'#3a1018',edge:'#ff4d6d'}]].forEach(function(b){button(b[0],x0,y,W2,16,b[2]||{},b[1]);y+=20});
  wrap('Keys: WASD move, Space dodge, E skill, 1-3 guns',W2).forEach(function(l,i){txt(l,VW/2,y+2+i*7,'#4a5070',1,1,null)});
}
function drawOver(){
  var a=Math.min(1,overT*1.2);if(overT<.9&&!lastWin)return;
  if(RUN.outro&&lastWin&&overT>.6){RUN.outro=false;var ch=RUN.ch;storyChapter(ch,'o',function(){if(ch===24)startEnding();else go('over')});return}
  g.fillStyle=lastWin?'rgba(4,20,16,'+.8*a+')':'rgba(30,4,12,'+.84*a+')';g.fillRect(0,0,VW,VH);
  var W2=Math.min(VW-12,220),x0=Math.round(VW/2-W2/2),y=SAFE.t+10,camp=RUN.mode==='campaign';
  var title=camp?(lastWin?'Level complete':'Mission failed'):'Game over';txt(title,VW/2,y,lastWin?'#4dffb8':'#ff4d6d',tw(title,3)<VW-10?3:2,1);y+=20;
  if(newBest){txt('New high score',VW/2,y,(T*3|0)%2?'#ffc24b':'#fff3a0',1,1);y+=9}
  var rows=camp?[['Level','Ch '+RUN.ch+'-'+RUN.lv],[RUN.goal.t==='boss'?'Boss':'Goal',RUN.goal.t==='boss'?(bossDown?'Defeated':'Still alive'):goalHUD()],['Kills',kills],['Best combo',bestCombo],['Coins earned','+'+(RUN.earn||0)],['Total coins',save.coins||0]]
    :[['Waves survived',WV.cleared],['Total kills',kills],['Time survived',fmtT(t)],['Highest wave',Math.max(1,WV.n)],['Best combo',bestCombo],['Coins earned','+'+(RUN.earn||0)]];
  var cw=(W2-4)/2|0;rows.forEach(function(r,i){var bx=x0+(i%2)*(cw+4),by=y+((i/2)|0)*20;panel(bx,by,cw,17,'#0d1226','#1e3a52');txt(r[0],bx+cw/2,by+3,'#6d86a0',1,1,null);txt(r[1],bx+cw/2,by+10,'#6df0ff',1,1,null)});y+=Math.ceil(rows.length/2)*20+2;
  panel(x0,y,W2,22,'#0d1226','#2bd4ff');txt('Final score',VW/2,y+3,'#6d86a0',1,1,null);txt(lastScore,VW/2,y+10,'#e8fbff',2,1);y+=28;
  var sub='Best score '+best+'. +'+(RUN.earn||0)+' coins.'+(RUN.unl?' '+RUN.unl+' unlocked!':'');wrap(sub,W2).forEach(function(l){txt(l,VW/2,y,'#9aa0bd',1,1,null);y+=7});y+=3;
  if(overT<1.4)return;
  var B=[];
  if(camp){if(lastWin&&RUN.g<240)B.push(['Next level',function(){var gn=RUN.g;startCampaign(Math.floor(gn/10)+1,gn%10+1)},{col:'#0c3a4a'}]);B.push(['Retry',function(){startRun()},{}]);B.push(['Menu',function(){go('home')},{col:'#252c4a'}])}
  else{B.push(['Retry',function(){RUN={mode:'endless'};startRun()},{col:'#0c3a4a'}]);B.push(['Shop',function(){UI.from='over';go('shop')},{gold:1}]);B.push(['Return to home',function(){go('home')},{col:'#252c4a'}]);B.push(['Submit to leaderboard',function(){UI.boardMode='over';lbSaved=false;lbMsg='';try{document.getElementById('nm').value=localStorage.getItem('pixelhorde2_name')||''}catch(e){}go('board')},{col:'#20142a',edge:'#b36bff'}])}
  B.forEach(function(b){button(b[0],x0,y,W2,15,b[2],b[1]);y+=19});
}

/* ---------------- INPUT ---------------- */
function lp(e){return{x:e.clientX*(cv.width/Math.max(1,innerWidth))/PXS,y:e.clientY*(cv.height/Math.max(1,innerHeight))/PXS}}
function hitBtn(p){for(var i=btns.length-1;i>=0;i--){var b=btns[i],pd=b.pad||0;if(b.clip&&(p.x<b.clip.x||p.x>b.clip.x+b.clip.w||p.y<b.clip.y||p.y>b.clip.y+b.clip.h))continue;if(p.x>=b.x-pd&&p.x<=b.x+b.w+pd&&p.y>=b.y-pd&&p.y<=b.y+b.h+pd)return b}return null}
cv.addEventListener('pointerdown',function(e){
  e.preventDefault();audioOn();var p=lp(e);
  if(state==='play'){var b=hitBtn(p);if(b){b.fn();return}if(RUN.sniper){if(!scp)scp={id:e.pointerId,x:p.x,y:p.y};return}if(joy.id===null){joy.id=e.pointerId;joy.ox=p.x;joy.oy=p.y;joy.dx=joy.dy=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}}return}
  var reg=null;for(var i=0;i<UI.regions.length;i++){var r=UI.regions[i];if(p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h)reg=r}
  UI.down={x:p.x,y:p.y,id:e.pointerId,moved:false,reg:reg,off:reg?UI.scroll[reg.id]||0:0};
});
cv.addEventListener('pointermove',function(e){
  var p=lp(e);
  if(state==='play'){if(RUN.sniper&&scp&&e.pointerId===scp.id){cxh=clamp(cxh+(p.x-scp.x)*1.5,4,VW-4);cyh=clamp(cyh+(p.y-scp.y)*1.5,SAFE.t+4,VH-30);scp.x=p.x;scp.y=p.y;return}
    if(e.pointerId!==joy.id)return;var R=18,dx=p.x-joy.ox,dy=p.y-joy.oy,d=Math.hypot(dx,dy);if(d>R){joy.ox+=dx/d*(d-R);joy.oy+=dy/d*(d-R);dx=p.x-joy.ox;dy=p.y-joy.oy}joy.dx=dx/R;joy.dy=dy/R;return}
  var D=UI.down;if(!D||e.pointerId!==D.id)return;if(Math.abs(p.y-D.y)>4||Math.abs(p.x-D.x)>6)D.moved=true;if(D.reg&&D.moved)UI.scroll[D.reg.id]=clamp(D.off-(p.y-D.y),0,D.reg.max);
});
function pup(e){
  if(state==='play'){if(RUN.sniper&&scp&&e.pointerId===scp.id){scp=null;if(e.type==='pointerup')sniperShot();return}if(e.pointerId===joy.id)joyOff();return}
  var D=UI.down;if(!D||e.pointerId!==D.id)return;UI.down=null;if(D.moved)return;var b=hitBtn(lp(e));if(b){b.fn();sfx('tap')}else if(state==='story'||state==='intro')advanceStory();
}
cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
cv.addEventListener('wheel',function(e){var p=lp(e);UI.regions.forEach(function(r){if(p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h)UI.scroll[r.id]=clamp((UI.scroll[r.id]||0)+e.deltaY/PXS*.5,0,r.max)})},{passive:true});
var KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',function(e){
  if(e.target&&e.target.tagName==='INPUT')return;audioOn();var k=KM[e.code];if(k){keys[k]=1;e.preventDefault()}
  if(e.code==='Escape'||e.code==='KeyP'){if(state==='play')pauseGame();else if(state==='pause')go('play');return}
  if(state==='play'){if(e.code==='Space'||e.code==='ShiftLeft'||e.code==='ShiftRight'){e.preventDefault();doRoll()}if(e.code==='KeyE'||e.code==='KeyQ')useSkill();if(e.code==='KeyM')MM.big=!MM.big;var n='123'.indexOf(e.key);if(n>=0&&LO[n]){cur=n;P.cd=Math.max(P.cd,.15)}}
  if(state==='pick'){var n2='123'.indexOf(e.key);if(n2>=0&&choices[n2]&&UI.t>.35){choices[n2].f();state='play'}if((e.code==='KeyR')&&S.rr>0){S.rr--;choices=rollChoices()}}
  if((state==='story'||state==='intro')&&(e.code==='Space'||e.code==='Enter')){e.preventDefault();advanceStory()}
});
addEventListener('keyup',function(e){var k=KM[e.code];if(k)keys[k]=0});
addEventListener('blur',function(){for(var k in keys)keys[k]=0;if(state==='play')pauseGame()});
document.addEventListener('visibilitychange',function(){if(document.hidden&&state==='play')pauseGame()});
document.addEventListener('touchmove',function(e){if(!(e.target&&e.target.tagName==='INPUT'))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',function(e){e.preventDefault()});
cv.addEventListener('contextmenu',function(e){e.preventDefault()});
addEventListener('resize',resize);

/* ---------------- MAIN LOOP ---------------- */
function render(){
  btns=[];UI.regions=[];g.globalAlpha=1;g.globalCompositeOperation='source-over';
  switch(state){
    case 'home':drawHome();break;case 'ops':drawOps();break;case 'arm':drawArm();break;case 'camp':drawCamp();break;case 'shop':drawShop();break;
    case 'set':if(UI.from==='pause'){renderPlay();g.fillStyle='rgba(6,6,16,.6)';g.fillRect(0,0,VW,VH)}drawSet();break;
    case 'board':drawBoard();break;case 'story':drawStory();break;case 'intro':drawIntro();break;case 'ending':drawEnding();break;
    default:renderPlay();if(state==='play'){if(joy.id!==null){g.globalAlpha=.35;g.strokeStyle='#e8eaf0';g.lineWidth=1;g.beginPath();g.arc(Math.round(joy.ox)+.5,Math.round(joy.oy)+.5,18,0,6.2832);g.stroke();g.globalAlpha=.55;g.fillStyle='#e8eaf0';g.beginPath();g.arc(Math.round(joy.ox+joy.dx*18),Math.round(joy.oy+joy.dy*18),6,0,6.2832);g.fill();g.globalAlpha=1}
      if(RUN.sniper){var r=7;g.strokeStyle='rgba(255,60,90,.95)';g.lineWidth=1;g.beginPath();g.arc(Math.round(cxh)+.5,Math.round(cyh)+.5,r,0,6.2832);g.moveTo(cxh-r-4,cyh+.5);g.lineTo(cxh-2,cyh+.5);g.moveTo(cxh+2,cyh+.5);g.lineTo(cxh+r+4,cyh+.5);g.moveTo(cxh+.5,cyh-r-4);g.lineTo(cxh+.5,cyh-2);g.moveTo(cxh+.5,cyh+2);g.lineTo(cxh+.5,cyh+r+4);g.stroke()}
      drawHUD();drawMsg()}
      if(state==='pick')drawPick();else if(state==='pause')drawPause();else if(state==='over')drawOver();
  }
  if(UI.toast&&UI.toast.t>0){var w=Math.min(VW-12,tw(UI.toast.s)+12),ls=wrap(UI.toast.s,w-8);panel(VW/2-w/2,VH-SAFE.b-46-ls.length*7,w,ls.length*7+6,'#c9a227');ls.forEach(function(l,i){txt(l,VW/2,VH-SAFE.b-43-ls.length*7+i*7,'#07080f',1,1,null)})}
  cx.imageSmoothingEnabled=false;cx.drawImage(buf,0,0,VW*PXS,VH*PXS);
}
var last=performance.now();
function frame(now){
  var dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
  try{UI.t+=dt;if(UI.toast)UI.toast.t-=dt;if(UI.bossCard)UI.bossCard.t-=dt;if(UI.rst>0)UI.rst-=dt;
    if(state==='story'||state==='intro'||state==='ending')updStory(dt);else if(state==='play'||state==='over')update(dt);else T+=dt;
    render()}catch(err){console.error(err)}
  requestAnimationFrame(frame);
}
resize();initDb();
if(!save.intro)startIntro(false);else go('home');
requestAnimationFrame(frame);
