import {SIZES,ITEMS,COLOURS,QUOTE_ENDPOINT,CONTACT_URL} from './config.js?v=1';

const STR={
  en:{eyebrow:'Office containers',title:'Configurator',quote:'Get a quote',fullscreen:'Full screen',wallsLabel:'Wall',
    wFront:'Front',wRight:'Right',wBack:'Back',wLeft:'Left',hint:'Drag to rotate · tap a wall to select it',loading:'Preparing the scene',
    errTitle:'3D is not available in this browser.',errText:'You can still choose your options and request a quote.',
    tDims:'Dimensions',t3d:'3D view',reset:'Start again',stSize:'Size',stColour:'Colour',stOpenings:'Openings',stSummary:'Summary',
    sizeTitle:'Choose a standard size',sizeNote:'External height 260 cm. Each size starts with a typical door and window layout, which you can change in step 3.',
    colourTitle:'Colours',cFrame:'Frame and corners',cPanel:'Wall panels and door',colourNote:'Other RAL colours on request. Screen colours are indicative.',
    openTitle:'Doors, windows and air conditioning',addDoor:'Door',addWindow:'Window',addAc:'Air con',
    summaryTitle:'Your office container',prev:'Back',next:'Next',quoteMain:'Request a quote',
    formEyebrow:'Quote request',formTitle:'Send us your configuration',fName:'Full name *',fCompany:'Company',fEmail:'Email *',fPhone:'Phone *',
    fSite:'Delivery postcode or site location',fMessage:'Message',fConsent:'I agree that Module-T UK may use these details to contact me about this request.',fSubmit:'Send request',
    sent:'Thank you — your request has been sent. We will contact you shortly.',sendFail:'Sending failed. Please try again or call us.',
    required:'Please fill in the required fields and tick the consent box.',
    copiedGo:'Your configuration is copied. Paste it into the message on the contact form.',
    noRoom:'There is no free space for this on the {wall} wall. Move or remove an item, or choose another wall.',
    emptyWall:'Nothing on this wall yet.',at:'at',area:'floor area',
    names:{door:'Door',window:'Window',ac:'Air conditioning unit'},
    walls:{front:'Front',right:'Right',back:'Back',left:'Left'},
    rows:{model:'Model',size:'Size',area:'Floor area',frame:'Frame',panel:'Panels and door',openings:'Openings',none:'None'},
    readout:(s)=>`${s.ref} · ${fmt(s.length)} × ${fmt(s.depth)} × ${fmt(s.height)} m`,
    count:(n,k)=>`${n} ${k==='door'?(n>1?'doors':'door'):k==='window'?(n>1?'windows':'window'):'air con'}`,
    moveL:'Move left',moveR:'Move right',remove:'Remove',heading:'OFFICE CONTAINER CONFIGURATION — MODULE-T UK'},
  tr:{eyebrow:'Ofis konteynerleri',title:'Konfigüratör',quote:'Teklif al',fullscreen:'Tam ekran',wallsLabel:'Duvar',
    wFront:'Ön',wRight:'Sağ',wBack:'Arka',wLeft:'Sol',hint:'Döndürmek için sürükle · seçmek için duvara dokun',loading:'Sahne hazırlanıyor',
    errTitle:'Bu tarayıcıda 3D kullanılamıyor.',errText:'Seçimlerini yine de yapıp teklif isteyebilirsin.',
    tDims:'Ölçüler',t3d:'3D görünüm',reset:'Baştan başla',stSize:'Ölçü',stColour:'Renk',stOpenings:'Açıklıklar',stSummary:'Özet',
    sizeTitle:'Standart ölçü seç',sizeNote:'Dış yükseklik 260 cm. Her ölçü tipik bir kapı/pencere yerleşimiyle başlar; 3. adımda değiştirebilirsin.',
    colourTitle:'Renkler',cFrame:'Şase ve köşeler',cPanel:'Duvar panelleri ve kapı',colourNote:'Diğer RAL renkleri talebe göre. Ekran renkleri temsilidir.',
    openTitle:'Kapı, pencere ve klima',addDoor:'Kapı',addWindow:'Pencere',addAc:'Klima',
    summaryTitle:'Ofis konteynerin',prev:'Geri',next:'İleri',quoteMain:'Teklif iste',
    formEyebrow:'Teklif talebi',formTitle:'Yapılandırmanı bize gönder',fName:'Ad soyad *',fCompany:'Firma',fEmail:'E-posta *',fPhone:'Telefon *',
    fSite:'Teslimat posta kodu veya şantiye konumu',fMessage:'Mesaj',fConsent:'Module-T UK\'nin bu talep için benimle iletişime geçmek üzere bu bilgileri kullanmasını kabul ediyorum.',fSubmit:'Talebi gönder',
    sent:'Teşekkürler — talebin gönderildi. En kısa sürede dönüş yapacağız.',sendFail:'Gönderilemedi. Tekrar dene veya bizi ara.',
    required:'Zorunlu alanları doldurup onay kutusunu işaretle.',
    copiedGo:'Yapılandırman kopyalandı. İletişim formundaki mesaj alanına yapıştırabilirsin.',
    noRoom:'{wall} duvarda bunun için boş yer yok. Bir öğeyi kaydır veya kaldır ya da başka bir duvar seç.',
    emptyWall:'Bu duvarda henüz bir şey yok.',at:'konum',area:'taban alanı',
    names:{door:'Kapı',window:'Pencere',ac:'Klima dış ünitesi'},
    walls:{front:'Ön',right:'Sağ',back:'Arka',left:'Sol'},
    rows:{model:'Model',size:'Ölçü',area:'Taban alanı',frame:'Şase',panel:'Panel ve kapı',openings:'Açıklıklar',none:'Yok'},
    readout:(s)=>`${s.ref} · ${fmt(s.length)} × ${fmt(s.depth)} × ${fmt(s.height)} m`,
    count:(n,k)=>`${n} ${k==='door'?'kapı':k==='window'?'pencere':'klima'}`,
    moveL:'Sola kaydır',moveR:'Sağa kaydır',remove:'Kaldır',heading:'OFİS KONTEYNERİ YAPILANDIRMASI — MODULE-T UK'}
};
const WALLS=['front','right','back','left'],AZ={front:0,right:90,back:180,left:-90},GAP=.12,STEP=.25;
const $=id=>document.getElementById(id);
const S={lang:'en',size:SIZES[1],frame:'white',panel:'white',items:[],wall:'front',step:0,dims:true};
let scene=null,nextId=1;
const T=()=>STR[S.lang];
function fmt(v,d=2){const s=v.toFixed(d).replace(/\.?0+$/,'');return S.lang==='tr'?s.replace('.',','):s;}
const colour=id=>COLOURS.find(c=>c.id===id);
const say=t=>{$('announce').textContent=t;};

