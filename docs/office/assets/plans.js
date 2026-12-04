// © 2026 Module-T. All rights reserved. Proprietary software — see docs/office/LICENSE.txt.
// No copying, modification or redistribution without written permission from Module-T.
// Standard interior layouts, taken from the "Office Container Design & Layouts" catalogue (OFFICE-CONTAINER-PLAN-UK.pdf).
// Plan coordinates are in centimetres, read from the drawings: x from the left end, y from the back wall
// (the top edge of each drawing; the front wall with the entrance is the bottom edge).
// Positions are read off the drawings and rounded; the catalogue drawing is the reference.
//
// openings: [wall, type, u]  (u = centre in metres from the wall's left end seen from outside, as in config.js)
// walls:    interior partitions {a:[x,y], b:[x,y], door:{at, w}}  (door centre `at` cm from a, width w cm)
// items:    {t, x, y, r, w?, d?}  centre in cm, r = direction the front faces (0 front wall, 90 right, 180 back, 270 left)

// Furniture and fittings: default footprint in cm (w across the front, d front to back).
export const FURN = {
  desk:    {w:160, d:80,  group:'furniture'},
  chair:   {w:60,  d:60,  group:'furniture'},
  visitor: {w:55,  d:55,  group:'furniture'},
  cabinet: {w:80,  d:50,  group:'furniture'},
  sofa:    {w:180, d:80,  group:'furniture'},
  ctable:  {w:100, d:50,  group:'furniture'},
  mtable:  {w:200, d:90,  group:'furniture'},
  acin:    {w:85,  d:25,  group:'services', wall:true},
  socket:  {w:16,  d:6,   group:'services', wall:true, elec:true},
  light:   {w:120, d:22,  group:'services', ceil:true, elec:true},
  // against: stands with its back to a wall (outer wall or partition); placed and turned automatically.
  kitchen: {w:100, d:60,  group:'sanitary', against:true},
  wc:      {w:40,  d:65,  group:'sanitary', against:true},
  basin:   {w:50,  d:40,  group:'sanitary', against:true},
  shower:  {w:90,  d:100, group:'sanitary', against:true}
};

const mirror=(L,list)=>list.map(i=>({...i,x:L-i.x,r:i.r===90?270:i.r===270?90:i.r}));
// One office: side cabinet, desk with the user on the outer side, chair, optional visitor chair.
// The cabinet sits flush against the user side of the desk (cx is only a hint from the drawing).
const office=(cx,dx,cy=30,dy=85,cw=75,vx)=>{const w=Math.min(cw,dx-50);return [
  {t:'cabinet',x:dx-40-w/2,y:cy,r:0,w},{t:'desk',x:dx,y:dy,r:270},{t:'chair',x:dx-40-w/2-4,y:100,r:90},
  ...(vx?[{t:'visitor',x:vx,y:38,r:270}]:[])
];};

