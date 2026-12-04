// © 2026 Module-T. All rights reserved. Proprietary software — see docs/office/LICENSE.txt.
// No copying, modification or redistribution without written permission from Module-T.
//
// Technical sheet ("fiche technique") generator for the internal team.
// Builds A4 pages from the current configuration: plan + front view, elevations, project specification,
// 3D views and the general specification. Printed to PDF with the browser (one page per sheet).

import {FURN,WET,itemRect} from './plans.js?v=4';

// ---------- Company data (one entry per Module-T company; only UK is used for now) ----------
export const COMPANIES = {
  uk:{prefix:'UK',name:'MODULE-T UK LTD',lines:['86–90 Paul Street, London EC2A 4NE, United Kingdom','T: +44 20 4587 1172 · info@module-t.co.uk · module-t.co.uk']}
};

// ---------- General specification (from the Module-T technical sheet, page 5–6; edit here) ----------
const GENERAL = [
  ['1. General',[
    'Standard dimensions: 2.40 × 3.00 m / 2.40 × 6.00 m / 2.40 × 10.00 m',
    'Net internal height: 2.40 m',
    'Structure: galvanised and painted steel frame; sandwich panels with polyurethane insulation (option: rock wool)',
    'Standard configuration: 1 door + 2 windows; complete electrical installation and lighting included',
    'Handling: by crane (4 lifting hooks) or by forklift under the floor chassis (modules up to 7 m long)',
    'Custom configurations on request: sanitary, multi-room, offices, dormitories, etc.']],
  ['2. Technical data',[
    'Snow load: 80 kg/m²',
    'Wind load: 110 km/h (Eurocode) – cyclone zones: guying possible via hooks on the frame',
    'Thermal transmittance: external wall K = 0.47 kcal/m²·h·°C · internal wall K = 0.45 kcal/m²·h·°C · floor K = 3.85 kcal/m²·h·°C',
    'Floor load capacity: 200 kg/m² (option: reinforced floor)']],
  ['3. External and internal walls',[
    'Sandwich panels with 50 mm polyurethane insulation (option: 100 mm polyurethane or rock wool)',
    'Finish: 0.50 mm galvanised steel sheet, inside and outside',
    'External height: 2,600 mm · net internal height: 2,400 mm (option: 2,500 / 2,600 / 2,700 mm)']],
  ['4. Structure and floor',[
    'Galvanised and painted steel structure and chassis',
    'Floor covering: 2.5 mm PVC on 16 mm cement fibreboard – fire rating A1, non-combustible',
    'Floor insulation: none as standard; 100 mm rock wool with the 100 mm insulation option',
    'Floor load: 200 kg/m² (option: reinforced floor)']],
  ['5. Ceiling and roof',[
    'Ceiling: 40 mm polyurethane sandwich panel (option: 100 mm polyurethane or rock wool) · roof: 50 mm polyurethane',
    'Insulation option: when any element is 100 mm, walls, ceiling and floor are all insulated to 100 mm',
    'Steel frame: profile 120 × 150 × 1.5 mm · C-profile 80 × 50 × 1.5 mm, galvanised',
    'Perimeter U-frame draining rainwater through the four corners']],
  ['6. Doors',[
    'External door: 845 × 1,960 mm (option: accessible door); 1.50 mm galvanised steel frame; 50 mm polyurethane insulation; 0.50 mm galvanised steel sheet, painted RAL 9002',
    'Internal door: 840 × 1,960 mm (option: accessible door); MDF laminate or PVC leaf for sanitary areas; 1.60 mm galvanised steel frame',
    'Locks and handles (external door): stainless steel cylinder lock']],
  ['7. Windows',[
    'Standard size: 970 × 1,200 mm; 1.50 mm galvanised steel frame',
    'PVC window with 4+12+4 mm double glazing; white PVC handle',
    'Options: security bars / roller shutters',
    'Sanitary windows: PVC bottom-hung, 600 × 400 mm, obscured double glazing 4+12+4 mm']],
  ['8. Paint',[
    'Two coats on chassis, frame and posts',
    'Standard colour: RAL 9002 white (other colours on request)']],
  ['9. Electrical installation',[
    'Power: 2,000 W – 220 V',
    'Wiring: lighting 2 × 1.5 mm² (NYM), sockets 3 × 2.5 mm² (NYM)',
    'Interior lighting: LED 2 × 36 W – exterior lighting: IP44 round globe, 15 W, above the entrance door',
    'Sockets: 2 per standard 6 m module',
    'Distribution board: Siemens circuit breakers – VIKO enclosure',
    'See your electrical plan']],
  ['10. Sanitary installation',[
    'Wall-mounted ceramic washbasin (37 × 45 cm)',
    'Shower with non-slip tray (92 × 102 cm) including fittings',
    'Ceramic WC with cistern (450 × 375 mm)',
    'Stainless steel sink with MDF base unit',
    'Waste water pipes: PVC Ø 50 mm and Ø 100 mm · clean water pipes: inlet Ø 25 mm, distribution Ø 20 mm',
    'Accessories included: toilet roll holder, towel dispenser, soap dispenser, mirror above each washbasin, WC seat',
    'Options: accessible WC, washbasin and shower',
    'Sanitary ventilation: ventilation grille + electric extractor fan (10 cm, 7 W)']]
];

