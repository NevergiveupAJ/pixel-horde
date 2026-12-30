/* =====================================================================
   PIXEL HORDE — PIXEL ART, FONT, ICONS, ANIMATION FRAMES
   ===================================================================== */
var g=null; /* the context everything draws into (the low-res game buffer) */
function cnv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function hexRGB(h){var n=parseInt(h.slice(1),16);if(h.length===4){var r=(n>>8)&15,gg=(n>>4)&15,b=n&15;return[r*17,gg*17,b*17]}return[(n>>16)&255,(n>>8)&255,n&255]}
function shade(c,f){var a=hexRGB(c);return 'rgb('+Math.min(255,a[0]*f|0)+','+Math.min(255,a[1]*f|0)+','+Math.min(255,a[2]*f|0)+')'}
function mix(c1,c2,k){var a=hexRGB(c1),b=hexRGB(c2);return 'rgb('+(a[0]+(b[0]-a[0])*k|0)+','+(a[1]+(b[1]-a[1])*k|0)+','+(a[2]+(b[2]-a[2])*k|0)+')'}
var OLC='#0d0a14';

/* Build a sprite from text rows. pal maps letters to colours. ol = add a dark outline. */
function mk(rows,pal,ol){
  if(ol===undefined)ol=true;
  var h=rows.length,w=0,i,j;for(j=0;j<h;j++)w=Math.max(w,rows[j].length);
  var pd=ol?1:0,c=cnv(w+pd*2,h+pd*2),x=c.getContext('2d');
  function on(i,j){return j>=0&&j<h&&i>=0&&i<rows[j].length&&rows[j][i]!=='.'&&rows[j][i]!==' '}
  if(ol){x.fillStyle=OLC;for(j=-1;j<=h;j++)for(i=-1;i<=w;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i+pd,j+pd,1,1)}
  for(j=0;j<h;j++)for(i=0;i<rows[j].length;i++){var ch=rows[j][i];if(ch==='.'||ch===' ')continue;x.fillStyle=pal[ch]||'#f0f';x.fillRect(i+pd,j+pd,1,1)}
  return c;
}
function flipC(c){var n=cnv(c.width,c.height),x=n.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return n}
function whiteC(c,col){var n=cnv(c.width,c.height),x=n.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col||'#fff';x.fillRect(0,0,n.width,n.height);return n}
function rotC(c,q){/* rotate by q quarter turns */var w=c.width,h=c.height,n=q%2?cnv(h,w):cnv(w,h),x=n.getContext('2d');x.translate(n.width/2,n.height/2);x.rotate(q*Math.PI/2);x.drawImage(c,-w/2,-h/2);return n}
function squashC(c,ky){var h=Math.max(1,Math.round(c.height*ky)),n=cnv(c.width,c.height),x=n.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,c.width,c.height,0,c.height-h,c.width,h);return n}
/* A sprite set: right-facing, left-facing and white hit-flash versions */
function sset(c){var l=flipC(c);return{r:c,l:l,wr:whiteC(c),wl:whiteC(l),w:c.width,h:c.height}}

/* ---------------- PIXEL FONT ---------------- */
var FD={A:'010|101|111|101|101',B:'110|101|110|101|110',C:'011|100|100|100|011',D:'110|101|101|101|110',E:'111|100|110|100|111',F:'111|100|110|100|100',
 G:'011|100|101|101|011',H:'101|101|111|101|101',I:'111|010|010|010|111',J:'001|001|001|101|010',K:'101|101|110|101|101',L:'100|100|100|100|111',
 M:'10001|11011|10101|10001|10001',N:'1001|1101|1011|1001|1001',O:'010|101|101|101|010',P:'110|101|110|100|100',Q:'010|101|101|110|011',R:'110|101|110|101|101',
 S:'011|100|010|001|110',T:'111|010|010|010|010',U:'101|101|101|101|111',V:'101|101|101|101|010',W:'10001|10001|10101|11011|10001',X:'101|101|010|101|101',
 Y:'101|101|010|010|010',Z:'111|001|010|100|111',0:'111|101|101|101|111',1:'010|110|010|010|111',2:'110|001|010|100|111',3:'110|001|010|001|110',
 4:'101|101|111|001|001',5:'111|100|110|001|110',6:'011|100|111|101|111',7:'111|001|010|010|010',8:'111|101|111|101|111',9:'111|101|111|001|110',
 ' ':'00|00|00|00|00','.':'0|0|0|0|1','!':'1|1|1|0|1',':':'0|1|0|1|0','-':'000|000|111|000|000','+':'000|010|111|010|000','/':'001|001|010|100|100',
 '?':'110|001|010|000|010',"'":'1|1|0|0|0','%':'11001|11010|00100|01011|10011','>':'100|010|001|010|100','<':'001|010|100|010|001','(':'01|10|10|10|01',')':'10|01|01|01|10',
 ',':'0|0|0|1|1','*':'000|101|010|101|000','=':'000|111|000|111|000','#':'01010|11111|01010|11111|01010','&':'010|101|010|101|011','$':'011|110|010|011|110','"':'101|101|000|000|000',
 '[':'11|10|10|10|11',']':'11|01|01|01|11','_':'000|000|000|000|111','✓':'000|001|101|010|000','∞':'00000|01010|10101|01010|00000'};
