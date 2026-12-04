// Runs inside the page. Returns list of violations found.
(seed,steps)=>{
  const M=window.__mt,S=M.S;let r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
  const log=[],bad=[];
  const check=()=>{
    const v=[],L=M.LC(),D=M.DC();
    for(const it of S.items){
      const sp=M.ITEMS[it.type],w=sp.width,[a,b]=M.span(it.wall),slot=it.type==='door'||it.type==='window';
      if(slot&&!M.slotsFor(it.wall).some(s=>Math.abs(s-it.u)<.006))v.push(`opening ${it.type} ${it.wall}@${it.u} not in slot`);
      if(!slot&&(it.u-w/2<a-1e-3||it.u+w/2>b+1e-3))v.push(`opening ${it.type} ${it.wall}@${it.u} outside span`);
      if((it.wall==='front'||it.wall==='back')&&(S.size.omegas||[]).some(p=>Math.abs(p-it.u)<w/2+.075))v.push(`opening ${it.type} ${it.wall}@${it.u} overlaps omega`);
      for(const o of S.items)if(o!==it&&o.wall===it.wall&&o.id>it.id&&Math.abs(o.u-it.u)<(w+M.ITEMS[o.type].width)/2)v.push(`openings overlap ${it.type}@${it.u} ${o.type}@${o.u} ${it.wall}`);
      if(sp.opening&&M.openingBlocked(it.wall,it.type,it.u))v.push(`opening ${it.type} ${it.wall}@${it.u} blocked inside`);
      if(it.type==='ac'&&!S.furn.some(f=>f.pair===it.id))v.push(`outdoor AC ${it.id} without indoor unit`);
    }
    for(const f of S.furn){
      const sp=M.FURN[f.t],[x0,y0,x1,y1]=M.itemRect(f);
      if(x0<9.5||y0<9.5||x1>L-9.5||y1>D-9.5)v.push(`${f.t} outside cabin (${x0},${y0},${x1},${y1})`);
      const why=M.blockReason(f,f.id);if(why)v.push(`${f.t}@${f.x},${f.y} r${f.r} blocked: ${why}`);
      if(sp.against){const d=f.d||sp.d,back=f.r===0?y0:f.r===180?D-y1:f.r===90?x0:L-x1;
        const nearOuter=Math.abs(back-10)<2;
        const nearPart=S.parts.some(p=>{const [px0,py0,px1,py1]=M.wallRect(p);return f.r===0?Math.abs(y0-py1)<2&&x0>=px0-6&&x1<=px1+6:f.r===180?Math.abs(y1-py0)<2&&x0>=px0-6&&x1<=px1+6:f.r===90?Math.abs(x0-px1)<2&&y0>=py0-6&&y1<=py1+6:Math.abs(x1-px0)<2&&y0>=py0-6&&y1<=py1+6;});
        if(!nearOuter&&!nearPart)v.push(`${f.t}@${f.x},${f.y} r${f.r} not against a wall`);}
      if(f.t==='acin'&&f.pair&&!S.items.some(i=>i.id===f.pair))v.push(`indoor AC without outdoor unit`);
    }
    for(const p of S.parts){
      const len=M.wallLen(p);if(len<39)v.push(`partition too short ${len}`);
      if([p.a,p.b].some(([x,y])=>x<0||y<0||x>L||y>D))v.push(`partition outside cabin`);
      if(p.door&&(p.door.at-p.door.w/2<4||p.door.at+p.door.w/2>len-4))v.push(`partition door off the wall (at ${p.door.at}, len ${len})`);
      const why=M.blockReason(p,p.id);if(why)v.push(`partition ${JSON.stringify(p.a)}-${JSON.stringify(p.b)} blocked: ${why}`);
    }
    const area=M.roomAreas(L,D,S.parts).reduce((s,x)=>s+x.area,0);if(area>L*D/10000+.01)v.push(`room areas exceed total ${area}`);
    return v;
  };
  const ops={
    size:()=>{const s=pick(M.SIZES);M.setSize(s);return 'size '+s.id;},
    plan:()=>{const ps=M.PLANS.filter(p=>p.size===S.size.id);if(!ps.length)return 'noplan';const p=pick(ps);M.applyPlan(p);return 'plan '+p.id;},
    empty:()=>{M.chooseEmpty();return 'empty';},
    addOpen:()=>{S.wall=pick(M.WALLS);const t=pick(['door','window','window','wcwindow','ac']);M.addItem(t);
      const c=M.getConflict();if(c&&rnd()<.6){rnd()<.5?M.resolveMove():M.resolveSkip();return `addOpen ${t} ${S.wall} +resolve`;}return `addOpen ${t} ${S.wall}`;},
    moveOpen:()=>{if(!S.items.length)return 'noop';const it=pick(S.items);S.wall=it.wall;const d=rnd()<.5?-1:1;M.move(it,d);
      const c=M.getConflict();if(c&&rnd()<.7){rnd()<.5?M.resolveMove():M.resolveSkip();return `move ${it.type}@${it.u} ${d} +resolve`;}return `move ${it.type} ${d}`;},
    delOpen:()=>{if(!S.items.length)return 'noop';const it=pick(S.items);S.items=S.items.filter(i=>i!==it);if(it.type==='ac')S.furn=S.furn.filter(f=>f.pair!==it.id);M.rebuild();return 'delOpen '+it.type;},
    addFurn:()=>{const t=pick(Object.keys(M.FURN));M.addFurn(t);return 'addFurn '+t;},
    moveFurn:()=>{const all=[...S.furn.map(f=>['item',f]),...S.parts.map(p=>['wall',p])];if(!all.length)return 'noop';const [k,o]=pick(all);
      const dx=Math.round((rnd()-.5)*300),dy=Math.round((rnd()-.5)*200);M.moveRoom(k,o.id,dx,dy);return `moveRoom ${k} ${o.t||'part'} ${dx},${dy}`;},
    delFurn:()=>{const all=[...S.furn,...S.parts];if(!all.length)return 'noop';const o=pick(all);S.sel=o.id;M.deleteSel();return 'del '+(o.t||'part');},
    addWall:()=>{M.addWall();return 'addWall';},
    resize:()=>{if(!S.parts.length)return 'noop';const p=pick(S.parts);const dl=Math.round((rnd()-.5)*200);M.resizeWall(p.id,rnd()<.5?'a':'b',dl);return 'resize '+dl;},
    door:()=>{const ps=S.parts.filter(p=>p.door);if(!ps.length)return 'noop';const p=pick(ps);S.sel=p.id;M.stepDoor(rnd()<.5?-30:30);return 'stepDoor';},
    colour:()=>{const k=pick(['frame','panel']),c=pick(['white','anthracite','wood','ral3000']);if(k==='frame'&&c==='wood')return 'noop';M.setColour(k,c);return `colour ${k} ${c}`;},
  };
  const keys=Object.keys(ops),weights={size:0,plan:0,empty:0,addOpen:0,moveOpen:0,delOpen:0,addFurn:0,moveFurn:0,delFurn:0,addWall:0,resize:0,door:0,colour:1};
  for(const p of M.PLANS){M.setSize(M.SIZES.find(s=>s.id===p.size));M.applyPlan(p);const v=check();if(v.length)bad.push({step:0,op:'plan '+p.id,v,log:[],size:p.size});}
  return bad;
  const bag=keys.flatMap(k=>Array(weights[k]).fill(k));
  for(let i=0;i<steps;i++){
    const k=pick(bag);let d;try{d=ops[k]();}catch(e){bad.push({step:i,op:k,err:String(e),log:log.slice(-6)});break;}
    log.push(d);const v=check();
    if(v.length){bad.push({step:i,op:d,v:[...new Set(v)].slice(0,6),log:log.slice(-8),size:S.size.id,parts:JSON.stringify(S.parts.map(p=>[p.a,p.b])),furn:JSON.stringify(S.furn.filter(f=>M.FURN[f.t].against).map(f=>[f.t,f.x,f.y,f.r]))});
      // reset to keep finding other problems
      M.setSize(pick(M.SIZES));}
    if(bad.length>=40)break;
  }
  return bad;
}
