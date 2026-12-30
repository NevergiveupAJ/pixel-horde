/* =====================================================================
   PIXEL HORDE — MAPS, COLLISION, PATHFINDING, LIGHTING, MINIMAP
   World units are pixels of the low-res buffer. One tile = 16 px.
   Neon Swarm distances are multiplied by WS (0.25) to fit this scale.
   ===================================================================== */
var WS=.25,TS=16,MAP=null,CAM={x:0,y:0},FF=null,ffT=0;
var THEMES={
 city:{ground:'#2c3038',road:'#22252b',walk:'#3e434c',grass:'#28422a',plaza:'#4a4b50',lot:'#26292f',dirt:'#3a3328',line:'#d9c25a',
  b:[['#5f6674','#414753','#323741'],['#735d54','#4f3f39','#3d302c'],['#4f6672','#374751','#2b3840'],['#6f6d5e','#4b493f','#3a3931'],['#605873','#433d53','#342f40']],
  hmin:90,hmax:190,tree:['#2e6c3b','#40904d'],tt:'round',neon:['#2bd4ff','#ff4d9a','#b36bff','#4dffb8','#ffc24b'],cars:['#8a2f35','#2f4f8a','#c9c2b0','#d8b13a','#2a2c33','#3f6b4a'],
  lots:{bld:.55,park:.15,plaza:.15,lot:.15},dark:.86,lamp:'#ffd98a'},
 desert:{ground:'#6a5940',road:'#38332b',walk:'#7a684b',grass:'#5f5e36',plaza:'#806e54',lot:'#403a31',dirt:'#5a4a34',line:'#e0c97a',
  b:[['#a8916f','#7e6b52','#614f3e'],['#988462','#705e47','#564837'],['#b39d75','#8a7752','#6b5b3e']],hmin:50,hmax:95,tree:['#6b7c3c','#829447'],tt:'cactus',neon:['#ffc24b','#ff7a3d'],cars:['#8a5a35','#c9c2b0','#6a6a6a','#8a2f35'],
  lots:{bld:.35,plaza:.2,lot:.2,yard:.25},dark:.72,lamp:'#ffc070',tanks:1},
 snow:{ground:'#b8c3cf',road:'#58606c',walk:'#a5b0bf',grass:'#ccd6e0',plaza:'#aeb8c5',lot:'#626a77',dirt:'#8e98a4',line:'#eef3f8',
  b:[['#eef2f6','#72808f','#5c6878'],['#e9edf2','#806f68','#685b55'],['#e6ebf0','#5f6d7a','#4d5965']],hmin:60,hmax:115,tree:['#2c5848','#3a6c58'],tt:'snowpine',neon:['#2bd4ff','#8fe8ff'],cars:['#2f4f8a','#8a2f35','#3a3d44','#c9c2b0'],
  lots:{bld:.45,park:.25,lot:.15,yard:.15},dark:.74,lamp:'#cfe8ff',snow:1},
 forest:{ground:'#2a4228',road:'#463c2c',walk:'#354528',grass:'#2f4d2b',plaza:'#4a4234',lot:'#3c3428',dirt:'#463c2c',line:'#8a7a50',
  b:[['#6e5844','#513f30','#3e3125'],['#615c4c','#474436','#36342a']],hmin:40,hmax:70,tree:['#2b6c31','#3b8c3b'],tt:'pine',neon:['#ffc24b'],cars:['#4a5a3a','#6a5a3a'],
  lots:{park:.6,bld:.2,yard:.2},dark:.9,lamp:'#ffc070',dirtRoads:1},
 industrial:{ground:'#33363c',road:'#24262a',walk:'#454950',grass:'#343b2f',plaza:'#3d4045',lot:'#2a2c30',dirt:'#3c362e',line:'#e0b84a',
  b:[['#636e77','#454e55','#363c42'],['#7e5f3e','#5c452d','#483524'],['#4d5f4d','#374437','#2b352b'],['#6e7278','#4e5258','#3d4045']],hmin:60,hmax:120,tree:['#3a5a34','#4a6a3f'],tt:'round',neon:['#ffc24b','#ff4d6d','#2bd4ff'],cars:['#3a3d44','#8a5a35','#2f4f8a','#d8b13a'],
  lots:{bld:.45,yard:.35,lot:.2},dark:.86,lamp:'#ffd98a',containers:['#b5562d','#2d6aa8','#3f7a4a','#a83a3a','#c9a03a']},
 facility:{ground:'#9aa4af',road:'#626b77',walk:'#b0b9c3',grass:'#728c7c',plaza:'#a7b1bb',lot:'#6c7581',dirt:'#827d74',line:'#2bd4ff',
  b:[['#e3e9ef','#aab5c0','#8e9aa7'],['#d5dee6','#99a6b3','#808d9a'],['#ebe6dd','#b2a998','#968d7e']],hmin:70,hmax:130,tree:['#3f7f52','#4f9a62'],tt:'round',neon:['#2bd4ff','#4dffb8'],cars:['#e8e8e8','#2f4f8a','#3a3d44'],
  lots:{bld:.55,plaza:.3,park:.15},dark:.8,lamp:'#d6f6ff'},
 hive:{ground:'#2a1830',road:'#1f1124',walk:'#382140',grass:'#381d3e',plaza:'#33203a',lot:'#24142a',dirt:'#2e1a30',line:'#ff4dd8',
  b:[['#5d3166','#422249','#331a3a'],['#6e2c4c','#4c1d35','#3c162a'],['#4c2c6e','#35224c','#2a1a3c']],hmin:70,hmax:160,tree:['#8d3ca3','#b34ccb'],tt:'spore',neon:['#ff4dd8','#b36bff','#4dffb8'],cars:['#3a2a40','#4a3550'],
  lots:{bld:.5,park:.3,plaza:.2},dark:.88,lamp:'#ff8ae8',spore:1}
};
function rng(seed){var s=(seed|0)||123456789;return function(){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
function hsh(a,b){var h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296}

/* ---- tile textures per theme (cached) ---- */
var TILEC={};
function tileTex(theme){
  if(TILEC[theme])return TILEC[theme];
  var P=THEMES[theme],cols=[P.ground,P.road,P.walk,P.grass,P.plaza,P.lot,P.dirt],out=[];
  cols.forEach(function(base,k){
    var vs=[];
    for(var v=0;v<4;v++){
      var c=cnv(TS,TS),x=c.getContext('2d'),R=rng(k*97+v*13+theme.length*7+1);x.fillStyle=base;x.fillRect(0,0,TS,TS);
      for(var n=0;n<40;n++){x.fillStyle=R()<.5?shade(base,1.12):shade(base,.88);x.fillRect(R()*TS|0,R()*TS|0,1,1)}
      if(k===2||k===4){x.fillStyle=shade(base,.82);x.fillRect(0,0,TS,1);x.fillRect(0,0,1,TS)} /* paving joints */
      if(k===3||(k===0&&theme==='forest')){for(var t=0;t<5;t++){var a=R()*14|0,b=R()*14|0;x.fillStyle=shade(base,1.3);x.fillRect(a,b,1,2);x.fillRect(a+2,b+1,1,1)}}
      if(k===5&&v===0){x.fillStyle='rgba(230,230,230,.35)';x.fillRect(0,0,1,TS)}
      if(P.snow&&(k===0||k===3)){for(var s2=0;s2<8;s2++){x.fillStyle='#eef3f8';x.fillRect(R()*TS|0,R()*TS|0,2,1)}}
      if(k===1&&R()<.3){x.fillStyle=shade(base,.75);x.fillRect(R()*10|0,R()*10|0,4,1)}
      vs.push(c);
    }
    out.push(vs);
  });
  return TILEC[theme]=out;
}
function newMap(tw,th,theme,kind){return{T:TS,tw:tw,th:th,w:tw*TS,h:th*TS,theme:theme,P:THEMES[theme],kind:kind,gr:new Uint8Array(tw*th),bl:new Uint8Array(tw*th),nv:new Uint8Array(tw*th),cells:new Array(tw*th),obs:[],lamps:[],decals:[]}}
function addOb(M,o){
  M.obs.push(o);
  var circ=o.cr!=null,x0=circ?o.x-o.cr:o.x0,x1=circ?o.x+o.cr:o.x1,y0=circ?o.y-o.cr:o.y0,y1=circ?o.y+o.cr:o.y1;
  o.by=circ?o.y+o.cr:o.y1;/* depth sort line */
  if(o.dec)return o;
  var i0=Math.max(0,Math.floor(x0/TS)),i1=Math.min(M.tw-1,Math.floor((x1-.01)/TS)),j0=Math.max(0,Math.floor(y0/TS)),j1=Math.min(M.th-1,Math.floor((y1-.01)/TS));
  for(var j=j0;j<=j1;j++)for(var i=i0;i<=i1;i++){var c=j*M.tw+i;(M.cells[c]||(M.cells[c]=[])).push(o);M.nv[c]=1;if(o.solid)M.bl[c]=1}
  return o;
}
function tileFree(M,i,j){if(i<0||j<0||i>=M.tw||j>=M.th)return false;var c=M.cells[j*M.tw+i];return !c||!c.length}
function addBld(M,R,tx,ty,tw2,th2){
  var P=M.P,c=P.b[R()*P.b.length|0],h=(P.hmin+R()*(P.hmax-P.hmin))*WS*.62;
  return addOb(M,{k:'bld',x0:tx*TS,y0:ty*TS,x1:(tx+tw2)*TS,y1:(ty+th2)*TS,h:Math.round(h),c:c,solid:1,seed:R()*1e9|0,neon:R()<.42?P.neon[R()*P.neon.length|0]:null,ac:1+(R()*2|0)});
}
function addTree(M,R,x,y,small){var P=M.P;return addOb(M,{k:'tree',tt:small?'bush':P.tt,x:x,y:y,cr:small?null:2.5,x0:small?x-4:undefined,y0:small?y-2:undefined,x1:small?x+4:undefined,y1:small?y+2:undefined,dec:small?1:0,col:P.tree})}
function addCar(M,R,x0,y0,x1,y1){var P=M.P,col=P.cars[R()*P.cars.length|0],burnt=R()<.25;if(burnt)col='#2c2824';return addOb(M,{k:'car',x0:x0+2,y0:y0+2,x1:x1-2,y1:y1-2,col:col,dir:(x1-x0)>(y1-y0)?'h':'v',burnt:burnt,solid:1})}
function addCrate(M,x,y){return addOb(M,{k:'crate',x0:x-4,y0:y-4,x1:x+4,y1:y+4})}
function addBarrel(M,R,x,y,red){return addOb(M,{k:'barrel',x:x,y:y,cr:3,ex:red?1:0,hp:2})}
function addLamp(M,x,y){M.lamps.push({x:x,y:y});return addOb(M,{k:'lamp',x:x,y:y,cr:1})}
function pickLot(R,lots){var r=R(),a=0;for(var k in lots){a+=lots[k];if(r<a)return k}return 'bld'}
function buildLot(M,R,type,x0,y0,w,h){
  var P=M.P,i,j;
  if(type==='bld'){
    if(R()<.45){var bw=Math.min(w,3+(R()*4|0)),bh=Math.min(h,3+(R()*4|0));addBld(M,R,x0+(R()*(w-bw+1)|0),y0+(R()*(h-bh+1)|0),bw,bh)}
    else if(R()<.5){var a=2+(R()*2|0),d1=Math.min(h,4+(R()*3|0)),d2=Math.min(h,3+(R()*4|0));addBld(M,R,x0,y0+(R()*(h-d1+1)|0),a,d1);addBld(M,R,x0+a+1,y0+(R()*(h-d2+1)|0),w-a-1,d2)}
    else{var b=2+(R()*2|0),e1=Math.min(w,4+(R()*3|0)),e2=Math.min(w,3+(R()*4|0));addBld(M,R,x0+(R()*(w-e1+1)|0),y0,e1,b);addBld(M,R,x0+(R()*(w-e2+1)|0),y0+b+1,e2,h-b-1)}
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++)if(tileFree(M,i,j)){var r=R();if(r<.06)addCrate(M,(i+.5)*TS,(j+.5)*TS);else if(r<.1)addBarrel(M,R,(i+.5)*TS,(j+.5)*TS,R()<.3);else if(r<.16)addTree(M,R,(i+.5)*TS,(j+.5)*TS,true)}
  }else if(type==='park'){
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++){M.gr[j*M.tw+i]=3;var r2=R();if(r2<.38)addTree(M,R,(i+.3+R()*.4)*TS,(j+.3+R()*.4)*TS);else if(r2<.55)addTree(M,R,(i+.5)*TS,(j+.5)*TS,true)}
  }else if(type==='plaza'){
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++)M.gr[j*M.tw+i]=4;
    addOb(M,{k:'fount',x:(x0+w/2)*TS,y:(y0+h/2)*TS,cr:10,solid:1});
    [[x0,y0],[x0+w-1,y0],[x0,y0+h-1],[x0+w-1,y0+h-1]].forEach(function(q){addTree(M,R,(q[0]+.5)*TS,(q[1]+.5)*TS,R()<.5)});
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++)if(tileFree(M,i,j)&&R()<.05)addBarrel(M,R,(i+.5)*TS,(j+.5)*TS,R()<.4);
  }else if(type==='lot'){
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++)M.gr[j*M.tw+i]=5;
    for(i=x0;i<x0+w;i++){if(R()<.55)addCar(M,R,i*TS,(y0+1)*TS,(i+1)*TS,(y0+3)*TS);if(R()<.45)addCar(M,R,i*TS,(y0+h-3)*TS,(i+1)*TS,(y0+h-1)*TS)}
  }else{
    if(P.containers){for(var k=0;k<4;k++){var hz=R()<.5,ln=2+(R()*2|0),cx0=x0+(R()*(w-(hz?ln:1))|0),cy0=y0+(R()*(h-(hz?1:ln))|0),ok=true;
      for(j=cy0;j<cy0+(hz?1:ln);j++)for(i=cx0;i<cx0+(hz?ln:1);i++)if(!tileFree(M,i,j))ok=false;
      if(ok)addOb(M,{k:'cont',x0:cx0*TS+1,y0:cy0*TS+1,x1:(cx0+(hz?ln:1))*TS-1,y1:(cy0+(hz?1:ln))*TS-1,col:P.containers[R()*P.containers.length|0],solid:1,hz:hz,h:R()<.3?14:8})}}
    else if(P.tanks){for(var k2=0;k2<2;k2++){var ti=x0+1+(R()*(w-2)|0),tj=y0+1+(R()*(h-2)|0);if(tileFree(M,ti,tj))addOb(M,{k:'tank',x:(ti+.5)*TS,y:(tj+.5)*TS,cr:8,solid:1})}}
    for(j=y0;j<y0+h;j++)for(i=x0;i<x0+w;i++)if(tileFree(M,i,j)){var r3=R();if(r3<.14)addCrate(M,(i+.5)*TS,(j+.5)*TS);else if(r3<.22)addBarrel(M,R,(i+.5)*TS,(j+.5)*TS,R()<.35);else if(P.dirtRoads&&r3<.36)addTree(M,R,(i+.5)*TS,(j+.5)*TS)}
  }
}
function perimeter(M){var w=M.w,h=M.h,t=8;[[-t,-t,w+t,0],[-t,h,w+t,h+t],[-t,0,0,h],[w,0,w+t,h]].forEach(function(q){M.obs.push({k:'edge',x0:q[0],y0:q[1],x1:q[2],y1:q[3],by:q[3]})})}
function scatterDecals(M,R){
  var n=M.tw*M.th/14;for(var q=0;q<n;q++){var i=R()*M.tw|0,j=R()*M.th|0;if(!tileFree(M,i,j))continue;var r=R(),t=r<.3?'crack':r<.55?'puddle':r<.7?'bones':r<.8?'skull':'stain';if(M.P.spore&&r>.5)t='egg';if(M.theme==='desert'&&r>.8)t='tumble';M.decals.push({t:t,x:(i+R())*TS,y:(j+R())*TS})}
}
function genCity(theme,seed){
  var R=rng(seed),N=42,M=newMap(N,N,theme,'city'),P=M.P,i,j,mid=21;
  for(j=0;j<N;j++)for(i=0;i<N;i++){var ri=i%10,rj=j%10,gq=P.dirtRoads?3:0;if(ri<2||rj<2)gq=P.dirtRoads?6:1;else if(ri===2||ri===9||rj===2||rj===9)gq=P.dirtRoads?3:2;M.gr[j*N+i]=gq}
  for(var bj=0;bj<4;bj++)for(var bi=0;bi<4;bi++)buildLot(M,R,pickLot(R,P.lots),bi*10+3,bj*10+3,6,6);
  for(j=0;j<N;j++)for(i=0;i<N;i++){
    var ri2=i%10,rj2=j%10,far=Math.abs(i-mid)>4||Math.abs(j-mid)>4;if(!far||!tileFree(M,i,j))continue;
    var vRoad=ri2===0&&rj2>=2&&rj2<=8,hRoad=rj2===0&&ri2>=2&&ri2<=8;
    if(vRoad&&j+1<N&&R()<.045&&tileFree(M,i,j+1)){var sd=R()<.5?0:1;addCar(M,R,(i+sd)*TS,j*TS,(i+sd+1)*TS,(j+2)*TS)}
    else if(hRoad&&i+1<N&&R()<.045&&tileFree(M,i+1,j)){var sd2=R()<.5?0:1;addCar(M,R,i*TS,(j+sd2)*TS,(i+2)*TS,(j+sd2+1)*TS)}
    else if((vRoad||hRoad)&&R()<.012)addOb(M,{k:'bar',x0:i*TS+2,y0:(j+.5)*TS-2,x1:(i+2)*TS-2,y1:(j+.5)*TS+2})
    else if((ri2===2||ri2===9)&&rj2>=3&&rj2<=8&&rj2%3===0&&R()<.8)addLamp(M,(i+(ri2===2?.25:.75))*TS,(j+.5)*TS)
    else if(ri2>=2&&rj2>=2&&(ri2===2||ri2===9||rj2===2||rj2===9)&&R()<.03)addBarrel(M,R,(i+.5)*TS,(j+.5)*TS,R()<.5);
  }
  scatterDecals(M,R);perimeter(M);M.spawn={x:mid*TS,y:mid*TS};return M;
}
function genField(theme,seed){
  var R=rng(seed),NW=32,NH=40,M=newMap(NW,NH,theme,'field'),P=M.P,i,j,c0=16;
  for(j=0;j<NH;j++)for(i=0;i<NW;i++)M.gr[j*NW+i]=P.dirtRoads?3:(i===c0-1||i===c0)?1:0;
  for(j=2;j<NH-2;j+=4+(R()*3|0)){if(R()<.7)addBld(M,R,1+(R()*3|0),j,2+(R()*2|0),2+(R()*2|0));if(R()<.7)addBld(M,R,NW-4-(R()*3|0),j,2+(R()*2|0),2+(R()*2|0))}
  for(j=3;j<NH-9;j++)for(i=6;i<NW-6;i++)if(tileFree(M,i,j)){var r=R();if(r<.025)addOb(M,{k:'bar',sb:1,x0:i*TS+2,y0:(j+.5)*TS-2,x1:(i+1)*TS+10,y1:(j+.5)*TS+2});else if(r<.04&&tileFree(M,i,j+1))addCar(M,R,i*TS,j*TS,(i+1)*TS,(j+2)*TS);else if(r<.1)addTree(M,R,(i+.5)*TS,(j+.5)*TS,!P.dirtRoads&&R()<.5);else if(r<.12)addCrate(M,(i+.5)*TS,(j+.5)*TS)}
  var nx=c0*TS,ny=(NH-5)*TS;
  addOb(M,{k:'bar',sb:1,x0:nx-24,y0:ny-15,x1:nx+24,y1:ny-11});addOb(M,{k:'bar',sb:1,x0:nx-28,y0:ny-15,x1:nx-24,y1:ny+3});addOb(M,{k:'bar',sb:1,x0:nx+24,y0:ny-15,x1:nx+28,y1:ny+3});
  scatterDecals(M,R);perimeter(M);M.spawn={x:nx,y:ny};return M;
}
function genDrive(theme,seed){
  var R=rng(seed),NW=30,NH=420,L0=12,M=newMap(NW,NH,theme,'drive'),P=M.P,i,j;
  for(j=0;j<NH;j++)for(i=0;i<NW;i++)M.gr[j*NW+i]=(i>=L0&&i<=L0+5)?1:(i===L0-1||i===L0+6)?2:(P.dirtRoads?3:0);
  M.road={l:L0*TS,r:(L0+6)*TS};
  for(j=NH-26;j>6;j-=5+(R()*5|0)){
    var n=R()<.35?2:1,used=-1;
    for(var k=0;k<n;k++){var lane=R()*4|0;if(lane===used)lane=(lane+2)%4;used=lane;var x=L0*TS+lane*24+12,y=j*TS+R()*10,t=R();
      if(t<.45)addOb(M,{k:'car',x0:x-6,y0:y,x1:x+6,y1:y+18,col:P.cars[R()*P.cars.length|0],dir:'v',burnt:R()<.5,road:1,solid:1});
      else if(t<.7)addOb(M,{k:'bar',x0:x-10,y0:y+5,x1:x+10,y1:y+9,road:1,solid:1});
      else addOb(M,{k:'cont',x0:x-6,y0:y,x1:x+6,y1:y+30,col:'#8a3a2a',fire:1,road:1,solid:1,hz:false,h:8})}
  }
  for(j=4;j<NH-2;j++)for(var sd=0;sd<2;sd++){var r=R(),x0=sd?L0+7:0,wd=L0-1;
    if(r<.3)addTree(M,R,(x0+.4+R()*(wd-.8))*TS,(j+.5)*TS,R()<.4);else if(r<.36)addLamp(M,(sd?L0+6.3:L0-.3)*TS,(j+.5)*TS);else if(r<.41)addCrate(M,(x0+.5+R()*(wd-1))*TS,(j+.5)*TS);else if(r<.44&&j%9===0)addBld(M,R,sd?L0+9+(R()*4|0):1+(R()*4|0),j,3,3)}
  M.spawn={x:(L0+3)*TS,y:(NH-6)*TS};return M;
}