var GL={};for(var _k in FD){var _r=FD[_k].split('|');GL[_k]={w:_r[0].length,rows:_r}}
function tw(s,sc){sc=sc||1;s=String(s).toUpperCase();var w=0;for(var i=0;i<s.length;i++)w+=((GL[s[i]]||GL['?']).w+1)*sc;return Math.max(0,w-sc)}
function rawT(s,x,y,sc){for(var n=0;n<s.length;n++){var q=GL[s[n]]||GL['?'];for(var j=0;j<5;j++){var r=q.rows[j];for(var i=0;i<q.w;i++)if(r[i]==='1')g.fillRect(x+i*sc,y+j*sc,sc,sc)}x+=(q.w+1)*sc}}
/* txt(text, x, y, colour, scale, align 0 left/1 centre/2 right, outline colour or null) */
function txt(s,x,y,col,sc,al,ol){
  sc=sc||1;s=String(s).toUpperCase();var w=tw(s,sc);x=Math.round(al===1?x-w/2:al===2?x-w:x);y=Math.round(y);
  if(ol===undefined)ol=OLC;
  if(ol){g.fillStyle=ol;rawT(s,x-sc,y,sc);rawT(s,x+sc,y,sc);rawT(s,x,y-sc,sc);rawT(s,x,y+sc,sc);rawT(s,x+sc,y+sc,sc)}
  g.fillStyle=col||'#fff';rawT(s,x,y,sc);return w;
}
function wrap(s,maxW,sc){var out=[],cur='',ws=String(s).split(' ');for(var i=0;i<ws.length;i++){var t=cur?cur+' '+ws[i]:ws[i];if(tw(t,sc)>maxW&&cur){out.push(cur);cur=ws[i]}else cur=t}if(cur)out.push(cur);return out}

