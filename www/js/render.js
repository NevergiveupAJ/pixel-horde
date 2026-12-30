/* =====================================================================
   PIXEL HORDE — DRAWING THE BATTLE
   ===================================================================== */
/* ---- an operator: o = {look,key,x,y,face,aim,mv,walk,kick,w,rl,melT,melA,roll,rollSg,dead,hurt,alpha,partner} ---- */
function drawOpAt(o,sx,sy){
  var Sp=opSprites(o.look,o.key),fr,an='idle';
  if(o.dead!=null)fr=Sp.dead[Math.min(2,o.dead/.12|0)];
  else if(o.roll!=null){fr=Sp.roll[((o.roll*4|0)%4+4)%4]}
  else if(o.mv>.1){fr=Sp.run[((o.walk/6.2832*6|0)%6+6)%6];an='run'}
  else fr=Sp.idle[(T*2|0)%2];
  var x0=Math.round(sx-fr.w/2),y0=Math.round(sy-fr.h+1);
  g.globalAlpha=o.alpha==null?1:o.alpha;
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(Math.round(sx)-4,Math.round(sy)-1,9,2);
  if(o.dead!=null||o.roll!=null){g.drawImage(o.face<0?fr.l:fr.r,x0,y0+(o.roll!=null?4:0));g.globalAlpha=1;return null}
  var a=o.aim,ca=Math.cos(a),sa=Math.sin(a),f=o.face,bodyY=y0+(an==='run'&&((o.walk/6.2832*6|0)%3===1)?1:0);
  var shx=Math.round(sx+f*1),shy=y0+9,rlp=o.rl,tilt=0,mel=o.melT>0;
  if(rlp>=0){tilt=Math.sin(Math.min(1,rlp)*Math.PI)*.9*(ca<0?-1:1)}
  if(mel){a=o.melA+(ca<0?-1:1)*.6;tilt=0}
  var hx=shx+Math.cos(a)*2,hy=shy+1+Math.sin(a)*2,back=Math.sin(a)<-.35,muz=null;
  var L=o.look;
  function gun(){muz=drawGun(hx,hy,a,o.w,o.kick,tilt);
    /* reload: the magazine comes out and goes back in */
    if(rlp>=0&&rlp<1){var mx=Math.round(hx+Math.cos(a)*3),my=Math.round(hy+Math.sin(a)*3+(rlp<.5?rlp*8:(1-rlp)*8));g.fillStyle='#1a1a1f';g.fillRect(mx,my,2,3)}}
  function farArm(){pline(sx-f*2,shy,a+(f>0?.25:-.25),4,shade(L.top,.7))}
  function nearArm(){var e=pline(shx,shy,a,2,L.top);g.fillStyle=L.skin;g.fillRect(Math.round(hx+Math.cos(a)*1),Math.round(hy+Math.sin(a)*1),1,1)}
  if(back){farArm();gun();g.drawImage(o.hurt?(f<0?fr.wl:fr.wr):(f<0?fr.l:fr.r),x0,bodyY);nearArm()}
  else{farArm();g.drawImage(o.hurt?(f<0?fr.wl:fr.wr):(f<0?fr.l:fr.r),x0,bodyY);gun();nearArm()}
  /* knife slash arc */
  if(mel){var k=1-o.melT/.28,a0=o.melA-1.3,a1=o.melA+1.3,n=10;for(var i=0;i<n;i++){var u=i/(n-1);if(u>k+.15||u<k-.45)continue;var aa=a0+(a1-a0)*u,r=8+Math.sin(u*Math.PI)*3;g.fillStyle=u>k-.1?'#ffffff':'#ffe9a0';g.fillRect(Math.round(sx+Math.cos(aa)*r),Math.round(shy+Math.sin(aa)*r*.8),1,1)}}
  g.globalAlpha=1;
  return muz;
}
function playerObj(){
  var o=LO[cur],r=o.rl>0?1-o.rl/o.w.reload:-1;
  return{look:CH.look,key:CH.id,x:P.x,y:P.y,face:face,aim:ba,mv:mov,walk:walk,kick:kick,w:o.w,rl:r,melT:P.melT,melA:P.melA,
    roll:RL.t>0&&!RL.bash?(1-RL.t/RL.T)*RL.sg:null,dead:state==='over'&&!lastWin?P.dead:null,hurt:P.hurtT>0&&(T*20|0)%2,alpha:(CLK>0?.35:1)*(P.inv>0&&(T*20|0)%2?.5:1)};
}
function drawPlayerItem(it,ox,oy){
  var sx=P.x-ox,sy=P.y-oy,o=playerObj();
  if(RUN.drive){drawTruck(sx,sy);sy-=6}
  if(CH.pair&&o.dead==null){var pl=CH.partner.look,o2={look:pl,key:CH.id+'p',face:Math.cos(ba2)>=0?1:-1,aim:ba2,mv:o.mv,walk:o.walk+3,kick:o.kick,w:o.w,rl:o.rl,melT:0,alpha:o.alpha};drawOpAt(o2,sx-face*5,sy-1)}
  var muz=drawOpAt(o,sx,sy);
  if(muz&&kick>.5&&o.dead==null){g.fillStyle='#fff3a0';g.fillRect(muz[0]-1,muz[1]-1,3,3);g.fillStyle='#fff';g.fillRect(muz[0],muz[1],1,1);UI.muz=[muz[0],muz[1]]}else UI.muz=null;
  if(o.dead==null&&RL.t<=0){var bw=14,bx=Math.round(sx-bw/2),by=Math.round(sy-23);g.fillStyle=OLC;g.fillRect(bx-1,by-1,bw+2,4);g.fillStyle='#3a1018';g.fillRect(bx,by,bw,2);g.fillStyle='#ff4d6d';g.fillRect(bx,by,Math.round(bw*Math.max(0,P.hp)/P.mhp),2);
    var cw=LO[cur];if(cw.rl>0){g.fillStyle='#252c4a';g.fillRect(bx,by+3,bw,1);g.fillStyle='#ffc24b';g.fillRect(bx,by+3,Math.round(bw*(1-cw.rl/cw.w.reload)),1)}}
  if(WALL>0){g.globalAlpha=.4+.2*Math.sin(T*8);g.strokeStyle='#ffd84d';g.lineWidth=1;g.beginPath();for(var h=0;h<7;h++){var ha=h*1.0472+.5236;g.lineTo(Math.round(sx+Math.cos(ha)*11)+.5,Math.round(sy-8+Math.sin(ha)*12)+.5)}g.stroke();g.globalAlpha=1}
}
function drawTruck(sx,sy){
  var x=Math.round(sx),y=Math.round(sy);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x-6,y-8,14,22);
  g.fillStyle=OLC;g.fillRect(x-7,y-12,14,24);g.fillStyle='#55633b';g.fillRect(x-6,y-11,12,22);g.fillStyle='#6b7b4c';g.fillRect(x-6,y-11,12,7);
  g.fillStyle='rgba(143,232,255,.75)';g.fillRect(x-5,y-10,10,2);g.fillStyle='#2b3320';g.fillRect(x-5,y-2,10,11);g.fillStyle='#ff4d4d';g.fillRect(x-6,y+10,2,1);g.fillRect(x+4,y+10,2,1);
  g.fillStyle='#fff3c0';g.fillRect(x-5,y-12,2,1);g.fillRect(x+3,y-12,2,1);
}
/* ---- zombies ---- */
function zSet(e){if(e.boss&&e.zt==='boss')return bossSprites(BOSSES[e.boss]?e.boss:'__sm');return zSprites(e.zt,ZCOL[e.k]||'#ff4d6d',e.gold)}
BOSSES.__sm={body:'brute',c:'#ff2e63',power:'charge'};
function drawZ(e,ox,oy){
  var Sp=zSet(e),sc=Sp.sc||1,fr;
  if(e.at>0)fr=Sp.att[e.at>.2?0:1];else if(e.ls===1&&Sp.crouch)fr=Sp.crouch;else fr=Sp.walk[((e.an|0)%Sp.walk.length+Sp.walk.length)%Sp.walk.length];
  var w=fr.w*sc,h=fr.h*sc,sx=Math.round(e.x-ox-w/2),sy=Math.round(e.y-oy-h+1-(e.z||0));
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(Math.round(e.x-ox-w/2+2),Math.round(e.y-oy-1),w-4,2);
  var img=e.f>0?(e.face<0?fr.wl:fr.wr):(e.face<0?fr.l:fr.r);
  if(e.cs===1&&e.boss){sx+=Math.round(Math.sin(T*60))}
  g.drawImage(img,sx,sy,w,h);
  if(e.fz>0){g.globalAlpha=.45;g.drawImage(e.face<0?fr.wl:fr.wr,sx,sy,w,h);g.globalAlpha=1;g.fillStyle='rgba(150,220,255,.5)';g.fillRect(sx,sy+h-3,w,3)}
  if(e.rage>0&&(T*10|0)%2){g.fillStyle='#ff3b30';g.fillRect(sx+w/2|0,sy-3,1,2)}
  if(e.pt&&!e.hunt&&e.al>0){txt(e.al>.6?'!':'?',sx+w/2,sy-8,e.al>.6?'#ff4d6d':'#ffd65a',1,1)}
  if((e.k===2||e.boss)&&e.hp<e.mx){var bw=Math.min(24,w),bx=Math.round(e.x-ox-bw/2);g.fillStyle=OLC;g.fillRect(bx-1,sy-4,bw+2,3);g.fillStyle='#ff4d6d';g.fillRect(bx,sy-3,Math.round(bw*Math.max(0,e.hp)/e.mx),1)}
  e._sx=sx;e._sy=sy;e._sc=sc;e._S=Sp;
}
function drawCorpse(c,ox,oy){
  var e=c.e,Sp=zSet(e),sc=Sp.sc||1,fr=Sp.dead[c.t<.1?0:c.t<.22?1:2],w=fr.w*sc,h=fr.h*sc;
  g.globalAlpha=c.t>2.6?Math.max(0,1-(c.t-2.6)/1.4):1;
  g.drawImage(c.face<0?fr.l:fr.r,Math.round(e.x-ox-w/2),Math.round(e.y-oy-h+1),w,h);g.globalAlpha=1;
}
function drawTurret(u,ox,oy){var x=Math.round(u.x-ox),y=Math.round(u.y-oy);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-4,y-1,9,2);pline(x,y-6,2.2,6,'#59606b');pline(x,y-6,.9,6,'#59606b');g.fillStyle=OLC;g.fillRect(x-3,y-10,7,5);g.fillStyle='#6b7380';g.fillRect(x-2,y-9,5,3);pline(x,y-8,u.a,7-(u.k||0)*2,'#2a2d33');g.fillStyle=(T*4|0)%2?'#4dffb8':'#2bd4ff';g.fillRect(x-1,y-9,1,1);var k=Math.max(0,u.t/u.tt);g.fillStyle='#4dffb8';g.fillRect(x-4,y+2,Math.round(9*k),1)}
function drawCrateItem(c,ox,oy){
  var z0=c.t<2.2?(1-c.t/2.2)*110:0,x=Math.round(c.x-ox),y=Math.round(c.y-oy-z0);
  if(z0>0){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-4,Math.round(c.y-oy),9,2);g.strokeStyle='#cfd3e6';g.lineWidth=1;g.beginPath();g.moveTo(x-6.5,y-14);g.lineTo(x-2.5,y-6);g.moveTo(x+6.5,y-14);g.lineTo(x+2.5,y-6);g.stroke();g.fillStyle='#f4f6fb';g.fillRect(x-7,y-17,15,3);g.fillRect(x-5,y-19,11,2);g.fillStyle='#ff7a3d';g.fillRect(x-1,y-19,3,5)}
  g.fillStyle=OLC;g.fillRect(x-5,y-8,11,9);g.fillStyle='#7d8d5a';g.fillRect(x-4,y-7,9,7);g.fillStyle='#4f5b36';g.fillRect(x-4,y-4,9,1);g.fillStyle='#ffd84d';g.fillRect(x,y-7,1,7);
  if(!z0&&(T*2|0)%2)txt('Supply',x,y-16,'#8fe8ff',1,1);
}
/* ---- the whole battle scene ---- */
function renderPlay(){
  var sx0=0,sy0=0;if(shake>0&&save.shake!==0){var m=Math.min(3,Math.ceil(shake*6));sx0=Math.round((Math.random()*2-1)*m);sy0=Math.round((Math.random()*2-1)*m)}
  var ox=Math.round(CAM.x-VW/2)+sx0,oy=Math.round(CAM.y-VH/2)+sy0,i;
  UI.ox=ox;UI.oy=oy;
  drawGround(ox,oy);
  /* ground layer */
  for(i=0;i<DEC.length;i++){var d=DEC[i],bx=Math.round(d.x-ox),by=Math.round(d.y-oy);if(bx<-20||by<-20||bx>VW+20||by>VH+20)continue;g.globalAlpha=Math.min(1,(28-d.t)/6)*(d.k?.55:.75);g.fillStyle=d.c;for(var q=0;q<d.p.length;q++){var pp=d.p[q];g.fillRect(bx+pp[0],by+pp[1],pp[2],pp[2])}}
  g.globalAlpha=1;
  pools.forEach(function(q){var x=Math.round(q.x-ox),y=Math.round(q.y-oy);g.globalAlpha=Math.min(1,q.l)*.7;g.fillStyle='#4a8a1a';g.fillRect(x-5,y-2,11,4);g.fillRect(x-3,y-3,7,6);g.fillStyle='#9bf55a';if((T*6|0)%2)g.fillRect(x-1+((q.x|0)%3),y-1,1,1);g.globalAlpha=1});
  FIRE.forEach(function(f){var x=f.x-ox,y=f.y-oy,a=Math.min(1,f.t);for(var k=0;k<10;k++){var an=k*.9+T*.7,rr=f.r*(.2+.6*hsh(k,7));var fx=Math.round(x+Math.cos(an)*rr),fy=Math.round(y+Math.sin(an)*rr*.7);g.globalAlpha=a;g.fillStyle=(T*10+k|0)%2?'#ffb43e':'#ff6a2e';g.fillRect(fx,fy-((T*8+k)%3|0),1,2)}g.globalAlpha=1});
  MIN.forEach(function(m){var x=Math.round(m.x-ox),y=Math.round(m.y-oy);g.drawImage(SPR_P.mine,x-3,y-2);if(m.arm<=0&&(T*3%1)<.5){g.fillStyle='#ff3b3b';g.fillRect(x,y-1,1,1)}});
  RL.tr.forEach(function(q){g.globalAlpha=q.t/.25*.4;g.fillStyle=RL.bash?'#ffc24b':'#6df0ff';g.fillRect(Math.round(q.x-ox)-2,Math.round(q.y-oy)-1,5,2)});g.globalAlpha=1;
  if(obj){var X=Math.round(obj.x-ox),Y=Math.round(obj.y-oy),k2=1+Math.sin(obj.a)*.15;g.strokeStyle='rgba(255,194,75,.8)';g.lineWidth=1;g.beginPath();g.ellipse(X+.5,Y+.5,7*k2,5*k2,0,0,6.2832);g.stroke();
    var gr=g.createLinearGradient(0,Y-50,0,Y);gr.addColorStop(0,'rgba(255,194,75,0)');gr.addColorStop(1,'rgba(255,194,75,.35)');g.fillStyle=gr;g.fillRect(X-2,Y-50,5,50);g.fillStyle=OLC;g.fillRect(X-3,Y-10,7,7);g.fillStyle='#ffc24b';g.fillRect(X-2,Y-9,5,5);g.fillStyle='#07080f';g.fillRect(X,Y-8,1,2)}
  if(RUN.stealth)EN.forEach(function(e){if(!e.pt||e.hunt)return;var rng2=CR*(sneak?.55:1);g.fillStyle='rgba(255,214,90,'+(.1+e.al*.25)+')';g.beginPath();g.moveTo(e.x-ox,e.y-oy);for(var k=0;k<=8;k++){var a=e.ang-.6+1.2*k/8,Ln=rayLen(e.x,e.y,a,rng2);g.lineTo(e.x+Math.cos(a)*Ln-ox,e.y+Math.sin(a)*Ln-oy)}g.closePath();g.fill()});
  /* items on the floor */
  GM.forEach(function(gm){var x=Math.round(gm.x-ox),y=Math.round(gm.y-oy+Math.sin(T*6+gm.x)*1);if(x<-4||y<-4||x>VW+4||y>VH+4)return;if(gm.v>1){g.fillStyle='#b06bff';g.fillRect(x-1,y-2,3,5);g.fillRect(x-2,y-1,5,3);g.fillStyle='#ecdcff';g.fillRect(x,y-1,1,1)}else{g.fillStyle='#4dffb8';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);g.fillStyle='#e0fff4';g.fillRect(x,y,1,1)}});
  HB.forEach(function(h){var x=Math.round(h.x-ox),y=Math.round(h.y-oy+(h.oy||0));var al=Math.min(1,h.t/.12)*Math.max(0,Math.min(1,1-(h.t-.95-HERB_LIFE)/HERB_FADE));g.globalAlpha=al;g.drawImage(SPR_P.herb,x-4,y-7+Math.round(Math.sin(h.a)));g.globalAlpha=1});
  pickups.forEach(function(k){if(k.t>20&&(T*8|0)%2)return;var x=Math.round(k.x-ox),y=Math.round(k.y-oy+Math.sin(T*4));g.drawImage(k.type==='ammo'?SPR_P.ammo:SPR_P.medkit,x-4,y-5)});
  /* depth-sorted standing things */
  var list=[];objItems(ox,oy,list);
  for(i=0;i<EN.length;i++){var e=EN[i],ex=e.x-ox,ey=e.y-oy;if(ex>-40&&ey>-20&&ex<VW+40&&ey<VH+50)list.push({y:e.y,e:e,f:function(it,a,b){drawZ(it.e,a,b)}})}
  CORPSE.forEach(function(c){list.push({y:c.e.y-1,c:c,f:function(it,a,b){drawCorpse(it.c,a,b)}})});
  if(P)list.push({y:P.y,f:drawPlayerItem});
  TUR.forEach(function(u){list.push({y:u.y,u:u,f:function(it,a,b){drawTurret(it.u,a,b)}})});
  crates.forEach(function(c){list.push({y:c.y,c:c,f:function(it,a,b){drawCrateItem(it.c,a,b)}})});
  list.sort(function(a,b){return a.y-b.y});
  for(i=0;i<list.length;i++)list[i].f(list[i],ox,oy);
  /* shells and mags */
  SHELL.forEach(function(s){g.fillStyle=s.mag?'#1a1a1f':'#d9b44a';g.fillRect(Math.round(s.x-ox),Math.round(s.y-oy),1,s.mag?2:1)});
  /* air layer */
  drawAir(ox,oy);
  for(i=0;i<PT.length;i++){var q2=PT[i];if(q2.gl)continue;g.globalAlpha=Math.max(0,Math.min(1,q2.l/q2.m*2))*(q2.smoke?.5:1);g.fillStyle=q2.c;g.fillRect(Math.round(q2.x-ox),Math.round(q2.y-oy),q2.sz||1,q2.sz||1)}g.globalAlpha=1;
  /* night */
  var lights=[{x:P.x-ox,y:P.y-oy-6,r:RUN.sniper?95:72}];
  MAP.lamps.forEach(function(l){lights.push({x:l.x-ox,y:l.y-oy-10,r:34,a:.85})});
  if(UI.muz)lights.push({x:UI.muz[0],y:UI.muz[1],r:26});
  FXL.forEach(function(f){if(f.k==='boom')lights.push({x:f.x-ox,y:f.y-oy,r:f.r*2.4*(1-f.t/f.tt)+8})});
  FIRE.forEach(function(f){lights.push({x:f.x-ox,y:f.y-oy,r:f.r*1.6,a:.8})});
  if(FLR)lights.push({x:FLR.x-ox,y:FLR.y-oy,r:50,a:.7+.2*Math.sin(T*14)});
  if(obj)lights.push({x:obj.x-ox,y:obj.y-oy,r:22,a:.6});
  crates.forEach(function(c){lights.push({x:c.x-ox,y:c.y-oy,r:18,a:.6})});
  EN.forEach(function(e){if(e.burn>0)lights.push({x:e.x-ox,y:e.y-oy-6,r:14,a:.6})});
  var darkA=MAP.P.dark;if(FOGL&&FOGL.c==='5,7,12')darkA=Math.min(.95,darkA+.06);
  lightPass(lights,darkA);
  drawGlow(ox,oy);
  drawWeather(ox,oy);
  FT.forEach(function(f){g.globalAlpha=Math.max(0,1-f.t);txt(f.s,f.x-ox,f.y-oy-f.t*10,f.c,1,1);g.globalAlpha=1});
}
function rayLen(x,y,a,mx){var c=Math.cos(a),s=Math.sin(a);for(var d=4;d<mx;d+=4)if(blk(x+c*d,y+s*d))return d;return mx}
function drawAir(ox,oy){
  BU.forEach(function(b){var x=Math.round(b.x-ox),y=Math.round(b.y-oy)-6;g.fillStyle=boostT>0?'#ffc24b':'#f4b41a';g.fillRect(Math.round(x-b.vx*.02),Math.round(y-b.vy*.02),1,1);g.fillStyle='#fff6c0';g.fillRect(x,y,b.big?2:1,b.big?2:1)});
  TRC.forEach(function(r){g.globalAlpha=Math.min(1,r.t*8);pline(r.x0-ox,r.y0-oy,Math.atan2(r.y1-r.y0,r.x1-r.x0),Math.hypot(r.x1-r.x0,r.y1-r.y0),'#fff0c8');g.globalAlpha=1});
  acid.forEach(function(a){var k=a.t/a.tt,gx=a.sx+(a.tx-a.sx)*k,gy=a.sy+(a.ty-a.sy)*k,h=Math.sin(Math.PI*k)*16+3,X=Math.round(gx-ox),Y=Math.round(gy-oy);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X-1,Y,3,1);g.fillStyle=OLC;g.fillRect(X-2,Y-h-2,4,4);g.fillStyle='#9bf55a';g.fillRect(X-1,Y-h-1,2,2)});
  GR.forEach(function(gq){var k=Math.min(1,gq.t/gq.tt),x=gq.sx+(gq.tx-gq.sx)*k,y=gq.sy+(gq.ty-gq.sy)*k,h=Math.sin(Math.PI*k)*24+3,X=Math.round(x-ox),Y=Math.round(y-oy);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X-1,Y,3,1);g.fillStyle=OLC;g.fillRect(X-2,Y-h-2,4,4);g.fillStyle=gq.k==='flare'?'#ff4d6d':gq.k==='fire'?'#ff9a2e':'#556b2f';g.fillRect(X-1,Y-h-1,2,2)});
  AIRS.forEach(function(a){var X=Math.round(a.x-ox),Y=Math.round(a.y-oy),pr=(T*8|0)%2;g.strokeStyle=pr?'rgba(255,60,60,.9)':'rgba(255,60,60,.4)';g.lineWidth=1;g.beginPath();g.ellipse(X+.5,Y+.5,a.r*WS*.5,a.r*WS*.35,0,0,6.2832);g.stroke();g.fillStyle='rgba(255,90,90,.9)';g.fillRect(X-3,Y,7,1);g.fillRect(X,Y-2,1,5);if(a.t<.32){var h=a.t/.32*90;g.fillStyle=OLC;g.fillRect(X-1,Y-h-6,3,7);g.fillStyle='#59606b';g.fillRect(X,Y-h-5,1,5)}});
  FXL.forEach(function(f){if(f.k!=='jet')return;var k=f.t/f.tt,X=f.x-ox+Math.cos(f.a)*k*260-Math.cos(f.a)*60,Y=f.y-oy+Math.sin(f.a)*k*260-Math.sin(f.a)*60-40;g.save();g.translate(Math.round(X),Math.round(Y));g.rotate(f.a);g.fillStyle=OLC;g.fillRect(-8,-2,16,5);g.fillStyle='#59606b';g.fillRect(-7,-1,14,3);g.fillRect(-2,-7,4,15);g.fillStyle='#ffb43e';g.fillRect(-10,0,3,1);g.restore()});
  DRN.forEach(function(dn){if(dn.x==null)return;var X=Math.round(dn.x-ox),Y=Math.round(dn.y-oy-14+Math.sin(T*5)*1);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X-3,Math.round(dn.y-oy),7,2);g.fillStyle=OLC;g.fillRect(X-4,Y-1,9,3);g.fillStyle='#3a4250';g.fillRect(X-3,Y,7,1);g.fillStyle=(T*20|0)%2?'rgba(200,230,255,.6)':'rgba(200,230,255,.2)';g.fillRect(X-5,Y-2,3,1);g.fillRect(X+3,Y-2,3,1);g.fillStyle='#6df0ff';g.fillRect(X,Y,1,1)});
  if(S&&S.blades&&P){for(var i=0;i<S.blades;i++){var a2=BLA.a+i*6.2832/S.blades,bx=P.x+Math.cos(a2)*16-ox,by=P.y+Math.sin(a2)*16-oy-4;g.save();g.translate(Math.round(bx),Math.round(by));g.rotate(T*18);g.drawImage(SAWS,-3,-3);g.restore()}}
}
var SAWS=mk(['..w..','.wwww','wwkww','wwww.','..w..'],{w:'#e8eaf0',k:'#3a3d44'});
function drawGlow(ox,oy){
  /* eyes in the dark */
  EN.forEach(function(e){var Sp=e._S;if(!Sp||e._sx==null)return;var sc=e._sc;g.fillStyle=e.f>0?'#fff':'#ff3b30';for(var k=0;k<Sp.eyes.length;k++){var ey=Sp.eyes[k],xx=e.face<0?(Sp.w-1-ey[0]):ey[0];g.fillRect(e._sx+xx*sc,e._sy+ey[1]*sc,sc,sc)}e._sx=null});
  BU.forEach(function(b){glowDot(b.x-ox,b.y-oy-6,'rgba(255,220,120,.9)',3)});
  if(UI.muz)glow(UI.muz[0],UI.muz[1],10,'rgba(255,220,140,.9)');
  MAP.obs.forEach(function(o){if(o.k==='bld'&&o.neon){var x=o.x0-ox+3,y=o.y1-oy-o.h+2;if(x>-20&&x<VW+20&&y>-20&&y<VH+20){g.fillStyle=o.neon;g.fillRect(Math.round(x),Math.round(y)-1,Math.min(o.x1-o.x0-6,12),2);glow(x+6,y,10,o.neon,.35)}}
    if(o.k==='lamp'){var lx=Math.round(o.x-ox),ly=Math.round(o.y-oy)-20;if(lx>-10&&lx<VW+10&&ly>-10&&ly<VH+10){g.fillStyle=MAP.P.lamp;g.fillRect(lx-1,ly,3,1);glow(lx,ly+2,12,MAP.P.lamp,.4)}}
    if(o.k==='bld'&&o.lit){o.lit.forEach(function(w){var x=Math.round(w[0]-ox),y=Math.round(w[1]-oy);if(x>-4&&x<VW+4&&y>-4&&y<VH+4){g.fillStyle='#ffd98a';g.fillRect(x,y,2,3)}})}});
  GM.forEach(function(gm){if((T*3+gm.x)%2<.15)glowDot(gm.x-ox,gm.y-oy,gm.v>1?'#b06bff':'#4dffb8',3)});
  FXL.forEach(function(f){var k=f.t/f.tt,X=f.x-ox,Y=f.y-oy;
    if(f.k==='boom'){var R=f.r*(.4+.8*Math.min(1,k*2.2));g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,1-k*1.3);var gr=g.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'#fff8d6');gr.addColorStop(.35,f.c);gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(X-R,Y-R,R*2,R*2);g.globalCompositeOperation='source-over';g.globalAlpha=Math.max(0,.9-k);g.strokeStyle='#fff1c4';g.lineWidth=1;g.beginPath();g.ellipse(X,Y,Math.max(.5,f.r*Math.min(1.15,k*1.6)),Math.max(.5,f.r*Math.min(1.15,k*1.6)*.7),0,0,6.2832);g.stroke();g.globalAlpha=1}
    else if(f.k==='mini'){g.globalAlpha=Math.max(0,1-k);g.strokeStyle='#ffb347';g.beginPath();g.ellipse(X,Y-4,f.r*(.3+.7*k)+.5,f.r*(.3+.7*k)*.7+.5,0,0,6.2832);g.stroke();g.globalAlpha=1}
    else if(f.k==='ring'){g.globalAlpha=Math.max(0,1-k);g.strokeStyle=f.c;g.lineWidth=1;g.beginPath();g.ellipse(X,Y,f.r*(.12+.88*k)+.5,f.r*(.12+.88*k)*.7+.5,0,0,6.2832);g.stroke();g.globalAlpha=1}});
  LGT.forEach(function(l){[['rgba(109,240,255,.5)',2],['#f2feff',1]].forEach(function(s){g.strokeStyle=s[0];g.lineWidth=s[1];g.beginPath();for(var i=0;i<l.p.length;i++){var q=l.p[i],X=q[0]-ox,Y=q[1]-oy-6;if(!i){g.moveTo(X,Y);continue}var o=l.p[i-1],X0=o[0]-ox,Y0=o[1]-oy-6;for(var k=1;k<4;k++){var u=k/4;g.lineTo(X0+(X-X0)*u+(Math.random()-.5)*5,Y0+(Y-Y0)*u+(Math.random()-.5)*5)}g.lineTo(X,Y)}g.stroke()})});
  if(FLR){var fx=Math.round(FLR.x-ox),fy=Math.round(FLR.y-oy);g.fillStyle='#c03040';g.fillRect(fx,fy-4,1,4);g.fillStyle='#fff2c2';g.fillRect(fx-1,fy-6,3,2);glow(fx,fy-5,14,'#ff4d6d',.6)}
  if(OD>0&&P)glow(P.x-ox,P.y-oy-6,16,'#ffb000',.45);
  if(pulse>.02&&P)glow(P.x-ox,P.y-oy-6,14,'#50ff96',pulse*.6);
  for(var i=0;i<PT.length;i++){var q=PT[i];if(!q.gl)continue;g.globalAlpha=Math.max(0,Math.min(1,q.l/q.m*2));g.fillStyle=q.c;g.fillRect(Math.round(q.x-ox),Math.round(q.y-oy),q.sz||1,q.sz||1)}g.globalAlpha=1;
}
function glowDot(x,y,c,r){glow(x,y,r,c,.7)}
/* rain, snow, dust, spores, fog, blood moon */
var WP=[];
function drawWeather(ox,oy){
  var w=RUN.weather;
  if(w){while(WP.length<(w==='rain'?70:w==='dust'?40:45))WP.push({x:Math.random()*VW,y:Math.random()*VH,s:Math.random()});
    WP.forEach(function(p2){var dt=1/60;if(w==='rain'){p2.y+=200*dt*(1+p2.s);p2.x-=40*dt;g.fillStyle='rgba(170,200,230,.45)';g.fillRect(Math.round(p2.x),Math.round(p2.y),1,3)}
      else if(w==='snow'){p2.y+=14*dt*(1+p2.s);p2.x+=Math.sin(T+p2.s*9)*.2;g.fillStyle='rgba(240,246,255,.8)';g.fillRect(Math.round(p2.x),Math.round(p2.y),1,1)}
      else if(w==='dust'){p2.x+=60*dt*(1+p2.s);p2.y+=Math.sin(T*2+p2.s*9)*.3;g.fillStyle='rgba(210,180,130,.35)';g.fillRect(Math.round(p2.x),Math.round(p2.y),2,1)}
      else{p2.y-=8*dt*(1+p2.s);p2.x+=Math.sin(T+p2.s*9)*.25;g.fillStyle='rgba(255,140,232,.5)';g.fillRect(Math.round(p2.x),Math.round(p2.y),1,1)}
      if(p2.y>VH)p2.y-=VH;if(p2.y<0)p2.y+=VH;if(p2.x<0)p2.x+=VW;if(p2.x>VW)p2.x-=VW})}
  if(EVT==='blood'){g.fillStyle='rgba(150,0,25,.18)';g.fillRect(0,0,VW,VH)}
  var f=EVT==='fog'?{c:'118,130,148',r0:28,r1:74,a:.94,puff:1}:FOGL;
  if(f&&P){var X=P.x-ox,Y=P.y-oy-6,gr=g.createRadialGradient(X,Y,f.r0,X,Y,f.r1);gr.addColorStop(0,'rgba('+f.c+',0)');gr.addColorStop(.55,'rgba('+f.c+','+(f.a*.72)+')');gr.addColorStop(1,'rgba('+f.c+','+f.a+')');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
    if(f.puff)for(var i=0;i<4;i++){var a=T*.07+i*1.57,rr=(f.r0+10),px=X+Math.cos(a)*rr*(.6+.4*Math.sin(T*.11+i)),py=Y+Math.sin(a*1.3)*rr*.7,R=24+8*Math.sin(T*.2+i*2);var q=g.createRadialGradient(px,py,0,px,py,R);q.addColorStop(0,'rgba('+f.c+',.25)');q.addColorStop(1,'rgba('+f.c+',0)');g.fillStyle=q;g.fillRect(px-R,py-R,2*R,2*R)}}
}