// ---------- Helpers ----------
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const n2=v=>v.toFixed(2).replace(/\.?0+$/,'');
const plural=(n,a,b)=>`${n} ${n===1?a:b}`;
const OPENING_LABEL={door:'D01',window:'W01',wcwindow:'W02',ac:'AC'};
const sizeLabel=t=>t==='door'?'845/1960':t==='window'?'970/1200':t==='wcwindow'?'600/400':'';

// Exterior opening as a segment in plan cm (x from the left end, y from the back wall).
function openingSeg(it,spec,L,D){
  const w=spec.width*100,c=it.u*100;
  return it.wall==='front'?{x1:c-w/2,y1:D,x2:c+w/2,y2:D,nx:0,ny:1}:it.wall==='back'?{x1:L-c+w/2,y1:0,x2:L-c-w/2,y2:0,nx:0,ny:-1}
    :it.wall==='left'?{x1:0,y1:c-w/2,x2:0,y2:c+w/2,nx:-1,ny:0}:{x1:L,y1:D-c+w/2,x2:L,y2:D-c-w/2,nx:1,ny:0};
}

// ---------- Plan drawing (SVG, units = cm) ----------
function furnitureSymbol(t,w,d){
  const R=(x,y,ww,hh,cls='f',rx=0)=>`<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="${rx}" class="${cls}"/>`;
  const hw=w/2,hd=d/2;
  switch(t){
    case 'desk':return R(-hw,-hd,w,d)+R(-28,-hd+8,56,5,'d')+R(-21,hd-36,42,12,'l');
    case 'chair':return `<circle cx="0" cy="2" r="22" class="f"/><path d="M-20 -14 Q0 -30 20 -14" class="l"/>`;
    case 'visitor':return R(-21,-20,42,42,'f',4)+`<line x1="-21" y1="-15" x2="21" y2="-15" class="l"/>`;
    case 'cabinet':return R(-hw,-hd,w,d)+`<line x1="${-hw}" y1="${hd}" x2="${hw}" y2="${-hd}" class="l"/>`;
    case 'sofa':return R(-hw,-hd,w,d,'f',6)+R(-hw,-hd,w,18,'l')+R(-hw,-hd,14,d,'l')+R(hw-14,-hd,14,d,'l');
    case 'ctable':case 'mtable':return R(-hw,-hd,w,d,'f',3);
    case 'kitchen':return R(-hw,-hd,w,d)+R(-w*.15-20,-hd+10,40,30,'l',3)+`<circle cx="${w*.22}" cy="${-hd+22}" r="9" class="l"/>`;
    case 'wc':return R(-18,-hd,36,16,'f',2)+`<ellipse cx="0" cy="${-hd+36}" rx="17" ry="22" class="f"/>`;
    case 'basin':return R(-hw,-hd,w,d,'f',8)+`<ellipse cx="0" cy="2" rx="${hw-8}" ry="${hd-9}" class="l"/>`;
    case 'shower':return R(-hw,-hd,w,d)+`<path d="M${-hw} ${-hd}L${hw} ${hd}M${hw} ${-hd}L${-hw} ${hd}" class="l"/>`;
    case 'acin':return R(-hw,-hd,w,d,'dash');
    case 'socket':return `<path d="M-9 ${-hd}A9 9 0 0 0 9 ${-hd}Z" class="el"/><line x1="-9" y1="${-hd+12}" x2="9" y2="${-hd+12}" class="elx"/>`;
    case 'light':return R(-hw,-hd,w,d,'lt')+`<path d="M${-hw} ${-hd}L${hw} ${hd}M${hw} ${-hd}L${-hw} ${hd}" class="elx"/>`;
  }
  return R(-hw,-hd,w,d);
}
export function planSvg(S,SIZES,ITEMS){
  const L=Math.round(S.size.length*100),D=Math.round(S.size.depth*100),T=8,P=16,o=[];
  const M=80,vb=`${-M} ${-M} ${L+2*M} ${D+2*M}`;
  // walls: outer band
  o.push(`<path d="M0 0H${L}V${D}H0Z M${T} ${T}V${D-T}H${L-T}V${T}Z" class="wall"/>`);
  for(const [x,y] of [[0,0],[L-P,0],[0,D-P],[L-P,D-P]])o.push(`<rect x="${x}" y="${y}" width="${P}" height="${P}" class="post"/>`);
  for(const u of S.size.omegas||[])for(const x of [u*100,L-u*100])for(const y of [0,D-T])o.push(`<rect x="${x-7.5}" y="${y}" width="15" height="${T}" class="post"/>`);
  // furniture under walls and labels (ceiling lights are drawn last, over the furniture)
  for(const it of [...S.furn].sort((a,b)=>(FURN[a.t]?.ceil?1:0)-(FURN[b.t]?.ceil?1:0))){
    const sp=FURN[it.t];if(!sp)continue;const w=it.w||sp.w,d=it.d||sp.d;
    o.push(`<g transform="translate(${it.x} ${it.y}) rotate(${-(it.r||0)})">${furnitureSymbol(it.t,w,d)}</g>`);
  }
  // partitions with doors
  for(const w of S.parts){
    const len=Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]),ux=(w.b[0]-w.a[0])/len,uy=(w.b[1]-w.a[1])/len,nx=-uy,ny=ux,t=6;
    const seg=(s0,s1)=>{if(s1-s0<1)return;const x0=w.a[0]+ux*s0,y0=w.a[1]+uy*s0,x1=w.a[0]+ux*s1,y1=w.a[1]+uy*s1;
      o.push(`<path d="M${x0+nx*t/2} ${y0+ny*t/2}L${x1+nx*t/2} ${y1+ny*t/2}L${x1-nx*t/2} ${y1-ny*t/2}L${x0-nx*t/2} ${y0-ny*t/2}Z" class="pwall"/>`);};
    if(w.door){
      const c=w.door.at,h=w.door.w/2;seg(0,c-h);seg(c+h,len);
      const hx=w.a[0]+ux*(c-h),hy=w.a[1]+uy*(c-h),ex=hx+nx*w.door.w,ey=hy+ny*w.door.w,jx=w.a[0]+ux*(c+h),jy=w.a[1]+uy*(c+h);
      o.push(`<line x1="${hx}" y1="${hy}" x2="${ex}" y2="${ey}" class="leaf"/><path d="M${ex} ${ey}A${w.door.w} ${w.door.w} 0 0 ${ux*ny-uy*nx>0?0:1} ${jx} ${jy}" class="swing"/>`);
      const lx=w.a[0]+ux*c-nx*16,ly=w.a[1]+uy*c-ny*16,rot=Math.abs(ux)>Math.abs(uy)?0:-90;
      o.push(`<text x="${lx}" y="${ly}" transform="rotate(${rot} ${lx} ${ly})" class="tag">D02: ${Math.round(w.door.w*10)}/1960</text>`);
    }else seg(0,len);
  }
  // exterior openings
  for(const it of S.items){
    const sp=ITEMS[it.type];if(!sp)continue;
    if(!sp.opening){ // outdoor AC unit, drawn outside the wall
      const s=openingSeg(it,sp,L,D),cx=(s.x1+s.x2)/2+s.nx*22,cy=(s.y1+s.y2)/2+s.ny*22,hz=s.ny!==0;
      o.push(`<rect x="${cx-(hz?40:15)}" y="${cy-(hz?15:40)}" width="${hz?80:30}" height="${hz?30:80}" class="dash"/><text x="${cx}" y="${cy+4}" class="tag">AC</text>`);continue;}
    const s=openingSeg(it,sp,L,D),hz=s.ny!==0;
    // clear the wall band
    const bx=Math.min(s.x1,s.x2),by=Math.min(s.y1,s.y2);
    o.push(hz?`<rect x="${bx}" y="${s.y1===0?0:D-T}" width="${Math.abs(s.x2-s.x1)}" height="${T}" class="gap"/>`:`<rect x="${s.x1===0?0:L-T}" y="${by}" width="${T}" height="${Math.abs(s.y2-s.y1)}" class="gap"/>`);
    const wx=s.x1===0?0:s.x1===L?L-T:0,wy=s.y1===0?0:s.y1===D?D-T:0;
    if(it.type==='door'){
      // exterior doors open outwards; hinge at the first end of the segment
      const w=sp.width*100,ex=s.x1+s.nx*w,ey=s.y1+s.ny*w;
      const sweep=((s.x2-s.x1)*s.ny-(s.y2-s.y1)*s.nx)>0?1:0;
      o.push(`<line x1="${s.x1}" y1="${s.y1}" x2="${ex}" y2="${ey}" class="leaf"/><path d="M${ex} ${ey}A${w} ${w} 0 0 ${sweep} ${s.x2} ${s.y2}" class="swing"/>`);
    }else{
      o.push(hz?`<rect x="${bx}" y="${wy+2}" width="${Math.abs(s.x2-s.x1)}" height="${T-4}" class="glass"/>`:`<rect x="${wx+2}" y="${by}" width="${T-4}" height="${Math.abs(s.y2-s.y1)}" class="glass"/>`);
    }
    // label just outside the wall
    const lx=(s.x1+s.x2)/2+s.nx*(it.type==='door'?-14:16),ly=(s.y1+s.y2)/2+s.ny*(it.type==='door'?-14:16)+(hz?4:0),rot=hz?0:-90;
    o.push(`<text x="${lx}" y="${ly}" transform="rotate(${rot} ${lx} ${ly})" class="tag">${OPENING_LABEL[it.type]}: ${sizeLabel(it.type)}</text>`);
  }
  // dimensions: overall + chain of vertical partitions
  const dim=(x1,y1,x2,y2,txt,horiz)=>{
    const t=horiz?`<text x="${(x1+x2)/2}" y="${y1-5}" class="dm">${txt}</text>`:`<text x="${x1-5}" y="${(y1+y2)/2}" transform="rotate(-90 ${x1-5} ${(y1+y2)/2})" class="dm">${txt}</text>`;
    const tk=(x,y)=>horiz?`<line x1="${x-4}" y1="${y+4}" x2="${x+4}" y2="${y-4}" class="dl"/>`:`<line x1="${x-4}" y1="${y+4}" x2="${x+4}" y2="${y-4}" class="dl"/>`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="dl"/>${tk(x1,y1)}${tk(x2,y2)}${t}`;
  };
  const vx=[...new Set(S.parts.filter(w=>w.a[0]===w.b[0]).map(w=>w.a[0]))].sort((a,b)=>a-b);
  o.push(dim(0,-55,L,-55,L,true),dim(0,D+45,L,D+45,L,true),dim(-45,0,-45,D,D,false),dim(L+55,0,L+55,D,D,false));
  if(vx.length){const xs=[0,...vx,L];for(let i=0;i<xs.length-1;i++)o.push(dim(xs[i],-30,xs[i+1],-30,Math.round(xs[i+1]-xs[i]),true));}
  for(const x of [0,L])o.push(`<line x1="${x}" y1="-62" x2="${x}" y2="-4" class="ext"/>`);
  // room areas: rooms between full-depth vertical partitions (gross, as on the catalogue plans)
  const full=S.parts.filter(w=>w.a[0]===w.b[0]&&Math.abs(w.b[1]-w.a[1])>=D-2).map(w=>w.a[0]).sort((a,b)=>a-b);
  const xs=[0,...full,L];
  for(let i=0;i<xs.length-1;i++){const w=xs[i+1]-xs[i];if(w<60)continue;
    // keep the label clear of horizontal partitions inside this room
    const hy=S.parts.filter(p=>p.a[1]===p.b[1]&&Math.max(p.a[0],p.b[0])>xs[i]+5&&Math.min(p.a[0],p.b[0])<xs[i+1]-5).map(p=>p.a[1]);
    let y=D/2+8;if(hy.some(v=>Math.abs(v-y)<30))y=Math.max(...hy)+(D-Math.max(...hy))/2+8;
    o.push(`<text x="${(xs[i]+xs[i+1])/2}" y="${y}" class="area">${n2(w*D/10000)} m²</text>`);}
  return `<svg viewBox="${vb}" class="plan-svg" style="--fs:${Math.max(11,L/48)}px" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}

