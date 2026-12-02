import {PARTS} from './technical-data.js?v=21';

// ---------- Text (EN / TR) ----------
const STR={
  en:{eyebrow:'Sanitary cabins',subtitle:'Single toilet cabin',quote:'Get a quote',tab3d:'3D view',tabPhotos:'Photos',tabPlan:'Floor plan',
    snapshot:'Download image',fullscreen:'Full screen',ar:'View in your space',doorOpen:'Open door',doorClose:'Close door',
    vExterior:'Exterior',vFront:'Front',vSide:'Side',vInterior:'Interior',hint:'Drag to rotate · tap the door or a red point',
    kicker:'Specification',loading:'Loading 3D model',errTitle:'The 3D view could not be opened.',errText:'You can still see the photos and the floor plan.',retry:'Try again',
    tDims:'Dimensions',tPoints:'Show all labels',tFigure:'Scale figure',figLabel:'Person',figHeight:'1.75 m',reset:'Reset view',
    sWidth:'Width',sDepth:'Depth',sHeight:'Height',sArea:'Floor area',stStructure:'Structure',stSanitary:'Sanitary',stExtras:'Extras',
    fWall:'Wall panel',fInsulation:'Insulation core',fFloor:'Floor finish',fColour:'Cabin colour',
    colourNote:'Standard RAL 9002. Other colours on request; screen colours are indicative.',
    fWC:'WC type',fBasin:'Washbasin',fVanity:'Under-basin cabinet',fAccessories:'Mirror, soap dispenser, roll holder',
    fFan:'Extractor fan',fBoiler:'Water heater',fConvector:'Convector heater',fExtLight:'Round exterior LED light',
    oPU:'Polyurethane (PU)',oRock:'Rock wool',oPVC:'Anti-slip PVC',oTiles:'Ceramic tiles',oClassic:'Ceramic',oInox:'Stainless steel',oTurk:'Squat WC',oCeramic:'Ceramic',oNone:'None',
    prev:'Back',next:'Next',summary:'Your configuration',copy:'Copy summary',copied:'Copied.',copyFail:'Could not copy.',
    quoteMain:'Get a quote for this cabin',quoteNote:'Your selections are copied — paste them into the message on the contact form.',
    selected:'Selected',yes:'Yes',no:'No',with:'with cabinet',without:'no cabinet',
    colours:{white:'Standard light (RAL 9002)',grey:'Light grey',anthracite:'Anthracite'},
    rows:{size:'Size',wall:'Wall',wc:'WC',basin:'Washbasin',floor:'Floor',fan:'Extractor',boiler:'Water heater',convector:'Convector',acc:'Accessory set',ext:'Exterior LED',colour:'Colour'},
    viewNames:{perspective:'Exterior',front:'Front',right:'Side',interior:'Interior'},
    ready:'3D model ready.',summaryTitle:'MODULE-T UK — SN-24 TOILET CABIN'},
  tr:{eyebrow:'Sanitasyon kabinleri',subtitle:'Tek WC kabini',quote:'Teklif al',tab3d:'3D görünüm',tabPhotos:'Fotoğraflar',tabPlan:'Teknik plan',
    snapshot:'Görseli indir',fullscreen:'Tam ekran',ar:'Kendi alanında gör',doorOpen:'Kapıyı aç',doorClose:'Kapıyı kapat',
    vExterior:'Dış',vFront:'Ön',vSide:'Yan',vInterior:'İç mekân',hint:'Döndürmek için sürükle · kapıya veya kırmızı noktaya dokun',
    kicker:'Teknik bilgi',loading:'3D model yükleniyor',errTitle:'3D görünüm açılamadı.',errText:'Fotoğrafları ve teknik planı yine de inceleyebilirsin.',retry:'Yeniden dene',
    tDims:'Ölçüler',tPoints:'Tüm etiketleri göster',tFigure:'Ölçek figürü',figLabel:'İnsan',figHeight:'1,75 m',reset:'Görünümü sıfırla',
    sWidth:'Genişlik',sDepth:'Derinlik',sHeight:'Yükseklik',sArea:'Taban alanı',stStructure:'Yapı',stSanitary:'Tesisat',stExtras:'Ekstralar',
    fWall:'Duvar paneli',fInsulation:'Yalıtım çekirdeği',fFloor:'Zemin kaplaması',fColour:'Kabin rengi',
    colourNote:'Standart RAL 9002. Diğer renkler talebe göre; ekran renkleri temsilidir.',
    fWC:'WC türü',fBasin:'Lavabo',fVanity:'Lavabo altı dolabı',fAccessories:'Ayna, sabunluk, kağıtlık',
    fFan:'Ekstraktör fan',fBoiler:'Termosifon',fConvector:'Konvektör',fExtLight:'Yuvarlak dış LED',
    oPU:'Poliüretan (PU)',oRock:'Taşyünü',oPVC:'Kaymaz PVC',oTiles:'Seramik',oClassic:'Klasik seramik',oInox:'Inox',oTurk:'Alaturka',oCeramic:'Seramik',oNone:'Yok',
    prev:'Geri',next:'İleri',summary:'Seçimlerin',copy:'Özeti kopyala',copied:'Kopyalandı.',copyFail:'Kopyalanamadı.',
    quoteMain:'Bu kabin için teklif al',quoteNote:'Seçimlerin kopyalanır — iletişim formundaki mesaj alanına yapıştırabilirsin.',
    selected:'Seçili',yes:'Var',no:'Yok',with:'alt dolaplı',without:'dolapsız',
    colours:{white:'Standart açık ton (RAL 9002)',grey:'Açık gri',anthracite:'Antrasit'},
    rows:{size:'Ölçü',wall:'Duvar',wc:'WC',basin:'Lavabo',floor:'Zemin',fan:'Ekstraktör',boiler:'Termosifon',convector:'Konvektör',acc:'Aksesuar seti',ext:'Dış LED',colour:'Renk'},
    viewNames:{perspective:'Dış',front:'Ön',right:'Yan',interior:'İç mekân'},
    ready:'3D model hazır.',summaryTitle:'MODULE-T UK — SN-24 WC KABİNİ'}
};