/* ---------------- ICONS (7x7) ---------------- */
var ICO={
 dmg:['.......','.111...','.11111.','.111111','.11111.','.111...','.......'],
 rate:['....11.','...11..','..11...','.11111.','...11..','..11...','.11....'],
 multi:['......1','....11.','..11...','1111111','..11...','....11.','......1'],
 pierce:['.......','...1...','...11..','1111111','...11..','...1...','.......'],
 spd:['1..1...','.1..1..','..1..1.','...1..1','..1..1.','.1..1..','1..1...'],
 hp:['.11.11.','1111111','1111111','1111111','.11111.','..111..','...1...'],
 mag:['11...11','11...11','11...11','11...11','11...11','.11111.','..111..'],
 saw:['..1.1..','.11111.','1111111','.11.11.','1111111','.11111.','..1.1..'],
 crit:['...1...','.11111.','.1.1.1.','1111111','.1.1.1.','.11111.','...1...'],
 rel:['.111...','1...1..','1......','1...111','1....1.','.1..1..','..11...'],
 sk:['..111..','.1...1.','.11111.','.1.1.1.','.11111.','.1.1.1.','.11111.'],
 roll:['..111..','.1...1.','1..1..1','1.1.1.1','1..11.1','.1...1.','..111..'],
 vamp:['...1...','...1...','..111..','.11111.','.11111.','.11111.','..111..'],
 rico:['1......','.1.....','..1...1','...1.1.','....1..','.......','.......'],
 cryo:['...1...','.1.1.1.','..111..','1111111','..111..','.1.1.1.','...1...'],
 firebomb:['...1...','..11...','..111..','.1111..','.11111.','1111111','.11111.'],
 boom:['1..1..1','.1.1.1.','..111..','1111111','..111..','.1.1.1.','1..1..1'],
 od:['....11.','...11..','..11...','.11111.','...11..','..11...','.11....'],
 drone:['11...11','11.1.11','..111..','.11111.','..111..','11.1.11','11...11'],
 life:['1.....1','11...11','111.111','.11111.','..111..','..1.1..','.1...1.'],
 frag:['...11..','..1....','.11111.','1111111','1111111','1111111','.11111.'],
 air:['...1...','...1...','.11111.','1111111','...1...','..111..','.......'],
 turret:['.......','..111..','.111111','..111..','...1...','..1.1..','.1...1.'],
 heal:['..111..','..111..','1111111','1111111','1111111','..111..','..111..'],
 bash:['.11111.','1111111','1111111','1111111','.11111.','..111..','...1...'],
 wall:['1111111','1..1..1','1111111','.1..1..','1111111','1..1..1','1111111'],
 cloak:['..111..','.11111.','1.1.1.1','1111111','1111111','1111111','1.1.1.1'],
 eye:['..111..','.1...1.','1..1..1','1.111.1','1..1..1','.1...1.','..111..'],
 mine:['.......','...1...','..111..','.11111.','1111111','.......','.......'],
 flare:['...1...','..111..','...1...','...1...','...1...','...1...','..111..'],
 storm:['..111..','.1...1.','1..11.1','1.1.1.1','1.11..1','.1...1.','..111..'],
 xp:['...1...','..111..','.11111.','1111111','.11111.','..111..','...1...'],
 coin:['..111..','.11111.','11.1.11','11.1.11','11.1.11','.11111.','..111..'],
 dice:['1111111','1.1...1','1......','1..1..1','1......','1...1.1','1111111'],
 gift:['.1...1.','..1.1..','1111111','1..1..1','1111111','1..1..1','1111111'],
 lock:['..111..','.1...1.','.1...1.','1111111','111.111','111.111','1111111'],
 star:['...1...','...1...','1111111','.11111.','..111..','.11.11.','.1...1.'],
 skull:['.11111.','1111111','1..1..1','1111111','.11111.','.1.1.1.','.......'],
 trophy:['1111111','.11111.','.11111.','..111..','...1...','..111..','.11111.'],
 gear:['..1.1..','.11111.','111.111','11...11','111.111','.11111.','..1.1..'],
 play:['.1.....','.11....','.111...','.1111..','.111...','.11....','.1.....'],
 book:['11...11','1.1.1.1','1..1..1','1..1..1','1..1..1','1.1.1.1','11...11'],
 back:['...1...','..1....','.111111','1......','.111111','..1....','...1...'],
 radio:['....1..','...1...','.11111.','1.....1','1.111.1','1.....1','.11111.'],
 shop:['.......','1111111','1.....1','.11111.','.1...1.','.11111.','..1.1..'],
 map:['1..1..1','11.11.1','1.1.111','1..1..1','11.1..1','1.11.11','1..1..1']
};
ICO.bonus=ICO.star;
function icon(id,x,y,col,sc,ol){
  var r=ICO[id];if(!r)return;sc=sc||1;x=Math.round(x);y=Math.round(y);var i,j;
  if(ol!==null){g.fillStyle=ol||OLC;for(j=0;j<7;j++)for(i=0;i<7;i++)if(r[j][i]==='1')g.fillRect(x+(i-1)*sc,y+(j-1)*sc,sc*3,sc*3)}
  g.fillStyle=col;for(j=0;j<7;j++)for(i=0;i<7;i++)if(r[j][i]==='1')g.fillRect(x+i*sc,y+j*sc,sc,sc);
}

/* =====================================================================
   OPERATOR SPRITES
   Body is drawn facing right: head 7 rows, torso 5, legs 5, boots 1.
   Animations: idle (2 frames), run (6), roll (4), hurt (1), dead (3), win (1).
   Arms and the gun are drawn live so you can aim in any direction.
   ===================================================================== */