// ---------- Elevations ----------
export function elevationSvg(S,ITEMS,wall,d0={}){
  const L=Math.round((wall==='front'||wall==='back'?S.size.length:S.size.depth)*100),H=Math.round(S.size.height*100),B=22,P=16,o=[],M=50;
  o.push(`<rect x="0" y="0" width="${L}" height="${H}" class="panel"/>`);
  for(let x=P+25;x<L-P;x+=25)o.push(`<line x1="${x}" y1="${B}" x2="${x}" y2="${H-B}" class="rib"/>`);
  o.push(`<rect x="0" y="0" width="${L}" height="${B}" class="frame"/><rect x="0" y="${H-B}" width="${L}" height="${B}" class="frame"/>`);
  for(const x of [0,L-P])o.push(`<rect x="${x}" y="0" width="${P}" height="${H}" class="frame"/>`);
  // panel joints (1000 mm panels), not across openings
  {const ops=S.items.filter(i=>i.wall===wall&&ITEMS[i.type].opening).map(i=>[i.u*100-ITEMS[i.type].width*50-2,i.u*100+ITEMS[i.type].width*50+2]);
   for(const j of [...new Set((d0.slots?.[wall]||[]).flatMap(s=>[Math.round(s*100-50),Math.round(s*100+50)]))])if(j>20&&j<L-20&&!ops.some(([p,q])=>j>p&&j<q))o.push(`<line x1="${j}" y1="${B}" x2="${j}" y2="${H-B}" class="joint"/>`);}
  if(wall==='front'||wall==='back')for(const u of S.size.omegas||[])o.push(`<rect x="${u*100-7.5}" y="${B}" width="15" height="${H-2*B}" class="frame"/>`);
  for(const it of S.items.filter(i=>i.wall===wall)){
    const sp=ITEMS[it.type],w=sp.width*100,h=sp.height*100,x=it.u*100-w/2,y=H-sp.bottom*100-h;
    if(it.type==='door'){
      o.push(`<rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+4}" class="dframe"/><rect x="${x}" y="${y}" width="${w}" height="${h}" class="dleaf"/>`);
      o.push(`<rect x="${x+w-14}" y="${y+h-104}" width="4" height="18" class="hw"/><circle cx="${x+w/2}" cy="${y-22}" r="9" class="lamp"/>`);
    }else if(sp.opening){
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="wframe"/><rect x="${x+6}" y="${y+6}" width="${w/2-9}" height="${h-12}" class="pane"/><rect x="${x+w/2+3}" y="${y+6}" width="${w/2-9}" height="${h-12}" class="pane"/>`);
    }else o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="acu"/><circle cx="${x+w*.36}" cy="${y+h/2}" r="${h*.33}" class="l"/>`);
  }
  o.push(`<line x1="${-M}" y1="${H}" x2="${L+M}" y2="${H}" class="ground"/>`);
  for(let x=-M;x<L+M;x+=12)o.push(`<line x1="${x}" y1="${H+10}" x2="${x+10}" y2="${H}" class="hatch"/>`);
  o.push(`<line x1="0" y1="-18" x2="${L}" y2="-18" class="dl"/><text x="${L/2}" y="-23" class="dm">${L}</text>`);
  o.push(`<line x1="${L+22}" y1="0" x2="${L+22}" y2="${H}" class="dl"/><text x="${L+17}" y="${H/2}" transform="rotate(-90 ${L+17} ${H/2})" class="dm">${H}</text>`);
  return `<svg viewBox="${-M} -40 ${L+2*M} ${H+60}" class="elev-svg" style="--fs:${Math.max(11,L/48)}px" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}

// ---------- Project specification (page "specification") ----------
export function projectSpec(S,COLOURS){
  const cnt=k=>S.items.filter(i=>i.type===k).length,fc=t=>S.furn.filter(i=>i.t===t).length;
  const frame=COLOURS.find(c=>c.id===S.frame)||COLOURS[0],panel=COLOURS.find(c=>c.id===S.panel)||COLOURS[0],wood=panel.id==='wood',fin=wood?'wood-effect finish':panel.ral;
  const L=S.size.length,D=S.size.depth,wet=S.furn.some(i=>WET.has(i.t)),doorsIn=S.parts.filter(w=>w.door).length;
  // Insulation: standard = walls 50 mm PU, ceiling 40 mm PU, roof 50 mm PU, no floor insulation.
  // 100 mm package (any element at 100 mm means all): walls and ceiling 100 mm PU or rock wool, floor 100 mm rock wool.
  const o=S.opts||{},big=o.ins==='pu100'||o.ins==='rw100',ins=o.ins==='rw100'?'rock wool':'polyurethane',th=big?100:50,hIn=o.h||240;
  const b=[];
  b.push(['Walls (external and internal)',`${ins}-insulated sandwich panels, ${th} mm${big?' (option)':''}; galvanised steel faces 0.50 mm; ${wood?'wood-effect finish (external)':`painted ${panel.ral}`}.`]);
  b.push(['Heights',`net internal height ${(hIn*10).toLocaleString('en-GB')} mm${hIn!==240?' (option)':''}; external height ${Math.round(S.size.height*1000).toLocaleString('en-GB')} mm.`]);
  b.push(['Frame and corner posts',`galvanised steel, painted ${frame.ral}${(S.size.omegas||[]).length?`; ${S.size.omegas.length} intermediate frame posts (omegas) on each long side`:''}.`]);
  b.push(['Ceiling',`${big?`${ins}-insulated sandwich panel, 100 mm (option)`:'polyurethane-insulated sandwich panel, 40 mm'}, painted galvanised steel 0.50 mm, RAL 9002; roof 50 mm polyurethane.`]);
  if(cnt('window'))b.push(['Windows',`${cnt('window')} × ${wood?'anthracite ':''}PVC tilt-and-turn, double glazing 4+12+4 mm, 970 × 1,200 mm${o.shutters?'; with roller shutters (option)':''}${o.bars?'; with security bars (option)':''}.`]);
  if(cnt('wcwindow'))b.push(['Sanitary windows',`${cnt('wcwindow')} × PVC bottom-hung, obscured double glazing, 600 × 400 mm.`]);
  if(cnt('door'))b.push(['Entrance door'+(cnt('door')>1?'s':''),`${cnt('door')} × painted galvanised steel, ${wood?frame.ral:panel.ral}, polyurethane insulation, 845 × 1,960 mm${o.pmr?', accessible (PMR) version (option)':''}; stainless steel handle and lock, 3 keys per door.`]);
  if(S.parts.length)b.push(['Interior partitions',`${plural(S.parts.length,'partition wall','partition walls')}, 50 mm sandwich panel${doorsIn?`, with ${plural(doorsIn,'interior door','interior doors')} 840 × 1,960 mm`:''}.`]);
  b.push(['Floor',`cement fibreboard 16 mm + PVC floor covering 2.50 mm; ${big?'100 mm rock wool floor insulation (option); ':''}${o.floor==='rf'?'reinforced floor (option)':'load capacity 200 kg/m²'}${wet?'; floor drain in sanitary areas':''}.`]);
  const el=[`1 × CE distribution board per module`,`${plural(fc('socket'),'double socket','double sockets')} (positions on the plan)`,`${fc('light')} × LED light fitting 2 × 36 W (positions on the plan)`,
    `${plural(cnt('door'),'exterior round light','exterior round lights')} 15 W above the entrance door${cnt('door')>1?'s':''}`];
  if(fc('acin')||cnt('ac'))el.push(`air conditioning: ${fc('acin')} indoor unit${fc('acin')===1?'':'s'}, ${cnt('ac')} outdoor unit${cnt('ac')===1?'':'s'}`);
  b.push(['Electrical installation and lighting',el]);
  if(wet){
    const sa=[];
    if(fc('basin'))sa.push(`${fc('basin')} × wall-mounted ceramic washbasin (37 × 45 cm)`);
    if(fc('wc'))sa.push(`${fc('wc')} × ceramic WC with cistern (450 × 375 mm)`);
    if(fc('shower'))sa.push(`${fc('shower')} × shower with non-slip tray (92 × 102 cm)`);
    if(fc('kitchen'))sa.push(`${fc('kitchen')} × kitchenette with stainless steel sink and base unit`);
    sa.push('waste water pipes PVC Ø 50 / Ø 100 mm; clean water inlet Ø 25 mm, distribution Ø 20 mm');
    if(o.pmr)sa.push('accessible (PMR) WC, washbasin and shower fittings (option)');
    if(fc('wc')||fc('basin'))sa.push('accessories: toilet roll holder, towel and soap dispensers, mirror above each washbasin, WC seat; electric extractor fan (10 cm, 7 W)');
    b.push(['Sanitary equipment',sa]);
  }
  const ff=['desk','chair','visitor','cabinet','sofa','ctable','mtable'].filter(t=>fc(t));
  if(ff.length){const nm={desk:['desk','desks'],chair:['office chair','office chairs'],visitor:['visitor chair','visitor chairs'],cabinet:['side cabinet','side cabinets'],
    sofa:['sofa','sofas'],ctable:['coffee table','coffee tables'],mtable:['meeting table','meeting tables']};
    b.push(['Furniture (indicative layout only – not included)',ff.map(t=>plural(fc(t),...nm[t])).join(', ')+'.']);}
  b.push(['Delivery',S.delivery==='flatpack'?'flatpack (self-assembly on site; up to 10 units per lorry). Connection points are prepared at the factory; plumbing and electrical connections on site by the customer.'
    :'monoblock, delivered fully assembled with electrics'+(wet?' and plumbing':'')+' installed at the factory.']);
  b.push(['Transport','to the customer’s address.']);
  const title=`NEW prefabricated modular ${S.plan?'office':'cabin'}, ${n2(L)} × ${n2(D)} m (${n2(L*D)} m²), sandwich panels with ${ins} insulation (${th} mm walls). ${wood?`Wood-effect façade, frame ${frame.ral}.`:`Colour ${panel.ral} (façade, interior and frames)${frame.id!==panel.id?`, frame ${frame.ral}`:''}.`}`;
  return {title,items:b};
}

// ---------- Pages ----------
export function sheetHtml(d){
  // d: {S,SIZES,ITEMS,COLOURS,company,ref,date,client,project,by,notes,views:[{src,cap}],logo}
  const co=COMPANIES[d.company]||COMPANIES.uk,pages=[];
  const head=`<header class="sh-head"><div class="sh-ref"><b>${esc(d.ref)}</b><span>${esc(d.date)}</span></div><img src="${d.logo}" alt="Module-T" class="sh-logo"><div class="sh-co">${esc(co.name)}</div></header>`;
  const foot=i=>`<footer class="sh-foot"><b>${esc(co.name)}</b><span>${co.lines.map(esc).join('<br>')}</span><i>${i}/{N}</i></footer>`;
  const page=(body,cls='')=>pages.push(`<section class="sh-page ${cls}">${head}<div class="sh-body">${body}</div>${foot(pages.length+1)}</section>`);
  const S=d.S,model=S.plan||S.size.ref,area=n2(S.size.length*S.size.depth);
  const meta=[['Client',d.client],['Project / site',d.project],['Prepared by',d.by]].filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  // 1. Plan + front view
  page(`<div class="sh-title"><h1>${esc(model)}${S.edited?' <small>(modified)</small>':''}</h1><p>${Math.round(S.size.length*100)} × ${Math.round(S.size.depth*100)} × ${Math.round(S.size.height*100)} cm · ${area} m² · ${S.delivery==='flatpack'?'Flatpack':'Monoblock'}</p></div>
    ${meta?`<dl class="sh-meta">${meta}</dl>`:''}
    <figure class="sh-fig"><figcaption>PLAN</figcaption>${planSvg(S,d.SIZES,d.ITEMS)}<p class="sh-legend"><span class="lg lt"></span> LED light fitting 2 × 36 W <span class="lg so"></span> double socket <span class="lg dr"></span> door swing · Furniture is indicative and not included.</p></figure>
    <figure class="sh-fig"><figcaption>FRONT VIEW</figcaption>${elevationSvg(S,d.ITEMS,'front',d)}</figure>`);
  // 2. Other elevations
  page(`<div class="sh-elev">${['back','left','right'].map(w=>`<figure class="sh-fig"><figcaption>${{back:'REAR VIEW',left:'LEFT VIEW',right:'RIGHT VIEW'}[w]}</figcaption>${elevationSvg(S,d.ITEMS,w,d)}</figure>`).join('')}</div>
    <p class="sh-note">Views from outside. Door, window and light positions as configured; dimensions in cm.</p>`);
  // 3. Project specification
  const sp=projectSpec(S,d.COLOURS);
  page(`<h2 class="sh-h2">Project specification</h2><p class="sh-lead">${esc(sp.title)}</p>
    <ul class="sh-list">${sp.items.map(([k,v])=>`<li><b>${esc(k)}:</b> ${Array.isArray(v)?`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:esc(v)}</li>`).join('')}</ul>
    ${d.notes?`<div class="sh-notes"><b>Notes</b><p>${esc(d.notes).replace(/\n/g,'<br>')}</p></div>`:''}`);
  // 4. 3D views
  if(d.views&&d.views.length)page(`<h2 class="sh-h2">3D views</h2><div class="sh-shots">${d.views.map((v,i)=>`<figure class="sh-shot${i===2?' wide':''}"><img src="${v.src}" alt=""><figcaption>${esc(v.cap)}</figcaption></figure>`).join('')}</div>
    <p class="sh-note">Visualisation for illustration; colours on screen and in print are indicative.</p>`);
  // 5–6. General specification
  const half=6;
  const gen=list=>`<table class="sh-gen">${list.map(([h,rows])=>`<tr><th>${esc(h)}</th><td><ul>${rows.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></td></tr>`).join('')}</table>`;
  page(`<h2 class="sh-h2">General specification – standard prefabricated modular unit</h2>${gen(GENERAL.slice(0,half))}`);
  page(`${gen(GENERAL.slice(half))}<div class="sh-notes"><b>Note</b><p>The general specification may vary with your project. Please refer to your specific plan and to the project specification on page 3.</p></div>`);
  const N=pages.length;return pages.map(p=>p.replace('{N}',N)).join('');
}