// ---------- Placement rules ----------
const span=(wall)=>{const len=wall==='front'||wall==='back'?S.size.length:S.size.depth;return [0.16+.08,len-.16-.08];};
function fits(wall,type,u,ignoreId){
  const w=ITEMS[type].width,[a,b]=span(wall);
  if(u-w/2<a-1e-6||u+w/2>b+1e-6)return false;
  return S.items.every(it=>it.id===ignoreId||it.wall!==wall||Math.abs(it.u-u)>=(w+ITEMS[it.type].width)/2+GAP-1e-6);
}
function freeSpot(wall,type){
  const w=ITEMS[type].width,[a,b]=span(wall);
  const mid=(a+b)/2,cands=[];for(let u=a+w/2;u<=b-w/2+1e-6;u+=.05)cands.push(+u.toFixed(3));
  cands.sort((p,q)=>Math.abs(p-mid)-Math.abs(q-mid));
  return cands.find(u=>fits(wall,type,u));
}
function resetItems(){S.items=S.size.defaults.map(([wall,type,u])=>({id:nextId++,wall,type,u}));}

// ---------- Rendering ----------
function rebuild(){
  if(scene)scene.build({size:S.size,frameHex:colour(S.frame).hex,panelHex:colour(S.panel).hex,items:S.items,selectedWall:S.step===2?S.wall:null,showDims:S.dims&&S.step!==2});
  $('readout').textContent=T().readout(S.size);$('head-ref').textContent=S.size.ref;
  renderSizes();renderSwatches();renderWalls();renderItems();renderSummary();
}
function renderSizes(){
  const t=T();$('size-list').replaceChildren(...SIZES.map(s=>{
    const b=document.createElement('button');b.className='size'+(s===S.size?' active':'');b.setAttribute('aria-pressed',String(s===S.size));
    const area=fmt(s.length*s.depth,1);
    b.innerHTML='<span class="sz-ref"></span><span class="sz-dim"></span><span class="sz-area"></span><span class="sz-bar"><i></i></span>';
    b.querySelector('.sz-ref').textContent=s.ref;b.querySelector('.sz-dim').textContent=`${Math.round(s.length*100)} × ${Math.round(s.depth*100)} cm`;
    b.querySelector('.sz-area').textContent=`${area} m²`;b.querySelector('.sz-bar i').style.width=`${s.length/SIZES[SIZES.length-1].length*100}%`;
    b.addEventListener('click',()=>{if(S.size===s)return;S.size=s;resetItems();rebuild();scene?.look(35,18);say(`${s.ref} ${t.area} ${area} m²`);});
    return b;
  }));
}
function renderSwatches(){
  for(const [host,key,out] of [['frame-swatches','frame','frame-name'],['panel-swatches','panel','panel-name']]){
    $(host).replaceChildren(...COLOURS.map(c=>{
      const b=document.createElement('button');b.className='swatch'+(S[key]===c.id?' selected':'');b.style.setProperty('--c',c.hex);
      b.setAttribute('aria-pressed',String(S[key]===c.id));b.setAttribute('aria-label',`${c[S.lang]} ${c.ral}`);
      b.addEventListener('click',()=>{S[key]=c.id;rebuild();});return b;
    }));
    const c=colour(S[key]);$(out).value=`${c[S.lang]} (${c.ral})`;
  }
}
function renderWalls(){
  const t=T();
  $('wall-tabs').replaceChildren(...WALLS.map(w=>{
    const n=S.items.filter(i=>i.wall===w).length,b=document.createElement('button');
    b.className='wall-tab'+(w===S.wall?' active':'');b.setAttribute('aria-pressed',String(w===S.wall));
    b.textContent=t.walls[w];if(n){const s=document.createElement('b');s.textContent=n;b.append(s);}
    b.addEventListener('click',()=>selectWall(w));return b;
  }));
  document.querySelectorAll('[data-wall]').forEach(b=>b.classList.toggle('active',S.step===2&&b.dataset.wall===S.wall));
}
function renderItems(){
  const t=T(),list=$('item-list'),items=S.items.filter(i=>i.wall===S.wall).sort((p,q)=>p.u-q.u);
  if(!items.length){const li=document.createElement('li');li.className='empty';li.textContent=t.emptyWall;list.replaceChildren(li);return;}
  list.replaceChildren(...items.map(it=>{
    const spec=ITEMS[it.type],li=document.createElement('li');
    li.innerHTML='<span class="it-ico"></span><span class="it-txt"><b></b><small></small></span><span class="it-btns"><button class="icon" data-act="l">‹</button><button class="icon" data-act="r">›</button><button class="icon del" data-act="x">×</button></span>';
    li.querySelector('.it-ico').dataset.type=it.type;
    li.querySelector('b').textContent=`${t.names[it.type]} ${spec.code}`;
    li.querySelector('small').textContent=`${Math.round(spec.width*100)} × ${Math.round(spec.height*100)} cm · ${t.at} ${fmt(it.u)} m`;
    const [l,r,x]=li.querySelectorAll('button');l.setAttribute('aria-label',t.moveL);r.setAttribute('aria-label',t.moveR);x.setAttribute('aria-label',t.remove);
    l.addEventListener('click',()=>move(it,-1));r.addEventListener('click',()=>move(it,1));
    x.addEventListener('click',()=>{S.items=S.items.filter(i=>i!==it);rebuild();});
    return li;
  }));
}
function counts(wall){
  const out={};for(const it of S.items.filter(i=>!wall||i.wall===wall))out[it.type]=(out[it.type]||0)+1;return out;
}
function summaryRows(){
  const t=T(),r=t.rows,f=colour(S.frame),p=colour(S.panel);
  const rows=[[r.model,S.size.ref],[r.size,`${Math.round(S.size.length*100)} × ${Math.round(S.size.depth*100)} × ${Math.round(S.size.height*100)} cm`],
    [r.area,`${fmt(S.size.length*S.size.depth,1)} m²`],[r.frame,`${f[S.lang]} (${f.ral})`],[r.panel,`${p[S.lang]} (${p.ral})`]];
  for(const w of WALLS){
    const c=counts(w),parts=Object.entries(c).map(([k,n])=>t.count(n,k));
    rows.push([`${t.walls[w]}`,parts.length?parts.join(', '):r.none]);
  }
  return rows;
}
function renderSummary(){
  for(const id of ['summary-list','form-summary']){
    $(id).replaceChildren(...summaryRows().map(([a,b])=>{const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=a;dd.textContent=b;d.append(dt,dd);return d;}));
  }
}
const summaryText=()=>{
  const t=T(),lines=[t.heading,'',...summaryRows().map(([a,b])=>`${a}: ${b}`),''];
  for(const w of WALLS)for(const it of S.items.filter(i=>i.wall===w).sort((p,q)=>p.u-q.u))
    lines.push(`- ${t.walls[w]}: ${t.names[it.type]} ${ITEMS[it.type].code} @ ${fmt(it.u)} m`);
  return lines.join('\n');
};