/* ---- collision, line of sight ---- */
function blk(x,y){if(!MAP)return false;var i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=MAP.tw||j>=MAP.th)return true;return MAP.bl[j*MAP.tw+i]===1}
function los(x0,y0,x1,y1){if(!MAP)return true;var dx=x1-x0,dy=y1-y0,n=Math.ceil(Math.hypot(dx,dy)/5);for(var i=1;i<n;i++)if(blk(x0+dx*i/n,y0+dy*i/n))return false;return true}
function solidAt(x,y){if(!MAP)return false;var i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=MAP.tw||j>=MAP.th)return true;var c=MAP.cells[j*MAP.tw+i];if(!c)return false;for(var k=0;k<c.length;k++){var o=c[k];if(o.dead)continue;if(o.cr!=null){if((x-o.x)*(x-o.x)+(y-o.y)*(y-o.y)<o.cr*o.cr)return true}else if(x>o.x0&&x<o.x1&&y>o.y0&&y<o.y1)return true}return false}
/* push a circle out of everything it overlaps */
function pushOut(e,r){
  if(!MAP)return;
  e.x=Math.max(r,Math.min(MAP.w-r,e.x));e.y=Math.max(r,Math.min(MAP.h-r,e.y));
  var i0=Math.floor((e.x-r)/TS),i1=Math.floor((e.x+r)/TS),j0=Math.floor((e.y-r)/TS),j1=Math.floor((e.y+r)/TS);
  for(var j=j0;j<=j1;j++)for(var i=i0;i<=i1;i++){
    if(i<0||j<0||i>=MAP.tw||j>=MAP.th)continue;var c=MAP.cells[j*MAP.tw+i];if(!c)continue;
    for(var k=0;k<c.length;k++){var o=c[k];if(o.dead||o.dec)continue;
      if(o.cr!=null){var dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy),m=o.cr+r;if(d<m&&d>.001){e.x=o.x+dx/d*m;e.y=o.y+dy/d*m}}
      else{var nx=Math.max(o.x0,Math.min(o.x1,e.x)),ny=Math.max(o.y0,Math.min(o.y1,e.y)),ex=e.x-nx,ey=e.y-ny,dd=ex*ex+ey*ey;
        if(dd<r*r){if(dd>.0001){var d2=Math.sqrt(dd);e.x=nx+ex/d2*r;e.y=ny+ey/d2*r}
          else{var l=e.x-o.x0,rr=o.x1-e.x,u=e.y-o.y0,dn=o.y1-e.y,mn=Math.min(l,rr,u,dn);if(mn===l)e.x=o.x0-r;else if(mn===rr)e.x=o.x1+r;else if(mn===u)e.y=o.y0-r;else e.y=o.y1+r}}}
    }
  }
}
/* ---- flow field: distance from the player's tile, so zombies walk around buildings ---- */
function updFlow(){
  if(!MAP||!P||MAP.kind==='drive')return;
  var N=MAP.tw,M2=MAP.th,d=FF&&FF.d.length===N*M2?FF.d:new Int16Array(N*M2);d.fill(-1);
  var q=new Int32Array(N*M2),h=0,t=0,pi=Math.floor(P.x/TS),pj=Math.floor(P.y/TS);
  if(pi<0||pj<0||pi>=N||pj>=M2)return;
  var s=pj*N+pi;d[s]=0;q[t++]=s;
  while(h<t){var c=q[h++],ci=c%N,cj=(c/N)|0,dc=d[c];
    for(var k=0;k<8;k++){var di=[1,-1,0,0,1,1,-1,-1][k],dj=[0,0,1,-1,1,-1,1,-1][k],ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=N||nj>=M2)continue;var n=nj*N+ni;if(d[n]>=0||MAP.nv[n])continue;
      if(k>=4&&(MAP.nv[cj*N+ni]||MAP.nv[nj*N+ci]))continue;d[n]=dc+1;q[t++]=n}}
  FF={d:d};
}
function flowDir(e){
  if(!FF)return null;var N=MAP.tw,i=Math.floor(e.x/TS),j=Math.floor(e.y/TS);if(i<0||j<0||i>=N||j>=MAP.th)return null;
  var best=-1,bv=FF.d[j*N+i];if(bv<0)bv=1e9;var bx=0,by=0;
  for(var k=0;k<8;k++){var di=[1,-1,0,0,1,1,-1,-1][k],dj=[0,0,1,-1,1,-1,1,-1][k],ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=N||nj>=MAP.th)continue;var v=FF.d[nj*N+ni];if(v>=0&&v<bv){bv=v;best=k;bx=(ni+.5)*TS;by=(nj+.5)*TS}}
  if(best<0)return null;var dx=bx-e.x,dy=by-e.y,l=Math.hypot(dx,dy)||1;return[dx/l,dy/l];
}
function reach(x,y){if(!FF||!MAP||MAP.kind==='drive')return true;var i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=MAP.tw||j>=MAP.th)return false;return FF.d[j*MAP.tw+i]>=0}
function freeSpot(x,y){var i=Math.floor(x/TS),j=Math.floor(y/TS);return i>=0&&j>=0&&i<MAP.tw&&j<MAP.th&&!MAP.nv[j*MAP.tw+i]}
/* a free point between min and max away from the player */
function freeNear(mn,mx){for(var n=0;n<80;n++){var a=Math.random()*6.2832,d=mn+Math.random()*(mx-mn),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(x>8&&y>8&&x<MAP.w-8&&y<MAP.h-8&&freeSpot(x,y)&&reach(x,y))return{x:x,y:y}}return{x:P.x+20,y:P.y}}
/* where zombies come from: just off screen, on ground they can walk from */
function spawnPoint(side){
  var R0=Math.hypot(VW,VH)/2+8;
  for(var n=0;n<40;n++){
    var a=side!=null&&side!==false?(side===0?-Math.PI/2:side===1?0:side===2?Math.PI/2:Math.PI)+(Math.random()-.5)*1.2:Math.random()*6.2832;
    if(MAP.kind==='field')a=-Math.PI/2+(Math.random()-.5)*1.4;
    var d=R0+Math.random()*30,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;
    if(x>8&&y>8&&x<MAP.w-8&&y<MAP.h-8&&freeSpot(x,y)&&reach(x,y))return{x:x,y:y};
  }
  return{x:Math.random()<.5?12:MAP.w-12,y:Math.random()*MAP.h};
}
function driveSpot(){var x=MAP.road.l+12+Math.random()*(MAP.road.r-MAP.road.l-24);return{x:x,y:P.y-VH*.9-Math.random()*40}}