var HEADS={
 helmet:['..hhhh...','.hhhhhh..','.dhhhhhh.','.dssss...','.dssse...','..ssss...','...ss....'],
 nvg:['..hhhh...','.hhhhhh..','.dhhhhkka','.dssss...','.dssse...','..ssss...','...ss....'],
 riot:['..hhhh...','.hhhhhhh.','.hhhhhhhh','.hhaaaaa.','.hhaaaaa.','.hhssss..','...ss....'],
 heavy:['.hhhhhh..','hhhhhhhh.','hhhaaaah.','hhhaaaah.','hhhhhhhh.','.hhhhhh..','..dddd...'],
 hood:['..hhhh...','.hhhhhh..','hhhhhhhh.','hhdssss..','hhdssas..','hhddsss..','.hh.ss...'],
 ghillie:['.h.hh.h..','hhhdhhhh.','hdhhhhdh.','hhdsssh..','hhdsseh..','.hhssss..','h.h.ss.h.'],
 skull:['..hhhh...','.hhhhhh..','.hhhhhhh.','.hwwwww..','.hwkwkw..','.hhwww...','..hww....'],
 bald:['..ssss...','.ssssss..','.ssssss..','.sssses..','.ssssss..','.hhhhhh..','..hhhh...'],
 shemagh:['..hhhh...','.hhhhhh..','hhhhhhhh.','hhssskk..','hhhhhhh..','.hhhhhh..','..hhh....'],
 balaclava:['..hhhh...','.hhhhhh..','.hhhhhhh.','.hhhaaa..','.hhhhhh..','.hhhhh...','..hhh....'],
 sapper:['..hhhh...','.hhhhhh..','.hhhaaa..','.dssss...','.dssse...','.aaaaa...','...ss....'],
 medic:['..hhhh...','.hhhahh..','.hhaaahh.','.dssss...','.dssse...','..ssss...','...ss....'],
 furhood:['.hhhhh...','hhhhhhh..','hhhhhhhh.','hhssssh..','hhssseh..','hhhsssh..','.hhhhh...'],
 boonie:['...hhh...','..hhhhh..','hhhhhhhhh','.dssss...','.dssse...','..ssss...','...ss....'],
 cowboy:['...dd....','..hhhh...','hhhhhhhhh','.dssss...','.dssse...','..ssss...','...aa....'],
 hardhat:['..hhhh...','.hhahhh..','.hhhhhhhh','.dssss...','.dssse...','..ssss...','...ss....'],
 cap:['..hhhh...','.hhhhhh..','hhhhhhh..','.dssss...','.dssse...','..ssss...','...ss....'],
 beret:['.hhhh....','hhhhhha..','.kkkkkk..','.ksssss..','.ksssse..','..ssss...','...ss....'],
 beanie:['..hhhh...','.hhhhhh..','.dddddd..','.ssssss..','.sssses..','..sssss..','...ss.a..'],
 pony:['..hhhh...','.hhhhhh..','hhhhhhhh.','hhsssss..','h.sssse..','h.ssss...','...ss....'],
 doc:['..hhhh...','.hhhhhh..','.hhssss..','.hsaaas..','.hsssss..','..ssss...','...ss....']
};
function opPal(L){return{h:L.hc,d:shade(L.hc,.68),s:L.skin,e:'#141218',k:'#151319',a:L.acc,w:'#ecebe4',t:L.top,T:shade(L.top,.75),v:L.vest,V:shade(L.vest,.72),p:L.pants,P:shade(L.pants,.7),b:L.boots,B:'#0d0c10'}}
/* frame: {legs:'idle'|run phase 0-5, bob} */
function opBody(L,legs,bob,pose){
  var wide=(L.build||1)>1.1,rows=[],i;
  var H=HEADS[L.head]||HEADS.helmet;
  for(i=0;i<7;i++)rows.push(('..'+H[i]+'...').slice(0,13));
  var T=wide?['.tttttttt....','.ttvvvvtt....','.tTvvavvt....','.ttvvvvtt....','.BBBBBBBB....']:['..tttttt.....','..tvvvvt.....','..TvvavT.....','..tvvvvt.....','..BBBBBB.....'];
  if(pose==='hurt')T=T.map(function(r){return r.replace(/t/g,'T')});
  for(i=0;i<5;i++)rows.push(T[i]);
  /* legs: back leg at col 3-4, front leg at col 6-7, swinging with the run phase */
  var leg=[];for(i=0;i<6;i++)leg.push('.............'.split(''));
  var fx=0,bx=0,fl=0,bl=0;
  if(legs!=='idle'){var ph=legs/6*Math.PI*2,s=Math.sin(ph);fx=Math.round(s*1.6);bx=-fx;fl=s>.5?1:0;bl=s<-.5?1:0}
  function put(c,r,ch){if(r>=0&&r<6&&c>=0&&c<13)leg[r][c]=ch}
  for(var r=0;r<5;r++){
    if(r<5-bl){put(3+bx,r,'P');put(4+bx,r,'P')}
    if(r<5-fl){put(6+fx,r,'p');put(7+fx,r,'p')}
  }
  put(3+bx,5-bl,'b');put(4+bx,5-bl,'b');put(6+fx,5-fl,'b');put(7+fx,5-fl,'b');put(8+fx,5-fl,'b');
  leg[0]=leg[0].map(function(c,k){return(k>=(wide?1:2)&&k<=(wide?8:7))?'p':c});
  for(i=0;i<6;i++)rows.push(leg[i].join(''));
  return mk(rows,opPal(L));
}
var OPC={};
function opSprites(L,key){
  if(OPC[key])return OPC[key];
  var S={idle:[sset(opBody(L,'idle',0)),sset(opBody(L,'idle',1))],run:[],roll:[],hurt:sset(opBody(L,'idle',0,'hurt')),dead:[]};
  for(var f=0;f<6;f++)S.run.push(sset(opBody(L,f,f%3===1?1:0)));
  var base=opBody(L,'idle',0),ball=squashC(base,.62);
  for(var q=0;q<4;q++)S.roll.push(sset(rotC(ball,q)));
  S.dead=[sset(squashC(base,.8)),sset(rotC(base,3)),sset(rotC(base,3))];
  S.w=base.width;S.h=base.height;
  return OPC[key]=S;
}
/* small head portrait for dialogue (3x) */
function portrait(look,sz){
  var key='pt'+JSON.stringify(look)+sz;if(OPC[key])return OPC[key];
  var c=cnv(sz,sz),x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(look==='radio'){x.fillStyle='#1d2b23';x.fillRect(0,0,sz,sz);var ic=cnv(9,9),o=g;g=ic.getContext('2d');icon('radio',1,1,'#4dffb8',1,null);g=o;x.drawImage(ic,0,0,9,9,sz*.1,sz*.1,sz*.8,sz*.8);return OPC[key]=c}
  var b=opBody(look,'idle',0),k=Math.floor(sz/11);
  x.fillStyle='#1c1828';x.fillRect(0,0,sz,sz);
  x.drawImage(b,0,0,13,11,(sz-13*k)/2|0,sz-11*k,13*k,11*k);
  return OPC[key]=c;
}

