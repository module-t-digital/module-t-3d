// Parametric office-container scene built with three.js.
// The cabin is rebuilt from data (size, colours, openings) whenever the configuration changes.
import * as THREE from './vendor/three.module.min.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {CSS2DRenderer,CSS2DObject} from './vendor/CSS2DRenderer.js';
import {ITEMS} from './config.js';

const POST=0.16,BASE=0.22,TOP=0.22,INSET=0.035,PANEL_T=0.06,RIB=0.25;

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
    this.rib=ribTexture();
    this.mat={
      panel:new THREE.MeshStandardMaterial({map:this.rib,roughness:.45,metalness:.15}),
      frame:new THREE.MeshStandardMaterial({roughness:.38,metalness:.25}),
      inner:new THREE.MeshStandardMaterial({color:0xf2f2ef,roughness:.8}),
      floor:new THREE.MeshStandardMaterial({color:0x9da4a8,roughness:.7}),
      dark:new THREE.MeshStandardMaterial({color:0x22272b,roughness:.6}),
      pvc:new THREE.MeshStandardMaterial({color:0xf4f5f4,roughness:.35}),
      glass:new THREE.MeshStandardMaterial({color:0x50687a,roughness:.04,metalness:.55,transparent:true,opacity:.6,envMapIntensity:1.6}),
      metal:new THREE.MeshStandardMaterial({color:0xb9bec2,roughness:.25,metalness:.9}),
      door:new THREE.MeshStandardMaterial({roughness:.4,metalness:.2}),
      acBody:new THREE.MeshStandardMaterial({color:0xf3f4f3,roughness:.4}),
      highlight:new THREE.MeshBasicMaterial({color:0xba1f35,transparent:true,opacity:.05,depthWrite:false,side:THREE.DoubleSide})
    };
    this.group=new THREE.Group();s.add(this.group);
    this.pickables=[];this.anim=null;this.onPick=null;
    r.domElement.addEventListener('pointerdown',e=>{this.down=[e.clientX,e.clientY];});
    r.domElement.addEventListener('pointerup',e=>{if(!this.down||Math.hypot(e.clientX-this.down[0],e.clientY-this.down[1])>6)return;this.pick(e);});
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
  look(az,el=18,{wall=null,instant=false}={}){
    const {L,D,H}=this.dims,cam=this.camera;
    const vf=THREE.MathUtils.degToRad(cam.fov),hf=2*Math.atan(Math.tan(vf/2)*cam.aspect);
    let target,wExt,hExt,base=0;
    if(wall){
      const f=wallFrame(wall,L,D),a=new THREE.Vector3(...f.a);
      target=new THREE.Vector3(...f.o).addScaledVector(a,f.len/2);target.y=H*.48;
      wExt=f.len+1.4;hExt=H+1.4;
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
    this.group.clear();this.pickables=[];
    this.base=new THREE.Group();this.mid=new THREE.Group();this.top=new THREE.Group();this.group.add(this.base,this.mid,this.top);
    // Walls exist twice: with openings (shown when assembled) and plain (shown while folded/packed).
    this.open=new THREE.Group();this.solid=new THREE.Group();this.mid.add(this.open,this.solid);
  }
  // Build the whole cabin from a configuration object.
  build(cfg){
    this.clear();
    const L=cfg.size.length,D=cfg.size.depth,H=cfg.size.height;this.dims={L,D,H};
    this.mat.panel.color.set(cfg.panelHex);this.mat.door.color.set(cfg.panelHex).multiplyScalar(.96);this.mat.frame.color.set(cfg.frameHex);
    const F=this.mat.frame,corners=[];
    for(const x of [-L/2+POST/2,L/2-POST/2])for(const z of [-D/2+POST/2,D/2-POST/2])corners.push([x,z]);
    // Base frame (stays put when packed): bottom rails, castings, forklift pockets, floor.
    this.layer=this.base;
    for(const z of [-D/2+POST/2,D/2-POST/2])this.box(L,BASE,POST,F,[0,BASE/2,z]);
    for(const x of [-L/2+POST/2,L/2-POST/2])this.box(POST,BASE,D-2*POST,F,[x,BASE/2,0]);
    for(const [x,z] of corners)this.box(POST+.006,.1,POST+.006,this.mat.dark,[x,.05,z],0,this.base,false);
    const pockets=L>=5?[-L*.2,L*.2]:[-L*.22,L*.22];
    for(const px of pockets)for(const s of [-1,1])this.box(.36,.1,.02,this.mat.dark,[px,BASE*.42,s*(D/2+.001)],0,this.base,false);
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
    // Selected-wall highlight.
    if(cfg.selectedWall){
      const f=wallFrame(cfg.selectedWall,L,D),a=new THREE.Vector3(...f.a),n=new THREE.Vector3(...f.n);
      const p=new THREE.Vector3(...f.o).addScaledVector(a,f.len/2).addScaledVector(n,.012);p.y=H/2;
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(f.len,H),this.mat.highlight);plane.position.copy(p);plane.lookAt(p.clone().add(n));this.mid.add(plane);
      const edges=new THREE.LineSegments(new THREE.EdgesGeometry(plane.geometry),new THREE.LineBasicMaterial({color:0xba1f35}));edges.position.copy(p);edges.quaternion.copy(plane.quaternion);this.mid.add(edges);
    }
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
    // Inner face so the cabin reads as closed through the glass.
    const inner=new THREE.Mesh(new THREE.PlaneGeometry(f.len-2*POST,yt-yb),this.mat.inner);
    inner.position.copy(at(f.len/2,(yb+yt)/2,INSET+PANEL_T+.002));inner.lookAt(inner.position.clone().sub(n));this.open.add(inner);
    for(const it of items)this.buildItem(it,a,n,o,rot);
  }
  buildItem(it,a,n,o,rot){
    const spec=ITEMS[it.type],g=new THREE.Group();
    g.position.copy(o.clone().addScaledVector(a,it.u).setY(spec.bottom));g.rotation.y=rot;this.open.add(g);
    // Local axes: x along the wall, y up, z outward (n). Origin at the wall's outer plane, lower edge centre.
    const W=spec.width,Hh=spec.height,d=-INSET;
    const add=(w,h,t,mat,x,y,z,cast=true)=>this.box(w,h,t,mat,[x,y,z],0,g,cast);
    const pick=m=>{m.userData={wall:it.wall,item:it.id};this.pickables.push(m);return m;};
    if(it.type==='window'){
      const fr=.06;
      for(const [w,h,x,y] of [[W,fr,0,fr/2],[W,fr,0,Hh-fr/2],[fr,Hh,-W/2+fr/2,Hh/2],[fr,Hh,W/2-fr/2,Hh/2],[fr*.8,Hh-2*fr,0,Hh/2]])pick(add(w,h,.07,this.mat.pvc,x,y,d-.005));
      for(const x of [-W/4+fr*.1,W/4-fr*.1])pick(add(W/2-fr*1.4,Hh-2*fr,.01,this.mat.glass,x,Hh/2,d-.03,false));
      add(W+.08,.035,.12,this.mat.metal,0,-.018,d+.03);
      add(W-.02,Hh-.02,.01,this.mat.dark,0,Hh/2,d-PANEL_T,false);
    }else if(it.type==='door'){
      const fr=.05;
      for(const [w,h,x,y] of [[W+2*fr,fr,0,Hh+fr/2],[fr,Hh+fr,-W/2-fr/2,(Hh+fr)/2],[fr,Hh+fr,W/2+fr/2,(Hh+fr)/2]])add(w,h,.08,this.mat.dark,x,y,d-.01);
      pick(add(W,Hh,.05,this.mat.door,0,Hh/2,d-.02));
      add(.03,.2,.02,this.mat.metal,W/2-.09,1.0,d+.015);add(.14,.022,.03,this.mat.metal,W/2-.13,1.06,d+.035);
      for(const y of [.25,Hh-.25])add(.025,.11,.03,this.mat.metal,-W/2+.01,y,d+.012);
    }else if(it.type==='ac'){
      const bw=W,bh=Hh,bd=.3,z=.02+bd/2;
      pick(add(bw,bh,bd,this.mat.acBody,0,bh/2,z));
      const grille=new THREE.Mesh(new THREE.CylinderGeometry(bh*.36,bh*.36,.012,40),this.mat.dark);grille.rotation.x=Math.PI/2;grille.position.set(-bw*.14,bh/2,z+bd/2+.002);g.add(grille);
      for(let i=-3;i<=3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(bh*.72,.006,.006),this.mat.acBody);b.position.set(-bw*.14,bh/2+i*bh*.09,z+bd/2+.01);g.add(b);}
      add(.02,bh*.8,.24,this.mat.metal,-bw/2+.08,bh/2-.05,.13,false);add(.02,bh*.8,.24,this.mat.metal,bw/2-.08,bh/2-.05,.13,false);
      const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.5,12),this.mat.pvc);pipe.position.set(bw/2-.12,bh+.25,.04);g.add(pipe);
    }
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
    const opened=e<.02;this.open.visible=opened;this.solid.visible=!opened;
  }
  snapshot(){this.renderer.render(this.scene,this.camera);return new Promise(r=>this.renderer.domElement.toBlob(r,'image/png'));}
}