// ---------- State ----------
const $=id=>document.getElementById(id);
const mv=$('viewer'),card=$('viewer-card');
const S={lang:'en',ready:false,tab:'3d',view:'perspective',door:0,dims:false,allLabels:false,open:new Set(),figure:false,part:null,step:0,
  colour:'white',wall:50,insulation:'pu',floor:'pvc',wc:'classic',basin:'ceramic',vanity:false,accessories:true,fan:100,boiler:0,convector:0,extlight:false};
const COLOURS={white:null,grey:'#bfc5c9',anthracite:'#3f474d'};
const STEPS=['structure','sanitary','extras'];
const VIEWS={perspective:['32deg 74deg 6.6m','0m 0.92m 0m'],front:['0deg 86deg 6.4m','0m 0.95m 0m'],right:['90deg 80deg 6.4m','0m 0.95m 0m'],interior:['30deg 76deg 5.8m','0m 0.98m 0m']};
const FIGURE_VIEW=['22deg 78deg 7.8m','-0.5m 0.85m 0m'];
const originals=new Map();
let doorFrame=0,loadTimer=0,firstLoad=true;
const T=()=>STR[S.lang];
const say=t=>{$('announce').textContent=t;};
const press=(id,v)=>$(id).setAttribute('aria-pressed',String(v));
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};
const hex=h=>[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)));
const modelUrl=()=>`./assets/sn24-w${S.wall}${S.figure?'-fig':''}.glb`;

// ---------- Language ----------
function applyLang(){
  const t=T();document.documentElement.lang=S.lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=t[el.dataset.i18n];if(typeof v==='string')el.textContent=v;});
  document.querySelectorAll('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.i18nLabel]));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===S.lang)));
  $('area').firstChild.textContent=S.lang==='tr'?'2,05':'2.05';
  document.querySelectorAll('.hotspot').forEach(b=>{b.querySelector('.label').textContent=PARTS[b.dataset.part].title[S.lang];});
  $('colour-name').value=t.colours[S.colour];
  mv.querySelector('.fig-dim').lastChild.textContent=` · ${t.figHeight}`;
  if(S.part)openPart(S.part);updateSummary();
  try{localStorage.setItem('mt-lang',S.lang);}catch{}
}