/* ---------------- GUNS (drawn live with pixel lines) ---------------- */
var GUNLEN={pistol:4,smg:7,rifle:10,mg:12,sniper:13,shotgun:9,shield:4};
/* Plot a 1-pixel line from (x0,y0) toward angle a for len pixels; returns end point. */
function pline(x0,y0,a,len,col,thick){
  var x1=Math.round(x0+Math.cos(a)*len),y1=Math.round(y0+Math.sin(a)*len);x0=Math.round(x0);y0=Math.round(y0);
  var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,err=dx+dy;g.fillStyle=col;
  for(var n=0;n<40;n++){g.fillRect(x0,y0,thick||1,thick||1);if(x0===x1&&y0===y1)break;var e2=2*err;if(e2>=dy){err+=dy;x0+=sx}if(e2<=dx){err+=dx;y0+=sy}}
  return[x1,y1];
}
/* Draw a gun held at (hx,hy) aiming at angle a. Returns the muzzle point. */
function drawGun(hx,hy,a,w,kick,tilt){
  var kind=w.gun||'rifle',L=GUNLEN[kind],ca=Math.cos(a),sa=Math.sin(a);
  hx-=ca*kick*2;hy-=sa*kick*2;a+=tilt||0;ca=Math.cos(a);sa=Math.sin(a);
  var px=-sa,py=ca,up=ca<0?-1:1;
  if(kind==='shield'){
    var sx=hx+ca*4,sy=hy+sa*4;g.fillStyle=OLC;g.fillRect(Math.round(sx)-3,Math.round(sy)-6,7,12);g.fillStyle='#3a4250';g.fillRect(Math.round(sx)-2,Math.round(sy)-5,5,10);
    g.fillStyle='rgba(140,200,255,.55)';g.fillRect(Math.round(sx)-1,Math.round(sy)-4,3,3);g.fillStyle='#ffd84d';g.fillRect(Math.round(sx)-2,Math.round(sy)+2,5,1);
    pline(hx,hy,a,3,'#222');return[sx+ca*3,sy+sa*3];
  }
  /* outline under, body, highlight */
  pline(hx+px,hy+py,a,L,OLC);pline(hx-px,hy-py,a,L,OLC);
  var m=pline(hx,hy,a,L,w.c||'#2b2d33');
  pline(hx-px*up*0,hy,a,Math.max(2,L-3),shade(w.c||'#2b2d33',1.7));
  /* details */
  g.fillStyle=OLC;
  if(kind==='sniper'){var sx2=Math.round(hx+ca*L*.45-px*up*2),sy2=Math.round(hy+sa*L*.45-py*up*2);g.fillRect(sx2-1,sy2-1,3,2);g.fillStyle='#6df0ff';g.fillRect(sx2,sy2-1,1,1)}
  if(kind==='mg'){var bx=Math.round(hx+ca*3+px*up*2),by=Math.round(hy+sa*3+py*up*2);g.fillRect(bx-1,by-1,3,3);g.fillStyle='#4a5a3a';g.fillRect(bx,by,2,2)}
  if(kind==='rifle'||kind==='smg'){var mx=Math.round(hx+ca*3+px*up*2),my=Math.round(hy+sa*3+py*up*2);g.fillRect(mx,my,1,2)}
  if(kind==='shotgun'){var fx=Math.round(hx+ca*L*.6+px*up),fy=Math.round(hy+sa*L*.6+py*up);g.fillStyle=shade(w.c||'#333',.7);g.fillRect(fx,fy,2,1)}
  return m;
}