// ---------- Actions ----------
function move(it,dir){
  const [a,b]=span(it.wall);let u=it.u;
  for(let k=0;k<60;k++){u=+(u+dir*.05).toFixed(3);if(u<a||u>b)return;if(Math.abs(u-it.u)>=STEP-1e-6&&fits(it.wall,it.type,u,it.id)){it.u=u;rebuild();return;}}
}
function addItem(type){
  const u=freeSpot(S.wall,type),t=T();
  if(u===undefined){$('add-status').textContent=t.noRoom.replace('{wall}',t.walls[S.wall].toLowerCase());return;}
  $('add-status').textContent='';S.items.push({id:nextId++,wall:S.wall,type,u});rebuild();
}
function selectWall(w,{look=true}={}){
  S.wall=w;$('add-status').textContent='';if(S.step!==2)setStep(2,{look:false});else rebuild();
  if(look)scene?.look(AZ[w],8,{wall:w});
}
function setStep(i,{look=true}={}){
  S.step=Math.max(0,Math.min(3,i));
  document.querySelectorAll('[data-panel]').forEach(p=>{p.hidden=+p.dataset.panel!==S.step;});
  document.querySelectorAll('[data-step]').forEach(b=>{const on=+b.dataset.step===S.step;b.classList.toggle('active',on);b.classList.toggle('done',+b.dataset.step<S.step);});
  $('step-prev').hidden=S.step===0;$('step-next').hidden=S.step===3;
  rebuild();
  if(look&&scene){if(S.step===2)scene.look(AZ[S.wall],8,{wall:S.wall});else scene.look(35,18);}
}
function applyLang(){
  const t=T();document.documentElement.lang=S.lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=t[el.dataset.i18n];if(typeof v==='string')el.textContent=v;});
  document.querySelectorAll('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.i18nLabel]));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===S.lang)));
  try{localStorage.setItem('mt-lang',S.lang);}catch{}
  rebuild();
}

