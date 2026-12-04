// © 2026 Module-T. All rights reserved. Proprietary software — see docs/office/LICENSE.txt.
// No copying, modification or redistribution without written permission from Module-T.
// Parametric office-container scene built with three.js.
// The cabin is rebuilt from data (size, colours, openings) whenever the configuration changes.
import * as THREE from './vendor/three.module.min.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {CSS2DRenderer,CSS2DObject} from './vendor/CSS2DRenderer.js';
import {ITEMS} from './config.js';
import {FURN} from './plans.js?v=6';

const POST=0.16,BASE=0.22,TOP=0.22,INSET=0.035,PANEL_T=0.06,RIB=0.25;

// Wood-effect panel texture: vertical boards with grain (multiplied by white).
function woodTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');
  x.fillStyle='#b5622c';x.fillRect(0,0,256,512);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<220;i++){const px=rnd()*256,w=.6+rnd()*2.2;x.strokeStyle=`rgba(${rnd()<.5?'90,40,15':'215,140,80'},${.12+rnd()*.25})`;x.lineWidth=w;
    x.beginPath();x.moveTo(px,0);for(let y=0;y<=512;y+=32)x.lineTo(px+Math.sin(y/70+i)*3*rnd(),y);x.stroke();}
  for(let i=0;i<5;i++){const cx=rnd()*256,cy=rnd()*512;x.strokeStyle='rgba(80,35,12,.35)';for(let r=2;r<14;r+=3){x.beginPath();x.ellipse(cx,cy,r*.6,r*1.8,0,0,7);x.stroke();}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
// Vertical rib texture for the sandwich panels (light grey, multiplied by the chosen colour).
function ribTexture(){
  const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d');
  x.fillStyle='#ffffff';x.fillRect(0,0,64,8);
  const g=x.createLinearGradient(0,0,64,0);
  g.addColorStop(0,'#d9dcdd');g.addColorStop(.08,'#ffffff');g.addColorStop(.46,'#f4f5f5');g.addColorStop(.5,'#c9cdcf');g.addColorStop(.54,'#f7f7f7');g.addColorStop(.92,'#ffffff');g.addColorStop(1,'#d9dcdd');
  x.fillStyle=g;x.fillRect(0,0,64,8);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}

export function wallFrame(wall,L,D){
  return {front:{o:[-L/2,0,D/2],a:[1,0,0],n:[0,0,1],len:L},back:{o:[L/2,0,-D/2],a:[-1,0,0],n:[0,0,-1],len:L},
    left:{o:[-L/2,0,-D/2],a:[0,0,1],n:[-1,0,0],len:D},right:{o:[L/2,0,D/2],a:[0,0,-1],n:[1,0,0],len:D}}[wall];
}
// Usable span of a wall for openings (between the corner posts, with a margin).
export const wallSpan=len=>[POST+0.08,len-POST-0.08];

export class ContainerScene{
  constructor(host,labelHost){
    this.host=host;
    const r=this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
    r.setPixelRatio(Math.min(2,devicePixelRatio));r.outputColorSpace=THREE.SRGBColorSpace;
    r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
    host.append(r.domElement);
    this.labels=new CSS2DRenderer();this.labels.domElement.className='label-layer';labelHost.append(this.labels.domElement);
    const s=this.scene=new THREE.Scene();
    const pm=new THREE.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.55;
    const sun=this.sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(6,10,7);sun.castShadow=true;
    sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.radius=6;sun.shadow.bias=-.0004;
    s.add(sun,new THREE.HemisphereLight(0xffffff,0xd8dcd6,.6));
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.18}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;s.add(ground);
    this.camera=new THREE.PerspectiveCamera(32,1,.1,200);
    const c=this.controls=new OrbitControls(this.camera,r.domElement);
    c.enableDamping=true;c.enablePan=false;c.minPolarAngle=.15;c.maxPolarAngle=Math.PI/2-.04;c.minDistance=3;c.maxDistance=30;
    this.rib=ribTexture();this.wood=woodTexture();
    this.mat={
      panel:new THREE.MeshStandardMaterial({map:this.rib,roughness:.45,metalness:.15}),
      frame:new THREE.MeshStandardMaterial({roughness:.38,metalness:.25}),
      inner:new THREE.MeshStandardMaterial({color:0xf2f2ef,roughness:.8}),
      floor:new THREE.MeshStandardMaterial({color:0xb4b9bc,roughness:.7}),
      top:new THREE.MeshStandardMaterial({color:0xf4f2ee,roughness:.55}),
      leg:new THREE.MeshStandardMaterial({color:0x5d666d,roughness:.4,metalness:.6}),
      fabric:new THREE.MeshStandardMaterial({color:0x3b434a,roughness:.85}),
      sofa:new THREE.MeshStandardMaterial({color:0x8a9197,roughness:.9}),
      cab:new THREE.MeshStandardMaterial({color:0xdde1e3,roughness:.5}),
      ceramic:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.18}),
      screen:new THREE.MeshStandardMaterial({color:0x15191c,roughness:.3,metalness:.3}),
      part:new THREE.MeshStandardMaterial({color:0xeeeeea,roughness:.75}),
      idoor:new THREE.MeshStandardMaterial({color:0xf7f7f5,roughness:.45}),
      lamp:new THREE.MeshBasicMaterial({color:0xfff3c4,transparent:true,opacity:.9}),lightFrame:new THREE.MeshStandardMaterial({color:0xd5d8da,roughness:.4,metalness:.3}),
      selOk:new THREE.MeshBasicMaterial({color:0x2e9a52,transparent:true,opacity:.2,depthWrite:false}),
      selBad:new THREE.MeshBasicMaterial({color:0xd0273e,transparent:true,opacity:.3,depthWrite:false}),
      lineOk:new THREE.LineBasicMaterial({color:0x2e9a52}),lineBad:new THREE.LineBasicMaterial({color:0xd0273e}),
      dark:new THREE.MeshStandardMaterial({color:0x22272b,roughness:.6}),
      lampOut:new THREE.MeshStandardMaterial({color:0xfbfaf4,roughness:.25,emissive:0xfff6dc,emissiveIntensity:.25}),
      joint:new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.5}),jointHi:new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55}),
      pvc:new THREE.MeshStandardMaterial({color:0xf4f5f4,roughness:.35}),
      glass:new THREE.MeshStandardMaterial({color:0x50687a,roughness:.04,metalness:.55,transparent:true,opacity:.6,envMapIntensity:1.6}),
      metal:new THREE.MeshStandardMaterial({color:0xb9bec2,roughness:.25,metalness:.9}),
      door:new THREE.MeshStandardMaterial({roughness:.4,metalness:.2}),
      acBody:new THREE.MeshStandardMaterial({color:0xf3f4f3,roughness:.4}),
      highlight:new THREE.MeshBasicMaterial({color:0xba1f35,transparent:true,opacity:.05,depthWrite:false,side:THREE.DoubleSide})
    };
    // Module-T logo, printed very faintly on the floor (shown with the interior, hidden when packed).
    this.logoTex=new THREE.TextureLoader().load(new URL('./module-t-logo.png',import.meta.url).href,()=>{this.dirty=true;});
    this.logoTex.colorSpace=THREE.SRGBColorSpace;this.logoTex.anisotropy=8;
    this.mat.floorLogo=new THREE.MeshBasicMaterial({map:this.logoTex,transparent:true,opacity:.06,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,toneMapped:false});
    this.group=new THREE.Group();s.add(this.group);
    this.pickables=[];this.roomPick=[];this.anim=null;this.onPick=null;this.onRoomPick=null;this.onRoomMove=null;this.editRoom=false;
    r.domElement.addEventListener('pointerdown',e=>{this.down=[e.clientX,e.clientY];});
    r.domElement.addEventListener('pointerup',e=>{if(this.dragDone){this.dragDone=false;return;}if(!this.down||Math.hypot(e.clientX-this.down[0],e.clientY-this.down[1])>6)return;this.pick(e);});
    host.addEventListener('pointerdown',e=>this.dragStart(e),{capture:true});
    host.addEventListener('pointermove',e=>this.dragMove(e));
    host.addEventListener('pointerup',e=>this.dragEnd(e));host.addEventListener('pointercancel',e=>this.dragEnd(e));
    new ResizeObserver(()=>this.resize()).observe(host);this.resize();
    const loop=()=>{requestAnimationFrame(loop);this.tick();};loop();
  }
  resize(){
    const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;
    this.renderer.setSize(w,h);this.labels.setSize(w,h);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.dirty=true;
  }
  tick(){
    if(this.anim){
      const t=Math.min(1,(performance.now()-this.anim.t0)/this.anim.dur),e=1-Math.pow(1-t,3);
      this.camera.position.lerpVectors(this.anim.fromP,this.anim.toP,e);this.controls.target.lerpVectors(this.anim.fromT,this.anim.toT,e);
      if(t>=1)this.anim=null;
    }
    if(this.packTarget!==undefined&&this.packT!==this.packTarget){const k=Math.min(1,(performance.now()-this.packT0)/1100);this.packT=this.packFrom+(this.packTarget-this.packFrom)*k;this.applyPack();}
    this.controls.update();this.renderer.render(this.scene,this.camera);this.labels.render(this.scene,this.camera);
  }
  // Move the camera smoothly. az in degrees (0 = front), el = elevation. With {wall}, frame that wall face-on.
  look(az,el=18,{wall=null,instant=false,room=false}={}){
    const {L,D,H}=this.dims,cam=this.camera;
    const vf=THREE.MathUtils.degToRad(cam.fov),hf=2*Math.atan(Math.tan(vf/2)*cam.aspect);
    let target,wExt,hExt,base=0;
    if(wall){
      const f=wallFrame(wall,L,D),a=new THREE.Vector3(...f.a);
      target=new THREE.Vector3(...f.o).addScaledVector(a,f.len/2);target.y=H*.48;
      wExt=f.len+1.4;hExt=H+1.4;
    }else if(room){
      const B0=THREE.MathUtils.degToRad(el);
      target=new THREE.Vector3(0,BASE,-.12);wExt=L+1.7;hExt=D*Math.sin(B0)+(H-BASE)*Math.cos(B0)+1.1;
    }else{
      const packed=this.packTarget===1;
      target=new THREE.Vector3(0,packed?.3:H*.4,0);wExt=Math.hypot(L,D)+(packed?2.2:.8);hExt=packed?3.2:H+2.2;base=0;
    }
    const dist=Math.max((hExt/2)/Math.tan(vf/2),(wExt/2)/Math.tan(hf/2))*1.06+base;
    const A=THREE.MathUtils.degToRad(az),B=THREE.MathUtils.degToRad(el);
    const pos=new THREE.Vector3(Math.sin(A)*Math.cos(B),Math.sin(B),Math.cos(A)*Math.cos(B)).multiplyScalar(dist).add(target);
    this.controls.maxDistance=Math.max(30,dist*1.6);
    if(instant){cam.position.copy(pos);this.controls.target.copy(target);this.anim=null;return;}
    this.anim={t0:performance.now(),dur:750,fromP:cam.position.clone(),toP:pos,fromT:this.controls.target.clone(),toT:target};
  }
  pick(e){
    const r=this.renderer.domElement.getBoundingClientRect();
    const v=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    const ray=new THREE.Raycaster();ray.setFromCamera(v,this.camera);
    const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true;};
    const hit=ray.intersectObjects(this.pickables,false).find(h=>shown(h.object));
    if(hit&&this.onPick)this.onPick(hit.object.userData);
  }
  box(w,h,d,mat,pos,rotY=0,parent=this.layer||this.group,cast=true){
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(...pos);m.rotation.y=rotY;m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;
  }
  clear(){
    this.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isCSS2DObject)o.element.remove();});
    this.group.clear();this.pickables=[];this.roomPick=[];
    this.base=new THREE.Group();this.mid=new THREE.Group();this.top=new THREE.Group();this.group.add(this.base,this.mid,this.top);
    // Walls exist twice: with openings (shown when assembled) and plain (shown while folded/packed).
    this.open=new THREE.Group();this.solid=new THREE.Group();this.mid.add(this.open,this.solid);
  }
  // Build the whole cabin from a configuration object.
  build(cfg){
    this.clear();
    const L=cfg.size.length,D=cfg.size.depth,H=cfg.size.height;this.dims={L,D,H};
    this.extras=cfg.extras||{};this.isWood=!!cfg.wood;
    // Wood-effect panels: wood texture on the walls, anthracite doors and window frames (as on the factory photos).
    this.mat.panel.map=this.isWood?this.wood:this.rib;this.mat.panel.color.set(this.isWood?'#ffffff':cfg.panelHex);this.mat.panel.roughness=this.isWood?.7:.45;this.mat.panel.metalness=this.isWood?0:.15;this.mat.panel.needsUpdate=true;
    this.mat.door.color.set(this.isWood?cfg.frameHex:cfg.panelHex).multiplyScalar(.96);this.mat.frame.color.set(cfg.frameHex);
    // Window frames: anthracite on wood-effect or dark panels (as on the factory photos), white otherwise.
    const pc=new THREE.Color(cfg.panelHex),lum=.2126*pc.r+.7152*pc.g+.0722*pc.b;this.darkTrim=this.isWood||lum<.25;
    this.mat.pvc.color.set(this.darkTrim?'#2f3438':'#f4f5f4');
    const F=this.mat.frame,corners=[];
    for(const x of [-L/2+POST/2,L/2-POST/2])for(const z of [-D/2+POST/2,D/2-POST/2])corners.push([x,z]);
    // Base frame (stays put when packed): bottom rails, castings, floor.
    this.layer=this.base;
    for(const z of [-D/2+POST/2,D/2-POST/2])this.box(L,BASE,POST,F,[0,BASE/2,z]);
    for(const x of [-L/2+POST/2,L/2-POST/2])this.box(POST,BASE,D-2*POST,F,[x,BASE/2,0]);
    for(const [x,z] of corners)this.box(POST+.006,.1,POST+.006,this.mat.dark,[x,.05,z],0,this.base,false);
    this.box(L-2*POST,.02,D-2*POST,this.mat.floor,[0,BASE+.01,0],0,this.base,false);
    // Roof frame (comes down onto the base when packed).
    this.layer=this.top;
    for(const z of [-D/2+POST/2,D/2-POST/2])this.box(L,TOP,POST,F,[0,H-TOP/2,z]);
    for(const x of [-L/2+POST/2,L/2-POST/2])this.box(POST,TOP,D-2*POST,F,[x,H-TOP/2,0]);
    for(const [x,z] of corners)this.box(POST+.006,.1,POST+.006,this.mat.dark,[x,H-.05,z],0,this.top,false);
    this.box(L-.02,.03,D-.02,F,[0,H-.012,0]);
    this.box(L-2*POST,.02,D-2*POST,this.mat.inner,[0,H-TOP-.01,0],0,this.top,false);
    // Posts, walls and openings (folded flat between the frames when packed).
    this.layer=this.mid;
    for(const [x,z] of corners)this.box(POST,H-BASE-TOP,POST,F,[x,H/2+(BASE-TOP)/2,z]);
    // Walls with openings.
    for(const wall of ['front','back','left','right'])this.buildWall(wall,cfg.items.filter(i=>i.wall===wall),L,D,H);
    // Panel joints: 1000 mm panels, joints at the slot edges (not across door or window openings).
    for(const wall of ['front','back','left','right']){
      const f=wallFrame(wall,L,D),a=new THREE.Vector3(...f.a),n=new THREE.Vector3(...f.n),o=new THREE.Vector3(...f.o),rot=Math.atan2(-a.z,a.x);
      const ops=cfg.items.filter(i=>i.wall===wall&&ITEMS[i.type].opening).map(i=>[i.u-ITEMS[i.type].width/2-.02,i.u+ITEMS[i.type].width/2+.02]);
      const om=(cfg.omegas||[]).filter(()=>wall==='front'||wall==='back');
      const joints=[...new Set((cfg.slots?.[wall]||[]).flatMap(s=>[+(s-.5).toFixed(3),+(s+.5).toFixed(3)]))];
      for(const u of joints){
        if(u<.2||u>f.len-.2||om.some(p=>Math.abs(p-u)<.12)||ops.some(([p,q])=>u>p&&u<q))continue;
        const p=o.clone().addScaledVector(a,u).addScaledVector(n,-INSET+.002);p.y=(BASE+H-TOP)/2;
        // shadow gap with a light edge beside it, as on the real panels
        this.box(.018,H-BASE-TOP,.004,this.mat.joint,p.toArray(),rot,this.open,false);
        this.box(.008,H-BASE-TOP,.004,this.mat.jointHi,p.clone().addScaledVector(a,.013).addScaledVector(n,.0005).toArray(),rot,this.open,false);
      }
    }
    // Omegas: fixed intermediate frame posts on the long walls, bolted top and bottom, with lifting eyes on the roof rail.
    for(const wall of ['front','back'])for(const u of cfg.omegas||[]){
      const f=wallFrame(wall,L,D),a=new THREE.Vector3(...f.a),n=new THREE.Vector3(...f.n),p=new THREE.Vector3(...f.o).addScaledVector(a,u),rot=Math.atan2(-a.z,a.x);
      const at=(y,out)=>p.clone().addScaledVector(n,out).setY(y);
      this.box(.15,H-BASE-TOP,.05,F,at(H/2+(BASE-TOP)/2,-.005).toArray(),rot,this.mid);
      for(const y of [BASE+.06,H-TOP-.06])for(const s of [-1,1]){const b=this.box(.022,.022,.012,this.mat.dark,at(y,.024).addScaledVector(a,s*.045).toArray(),rot,this.mid,false);}
      for(const y of [BASE/2,H-TOP/2])for(const s of [-1,1])this.box(.024,.024,.012,this.mat.dark,at(y,POST/2-POST/2+.006).addScaledVector(a,s*.06).toArray(),rot,y<1?this.base:this.top,false);
      if(wall==='front'){const eye=new THREE.Mesh(new THREE.TorusGeometry(.04,.012,8,16),this.mat.metal);eye.position.copy(at(H+.04,-POST/2));eye.rotation.y=rot;this.top.add(eye);}
    }
    // Selected-wall highlight.
    if(cfg.selectedWall){
      const f=wallFrame(cfg.selectedWall,L,D),a=new THREE.Vector3(...f.a),n=new THREE.Vector3(...f.n);
      const p=new THREE.Vector3(...f.o).addScaledVector(a,f.len/2).addScaledVector(n,.012);p.y=H/2;
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(f.len,H),this.mat.highlight);plane.position.copy(p);plane.lookAt(p.clone().add(n));this.mid.add(plane);
      const edges=new THREE.LineSegments(new THREE.EdgesGeometry(plane.geometry),new THREE.LineBasicMaterial({color:0xba1f35}));edges.position.copy(p);edges.quaternion.copy(plane.quaternion);this.mid.add(edges);
    }
    this.room=new THREE.Group();this.group.add(this.room);this.buildInterior(cfg,L,D,H);
    this.top.visible=!cfg.cutaway;this.editRoom=!!cfg.editRoom;
    this.layer=this.group;this.buildDimensions(cfg,L,D,H);
    this.applyPack();
    this.dirty=true;
  }
  buildWall(wall,items,L,D,H){
    const f=wallFrame(wall,L,D),a=new THREE.Vector3(...f.a),n=new THREE.Vector3(...f.n),o=new THREE.Vector3(...f.o);
    const rot=Math.atan2(-a.z,a.x);
    const yb=BASE,yt=H-TOP;
    const at=(u,y,depth)=>o.clone().addScaledVector(a,u).addScaledVector(n,-depth).setY(y);
    const piece=(u0,u1,y0,y1,parent=this.open,pickable=true)=>{
      if(u1-u0<.005||y1-y0<.005)return;
      const geo=new THREE.BoxGeometry(u1-u0,y1-y0,PANEL_T);
      // Ribs continue across pieces: offset UVs by the piece's position along the wall.
      const uv=geo.attributes.uv,pos=geo.attributes.position;
      for(let i=0;i<uv.count;i++)uv.setXY(i,(u0+pos.getX(i)+(u1-u0)/2)/RIB,(y0+pos.getY(i)+(y1-y0)/2)/RIB);
      const m=new THREE.Mesh(geo,this.mat.panel);m.position.copy(at((u0+u1)/2,(y0+y1)/2,INSET+PANEL_T/2));m.rotation.y=rot;m.castShadow=m.receiveShadow=true;
      m.userData={wall};parent.add(m);if(pickable)this.pickables.push(m);
    };
    const openings=items.filter(i=>ITEMS[i.type].opening).map(i=>({...i,...ITEMS[i.type]})).sort((p,q)=>p.u-q.u);
    let cursor=POST;
    for(const op of openings){
      const u0=op.u-op.width/2,u1=op.u+op.width/2;
      piece(cursor,u0,yb,yt);piece(u0,u1,yb,Math.max(yb,op.bottom));piece(u0,u1,op.bottom+op.height,yt);cursor=u1;
    }
    piece(cursor,f.len-POST,yb,yt);
    piece(POST,f.len-POST,yb,yt,this.solid,false);
    // Inner face of the wall, with the same openings, so doors and windows show from inside too.
    const innerPiece=(u0,u1,y0,y1)=>{if(u1-u0<.005||y1-y0<.005)return;
      const m=new THREE.Mesh(new THREE.PlaneGeometry(u1-u0,y1-y0),this.mat.inner);
      m.position.copy(at((u0+u1)/2,(y0+y1)/2,INSET+PANEL_T+.002));m.lookAt(m.position.clone().sub(n));this.open.add(m);};
    cursor=POST;
    for(const op of openings){
      const u0=op.u-op.width/2,u1=op.u+op.width/2;
      innerPiece(cursor,u0,yb,yt);innerPiece(u0,u1,yb,Math.max(yb,op.bottom));innerPiece(u0,u1,op.bottom+op.height,yt);cursor=u1;
    }
    innerPiece(cursor,f.len-POST,yb,yt);
    for(const it of items)this.buildItem(it,a,n,o,rot);
  }
  buildItem(it,a,n,o,rot){
    const spec=ITEMS[it.type],g=new THREE.Group();
    g.position.copy(o.clone().addScaledVector(a,it.u).setY(spec.bottom));g.rotation.y=rot;this.open.add(g);
    // Local axes: x along the wall, y up, z outward (n). Origin at the wall's outer plane, lower edge centre.
    const W=spec.width,Hh=spec.height,d=-INSET;
    const add=(w,h,t,mat,x,y,z,cast=true)=>this.box(w,h,t,mat,[x,y,z],0,g,cast);
    const pick=m=>{m.userData={wall:it.wall,item:it.id};this.pickables.push(m);return m;};
    if(it.type==='window'||it.type==='wcwindow'){
      const fr=.06;
      for(const [w,h,x,y] of [[W,fr,0,fr/2],[W,fr,0,Hh-fr/2],[fr,Hh,-W/2+fr/2,Hh/2],[fr,Hh,W/2-fr/2,Hh/2],[fr*.8,Hh-2*fr,0,Hh/2]])pick(add(w,h,.07,this.mat.pvc,x,y,d-.005));
      for(const x of [-W/4+fr*.1,W/4-fr*.1])pick(add(W/2-fr*1.4,Hh-2*fr,.01,this.mat.glass,x,Hh/2,d-.03,false));
      add(W+.08,.035,.12,this.mat.metal,0,-.018,d+.03);
      if(it.type==='window'&&this.extras.shutters){add(W+.1,.17,.16,this.mat.frame,0,Hh+.03,d+.09);for(const x of [-W/2-.03,W/2+.03])add(.035,Hh,.05,this.mat.frame,x,Hh/2,d+.03,false);}
      if(it.type==='window'&&this.extras.bars){for(let i=1;i<6;i++)add(.016,Hh-.04,.016,this.mat.metal,-W/2+W*i/6,Hh/2,d+.05,false);for(const y of [.18,Hh-.18])add(W-.02,.03,.02,this.mat.metal,0,y,d+.05,false);}
    }else if(it.type==='door'){
      const fr=.05,hs=it.hinge==='r'?-1:1; // hs=1: hinges on the left seen from outside, handle on the right
      for(const [w,h,x,y] of [[W+2*fr,fr,0,Hh+fr/2],[fr,Hh+fr,-W/2-fr/2,(Hh+fr)/2],[fr,Hh+fr,W/2+fr/2,(Hh+fr)/2]])add(w,h,.08,this.mat.dark,x,y,d-.01);
      pick(add(W,Hh,.05,this.mat.door,0,Hh/2,d-.02));
      add(.03,.2,.02,this.mat.metal,hs*(W/2-.09),1.0,d+.015);add(.14,.022,.03,this.mat.metal,hs*(W/2-.13),1.06,d+.035);
      for(const y of [.25,Hh-.25])add(.025,.11,.03,this.mat.metal,-hs*(W/2-.01),y,d+.012);
      // exterior oval light above the door (IP44, 15 W)
      add(.2,.11,.025,this.mat.dark,0,Hh+.13,d+.012,false);
      const globe=new THREE.Mesh(new THREE.SphereGeometry(.085,20,12),this.mat.lampOut);globe.scale.set(1.15,.62,.42);globe.position.set(0,Hh+.13,d+.035);g.add(globe);
      // room side: lining around the opening and a lever handle
      const zi=d-PANEL_T-.004;
      for(const [w,h,x,y] of [[W+.1,.05,0,Hh+.025],[.05,Hh+.05,-W/2-.025,(Hh+.05)/2],[.05,Hh+.05,W/2+.025,(Hh+.05)/2]])add(w,h,.012,this.mat.dark,x,y,zi,false);
      add(.03,.2,.02,this.mat.metal,hs*(W/2-.09),1.0,d-.055,false);add(.14,.022,.03,this.mat.metal,hs*(W/2-.13),1.06,d-.075,false);
    }else if(it.type==='ac'){
      const bw=W,bh=Hh,bd=.3,z=.02+bd/2;
      pick(add(bw,bh,bd,this.mat.acBody,0,bh/2,z));
      const grille=new THREE.Mesh(new THREE.CylinderGeometry(bh*.36,bh*.36,.012,40),this.mat.dark);grille.rotation.x=Math.PI/2;grille.position.set(-bw*.14,bh/2,z+bd/2+.002);g.add(grille);
      for(let i=-3;i<=3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(bh*.72,.006,.006),this.mat.acBody);b.position.set(-bw*.14,bh/2+i*bh*.09,z+bd/2+.01);g.add(b);}
      add(.02,bh*.8,.24,this.mat.metal,-bw/2+.08,bh/2-.05,.13,false);add(.02,bh*.8,.24,this.mat.metal,bw/2-.08,bh/2-.05,.13,false);
      const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.5,12),this.mat.pvc);pipe.position.set(bw/2-.12,bh+.25,.04);g.add(pipe);
    }
  }
  // ---------- Interior ----------
  // Plan coordinates (cm, x from the left end, y from the back wall) to world metres.
  pw(x,y){const {L,D}=this.dims;return [x/100-L/2,y/100-D/2];}
  buildInterior(cfg,L,D,H){
    const I=cfg.interior;if(!I)return;
    for(const r of I.rooms||[]){const el=document.createElement('div');el.className='room-area';el.textContent=`${r.area.toFixed(1).replace('.',I.dec||'.')} m²`;
      const o=new CSS2DObject(el);const [x,z]=this.pw(r.x,r.y);o.position.set(x,BASE+.05,z);this.room.add(o);}
    const y0=BASE+.02,yc=H-TOP,e=INSET+PANEL_T;
    {const w=Math.min(L*.6,2.6),logo=new THREE.Mesh(new THREE.PlaneGeometry(w,w*145/720),this.mat.floorLogo);
      logo.rotation.x=-Math.PI/2;logo.position.set(0,y0+.002,0);logo.renderOrder=1;this.room.add(logo);}
    const cl=(v,m)=>Math.max(-m+e,Math.min(m-e,v));
    for(const w of I.walls||[]){
      const g=new THREE.Group();this.room.add(g);
      let [ax,az]=this.pw(...w.a),[bx,bz]=this.pw(...w.b);ax=cl(ax,L/2);bx=cl(bx,L/2);az=cl(az,D/2);bz=cl(bz,D/2);
      const len=Math.hypot(bx-ax,bz-az);if(len<.05)continue;
      const dir=new THREE.Vector3((bx-ax)/len,0,(bz-az)/len),rot=Math.atan2(-dir.z,dir.x),T=.06;
      g.userData={kind:'wall',id:w.id,axis:Math.abs(dir.x)>Math.abs(dir.z)?'z':'x'};
      // Door position measured from the plan start point, shifted by any clamping at that end.
      const shift=Math.hypot(ax-this.pw(...w.a)[0],az-this.pw(...w.a)[1]);
      const seg=(s0,s1,h0,h1)=>{if(s1-s0<.01||h1-h0<.01)return;const m=s=>[ax+dir.x*s,az+dir.z*s];const [mx,mz]=m((s0+s1)/2);
        const b=this.box(s1-s0,h1-h0,T,this.mat.part,[mx,(h0+h1)/2,mz],rot,g);b.userData={kind:'wall',id:w.id};this.roomPick.push(b);};
      if(w.door){
        const c=w.door.at/100-shift,hw=w.door.w/200,dh=1.96;
        seg(0,c-hw,y0,yc);seg(c+hw,len,y0,yc);seg(c-hw,c+hw,y0+dh,yc);
        const [mx,mz]=[ax+dir.x*c,az+dir.z*c];
        const leaf=this.box(hw*2-.02,dh-.01,.04,this.mat.idoor,[mx,y0+dh/2,mz],rot,g);leaf.userData={kind:'wall',id:w.id};this.roomPick.push(leaf);
        for(const sd of [-1,1]){const h=this.box(.12,.02,.03,this.mat.metal,[0,0,0],rot,g,false);
          h.position.set(mx+dir.x*(hw-.1),y0+1.02,mz+dir.z*(hw-.1));h.position.add(new THREE.Vector3(-dir.z,0,dir.x).multiplyScalar(sd*.035));}
        for(const [s0,s1,h0,h1] of [[c-hw-.03,c-hw,y0,y0+dh],[c+hw,c+hw+.03,y0,y0+dh],[c-hw-.03,c+hw+.03,y0+dh,y0+dh+.03]]){
          const [fx,fz]=[ax+dir.x*(s0+s1)/2,az+dir.z*(s0+s1)/2];this.box(s1-s0,h1-h0,T+.012,this.mat.dark,[fx,(h0+h1)/2,fz],rot,g,false);}
      }else seg(0,len,y0,yc);
      {const [mx,mz]=[(ax+bx)/2,(az+bz)/2];this.addMark(g,new THREE.BoxGeometry(len+.06,yc-y0+.02,T+.06),[mx,(y0+yc)/2,mz],rot,I.sel===w.id);if((I.warn||[]).includes(w.id))this.setMark(g,'bad');}
      // Resize handles (double arrows) on both ends of the selected partition.
      if(I.sel===w.id)for(const [end,hx,hz] of [['a',ax,az],['b',bx,bz]]){
        const h=new THREE.Group();h.position.set(hx,yc+.07,hz);h.userData={kind:'end',id:w.id,end,dir,A:new THREE.Vector3(ax,0,az),B:new THREE.Vector3(bx,0,bz),y0,yc,rot};this.room.add(h);
        const disc=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.03,28),this.mat.ceramic);h.add(disc);
        const ring=new THREE.Mesh(new THREE.TorusGeometry(.11,.012,8,32),this.mat.screen);ring.rotation.x=Math.PI/2;ring.position.y=.016;h.add(ring);
        for(const sd of [-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(.045,.09,16),this.mat.screen);
          c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.clone().multiplyScalar(sd));c.position.copy(dir.clone().multiplyScalar(sd*.06)).setY(.035);h.add(c);}
        h.traverse(o=>{if(o.isMesh){o.userData={kind:'end',id:w.id,end};o.renderOrder=3;this.roomPick.push(o);}});
      }
    }
    for(const it of I.items||[]){
      const spec=FURN[it.t];if(!spec)continue;
      const w=(it.w||spec.w)/100,d=(it.d||spec.d)/100,[x,z]=this.pw(it.x,it.y);
      const g=new THREE.Group();g.position.set(x,y0,z);g.rotation.y=THREE.MathUtils.degToRad(it.r||0);g.userData={kind:'item',id:it.id};this.room.add(g);
      this.layer=g;this.furniture(it.t,w,d);this.layer=this.group;
      g.traverse(o=>{if(o.isMesh){o.userData={kind:'item',id:it.id};this.roomPick.push(o);if(spec.ceil||spec.elec)o.castShadow=false;}});
      this.addMark(g,new THREE.BoxGeometry(w+.06,.03,d+.06),[0,.015,0],0,I.sel===it.id);if((I.warn||[]).includes(it.id))this.setMark(g,'bad');
    }
  }
  // Placement marker under an item or along a partition: green = fits, red = blocked (shown while selected or dragged).
  addMark(g,geo,pos,rot,on){
    const fill=new THREE.Mesh(geo,this.mat.selOk),line=new THREE.LineSegments(new THREE.EdgesGeometry(geo),this.mat.lineOk);
    for(const m of [fill,line]){m.position.set(...pos);m.rotation.y=rot;m.visible=on;m.renderOrder=2;g.add(m);}
    g.userData.mark=[fill,line];
  }
  setMark(g,state){
    const mk=g.userData.mark;if(!mk)return;const bad=state==='bad';
    mk[0].visible=mk[1].visible=!!state;mk[0].material=bad?this.mat.selBad:this.mat.selOk;mk[1].material=bad?this.mat.lineBad:this.mat.lineOk;
  }
  // Simple furniture models. Local axes: x across the front (width w), z towards the front (depth d), y up from the floor.
  furniture(t,w,d){
    const M=this.mat,b=(sx,sy,sz,m,x,y,z,ry=0)=>this.box(sx,sy,sz,m,[x,y,z],ry);
    const legs=(h,m,inset=.04,s=.035)=>{for(const sx of [-1,1])for(const sz of [-1,1])b(s,h,s,m,sx*(w/2-inset),h/2,sz*(d/2-inset));};
    if(t==='desk'){
      b(w,.03,d,M.top,0,.735,0);
      for(const sx of [-1,1])b(.03,.72,d-.04,M.leg,sx*(w/2-.04),.36,0);
      b(w-.12,.32,.02,M.leg,0,.52,-d/2+.06);
      b(.06,.12,.06,M.screen,0,.81,-d/2+.16);b(.56,.33,.025,M.screen,0,.99,-d/2+.16);
      b(.44,.015,.14,M.cab,0,.757,Math.min(.05,-d/2+.45));
    }else if(t==='chair'){
      for(let i=0;i<5;i++)b(.03,.03,.3,M.leg,Math.sin(i*1.2566)*.13,.04,Math.cos(i*1.2566)*.13,i*1.2566);
      const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.36,10),M.leg);c.position.y=.24;this.layer.add(c);
      b(.48,.08,.46,M.fabric,0,.46,.02);b(.46,.52,.07,M.fabric,0,.8,-.21);
      for(const sx of [-1,1])b(.04,.04,.26,M.leg,sx*.25,.66,0);
    }else if(t==='visitor'){
      legs(.44,M.leg,.06,.025);b(.46,.05,.44,M.fabric,0,.46,0);b(.44,.4,.05,M.fabric,0,.72,-.2);
    }else if(t==='cabinet'){
      b(w,.7,d,M.cab,0,.37,0);b(w+.01,.025,d+.01,M.top,0,.735,0);b(w,.02,d,M.leg,0,.01,0);
      const n=w>.6?2:1;for(let i=0;i<n;i++){const cx=-w/2+w/n*(i+.5);b(.004,.62,.004,M.leg,cx-w/n/2+.002,.38,d/2+.002);b(.1,.015,.02,M.metal,cx,.62,d/2+.01);}
    }else if(t==='sofa'){
      b(w,.38,d,M.sofa,0,.22,0);b(w,.42,.2,M.sofa,0,.62,-d/2+.1);
      for(const sx of [-1,1])b(.16,.24,d,M.sofa,sx*(w/2-.08),.53,0);
      for(const sx of [-1,1])b(w/2-.18,.1,d-.26,M.fabric,sx*(w/4-.04),.46,.08);
    }else if(t==='ctable'){legs(.4,M.leg);b(w,.03,d,M.top,0,.415,0);}
    else if(t==='mtable'){legs(.72,M.leg,.12,.05);b(w,.035,d,M.top,0,.74,0);}
    else if(t==='kitchen'){
      b(w,.84,d-.02,M.cab,0,.43,.01);b(w+.02,.04,d+.01,M.top,0,.87,0);
      b(.42,.012,.34,M.metal,-w*.15,.895,.02);b(.36,.004,.28,M.screen,-w*.15,.9,.02);
      const tap=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.25,8),M.metal);tap.position.set(-w*.15,1.0,-d/2+.08);this.layer.add(tap);
      for(const sx of [-1,1])b(.004,.72,.004,M.leg,sx*w/4,.43,d/2+.002);
    }else if(t==='wc'){
      b(.36,.36,.16,M.ceramic,0,.62,-d/2+.08);
      const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.19,.15,.4,24),M.ceramic);bowl.scale.z=1.3;bowl.position.set(0,.2,.06);bowl.castShadow=true;this.layer.add(bowl);
      const seat=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.02,24),M.ceramic);seat.scale.z=1.3;seat.position.set(0,.41,.06);this.layer.add(seat);
    }else if(t==='basin'){
      b(w,.14,d,M.ceramic,0,.8,0);b(w-.08,.01,d-.1,M.cab,0,.875,.02);
      const tap=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.14,8),M.metal);tap.position.set(0,.93,-d/2+.05);this.layer.add(tap);
      b(.12,.5,.1,M.ceramic,0,.48,-d/2+.06);
    }else if(t==='shower'){
      b(w,.08,d,M.ceramic,0,.04,0);
      const glass=this.mat.glass;b(w,1.9,.01,glass,0,1.03,d/2-.005);b(.01,1.9,d,glass,w/2-.005,1.03,0);
      const head=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.02,16),M.metal);head.position.set(-w/4,1.95,-d/2+.12);this.layer.add(head);
    }else if(t==='socket'){ // double socket on the wall, 30 cm above the floor
      b(.17,.1,.012,M.screen,0,.3,-d/2+.006);b(.15,.08,.02,M.ceramic,0,.3,-d/2+.016);
      for(const sx of [-1,1]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.01,12),M.cab);h.rotation.x=Math.PI/2;h.position.set(sx*.038,.3,-d/2+.027);this.layer.add(h);}
    }else if(t==='light'){ // LED fitting under the ceiling
      const y=this.dims.H-TOP-(BASE+.02)-.03;b(w,.035,d,M.lightFrame,0,y,0);b(w-.04,.01,d-.06,M.lamp,0,y-.022,0);b(w-.04,.004,d-.06,M.lamp,0,y+.019,0);
    }else if(t==='acin'){
      b(w,.29,.2,M.ceramic,0,2.02,-d/2+.1);b(w-.08,.02,.03,M.cab,0,1.9,-d/2+.19);
    }
  }
  // Furniture and partitions can be dragged on the floor while the interior step is open.
  floorHit(e){
    const r=this.renderer.domElement.getBoundingClientRect();
    const v=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    const ray=new THREE.Raycaster();ray.setFromCamera(v,this.camera);return ray;
  }
  dragStart(e){
    if(!this.editRoom||!this.room||!this.room.visible||e.button>0)return;
    const ray=this.floorHit(e),hit=ray.intersectObjects(this.roomPick,false)[0];
    if(!hit){this.down2=[e.clientX,e.clientY];return;}
    const {kind,id}=hit.object.userData;let obj=hit.object;while(obj.parent&&obj.parent!==this.room)obj=obj.parent;
    const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-(BASE+.02)),p=new THREE.Vector3();ray.ray.intersectPlane(plane,p);
    this.drag={kind,id,obj,plane,start:p.clone(),orig:obj.position.clone(),moved:false,x0:e.clientX,y0:e.clientY,axis:null,valid:[0,0]};this.setMark(obj,'ok');
    if(kind==='wall'){this.drag.axis=obj.userData.axis;for(const c of this.room.children)if(c.userData.kind==='end')c.visible=false;}
    if(kind==='end'){const u=obj.userData;this.drag.end=u.end;this.drag.dir=u.dir;this.drag.len=0;
      this.drag.ghost=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),this.mat.selOk);this.drag.ghost.visible=false;this.room.add(this.drag.ghost);}
    this.controls.enabled=false;this.dragDone=true;e.stopPropagation();
    try{this.renderer.domElement.setPointerCapture(e.pointerId);}catch{}
  }
  dragMove(e){
    const g=this.drag;
    if(!g){if(this.editRoom&&this.room?.visible&&this.onRoomHover&&e.pointerType!=='touch'){const h=this.floorHit(e).intersectObjects(this.roomPick,false)[0];this.onRoomHover(h?h.object.userData:null,e);}return;}
    if(!g.moved&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<5)return;g.moved=true;
    const p=new THREE.Vector3();if(!this.floorHit(e).ray.intersectPlane(g.plane,p))return;
    const snap=v=>Math.round(v*20)/20;
    if(g.kind==='end'){ // lengthen or shorten along the wall
      const proj=snap(p.clone().sub(g.start).dot(g.dir)),dl=g.end==='b'?proj:-proj,u=g.obj.userData;
      const ok=!this.canResize||this.canResize(g.id,g.end,Math.round(dl*100));if(ok)g.valid=[dl,0];
      g.obj.position.set(g.orig.x+g.dir.x*proj,g.orig.y,g.orig.z+g.dir.z*proj);
      const A=g.end==='a'?u.A.clone().addScaledVector(g.dir,proj):u.A,B=g.end==='b'?u.B.clone().addScaledVector(g.dir,proj):u.B;
      const len=Math.max(.02,A.distanceTo(B)),gh=g.ghost;gh.visible=true;gh.material=ok?this.mat.selOk:this.mat.selBad;
      gh.scale.set(len,u.yc-u.y0+.04,.1);gh.position.set((A.x+B.x)/2,(u.y0+u.yc)/2,(A.z+B.z)/2);gh.rotation.y=u.rot;return;
    }
    let dx=snap(p.x-g.start.x),dz=snap(p.z-g.start.z);
    if(g.axis==='x')dz=0;if(g.axis==='z')dx=0;
    // The item follows the pointer; the marker turns red where it cannot be placed. Dropping there returns it to the last free spot.
    const ok=!this.canMove||this.canMove(g.kind,g.id,Math.round(dx*100),Math.round(dz*100));
    if(ok)g.valid=[dx,dz];
    g.obj.position.set(g.orig.x+dx,g.orig.y,g.orig.z+dz);this.setMark(g.obj,ok?'ok':'bad');
  }
  dragEnd(e){
    const g=this.drag;
    if(!g){if(this.down2&&this.editRoom&&Math.hypot(e.clientX-this.down2[0],e.clientY-this.down2[1])<6&&this.onRoomPick)this.onRoomPick(null);this.down2=null;return;}
    this.drag=null;this.controls.enabled=true;
    if(g.kind==='end'){const dl=g.valid[0];if(g.moved&&dl&&this.onWallResize)this.onWallResize(g.id,g.end,Math.round(dl*100));else{g.ghost.visible=false;g.obj.position.copy(g.orig);}return;}
    const [vx,vz]=g.valid;
    if(g.moved&&(vx||vz)){if(this.onRoomMove)this.onRoomMove(g.kind,g.id,Math.round(vx*100),Math.round(vz*100));}
    else if(this.onRoomPick)this.onRoomPick({kind:g.kind,id:g.id});
  }
  buildDimensions(cfg,L,D,H){
    if(!cfg.showDims)return;
    const mk=(text,p)=>{const el=document.createElement('div');el.className='dim';el.textContent=text;const o=new CSS2DObject(el);o.position.set(...p);this.group.add(o);};
    const line=pts=>{const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p=>new THREE.Vector3(...p))),new THREE.LineBasicMaterial({color:0x1f262d}));this.group.add(l);};
    const off=.35;
    line([[-L/2,.01,D/2+off],[L/2,.01,D/2+off]]);line([[-L/2,.01,D/2+off-.1],[-L/2,.01,D/2+off+.1]]);line([[L/2,.01,D/2+off-.1],[L/2,.01,D/2+off+.1]]);
    line([[L/2+off,.01,-D/2],[L/2+off,.01,D/2]]);line([[L/2+off-.1,.01,-D/2],[L/2+off+.1,.01,-D/2]]);line([[L/2+off-.1,.01,D/2],[L/2+off+.1,.01,D/2]]);
    line([[-L/2-off,0,D/2],[-L/2-off,H,D/2]]);
    mk(`${Math.round(L*100)} cm`,[0,.02,D/2+off]);mk(`${Math.round(D*100)} cm`,[L/2+off,.02,0]);mk(`${Math.round(H*100)} cm`,[-L/2-off,H/2,D/2]);
  }
  // Flatpack: 0 = assembled, 1 = packed (roof frame lowered onto the base, walls folded between).
  setPacked(on){this.packTarget=on?1:0;this.packFrom=this.packT||0;this.packT0=performance.now();}
  applyPack(){
    if(!this.dims)return;const {H}=this.dims,t=this.packT||0,e=t*t*(3-2*t);
    const gap=.16,span=H-TOP-BASE,s=1-(1-gap/span)*e;
    this.mid.scale.y=s;this.mid.position.y=BASE*(1-s);this.top.position.y=-(span-gap)*e;
    this.group.children.forEach(o=>{if(o.isCSS2DObject||o.isLine)o.visible=e<.02;});
    // Doors, windows and AC only appear once fully unfolded.
    const opened=e<.02;this.open.visible=opened;this.solid.visible=!opened;if(this.room)this.room.visible=opened;
  }
  // Render one still image of a configuration from a given angle (used by the technical sheet), then restore the view.
  capture(cfg,az,el,opts={}){
    const cam=this.camera,pos=cam.position.clone(),tgt=this.controls.target.clone(),pk=this.packT;
    this.build(cfg);this.packT=0;this.applyPack();this.look(az,el,{...opts,instant:true});this.controls.update();
    this.renderer.render(this.scene,cam);
    // The canvas is transparent: flatten it on the viewer's light background before saving as JPEG.
    const src=this.renderer.domElement,c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#eef3f7');g.addColorStop(.58,'#f7f8f6');g.addColorStop(1,'#e9ecea');
    x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0);const url=c.toDataURL('image/jpeg',.9);
    this.packT=pk;cam.position.copy(pos);this.controls.target.copy(tgt);this.controls.update();return url;
  }
  snapshot(){this.renderer.render(this.scene,this.camera);return new Promise(r=>this.renderer.domElement.toBlob(r,'image/png'));}
}