// ---------- Hotspots ----------
function createHotspots(){
  mv.querySelectorAll('.hotspot').forEach(el=>el.remove());
  const off=S.wall/1000-.05;
  for(const [key,part] of Object.entries(PARTS)){
    const b=document.createElement('button');b.className='hotspot';b.slot=`hotspot-${key}`;b.dataset.part=key;
    const p=[...part.position];
    if(['basin','accessories','plumbing','socket','distribution'].includes(key))p[0]+=off;
    if(['wc','ventilation'].includes(key))p[2]+=off;
    b.dataset.position=p.map(v=>`${v}m`).join(' ');b.dataset.normal=part.normal.map(v=>`${v}m`).join(' ');
    b.innerHTML='<span class="dot"></span><span class="label"></span>';b.querySelector('.label').textContent=part.title[S.lang];
    b.addEventListener('click',e=>{e.stopPropagation();toggleLabel(key);});
    mv.append(b);
  }
}
function updateHotspots(){
  const outside=['frame','panel','door','roof','electrical'],inside=['wc','basin','ventilation','socket','distribution','lighting','plumbing','floor','accessories','boiler','convector'];
  const interior=S.view==='interior';mv.classList.toggle('is-interior',interior);
  document.querySelectorAll('.hotspot').forEach(el=>{
    const key=el.dataset.part,part=PARTS[key];
    let show=(interior?inside:outside).includes(key);
    if(part.option&&!S[part.option])show=false;
    if(key==='accessories'&&!S.accessories)show=false;
    el.hidden=!show;el.classList.toggle('open',S.open.has(key));el.classList.toggle('selected',key===S.part);
  });
}
function selectionFor(key){
  const t=T(),o=k=>t[k];
  return {panel:`${S.wall} mm · ${S.insulation==='pu'?o('oPU'):o('oRock')}`,
    wc:{classic:o('oClassic'),inox:o('oInox'),turk:o('oTurk')}[S.wc],
    basin:`${S.basin==='inox'?o('oInox'):o('oCeramic')} · ${S.vanity?t.with:t.without}`,
    floor:S.floor==='pvc'?o('oPVC'):o('oTiles'),ventilation:`Ø${S.fan} mm`,
    boiler:S.boiler?`${S.boiler} L · 2000 W`:null,convector:S.convector?`${S.convector} W`:null}[key];
}
function openPart(key){
  const part=PARTS[key];if(!part)return;S.part=key;
  $('info-title').textContent=part.title[S.lang];
  const dl=$('info-facts');dl.replaceChildren();
  const rows=part.facts[S.lang].map(r=>[...r]);const sel=selectionFor(key);
  if(sel)rows.unshift([T().selected,sel,true]);
  for(const [a,b,mark] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=a;dd.textContent=b;if(mark)dt.className='sel';dl.append(dt,dd);}
  S.open.add(key);$('info-card').hidden=false;updateHotspots();say(part.title[S.lang]);
}
function closePart(){if(S.part&&!S.allLabels)S.open.delete(S.part);S.part=null;$('info-card').hidden=true;updateHotspots();}
// A red point opens its label and card on the first tap and closes them on the next.
function toggleLabel(key){
  if(S.open.has(key)){S.open.delete(key);if(S.part===key){S.part=null;$('info-card').hidden=true;}setAllLabels(false,true);updateHotspots();}
  else inspect(key);
}
function setAllLabels(on,quiet=false){
  S.allLabels=on;press('t-points',on);
  if(quiet)return;
  if(on){Object.keys(PARTS).forEach(k=>S.open.add(k));}else{S.open.clear();S.part=null;$('info-card').hidden=true;}
  updateHotspots();
}
function inspect(key){
  const part=PARTS[key];if(!part||!S.ready)return;setTab('3d');
  if(part.inside&&S.view!=='interior')setView('interior',{keepPart:true});
  openPart(key);
}