/* ---- drawing the world ---- */
function drawGround(ox,oy){
  var tex=tileTex(MAP.theme),i0=Math.max(0,Math.floor(ox/TS)),j0=Math.max(0,Math.floor(oy/TS)),i1=Math.min(MAP.tw-1,Math.floor((ox+VW)/TS)),j1=Math.min(MAP.th-1,Math.floor((oy+VH)/TS));
  g.fillStyle='#08060c';g.fillRect(0,0,VW,VH);
  for(var j=j0;j<=j1;j++)for(var i=i0;i<=i1;i++){var t=MAP.gr[j*MAP.tw+i];g.drawImage(tex[t][(hsh(i,j)*4)|0],i*TS-ox,j*TS-oy)}
  /* road lane markings */
  var P2=MAP.P;g.fillStyle=P2.line;
  if(MAP.kind==='drive'){for(var j2=j0;j2<=j1;j2++)if(j2%2===0)for(var l=1;l<4;l++)g.fillRect(MAP.road.l+l*24-ox,j2*TS-oy,1,7)}
  else if(MAP.kind==='city'&&!P2.dirtRoads){
    for(var j3=j0;j3<=j1;j3++)for(var i3=i0;i3<=i1;i3++){var ri=i3%10,rj=j3%10;
      if(ri===1&&rj>=2&&(j3%2===0))g.fillRect(i3*TS-ox,j3*TS-oy+4,1,7);
      if(rj===1&&ri>=2&&(i3%2===0))g.fillRect(i3*TS-ox+4,j3*TS-oy,7,1)}
  }
  /* flat decals */
  for(var k=0;k<MAP.decals.length;k++){var d=MAP.decals[k],x=Math.round(d.x-ox),y=Math.round(d.y-oy);if(x<-12||y<-12||x>VW+12||y>VH+12)continue;
    if(d.t==='crack'){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y,4,1);g.fillRect(x+3,y+1,1,2);g.fillRect(x+4,y+3,3,1)}
    else if(d.t==='puddle'){g.fillStyle='rgba(20,40,60,.55)';g.fillRect(x-3,y,7,2);g.fillRect(x-2,y-1,5,1);g.fillStyle='rgba(160,200,230,.25)';g.fillRect(x-1,y,2,1)}
    else if(d.t==='stain'){g.fillStyle='rgba(60,10,16,.45)';g.fillRect(x-2,y-1,5,3);g.fillRect(x-1,y-2,3,1)}
    else g.drawImage(SPR_P[d.t]||SPR_P.bones,x,y)}
}
function drawBld(o,ox,oy){
  var x0=Math.round(o.x0-ox),y0=Math.round(o.y0-oy),w=o.x1-o.x0,hgt=o.h,d=o.y1-o.y0,top=y0-hgt;
  var c=o.c;
  /* front wall */
  g.fillStyle=c[1];g.fillRect(x0,y0+d-hgt,w,hgt);
  g.fillStyle=c[2];g.fillRect(x0,y0+d-hgt,2,hgt);g.fillRect(x0+w-2,y0+d-hgt,2,hgt);
  var R=rng(o.seed);for(var wy=y0+d-hgt+3;wy<y0+d-3;wy+=6)for(var wx=x0+3;wx<x0+w-4;wx+=5){var lit=R()<.22;g.fillStyle=lit?'#ffd98a':shade(c[2],.7);g.fillRect(wx,wy,2,3);if(lit)o.lit=o.lit||[],o.lit.length<6&&o.lit.push([wx+ox,wy+oy])}
  g.fillStyle='#14121a';g.fillRect(x0+(w/2|0)-2,y0+d-6,4,6);/* door */
  /* roof */
  g.fillStyle=OLC;g.fillRect(x0-1,top-1,w+2,d+1);
  g.fillStyle=c[0];g.fillRect(x0,top,w,d);
  g.fillStyle=shade(c[0],1.15);g.fillRect(x0,top,w,1);g.fillStyle=shade(c[0],.8);g.fillRect(x0,top+d-1,w,1);
  for(var a=0;a<o.ac;a++){var ax=x0+4+((o.seed>>(a*4))&15)%Math.max(1,w-10),ay=top+4+((o.seed>>(a*3+8))&7)%Math.max(1,d-9);g.fillStyle=OLC;g.fillRect(ax-1,ay-1,7,6);g.fillStyle='#8a909a';g.fillRect(ax,ay,5,4);g.fillStyle='#5a606a';g.fillRect(ax+1,ay+1,3,2)}
  if(o.neon){g.fillStyle=o.neon;g.fillRect(x0+3,y0+d-hgt+1,Math.min(w-6,12),2)}
}
function drawCar(o,ox,oy){
  var x0=Math.round(o.x0-ox),y0=Math.round(o.y0-oy),w=Math.round(o.x1-o.x0),h=Math.round(o.y1-o.y0),c=o.col;
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0+1,y0+2,w,h);
  g.fillStyle=OLC;g.fillRect(x0-1,y0-1,w+2,h+2);g.fillStyle=c;g.fillRect(x0,y0,w,h);
  g.fillStyle=shade(c,.7);if(o.dir==='v'){g.fillRect(x0,y0+(h*.3|0),w,h*.4|0);g.fillStyle=o.burnt?'#1a1614':'rgba(140,200,240,.7)';g.fillRect(x0+1,y0+(h*.28|0),w-2,2);g.fillRect(x0+1,y0+(h*.68|0),w-2,2)}
  else{g.fillRect(x0+(w*.3|0),y0,w*.4|0,h);g.fillStyle=o.burnt?'#1a1614':'rgba(140,200,240,.7)';g.fillRect(x0+(w*.28|0),y0+1,2,h-2);g.fillRect(x0+(w*.68|0),y0+1,2,h-2)}
  if(o.burnt){g.fillStyle='rgba(255,120,40,.6)';if((T*8|0)%3===0)g.fillRect(x0+(w/2|0),y0+(h/2|0)-2,2,2)}
}
/* every standing object, depth-sorted together with zombies and the player */
function objItems(ox,oy,list){
  for(var k=0;k<MAP.obs.length;k++){var o=MAP.obs[k];if(o.dead||o.k==='edge')continue;
    var cx=o.cr!=null?o.x:(o.x0+o.x1)/2,cy=o.cr!=null?o.y:(o.y0+o.y1)/2;if(cx-ox<-60||cx-ox>VW+60||cy-oy<-30||cy-oy>VH+70)continue;
    list.push({y:o.by,o:o,f:drawOb})}
}
function drawOb(it,ox,oy){
  var o=it.o,x=Math.round((o.cr!=null?o.x:(o.x0+o.x1)/2)-ox),y=Math.round((o.cr!=null?o.y:(o.y0+o.y1)/2)-oy);
  switch(o.k){
  case 'bld':drawBld(o,ox,oy);break;
  case 'car':drawCar(o,ox,oy);break;
  case 'tree':var key=o.tt+o.col[0],sp=TREEC[key]||(TREEC[key]=(TREE[o.tt]||TREE.round)(o.col));g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-4,y,9,2);g.drawImage(sp,x-(sp.width/2|0),y-sp.height+2);break;
  case 'crate':g.drawImage(SPR_P.crate,x-5,y-6);break;
  case 'barrel':g.drawImage(o.ex?SPR_P.barrel:SPR_P.barrelB,x-4,y-8);break;
  case 'lamp':g.fillStyle=OLC;g.fillRect(x-1,y-20,3,21);g.fillStyle='#5a5f6a';g.fillRect(x,y-19,1,19);g.fillStyle='#3a3f4a';g.fillRect(x-2,y-21,5,2);g.fillStyle=MAP.P.lamp;g.fillRect(x-1,y-20,3,1);break;
  case 'fount':g.fillStyle=OLC;g.fillRect(x-11,y-6,23,12);g.fillStyle='#7d8590';g.fillRect(x-10,y-5,21,10);g.fillStyle='#3d6a8a';g.fillRect(x-8,y-4,17,7);g.fillStyle='#8fd0f0';if((T*3|0)%2)g.fillRect(x-1,y-6,3,4);else g.fillRect(x,y-7,1,5);break;
  case 'tank':g.fillStyle=OLC;g.fillRect(x-9,y-14,19,22);g.fillStyle='#8a8f99';g.fillRect(x-8,y-13,17,20);g.fillStyle='#b0b5bf';g.fillRect(x-8,y-13,17,5);g.fillStyle='#6a6f79';g.fillRect(x-8,y+3,17,4);break;
  case 'cont':var x0=Math.round(o.x0-ox),y0=Math.round(o.y0-oy),w=o.x1-o.x0,h=o.y1-o.y0,hh=o.h||8;g.fillStyle=OLC;g.fillRect(x0-1,y0-hh-1,w+2,h+hh+2);g.fillStyle=o.col;g.fillRect(x0,y0-hh,w,h);g.fillStyle=shade(o.col,.7);g.fillRect(x0,y0+h-hh,w,hh);
    g.fillStyle=shade(o.col,.85);if(o.hz)for(var q=x0+2;q<x0+w;q+=3)g.fillRect(q,y0-hh,1,h);else for(var q2=y0-hh+2;q2<y0+h-hh;q2+=3)g.fillRect(x0,q2,w,1);
    if(o.fire&&(T*10|0)%2){g.fillStyle='#ffb43e';g.fillRect(x0+2,y0-hh-2,w-4,2)}break;
  case 'bar':var bx0=Math.round(o.x0-ox),by0=Math.round(o.y0-oy),bw=o.x1-o.x0,bh=o.y1-o.y0;
    if(o.sb){for(var s=0;s<bw;s+=10)g.drawImage(SPR_P.sandbag,bx0+s,by0-1)}else{g.fillStyle=OLC;g.fillRect(bx0-1,by0-3,bw+2,bh+4);for(var s2=0;s2<bw;s2+=3){g.fillStyle=(s2/3|0)%2?'#e8e8e8':'#d8323c';g.fillRect(bx0+s2,by0-2,3,3)}g.fillStyle='#55585f';g.fillRect(bx0+1,by0+1,1,bh-1);g.fillRect(bx0+bw-2,by0+1,1,bh-1)}break;
  }
}
var TREEC={};