/* =====================================================================
   HUD
   ===================================================================== */
function bar(x,y,w,h,f,c,bg){var fw=Math.round(w*Math.max(0,Math.min(1,f)));g.fillStyle=OLC;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle=c;g.fillRect(x,y,fw,h);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y,fw,1)}
function fmtT(x){x=Math.floor(x);return('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2)}
function drawHUD(){
  var L=SAFE.l+4,Tp=SAFE.t+4,R=VW-SAFE.r-4,B=VH-SAFE.b-4,hb=Math.max(36,Math.min(74,VW*.26|0));
  bar(L,Tp,hb,4,P.hp/P.mhp,P.hp<P.mhp*.3&&(T*4|0)%2?'#ff9aa8':'#ff4d6d','#3a1018');
  g.fillStyle=OLC;for(var tk=HERB_HEAL;tk<P.mhp;tk+=HERB_HEAL)g.fillRect(L+Math.round(hb*tk/P.mhp),Tp,1,4);
  bar(L,Tp+7,hb,1,xp/need,'#4dffb8','#103026');
  txt('Lv '+lvl,L,Tp+11,'#cfd3e6',1,0);txt(Math.ceil(P.hp)+' hp',L+hb,Tp+11,'#ffb3c4',1,2);
  var cx=VW/2,ty=Tp;
  if(RUN.mode==='endless'){
    var wl='Wave '+Math.max(1,WV.n);txt(wl,cx,ty,'#e8fbff',tw(wl,2)<VW-2*hb-30?2:1,1);ty+=tw(wl,2)<VW-2*hb-30?12:7;
    txt(WV.phase==='break'?(WV.n?'Next wave in '+Math.ceil(WV.brk):'Get ready'):zLeft()+' left',cx,ty,WV.phase==='break'?'#ffc24b':'#cfd3e6',1,1);ty+=7;
    if(boostT>0){txt('2x damage '+Math.ceil(boostT)+'s',cx,ty,'#ffc24b',1,1);ty+=7}
    if(EVT){txt(EVTS[EVT].n,cx,ty,EVTS[EVT].c,1,1);ty+=7}
  }else{
    var tag=RUN.stealth?(alarmOn?'Alarm':'Unseen'):RUN.sniper?'Sniper':RUN.drive?'Drive':'';
    var gtx=goalHUD();txt(gtx,cx,ty,'#8fe8ff',1,1);if(tag)txt(tag,cx,ty+7,alarmOn?'#ff4d6d':'#ffd65a',1,1);ty+=14;
  }
  /* pause button */
  var pb={x:R-10,y:Tp-1,w:11,h:11};g.fillStyle=OLC;g.fillRect(pb.x-1,pb.y-1,13,13);g.fillStyle='#22283c';g.fillRect(pb.x,pb.y,11,11);g.fillStyle='#e8fbff';g.fillRect(pb.x+3,pb.y+3,2,5);g.fillRect(pb.x+6,pb.y+3,2,5);
  btns.push({x:pb.x,y:pb.y,w:11,h:11,pad:6,fn:pauseGame});
  var ry=Tp+14;txt(fmtT(t),R,ry,'#ffffff',1,2);ry+=7;txt(kills+' kills',R,ry,'#8b90a8',1,2);ry+=7;icon('vamp',R-tw(herbs)-10,ry-1,'#3ddc6a',1,null);txt(herbs,R,ry,'#4dffb8',1,2);ry+=7;
  if(RUN.mode==='endless'){var sc=endlessScore();txt('Score '+sc,R,ry,'#e8fbff',1,2);ry+=7;txt('Best '+Math.max(best,sc),R,ry,'#ffc24b',1,2);ry+=7}
  if(runCoins){txt('+'+runCoins+' coins',R,ry,'#ffd84d',1,2)}
  /* combo */
  if(combo>=3||CB){var m=comboMul(),col=m>=3?'#ff4d6d':m>=2?'#ffa94d':m>1?'#ffd84d':'#e8fbff',pop=CB&&CB.t>1.9?2:1;var cy=ty+4;txt('x'+Math.max(combo,3),cx,cy,col,pop+1,1);cy+=(pop+1)*5+3;txt(CB?CB.s:'Combo'+(m>1?' x'+m:''),cx,cy,CB?'#fff2c2':'#cfd3e6',1,1);cy+=7;g.fillStyle='#1d2038';g.fillRect(cx-15,cy,30,1);g.fillStyle=col;g.fillRect(cx-15,cy,Math.round(30*Math.max(0,comboT/COMBO_T)),1);ty=cy+3}
  /* boss bar */
  var bz=null;for(var i=0;i<EN.length;i++)if(EN[i].boss)bz=EN[i];
  if(bz){var bw=Math.max(50,Math.min(120,VW-96)),bx=Math.round(cx-bw/2),by=Math.max(ty+2,Tp+30);bar(bx,by,bw,3,bz.hp/bz.mx,'#ff3b6b','#2a0f1c');txt(bz.bn||bz.boss,cx,by+5,'#ffb3c4',1,1)}
  drawMini(L,Tp+20);
  drawArrows();
  /* weapons */
  var n=LO.length,ww=Math.min(46,(VW-60)/3|0),gap=3,wx=Math.round(cx-(n*ww+(n-1)*gap)/2),wy=B-15;
  LO.forEach(function(o,i){var x=wx+i*(ww+gap),on=i===cur;g.fillStyle=OLC;g.fillRect(x-1,wy-1,ww+2,17);g.fillStyle=on?'#2a2a14':'#14182a';g.fillRect(x,wy,ww,15);g.fillStyle=on?'#ffc24b':'#2b3350';g.fillRect(x,wy,ww,1);
    drawGun(x+ww/2-(GUNLEN[o.w.gun]||8)/2,wy+5,0,o.w,0,0);
    var tx=o.rl>0?'Reload':RUN.mode==='endless'?(o.ammo<=0&&o.res<=0?'Empty':o.ammo+'/'+(o.res===Infinity?'∞':o.res)):o.ammo+'/'+o.w.ammo;
    txt(tx,x+ww/2,wy+9,o.rl>0?'#ffc24b':'#e8eaf0',1,1);if(o.rl>0){g.fillStyle='#ffc24b';g.fillRect(x,wy+14,Math.round(ww*(1-o.rl/o.w.reload)),1)}
    btns.push({x:x,y:wy,w:ww,h:15,pad:2,fn:function(){if(cur===i){if(o.rl<=0&&o.ammo<o.w.ammo&&o.res>0){o.rl=o.w.reload;dropMag()}}else{cur=i;P.cd=Math.max(P.cd,.15);sfx('click')}}})});
  /* skill + dodge */
  var sx=R-11,sy=B-34;roundBtn(sx,sy,10,SK[SKL.id].i,'#ffc24b',SKL.cd>0?SKL.cd/skCD():0,SKL.cd>0?Math.ceil(SKL.cd):'',useSkill);
  if(canRoll())roundBtn(sx,sy-24,8,'roll','#2bd4ff',RL.cd>0?RL.cd/(ROLL_CD*S.rollMul):0,'',doRoll);
  if(UI.bossCard&&UI.bossCard.t>0){var a=Math.min(1,UI.bossCard.t*2);g.globalAlpha=a;g.fillStyle='rgba(40,0,10,.7)';g.fillRect(0,VH*.42-12,VW,26);txt('Boss',VW/2,VH*.42-9,'#ff4d6d',1,1);txt(UI.bossCard.n,VW/2,VH*.42-1,'#ffe3ea',tw(UI.bossCard.n,2)<VW-8?2:1,1);g.globalAlpha=1}
}
function roundBtn(x,y,r,ic,col,cd,label,fn){
  g.fillStyle=OLC;g.beginPath();g.arc(x,y,r+1,0,6.2832);g.fill();g.fillStyle=cd>0?'#1a1d2c':'#2a2410';g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();
  if(cd>0){g.fillStyle='rgba(5,7,14,.75)';g.beginPath();g.moveTo(x,y);g.arc(x,y,r,-Math.PI/2,-Math.PI/2+6.2832*cd);g.closePath();g.fill()}
  g.strokeStyle=cd>0?'#3a4060':col;g.lineWidth=1;g.beginPath();g.arc(x,y,r,0,6.2832);g.stroke();
  icon(ic,x-3,y-3,cd>0?'#8b90a8':col,1);if(label!=='')txt(label,x,y+r-5,'#ffffff',1,1);
  btns.push({x:x-r,y:y-r,w:r*2,h:r*2,pad:4,fn:fn});
}
function drawMini(x,y){
  if(save.mini===0||!MAP)return;var r=MM.big?Math.min(46,VW*.28|0):17,cx=x+r,cy=y+r,L=miniLayer(),s=MM.big?.16:.12;MM.cx=cx;MM.cy=cy;MM.r=r;
  g.save();g.fillStyle='rgba(6,9,20,.85)';g.beginPath();g.arc(cx,cy,r+1,0,6.2832);g.fill();g.beginPath();g.arc(cx,cy,r,0,6.2832);g.clip();
  var k=s*TS/L.q;g.globalAlpha=.9;g.imageSmoothingEnabled=false;g.drawImage(L.c,cx-P.x/TS*L.q*k,cy-P.y/TS*L.q*k,L.c.width*k,L.c.height*k);g.globalAlpha=1;
  function mx(wx){return cx+(wx-P.x)*s}function my(wy){return cy+(wy-P.y)*s}
  pickups.forEach(function(q){g.fillStyle=q.type==='ammo'?'#ffc24b':'#f4f6fb';g.fillRect(mx(q.x)|0,my(q.y)|0,1,1)});
  EN.forEach(function(e){g.fillStyle=e.pt&&!e.hunt?'#ffd65a':e.gold?'#ffd84d':(ZCOL[e.k]||'#ff4d6d');var rr=e.boss?3:e.k===2?2:1;g.fillRect(Math.round(mx(e.x))-(rr>>1),Math.round(my(e.y))-(rr>>1),rr,rr)});
  if(AIMT&&!AIMT.dead){g.strokeStyle='rgba(109,240,255,.7)';g.beginPath();g.moveTo(cx,cy);g.lineTo(mx(AIMT.x),my(AIMT.y));g.stroke()}
  if(CH.pair&&AIM2&&!AIM2.dead){g.strokeStyle='rgba(255,138,216,.7)';g.beginPath();g.moveTo(cx,cy);g.lineTo(mx(AIM2.x),my(AIM2.y));g.stroke()}
  g.restore();
  g.strokeStyle='rgba(43,212,255,.8)';g.lineWidth=1;g.beginPath();g.arc(cx,cy,r+.5,0,6.2832);g.stroke();
  var marks=[];if(obj)marks.push([obj.x,obj.y,'#ffc24b']);crates.forEach(function(c){marks.push([c.x,c.y,'#2bd4ff'])});EN.forEach(function(e){if(e.boss)marks.push([e.x,e.y,'#ff3b6b'])});
  marks.forEach(function(m){var X=mx(m[0]),Y=my(m[1]),dx=X-cx,dy=Y-cy,d=Math.hypot(dx,dy)||1;if(d>r-2){X=cx+dx/d*(r-2);Y=cy+dy/d*(r-2)}g.fillStyle=OLC;g.fillRect(Math.round(X)-2,Math.round(Y)-2,4,4);g.fillStyle=m[2];g.fillRect(Math.round(X)-1,Math.round(Y)-1,2,2)});
  g.fillStyle='#6df0ff';g.fillRect(cx,cy,1,1);if(CH.pair){g.fillStyle='#ff8ad8';g.fillRect(cx+Math.round(Math.cos(ba2)*3),cy+Math.round(Math.sin(ba2)*3),1,1)}g.fillStyle='#6df0ff';g.fillRect(cx+Math.round(Math.cos(ba)*3),cy+Math.round(Math.sin(ba)*3),1,1);
  txt('N',cx,cy-r+1,'#e8fbff',1,1,null);
  btns.push({x:cx-r,y:cy-r,w:r*2,h:r*2,fn:function(){MM.big=!MM.big}});
}
function drawArrows(){
  var lst=[];if(obj)lst.push([obj.x,obj.y,'#ffc24b']);crates.forEach(function(c){lst.push([c.x,c.y,'#2bd4ff'])});EN.forEach(function(e){if(e.boss)lst.push([e.x,e.y,'#ff3b6b'])});
  lst.forEach(function(o){var X=o[0]-UI.ox,Y=o[1]-UI.oy;if(X>6&&X<VW-6&&Y>SAFE.t+40&&Y<VH-40)return;var cx=VW/2,cy=VH/2,a=Math.atan2(Y-cy,X-cx),ca=Math.cos(a),sa=Math.sin(a),m=Math.min((VW/2-8)/Math.max(1e-6,Math.abs(ca)),(VH/2-44)/Math.max(1e-6,Math.abs(sa))),ax=cx+ca*m,ay=cy+sa*m;
    g.save();g.translate(Math.round(ax),Math.round(ay));g.rotate(a);g.fillStyle=OLC;g.beginPath();g.moveTo(5,0);g.lineTo(-3,-4);g.lineTo(-3,4);g.closePath();g.fill();g.fillStyle=o[2];g.beginPath();g.moveTo(4,0);g.lineTo(-2,-3);g.lineTo(-2,3);g.closePath();g.fill();g.restore()});
}
function drawMsg(){
  if(!msg)return;var a=Math.min(1,msg.l*2.2),y=VH*.33,c=msg.c||'#e8fbff';g.globalAlpha=a;
  var sc=msg.big&&tw(msg.t,3)<VW-10?3:msg.big&&tw(msg.t,2)<VW-6?2:1;txt(msg.t,VW/2,y,c,sc,1);
  if(msg.s){var ls=wrap(msg.s,VW-16);ls.forEach(function(l,i){txt(l,VW/2,y+sc*5+5+i*7,'#cfd3e6',1,1)})}g.globalAlpha=1;
}