// ---------- Quote ----------
async function copy(text){try{await navigator.clipboard.writeText(text);return true;}catch{return false;}}
function openQuote(){
  if(!QUOTE_ENDPOINT){
    // No e-mail service configured yet: copy the configuration and open the contact page.
    copy(summaryText());say(T().copiedGo);
    const a=document.createElement('a');a.href=CONTACT_URL;a.target='_top';a.rel='noopener';document.body.append(a);a.click();a.remove();return;
  }
  renderSummary();$('form-status').textContent='';$('quote-dialog').showModal();
}
$('quote-form').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,t=T();
  if(!f.checkValidity()||!f.consent.checked){$('form-status').textContent=t.required;$('form-status').className='status warn';return;}
  const data=Object.fromEntries(new FormData(f));delete data.consent;
  const payload={...data,configuration:summaryText(),items:S.items.map(({wall,type,u})=>({wall,type,code:ITEMS[type].code,u})),size:S.size.ref,lang:S.lang,page:location.href};
  $('form-submit').disabled=true;
  try{
    await fetch(QUOTE_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
    $('form-status').textContent=t.sent;$('form-status').className='status ok';f.reset();
  }catch{$('form-status').textContent=t.sendFail;$('form-status').className='status warn';}
  finally{$('form-submit').disabled=false;}
});
$('quote-close').addEventListener('click',()=>$('quote-dialog').close());