/* ---- night lighting: a dark layer with holes cut out by lights ---- */
var LC=null,LX=null;
function lightPass(lights,darkA,tint){
  if(!LC||LC.width!==VW||LC.height!==VH){LC=cnv(VW,VH);LX=LC.getContext('2d')}
  LX.globalCompositeOperation='source-over';LX.clearRect(0,0,VW,VH);LX.fillStyle=tint||'rgba(8,6,22,'+darkA+')';LX.fillRect(0,0,VW,VH);
  LX.globalCompositeOperation='destination-out';
  for(var i=0;i<lights.length;i++){var L=lights[i];if(L.x<-L.r||L.y<-L.r||L.x>VW+L.r||L.y>VH+L.r)continue;var gr=LX.createRadialGradient(L.x,L.y,0,L.x,L.y,L.r);gr.addColorStop(0,'rgba(0,0,0,'+(L.a||1)+')');gr.addColorStop(.55,'rgba(0,0,0,'+(L.a||1)*.6+')');gr.addColorStop(1,'rgba(0,0,0,0)');LX.fillStyle=gr;LX.fillRect(L.x-L.r,L.y-L.r,L.r*2,L.r*2)}
  g.drawImage(LC,0,0);
}
function glow(x,y,r,col,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a==null?1:a;g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over';g.globalAlpha=1}

/* ---- minimap (radar) ---- */
var MM={big:false,cx:0,cy:0,r:20};
function miniLayer(){
  if(MAP.mini)return MAP.mini;var q=2,c=cnv(MAP.tw*q,MAP.th*q),x=c.getContext('2d'),P2=MAP.P,cols=[P2.ground,P2.road,P2.walk,P2.grass,P2.plaza,P2.lot,P2.dirt];
  for(var j=0;j<MAP.th;j++)for(var i=0;i<MAP.tw;i++){x.fillStyle=cols[MAP.gr[j*MAP.tw+i]];x.fillRect(i*q,j*q,q,q)}
  MAP.obs.forEach(function(o){if(o.road||o.dec||o.k==='edge')return;if(o.k==='tree'){x.fillStyle=o.col[0];x.fillRect(o.x/TS*q-1,o.y/TS*q-1,2,2);return}if(o.cr!=null)return;if(o.k==='bld'){x.fillStyle='#a3adbf';x.fillRect(o.x0/TS*q,o.y0/TS*q,(o.x1-o.x0)/TS*q,(o.y1-o.y0)/TS*q)}else if(o.k!=='crate'&&o.k!=='bar'){x.fillStyle='#4c5464';x.fillRect(o.x0/TS*q,o.y0/TS*q,Math.max(1,(o.x1-o.x0)/TS*q),Math.max(1,(o.y1-o.y0)/TS*q))}});
  return MAP.mini={c:c,q:q};
}