export const PLANS = [
  // ---------- 300 × 240 ----------
  {id:'OC-A3000.1', size:'3000', en:'Office with U-shaped workstation', tr:'U tipi çalışma alanlı ofis',
    openings:[['front','door',0.67],['left','window',1.2]],
    walls:[],
    items:[{t:'desk',x:188,y:85,r:90},{t:'cabinet',x:259,y:30,r:0,w:60},{t:'chair',x:258,y:95,r:270},{t:'visitor',x:100,y:38,r:90}]},

  // ---------- 600 × 240 ----------
  {id:'OC-A6000.1', size:'6000', en:'Two large facing workstations', tr:'Karşılıklı iki büyük çalışma alanı',
    openings:[['front','window',0.8],['front','door',3.0],['front','window',5.2]],
    walls:[],
    items:[...office(59,138,30,85,80,215),...mirror(600,office(59,138,30,85,80,215))]},
  {id:'OC-A6000.2', size:'6000', en:'Two independent offices', tr:'İki bağımsız ofis',
    openings:[['front','door',0.68],['front','door',5.32],['left','window',1.2],['right','window',1.2]],
    walls:[{a:[300,0],b:[300,240]}],
    items:(()=>{const l=[{t:'desk',x:186,y:85,r:90},{t:'cabinet',x:262,y:30,r:0,w:68},{t:'chair',x:260,y:100,r:270},
      {t:'visitor',x:45,y:32,r:0},{t:'visitor',x:110,y:32,r:0}];return [...l,...mirror(600,l)];})()},
  {id:'OC-A6000.3', size:'6000', en:'Two offices and central kitchenette', tr:'İki ofis ve ortada mutfak',
    openings:[['front','window',0.8],['front','door',3.0],['front','window',5.2],['back','window',3.0]],
    walls:[{a:[245,0],b:[245,240],door:{at:184,w:84}},{a:[355,0],b:[355,240],door:{at:184,w:84}}],
    items:[...office(50,118,30,85,75,197),...mirror(600,office(50,118,30,85,75,197)),{t:'kitchen',x:300,y:32,r:0,w:105,d:60}]},
  {id:'OC-A6000.4', size:'6000', en:'Open workspace, lounge area and WC', tr:'Açık çalışma alanı, oturma bölümü ve WC',
    openings:[['front','window',0.8],['front','door',2.4],['front','window',3.8],['back','wcwindow',0.6]],
    walls:[{a:[478,0],b:[478,240],door:{at:193,w:80}}],
    items:[...office(57,133,30,85,75,213),{t:'sofa',x:383,y:40,r:0,w:160,d:75},{t:'ctable',x:378,y:113,r:0,w:95,d:45},
      {t:'wc',x:549,y:38,r:0},{t:'basin',x:580,y:145,r:270}]},
  {id:'OC-20', size:'6000', en:'Office with kitchenette and WC', tr:'Mutfaklı ve WC\'li ofis',
    openings:[['front','window',0.8],['front','door',2.1],['front','window',3.4],['right','wcwindow',1.86]],
    walls:[{a:[455,0],b:[455,105]},{a:[455,105],b:[600,105],door:{at:90,w:60}}],
    items:[...office(50,118,35,88,70,190),{t:'kitchen',x:424,y:55,r:270,w:100,d:55},{t:'wc',x:490,y:38,r:0},{t:'basin',x:578,y:35,r:270}]},
  {id:'OC-21', size:'6000', en:'Shared workspace and sanitary', tr:'Ortak çalışma alanı ve WC',
    openings:[['front','window',0.8],['front','door',2.33],['front','window',3.7],['back','wcwindow',0.92],['right','door',1.74]],
    walls:[{a:[460,0],b:[460,120]},{a:[460,120],b:[600,120]}],
    items:[{t:'cabinet',x:45,y:30,r:0,w:68},{t:'desk',x:115,y:85,r:270,d:72},{t:'chair',x:44,y:100,r:90},
      {t:'desk',x:187,y:85,r:90,d:72},{t:'cabinet',x:256,y:30,r:0,w:65},{t:'chair',x:258,y:100,r:270},
      {t:'kitchen',x:563,y:178,r:270,w:105,d:55},{t:'wc',x:505,y:38,r:0},{t:'basin',x:505,y:96,r:180}]},
  {id:'OC-22', size:'6000', en:'Dual office with central sanitary unit', tr:'Ortada WC\'li çift ofis',
    openings:[['front','door',0.71],['front','door',5.29],['left','window',1.2],['right','window',1.2],['back','wcwindow',3.0]],
    walls:[{a:[247,0],b:[247,240],door:{at:171,w:80}},{a:[353,0],b:[353,240],door:{at:171,w:80}},{a:[247,120],b:[353,120],door:{at:53,w:60}}],
    items:[...office(45,117,30,85,75,190),...mirror(600,office(45,117,30,85,75,190)),{t:'wc',x:290,y:38,r:0},{t:'basin',x:330,y:50,r:270}]},
  {id:'OC-23', size:'6000', en:'Open plan office with two workstations', tr:'İki çalışma alanlı açık ofis',
    openings:[['left','window',1.18],['right','door',0.74]],
    walls:[],
    items:[...office(42,112,30,85,66,190),...office(308,380,30,85,67,453)]},
  {id:'OC-24', size:'6000', en:'Dual office with central entrance and WC', tr:'Ortada giriş ve WC\'li çift ofis',
    openings:[['front','window',0.8],['front','door',3.0],['front','window',5.2],['back','wcwindow',3.0]],
    walls:[{a:[247,0],b:[247,240],door:{at:171,w:80}},{a:[353,0],b:[353,240],door:{at:171,w:80}},{a:[247,120],b:[353,120],door:{at:53,w:60}}],
    items:[...office(45,117,30,85,75,190),...mirror(600,office(45,117,30,85,75,190)),{t:'wc',x:290,y:38,r:0},{t:'basin',x:330,y:50,r:270}]},
  {id:'OC-25', size:'6000', en:'Dual office with WC and kitchenette', tr:'WC ve mutfaklı çift ofis',
    openings:[['front','door',0.7],['front','window',3.0],['front','door',5.3],['left','window',0.91],['right','window',1.53],['back','wcwindow',3.0]],
    walls:[{a:[215,0],b:[215,240],door:{at:142,w:60}},{a:[385,0],b:[385,240],door:{at:142,w:60}},{a:[215,100],b:[385,100],door:{at:35,w:60}}],
    items:[...office(52,117,33,85,65),...mirror(600,office(52,117,33,85,65)),
      {t:'wc',x:349,y:40,r:0},{t:'basin',x:275,y:25,r:0},{t:'kitchen',x:331,y:210,r:180,w:100,d:45}]},

  // ---------- 1000 × 240 ----------
  {id:'OC-A10000.1', size:'10000', en:'Open office with six workstations', tr:'6 kişilik açık ofis',
    openings:[['front','window',1.06],['front','door',3.57],['front','window',6.4],['front','window',8.88]],
    walls:[],
    items:[145,430,710].flatMap(x0=>[{t:'desk',x:x0+35,y:80,r:270,w:150,d:70},{t:'desk',x:x0+105,y:80,r:90,w:150,d:70},
      {t:'chair',x:x0-37,y:78,r:90},{t:'chair',x:x0+177,y:78,r:270}])},
  {id:'OC-10', size:'10000', en:'Two offices with central WC and kitchenette', tr:'Ortada WC ve mutfaklı iki ofis',
    openings:[['front','window',1.1],['front','door',3.36],['front','door',6.64],['front','window',8.9],['back','wcwindow',5.0]],
    walls:[{a:[413,0],b:[413,240],door:{at:143,w:70}},{a:[587,0],b:[587,240],door:{at:143,w:70}},{a:[413,101],b:[587,101],door:{at:52,w:70}}],
    items:(()=>{const l=[{t:'cabinet',x:62,y:30,r:0,w:60},{t:'desk',x:129,y:80,r:270,w:150,d:75},{t:'desk',x:204,y:80,r:90,w:150,d:75},
      {t:'cabinet',x:274,y:30,r:0,w:65},{t:'chair',x:57,y:109,r:90},{t:'chair',x:286,y:104,r:270}];
      return [...l,...mirror(1000,l),{t:'basin',x:454,y:25,r:0},{t:'wc',x:544,y:38,r:0},{t:'kitchen',x:528,y:213,r:180,w:80,d:45}];})()},
  {id:'OC-11', size:'10000', en:'Four individual offices', tr:'Dört bireysel ofis',
    openings:[['front','door',1.45],['front','window',2.98],['front','door',4.25],['front','door',5.75],['front','window',7.02],['front','door',8.5],
      ['left','window',1.2],['right','window',1.2]],
    walls:[{a:[220,0],b:[220,240]},{a:[500,0],b:[500,240]},{a:[780,0],b:[780,240]}],
    items:(()=>{const l=[{t:'cabinet',x:35,y:40,r:90,w:65,d:50},{t:'desk',x:85,y:115,r:180,w:140,d:75},{t:'chair',x:95,y:40,r:0},
      {t:'cabinet',x:250,y:40,r:90,w:65,d:50},{t:'desk',x:300,y:115,r:180,w:145,d:75},{t:'chair',x:310,y:40,r:0}];return [...l,...mirror(1000,l)];})()},
  {id:'OC-16', size:'10000', en:'Four workstations and WC', tr:'4 çalışma alanı ve WC',
    openings:[['front','window',1.11],['front','window',3.6],['front','door',6.4],['back','wcwindow',0.61]],
    walls:[{a:[885,0],b:[885,240],door:{at:181,w:70}}],
    items:[{t:'cabinet',x:63,y:30,r:0,w:65},{t:'desk',x:131,y:85,r:270,w:150,d:72},{t:'chair',x:61,y:100,r:90},
      {t:'cabinet',x:283,y:30,r:0,w:63},{t:'desk',x:350,y:85,r:270,w:150,d:72},{t:'chair',x:279,y:100,r:90},
      {t:'desk',x:531,y:85,r:90,w:150,d:72},{t:'cabinet',x:601,y:30,r:0,w:66},{t:'chair',x:604,y:100,r:270},
      {t:'desk',x:748,y:85,r:90,w:150,d:72},{t:'cabinet',x:818,y:30,r:0,w:66},{t:'chair',x:817,y:100,r:270},
      {t:'wc',x:939,y:40,r:0},{t:'basin',x:972,y:100,r:270}]}
];