/* =====================================================================
   ZOMBIES — walk (4 frames), attack (2), death (3).  Colours from ZCOL.
   ===================================================================== */
var ZDEF={
 walker:{u:['..zzzz......','.zzzzzz.....','.zzzezez....','.zzzzzz.....','..zmmz......','...zz.......','.cccccZzzz..','.cCcccczzzz.','.ccbccc.....','.ccccCc.....'],skin:'#6fae4a',legs:[3,6],ll:4,pw:1},
 runner:{u:['...zzzz.....','..zzzzzz....','..zzzezez...','..zzzzzz....','...zmmmz....','....zz......','..ccccczzzz.','.ccccccZzzzz','.cbcccc.....','..cccCc.....'],skin:'#b3c98c',legs:[3,7],ll:5,pw:1,lean:1},
 spitter:{u:['..zzzz......','.zzzzzz.....','.zzzezez....','.zzzzzzz....','..zgggg.....','..ggggg.....','.cccgcZzz...','.cCcccczzz..','.ccccbc.....','.ccccCc.....'],skin:'#7a9a4a',legs:[3,6],ll:4,pw:1},
 juggernaut:{u:['...zzzzz.......','..zzzzzzz......','..zzzezezz.....','..zzzzzzz......','..nzmmmzn......','.nnnnnnnnnzzz..','nnnccnnccnzzzz.','nNnccccccnZZZ..','nnnccccccn.....','.nNnnnnnNn.....','..ccccccc......'],skin:'#5a7a4a',legs:[3,8],ll:5,pw:2},
 bloater:{u:['....zzzz.....','...zzzzzz....','...zzezezz...','..zzzzzzzzz..','.zzzgzzzgzzz.','.zzzzzzzzzzz.','zzgzzzmmzzgzz','zzzzzzzzzzzzz','.zzzgzzzzgzz.','.zzzzzzzzzzz.','..zzzzzzzzz..'],skin:'#9ab84a',legs:[4,8],ll:3,pw:2},
 leaper:{u:['...zzzz.....','..zzzzzz....','..zzezezz...','..zzzzzz....','...zmmz.....','..zzzz......','.cccczzzzz..','cCcccc..zz..','.ccbcc......','.cccCc......'],skin:'#8a9a6a',legs:[2,6],ll:5,pw:1,lean:1},
 screamer:{u:['..zzzz......','.zzzzzz.....','.zzezez.....','.zzzzzz.....','.zmmmmz.....','..mmmm......','.ccccczzz...','.cCccccz....','..cccc......','..ccCc......'],skin:'#a89ab0',legs:[3,5],ll:5,pw:1},
 crawler:{u:['..............','..............','..............','zzzz..........','zezez.cccccc..','zzzzzcCccbccpp','zmmzzzccccccpp','.zz.z.z...p..p'],skin:'#7a8a5a',legs:null}
};
function zPal(type,shirt){var d=ZDEF[type],s=d.skin;return{z:s,Z:shade(s,.72),e:'#ff3b30',m:'#3a1020',c:shirt,C:shade(shirt,.65),b:'#5c0f1c',g:'#c6f04f',n:'#6a6e78',N:'#4a4e58',p:'#3a3328',P:'#2a241c'}}
function zFrame(type,shirt,f,att){
  var d=ZDEF[type],rows=d.u.slice();
  if(type==='crawler'){
    rows=rows.slice();if(f%2)rows[7]='z.zz.z..p..p..';
    if(att){rows[3]='zzzz.zz.......';rows[4]='zezezzzcccccc.'}
    return mk(rows,zPal(type,shirt));
  }
  var arm=type==='juggernaut'?[5,6,7]:[6,7];
  if(att){/* swipe: arms jerk up a row, mouth opens */
    var a0=arm[0];rows=rows.map(function(r,i){if(arm.indexOf(i)>=0&&i>0){return r}return r});
    var tmp=rows[a0-1].split(''),src=rows[a0].split('');for(var k=6;k<src.length;k++)if(src[k]==='z'||src[k]==='Z')tmp[k]=src[k];rows[a0-1]=tmp.join('');
    if(att===2){rows=rows.map(function(r){return r.replace(/m/g,'e')})}
  }
  var W=rows[0].length,leg=[],i,j;for(i=0;i<d.ll+1;i++)leg.push(new Array(W+1).join('.').split(''));
  var ph=f/4*Math.PI*2,s=Math.sin(ph),fx=Math.round(s*1.4),bx=-fx,pw=d.pw;
  function put(c,r,ch){if(r>=0&&r<leg.length&&c>=0&&c<W)leg[r][c]=ch}
  for(j=0;j<d.ll;j++)for(i=0;i<pw+1;i++){put(d.legs[0]+bx+i,j,'P');put(d.legs[1]+fx+i,j,'p')}
  for(i=0;i<pw+2;i++){put(d.legs[0]+bx+i,d.ll,'Z');put(d.legs[1]+fx+i,d.ll,'Z')}
  for(i=0;i<leg.length;i++)rows.push(leg[i].join(''));
  return mk(rows,zPal(type,shirt));
}
var ZSPR={};
function zSprites(type,shirt,gold){
  var key=type+shirt+(gold?'g':'');if(ZSPR[key])return ZSPR[key];
  if(gold)shirt='#ffd84d';
  var S={walk:[],att:[],dead:[]};
  for(var f=0;f<4;f++)S.walk.push(sset(zFrame(type,shirt,f,0)));
  S.att=[sset(zFrame(type,shirt,0,1)),sset(zFrame(type,shirt,1,2))];
  var b=zFrame(type,shirt,0,0);
  S.dead=[sset(squashC(b,.8)),sset(squashC(b,.55)),sset(type==='crawler'?squashC(b,.6):rotC(b,1))];
  if(type==='leaper'){S.crouch=sset(squashC(b,.72))}
  S.w=b.width;S.h=b.height;
  /* eyes for the glow pass */
  S.eyes=[];var rows=ZDEF[type].u;rows.forEach(function(r,j){for(var i=0;i<r.length;i++)if(r[i]==='e')S.eyes.push([i+1,j+1])});
  return ZSPR[key]=S;
}