// ---------- Wiring ----------
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{S.lang=b.dataset.lang;applyLang();}));
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>setStep(+b.dataset.step)));
document.querySelectorAll('[data-wall]').forEach(b=>b.addEventListener('click',()=>selectWall(b.dataset.wall)));
document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>addItem(b.dataset.add)));
$('step-prev').addEventListener('click',()=>setStep(S.step-1));$('step-next').addEventListener('click',()=>setStep(S.step+1));
$('t-dims').addEventListener('click',()=>{S.dims=!S.dims;$('t-dims').setAttribute('aria-pressed',String(S.dims));rebuild();});
$('t-3d').addEventListener('click',()=>scene?.look(35,18));
$('reset').addEventListener('click',()=>{S.size=SIZES[1];S.frame='white';S.panel='white';S.wall='front';resetItems();setStep(0);});
for(const id of ['quote-top','quote-main'])$(id).addEventListener('click',openQuote);
$('fullscreen').addEventListener('click',async()=>{const c=$('viewer-card');try{if(document.fullscreenElement)await document.exitFullscreen();else await c.requestFullscreen();}catch{c.classList.toggle('expanded');}});
const postHeight=()=>{try{parent.postMessage({type:'mt-viewer-height',height:document.documentElement.scrollHeight},'*');}catch{}};
new ResizeObserver(postHeight).observe(document.body);

// ---------- Start ----------
const q=new URLSearchParams(location.search);let saved=null;try{saved=localStorage.getItem('mt-lang');}catch{}
S.lang=(q.get('lang')||saved)==='tr'?'tr':'en';
const startSize=SIZES.find(s=>s.id===q.get('size'));if(startSize)S.size=startSize;
resetItems();
try{
  const {ContainerScene}=await import('./scene.js?v=1');
  scene=new ContainerScene($('canvas-host'),$('label-host'));
  scene.onPick=({wall})=>{if(wall)selectWall(wall);};
  applyLang();scene.look(80,30,{instant:true});requestAnimationFrame(()=>scene.look(35,18));
  $('loading').hidden=true;
}catch(err){console.error(err);$('loading').hidden=true;$('gl-error').hidden=false;$('err-detail').textContent=String(err&&err.message||err).slice(0,300);applyLang();}
setStep(0,{look:false});