export const WET = new Set(['wc','basin','shower','kitchen']);

// ---------- Collision helpers (plan centimetres) ----------
export const WALL_T=6;
// Axis-aligned footprint of an item: [x0,y0,x1,y1].
export function itemRect(it){
  const sp=FURN[it.t],w=it.w||sp.w,d=it.d||sp.d,[fw,fd]=(it.r||0)%180?[d,w]:[w,d];
  return [it.x-fw/2,it.y-fd/2,it.x+fw/2,it.y+fd/2];
}
export function wallRect(w){
  const h=WALL_T/2;return [Math.min(w.a[0],w.b[0])-h,Math.min(w.a[1],w.b[1])-h,Math.max(w.a[0],w.b[0])+h,Math.max(w.a[1],w.b[1])+h];
}
// True if the rectangles overlap by more than `tol` cm in both directions (touching is allowed).
export const hits=(a,b,tol=1)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>tol&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>tol;
// Wall-mounted units and ceiling lights are above the furniture: they only collide with partitions and with their own kind.
export const layer=t=>FURN[t].wall?'wall':FURN[t].ceil?'ceil':'floor';

// ---------- Keep doors and windows clear ----------
// Free passage kept in front of an exterior door, on each side of an interior door, and a strip at a window.
export const DOOR_CLEAR=60, IDOOR_CLEAR=45, WIN_CLEAR=15;
// Zones in front of exterior openings (plan cm). items: [{wall,type,u}], spec: ITEMS from config.js.
export function openingZones(items,spec,L,D){
  const out=[];
  for(const it of items){
    const s=spec[it.type];if(!s||!s.opening)continue;
    const door=it.type==='door',w=s.width*100+(door?10:0),c=it.u*100,dep=door?DOOR_CLEAR:WIN_CLEAR;
    const r=it.wall==='front'?[c-w/2,D-dep,c+w/2,D]:it.wall==='back'?[L-c-w/2,0,L-c+w/2,dep]
      :it.wall==='left'?[0,c-w/2,dep,c+w/2]:[L-dep,D-c-w/2,L,D-c+w/2];
    out.push({rect:r,kind:door?'door':'window',id:it.id});
  }
  return out;
}
// Swing zones on both sides of interior doors in partitions.
export function innerDoorZones(walls){
  const out=[];
  for(const w of walls){
    if(!w.door)continue;
    const len=Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]),ux=(w.b[0]-w.a[0])/len,uy=(w.b[1]-w.a[1])/len;
    const cx=w.a[0]+ux*w.door.at,cy=w.a[1]+uy*w.door.at,h=w.door.w/2,c=IDOOR_CLEAR;
    out.push({rect:Math.abs(ux)>Math.abs(uy)?[cx-h,cy-c,cx+h,cy+c]:[cx-c,cy-h,cx+c,cy+h],id:w.id});
  }
  return out;
}