/* ---------------- BOSSES (drawn at 2x) ---------------- */
var BDEF={
 brute:['....zzzzzz........','...zzzzzzzz.......','..zzzzezezzz......','..zzzzzzzzzz......','..zzzmmmmmzz......','...zzmzzmzz.......','.zzzzzzzzzzzzzz...','zzzccccccccczzzzz.','zzcccccbcccccczzzz','zzccbcccccbcczz.zz','.zcccccccccccz..zz','..ccccCccccccc....','..cccccccccCcc....','...pppppppppp.....','...pppp..pppp.....','...pppp..pppp.....','...pppp..pppp.....','..ZZZZZ..ZZZZZ....'],
 beast:['......zzzz..........','.....zzzzzz.........','....zzezezzz........','....zzzzzzzzz.......','....zmmmmmzzzzzzzz..','.....zzzzzzzzzzzzzzz','....zzcccczzzzzzzzzz','...zzzccbcczzzbzzzz.','...zzzzzzzzzzzzzzzz.','...zz.zz.....zz.zz..','...zz.zz.....zz.zz..','..ZZZ.ZZZ...ZZZ.ZZZ.'],
 flyer:['ww..........ww..','www...zz...www..','wwww.zzzz.wwww..','wwwwzzezezwwww..','.wwwzzzzzzwww...','..wwzzmmzzww....','...zzzzzzzz.....','...zzcccczz.....','....zcbccz......','....zzzzzz......','.....z..z.......','....ZZ..ZZ......'],
 core:['.....zzzzzz.....','...zzzzzzzzzz...','..zzzgzzzzgzzz..','.zzzzzzwwwzzzzz.','.zzgzzwweewzzgz.','zzzzzzweeewzzzzz','zzzzzzwweewzzzzz','.zzzgzzwwwzzzgz.','.zzzzzzzzzzzzzz.','..zzzzmmmmzzzz..','...zzgzzzzgzz...','.zz.zzzzzzzz.zz.','zz..z.zz.zz.z..z']
};
var BSPR={};
function bossSprites(name){
  if(BSPR[name])return BSPR[name];
  var B=BOSSES[name]||{body:'brute',c:'#ff2e63'},rows=BDEF[B.body],sk=B.c;
  var pal={z:sk,Z:shade(sk,.65),e:'#ff2030',m:'#2a0a14',c:shade(sk,.5),C:shade(sk,.35),b:'#5a0820',p:shade(sk,.45),w:B.body==='flyer'?'rgba(200,240,255,.7)':'#ffffff',g:'#c6f04f'};
  if(B.body==='core'){pal.w='#e8fff4';pal.e='#ff2030'}
  var f0=mk(rows,pal),f1=mk(rows.map(function(r,j){return j>=rows.length-4?r.replace(/^(.)(.*)$/,'$2$1'):r}),pal);
  if(B.body==='flyer')f1=mk(rows.map(function(r,j){return j<4?r.replace(/w/g,'.'):r}),pal);
  var S={walk:[sset(f0),sset(f1)],att:[sset(f0),sset(f1)],dead:[sset(squashC(f0,.7)),sset(squashC(f0,.45)),sset(squashC(f0,.3))],w:f0.width,h:f0.height,sc:2,eyes:[]};
  rows.forEach(function(r,j){for(var i=0;i<r.length;i++)if(r[i]==='e')S.eyes.push([i+1,j+1])});
  return BSPR[name]=S;
}