// ---------- Appearance ----------
function applyAppearance(){
  if(!S.ready)return;
  const colour=COLOURS[S.colour]?hex(COLOURS[S.colour]):null;
  for(const m of mv.model.materials){
    const name=m.name,base=originals.get(name);if(!base)continue;
    const pbr=m.pbrMetallicRoughness,rgba=[...base.rgba];let vis=rgba[3]>0||name.startsWith('opt:'),metal=base.metal,rough=base.rough;
    if(!name.startsWith('opt:'))vis=true;
    if(colour&&(name.endsWith('Kapi kanadi')||/^panel:.*:(outer|cover)$/.test(name)||['Beyaz celik cerceve','cut:front:frame','roof'].includes(name)))rgba.splice(0,3,...colour);
    if(colour&&(/^panel:.*:seam$/.test(name)||name.endsWith('Kapi derzi')))rgba.splice(0,3,...colour.map(v=>Math.min(1,v*1.25+.01)));
    if(/^panel:.*:core$/.test(name))rgba.splice(0,3,...(S.insulation==='rockwool'?[.52,.55,.46]:[.80,.67,.32]));
    if(name==='Lavabo seramik'&&S.basin==='inox'){rgba.splice(0,3,.57,.60,.63);metal=.94;rough=.22;}
    if(S.view==='interior'&&(/^panel:(right|front):/.test(name)||name.startsWith('cut:')))vis=false;
    if(name.startsWith('opt:')){
      const k=name.split(':')[1];
      vis=k==='tiles'?S.floor==='tiles':k==='accessories'?S.accessories:k==='vanity'?S.vanity:k==='exteriorlight'?S.extlight:
        k.startsWith('wc')?k===`wc${S.wc}`:k.startsWith('fan')?k===`fan${S.fan}`:k.startsWith('boiler')?k===`boiler${S.boiler}`:k.startsWith('convector')?k===`convector${S.convector}`:false;
    }
    rgba[3]=vis?1:0;pbr.setBaseColorFactor(rgba);pbr.setMetallicFactor(metal);pbr.setRoughnessFactor(rough);
  }
  $('colour-name').value=T().colours[S.colour];
  document.querySelectorAll('[data-colour]').forEach(b=>{const on=b.dataset.colour===S.colour;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',T().colours[b.dataset.colour]);});
  updateHotspots();updateSummary();if(S.part)openPart(S.part);
}

// ---------- Door ----------
function setDoorAngle(a){
  S.door=Math.max(0,Math.min(100,a));mv.pause();mv.currentTime=S.door/100*Math.max(0,mv.duration-1e-5);syncDoor();
}
function syncDoor(){$('door-open').disabled=!S.ready||S.door>=99.9;$('door-close').disabled=!S.ready||S.door<=.1;}
function setDoor(open,animate=true){
  if(!S.ready)return;cancelAnimationFrame(doorFrame);const from=S.door,to=open?100:0;
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches){setDoorAngle(to);return;}
  const t0=performance.now(),tick=now=>{const t=Math.min((now-t0)/700,1),e=t*t*(3-2*t);setDoorAngle(from+(to-from)*e);if(t<1)doorFrame=requestAnimationFrame(tick);};
  doorFrame=requestAnimationFrame(tick);
}

// ---------- Camera ----------
function setView(view,{keepPart=false,restore=false}={}){
  if(!S.ready||!VIEWS[view])return;S.view=view;
  if(!keepPart&&!restore)closePart();
  if(view==='interior'&&!restore)setDoor(true,false);
  const [orbit,target]=S.figure&&view!=='interior'?FIGURE_VIEW:VIEWS[view];
  const k=mv.clientWidth<640?1.4:1,parts=orbit.split(' ');parts[2]=`${(parseFloat(parts[2])*k).toFixed(2)}m`;
  mv.cameraTarget=target;mv.cameraOrbit=parts.join(' ');
  document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  applyAppearance();say(T().viewNames[view]);
}
function setTab(tab){
  S.tab=tab;document.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));});
  for(const n of ['3d','photos','plan'])$(`panel-${n}`).hidden=n!==tab;
  $('toolbar').style.visibility=tab==='3d'?'visible':'hidden';
}

// ---------- Steps ----------
function setStep(i){
  S.step=Math.max(0,Math.min(2,i));
  STEPS.forEach((s,j)=>{$(`step-${s}`).hidden=j!==S.step;const b=document.querySelector(`[data-step="${s}"]`);b.classList.toggle('active',j===S.step);b.setAttribute('aria-selected',String(j===S.step));});
  $('step-prev').hidden=S.step===0;$('step-next').hidden=S.step===2;
}