// ---------- Rooms: areas between outer walls and partitions (doorways count as closed) ----------
// Returns [{x,y,area}] in plan cm / m², for rooms of at least 0.5 m².
export function roomAreas(L,D,walls){
  const c=5,nx=Math.round(L/c),ny=Math.round(D/c),g=new Int32Array(nx*ny);
  for(const w of walls){const [x0,y0,x1,y1]=wallRect(w);
    for(let i=Math.max(0,Math.floor(x0/c));i<Math.min(nx,Math.ceil(x1/c));i++)for(let j=Math.max(0,Math.floor(y0/c));j<Math.min(ny,Math.ceil(y1/c));j++)g[j*nx+i]=-1;}
  const out=[];let id=0;
  for(let s=0;s<nx*ny;s++){if(g[s])continue;id++;const st=[s];g[s]=id;let n=0,sx=0,sy=0,i0=1e9,i1=-1,j0=1e9,j1=-1;
    while(st.length){const k=st.pop(),i=k%nx,j=(k-i)/nx;n++;sx+=i;sy+=j;i0=Math.min(i0,i);i1=Math.max(i1,i);j0=Math.min(j0,j);j1=Math.max(j1,j);
      for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const q=b*nx+a;if(!g[q]){g[q]=id;st.push(q);}}}
    const area=n*c*c/10000;if(area>=.5)out.push({x:(sx/n+.5)*c,y:(sy/n+.5)*c,area,x0:i0*c,x1:(i1+1)*c,y0:j0*c,y1:(j1+1)*c});}
  return out;
}