/* ---------------- PROPS AND ITEMS ---------------- */
var PP={r:'#b83a2a',R:'#7a2418',y:'#ffd84d',k:'#1d1a22',q:'#8e8fa0',Q:'#5a5b6a',w:'#e8eaf0',o:'#a07a4a',O:'#6e5030',g:'#3ddc6a',G:'#1f7a3a',b:'#2f5a8a',B:'#1f3a5a',c:'#cfc8ad',t:'#4f3a2a',T:'#3a2a1e'};
var SPR_P={
 barrel:mk(['.rrrrr.','rRrrrRr','ryyyyyr','rRrrrRr','rrrrrrr','ryyyyyr','rRrrrRr','.rrrrr.'],PP),
 barrelB:mk(['.bbbbb.','bBbbbBb','bqqqqqb','bBbbbBb','bbbbbbb','bqqqqqb','bBbbbBb','.bbbbb.'],PP),
 crate:mk(['ooooooooo','oOoOoOoOo','oOooooOOo','oo.OoO.oo'.replace(/\./g,'o'),'oooOOOooo','ooOoOoOoo','oOooooOOo','oOoOoOoOo','ooooooooo'],PP),
 herb:mk(['..g.g.','.ggggg','gggGgg','.gGgg.','..G...','..G...'],PP),
 medkit:mk(['wwwwwww','www.www'.replace('.','r'),'wwrrrww','www.www'.replace('.','r'),'wwwwwww'],{w:'#ecebe4',r:'#e0303a'}),
 ammo:mk(['yyyyyyy','ykykyky','yyyyyyy','OOOOOOO'],{y:'#ffd84d',k:'#8a6a1a',O:'#6e5030'}),
 coin:mk(['.yy.','yyyy','yYyy','.yy.'],{y:'#ffd84d',Y:'#fff3a0'}),
 mine:mk(['..r..','.qqq.','qqqqq'],PP),
 skull:mk(['.ccc.','ccccc','ckckc','.ccc.','.c.c.'],PP),
 bones:mk(['c...c','.ccc.','c...c'],PP,false),
 sandbag:mk(['.cccc.cccc.','cCccccCcccc','.cccc.cccc.'],{c:'#9a8a66',C:'#7a6a4a'}),
 egg:mk(['.mmm.','mmMmm','mMmmm','mmmmm','.mmm.'],{m:'#b34ccb',M:'#ff8ae8'}),
 tumble:mk(['.oOo.','oOoOo','.oOo.'],PP)
};
var TREE={
 round:function(c){return mk(['....ggggg.....','..ggGgggggg...','.gggggGgggGg..','gggGgggggggg..','ggggggGgggggg.','gGgggggggGggg.','.gggGgggggggg.','..ggggggGggg..','...ggggggg....','......tt......','......tt......','.....tTtt.....'],{g:c[0],G:c[1],t:'#4f3a2a',T:'#3a2a1e'})},
 pine:function(c){return mk(['.....g.....','....ggg....','...gGggg...','....ggg....','..ggggGgg..','.ggGggggg..','...ggggg...','.gggggGggg.','gggGggggggg','.gggggggGg.','.....t.....','....tTt....'],{g:c[0],G:c[1],t:'#4a3a30',T:'#3a2a1e'})},
 cactus:function(c){return mk(['...g...','...g..g','g..g..g','g..gggg','gggg...','...g...','...g...','...g...','..ggg..'],{g:c[0]})},
 spore:function(c){return mk(['...gggggg...','.ggGggggGgg.','ggggggGggggg','gGggggggggGg','.gggGggggg..','....tt......','....tt......','...tTtt.....'],{g:c[0],G:'#ff8ae8',t:'#5a2a5f',T:'#3a1f3f'})},
 bush:function(c){return mk(['..gg.g..','.gggGgg.','ggGgggGg','gggggggg','.gggggg.'],{g:c[0],G:c[1]})},
 snowpine:function(c){return mk(['.....w.....','....www....','...wggww...','....gwg....','..wggwgww..','.gGgwgggw..','...gwggg...','.wgggGwggw.','gggGgwggggw','.gwgggggGg.','.....t.....','....tTt....'],{g:c[0],G:c[1],w:'#eef3f8',t:'#4a3a30',T:'#3a2a1e'})}
};
/* Each operator's colours, for menus */
function opLook(c){return c.look||CHARS[0].look}