// ---------- Summary / quote ----------
function rows(){
  const t=T(),o=k=>t[k],r=t.rows;
  return [[r.size,'143 × 143 × 230 cm'],[r.wall,`${S.wall} mm · ${S.insulation==='pu'?o('oPU'):o('oRock')}`],
    [r.wc,{classic:o('oClassic'),inox:o('oInox'),turk:o('oTurk')}[S.wc]],[r.basin,`${S.basin==='inox'?o('oInox'):o('oCeramic')} · ${S.vanity?t.with:t.without}`],
    [r.floor,S.floor==='pvc'?o('oPVC'):o('oTiles')],[r.fan,`Ø${S.fan} mm`],[r.boiler,S.boiler?`${S.boiler} L · 2000 W`:o('oNone')],
    [r.convector,S.convector?`${S.convector} W`:o('oNone')],[r.acc,S.accessories?t.yes:t.no],[r.ext,S.extlight?t.yes:t.no],[r.colour,t.colours[S.colour]]];
}
function updateSummary(){
  const dl=$('summary-list');dl.replaceChildren();
  for(const [a,b] of rows()){const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=a;dd.textContent=b;d.append(dt,dd);dl.append(d);}
  $('status').textContent='';
}
const summaryText=()=>[T().summaryTitle,'',...rows().map(([a,b])=>`${a}: ${b}`)].join('\n');
async function copySummary(){
  try{await navigator.clipboard.writeText(summaryText());$('status').textContent=T().copied;return true;}
  catch{$('status').textContent=T().copyFail;return false;}
}

// ---------- Loading ----------
const controls='#toolbar button,.door-actions button,[data-view],[data-colour],#snapshot,#zoom-in,#zoom-out,.step-panel select,.step-panel input';
function setBusy(b){card.setAttribute('aria-busy',String(b));document.querySelectorAll(controls).forEach(el=>{el.disabled=b;});if(!b)syncDoor();}
function fail(err){console.error('SN-24 viewer',err);clearTimeout(loadTimer);S.ready=false;$('loading').hidden=true;$('model-error').hidden=false;document.querySelectorAll(controls).forEach(el=>{el.disabled=true;});}
function loadModel(){
  S.ready=false;closePart();setBusy(true);$('loading').hidden=false;$('model-error').hidden=true;createHotspots();
  clearTimeout(loadTimer);loadTimer=setTimeout(()=>{if(!S.ready)fail(new Error('timeout'));},40000);
  const url=new URL(modelUrl(),location.href).href;
  if(mv.src===url){mv.src='';requestAnimationFrame(()=>{mv.src=modelUrl();});}else mv.src=modelUrl();
}
mv.addEventListener('load',()=>{
  originals.clear();
  for(const m of mv.model.materials){const p=m.pbrMetallicRoughness;originals.set(m.name,{rgba:[...p.baseColorFactor],metal:p.metallicFactor??0,rough:p.roughnessFactor??.5});}
  S.ready=true;clearTimeout(loadTimer);mv.pause();setDoorAngle(S.door);
  setBusy(false);$('loading').hidden=true;
  if(firstLoad){firstLoad=false;requestAnimationFrame(()=>setView('perspective',{restore:true}));}
  else setView(S.view,{restore:true});
  setDims(S.dims);mv.querySelector('.fig-dim').hidden=!S.figure;say(T().ready);
});
mv.addEventListener('error',e=>fail(e.detail||e));
mv.addEventListener('progress',e=>{$('progress-fill').style.width=`${Math.min(1,e.detail.totalProgress)*100}%`;});

// Click the door leaf in the model to open or close it.
mv.addEventListener('click',e=>{
  if(!S.ready||e.target.closest('.hotspot'))return;
  const m=mv.materialFromPoint(e.clientX,e.clientY);
  if(m&&/Kapi|cut:door/.test(m.name)&&!m.name.includes('contasi')){
    if(S.door>50){if(S.view==='interior')setView('perspective');setDoor(false);}else setDoor(true);
  }
});

function setDims(v){S.dims=v;press('t-dims',v);mv.querySelectorAll('.dim:not(.fig-dim)').forEach(el=>{el.hidden=!v;});if(v&&S.open.size)setAllLabels(false);}

// ---------- Wiring ----------
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{S.lang=b.dataset.lang;applyLang();}));
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{setTab('3d');setView(b.dataset.view);}));
document.querySelectorAll('[data-step]').forEach((b,i)=>b.addEventListener('click',()=>setStep(i)));
$('step-prev').addEventListener('click',()=>setStep(S.step-1));$('step-next').addEventListener('click',()=>setStep(S.step+1));
$('door-open').addEventListener('click',()=>setDoor(true));
$('door-close').addEventListener('click',()=>{if(S.view==='interior')setView('perspective');setDoor(false);});
$('t-dims').addEventListener('click',()=>setDims(!S.dims));
$('t-points').addEventListener('click',()=>{const on=!S.allLabels;if(on&&S.dims)setDims(false);setAllLabels(on);});
$('t-figure').addEventListener('click',()=>{if(!S.ready)return;S.figure=!S.figure;press('t-figure',S.figure);if(S.view==='interior')S.view='perspective';loadModel();});
$('reset').addEventListener('click',()=>{setTab('3d');setDims(false);setAllLabels(false);if(S.figure){S.figure=false;press('t-figure',false);S.view='perspective';S.door=0;loadModel();return;}setView('perspective');setDoor(false);});
$('info-close').addEventListener('click',closePart);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePart();card.classList.remove('expanded');}});
for(const [id,f] of [['zoom-in',.82],['zoom-out',1.2]])$(id).addEventListener('click',()=>{const o=mv.getCameraOrbit();mv.cameraOrbit=`${o.theta}rad ${o.phi}rad ${Math.max(2,Math.min(11,o.radius*f))}m`;});
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(card.requestFullscreen)await card.requestFullscreen();else card.classList.toggle('expanded');}catch{card.classList.toggle('expanded');}});
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{$('photo').src=`./assets/${b.dataset.photo}.webp`;document.querySelectorAll('[data-photo]').forEach(x=>x.classList.toggle('active',x===b));}));
document.querySelectorAll('[data-colour]').forEach(b=>b.addEventListener('click',()=>{S.colour=b.dataset.colour;if(S.view==='interior')setView('perspective');else applyAppearance();}));

// Each option moves the camera to where its change is visible.
const selects={wall:['wall',Number,'right',true],insulation:['insulation',String,'right'],floor:['floor',String,'interior'],wc:['wc',String,'interior'],basin:['basin',String,'interior'],
  fan:['fan',Number,'interior'],boiler:['boiler',Number,'interior'],convector:['convector',Number,'interior']};
for(const [id,[key,conv,view,reload]] of Object.entries(selects))$(id).addEventListener('change',e=>{
  if(!S.ready)return;S[key]=conv(e.target.value);setTab('3d');
  if(reload){S.view=view;updateSummary();loadModel();return;}
  if(S.view!==view)setView(view);else applyAppearance();
  const part={insulation:'panel',wc:'wc',basin:'basin',floor:'floor',fan:'ventilation',boiler:'boiler',convector:'convector'}[key];
  if(part&&(key!=='boiler'&&key!=='convector'||S[key]))openPart(part);
});
for(const [id,key,view] of [['vanity','vanity','interior'],['accessories','accessories','interior'],['extlight','extlight','front']])$(id).addEventListener('change',e=>{
  S[key]=e.target.checked;setTab('3d');if(S.view!==view)setView(view);else applyAppearance();
});

$('copy').addEventListener('click',copySummary);
for(const id of ['quote-main','quote-top'])$(id).addEventListener('click',()=>{copySummary();});

$('snapshot').addEventListener('click',async()=>{
  if(!S.ready)return;
  try{
    const blob=await mv.toBlob({mimeType:'image/png',idealAspect:true});const img=await createImageBitmap(blob);
    const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#eef3f7');g.addColorStop(1,'#e9ecea');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);
    const s=Math.max(14,Math.round(c.width*.022));x.fillStyle='#1f262d';x.font=`700 ${s}px Montserrat, Arial`;x.fillText('MODULE-T SN-24',s,s*1.8);
    x.font=`500 ${Math.round(s*.7)}px Montserrat, Arial`;x.fillStyle='#5a6670';x.fillText('143 × 143 × 230 cm',s,c.height-s);
    c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ModuleT_SN-24.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);},'image/png');
  }catch(err){console.error(err);}
});

// Tell an embedding page how tall this page is, so its iframe can fit it.
const postHeight=()=>{try{parent.postMessage({type:'mt-viewer-height',height:document.documentElement.scrollHeight},'*');}catch{}};
new ResizeObserver(postHeight).observe(document.body);

// ---------- Start ----------
const q=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('mt-lang');}catch{}
S.lang=(q||saved)==='tr'?'tr':'en';
$('retry').addEventListener('click',loadModel);
setStep(0);createHotspots();applyLang();setBusy(true);
clearTimeout(loadTimer);loadTimer=setTimeout(()=>{if(!S.ready)fail(new Error('timeout'));},40000);
