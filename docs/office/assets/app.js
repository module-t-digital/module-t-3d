// © 2026 Module-T. All rights reserved. Proprietary software — see docs/office/LICENSE.txt.
// No copying, modification or redistribution without written permission from Module-T.
import {SIZES,ITEMS,COLOURS as MAIN_COLOURS,RAL_OTHER,QUOTE_ENDPOINT,CONTACT_URL} from './config.js?v=6';
const COLOURS=[...MAIN_COLOURS,...RAL_OTHER];
import {PLANS,FURN,WET,itemRect,wallRect,hits,layer,openingZones,innerDoorZones,roomAreas} from './plans.js?v=7';
import {sheetHtml,COMPANIES} from './sheet.js?v=12';

const STR={
  en:{
    mbName:'Monoblock',stDelivery:'Delivery',delTitle:'How should it arrive?',fpTag:'Self-assembly',fpSub:'Delivered flat, assembled on site by you',
    fp1:'Up to 10 units on one lorry — lower transport cost',fp2:'You assemble it on site; our team can support you remotely',
    fp3:'Connection points are prepared at the factory; plumbing and electrical connections are made by you',
    mbTag:'Ready to use',mbSub:'Delivered as one fully assembled unit',mb1:'No assembly on site',mb2:'Electrics and plumbing installed at the factory',mb3:'Arrives ready to connect and use',
    delNote:'All three standard sizes are available in both versions.',tPack:'Show as delivered',chooseFirst:'Choose a delivery type to continue.',
    packFlat:'Flatpack · as delivered — 10 fit on one lorry',packMono:'Monoblock · delivered fully assembled',
    delivery:{flatpack:'Flatpack (self-assembly)',monoblock:'Monoblock (fully assembled)'},
    eyebrow:'Office containers',title:'Configurator',quote:'Get a quote',fullscreen:'Full screen',wallsLabel:'Wall',
    wFront:'Front',wRight:'Right',wBack:'Back',wLeft:'Left',hint:'Drag to rotate · tap a wall to select it',loading:'Preparing the scene',
    errTitle:'3D is not available in this browser.',errText:'You can still choose your options and request a quote.',
    tDims:'Dimensions',t3d:'3D view',reset:'Start again',stSize:'Size',stColour:'Colour',stOpenings:'Openings',stSummary:'Summary',
    sizeTitle:'Choose a standard size',sizeNote:'External height 260 cm. Pick a standard interior plan in step 4; doors and windows can be changed in step 5.',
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
    names:{door:'Door',window:'Window',wcwindow:'Small window',ac:'Air conditioning unit'},
    walls:{front:'Front',right:'Right',back:'Back',left:'Left'},
    rows:{ac:'Air conditioning',sanitary:'Sanitary and kitchen',furnTag:'illustrative, not included',extras:'Extras',delivery:'Delivery',model:'Model',size:'Size',area:'Floor area',frame:'Frame',panel:'Panels and door',openings:'Openings',none:'None',layout:'Layout',furniture:'Interior',walls:'Partitions',electric:'Electrics',custom:'Custom'},
    readout:(s,d)=>`${s.ref} · ${fmt(s.length)} × ${fmt(s.depth)} × ${fmt(s.height)} m${d?' · '+(d==='flatpack'?'Flatpack':'Monoblock'):''}`,
    count:(n,k)=>`${n} ${k==='door'?(n>1?'doors':'door'):k==='window'?(n>1?'windows':'window'):k==='wcwindow'?(n>1?'small windows':'small window'):'air con'}`,
    moveL:'Move left',moveR:'Move right',remove:'Remove',heading:'OFFICE CONTAINER CONFIGURATION — MODULE-T UK',
    addSmallWin:'WC window',acIn:'indoor',acOut:'outdoor',hingeFlip:'Change opening side',hingeL:'hinges left',hingeR:'hinges right',doorPos:'Door position',acPaired:'An outdoor unit was added on the outside of the same wall.',acNoOut:'No room for the outdoor unit on this wall; add it in step 5.',grpScope:'Included in the product',grpTry:'Try the layout (not included)',
    cfText:'{what} inside blocks this {opening}.',cfDoor:'door',cfWin:'window',cfMove:'Move the furniture aside',cfSkip:'Skip past it',cfCancel:'Cancel',
    cfNoRoom:'There is no free space inside to move it to. Move or remove it in step 4.',cfPart:'A partition wall blocks this {opening}. Move the partition in step 4, or skip past it.',otherColours:'Other colours',woodNote:'With wood-effect panels the frame is always RAL 7016 anthracite.',furnNote:'Furniture is shown for illustration only and is not included. It helps you judge the space and plan the layout.',furnChip:'Furniture is illustrative – not included',omegaNote:'Doors and windows sit between the fixed frame posts (omegas).',extrasTitle:'Extra options',exShutters:'Roller shutters on windows',exBars:'Security bars on windows',exPmr:'Accessible (PMR) door and sanitary',exHeight:'Internal height',
    extrasNote:'Extras affect the price; our team confirms them in your quote.',techTitle:'Technical options (internal)',tIns:'Insulation',tFloor:'Floor',
    insStd:'Standard (walls 50 mm PU, ceiling 40 mm PU)',insPu:'100 mm polyurethane (walls, ceiling) + floor',insRw:'100 mm rock wool (walls, ceiling) + floor',floorStd:'Standard (200 kg/m²)',floorRf:'Reinforced',teamTitle:'Module-T team sign-in',teamText:'This link opens the internal tools (technical sheet). Without the password the configurator opens in the normal visitor view.',teamPwL:'Team password',teamGo:'Sign in',teamSkip:'Continue as visitor',teamBad:'Wrong password.',teamOk:'Team mode on',teamMode:'Team mode',teamOut:'Sign out',sheetOpen:'Technical sheet (PDF)',sheetPrint:'Save as PDF / print',sheetClose:'Close',sheetRef:'Reference',sheetDate:'Date',sheetClient:'Client',sheetProject:'Project / site',sheetBy:'Prepared by',sheetNotes:'Notes',sheetHint:'In the print window choose “Save as PDF”, A4, margins: none.',why:{item:'Overlaps another item',furn:'Runs into a piece of furniture',wall:'Hits a partition wall',door:'Blocks a door',window:'Runs into a window',
      idoor:'Blocks an interior doorway',out:'Goes outside the cabin',short:'Too short for its door',min:'A partition must be at least 40 cm',inside:'Furniture or a partition inside is in the way',full:'No free space left'},undo:'Undo',undoAll:'Undo all',rights:'All rights reserved.',undone:'Undone',undoneAll:'Back to the starting configuration',hintRoom:'Drag an item to move it · drag empty space to turn the view',stInterior:'Interior',intTitle:'Interior layout',intPlans:'Start from a standard plan',
    planEmpty:'Empty interior',planEmptySub:'Furnish it yourself',wetTag:'WC',
    planApplied:'{id} applied. Doors and windows were placed as on the plan; you can change them in step 5.',
    planKept:'{id} interior applied. Your own doors and windows were kept.',planKeptMoved:'{id} interior applied. Your own doors and windows were kept; {n} of them moved slightly because a partition or furniture was in the way.',planOpenings:'Also place doors and windows as on the plan',
    noSpace:'There is no free space for this item. Move or remove something first.',noRotate:'There is no room to rotate it here. Move it first.',
    noWallSpace:'There is no free line across the cabin for a partition. Move some furniture first.',
    planNote:'Layouts are taken from the Module-T catalogue plans; positions are approximate.',
    intEdit:'Edit',intHint:'Drag furniture and partitions to move them. Tap an item to rotate or remove it; drag the ↔ handles on a partition to change its length.',
    grpFurniture:'Furniture',grpSanitary:'Sanitary and kitchen',grpServices:'Partitions, air conditioning and electrics',
    addWall:'Partition wall',length:'Length',noResize:'The partition cannot be that long or short here (it would hit something, leave the cabin, or be too short for its door).',rotate:'Rotate',addDoorIn:'Add door',removeDoorIn:'Remove door',
    sockets:'Sockets',lights:'LED lights',
    wetFlat:'Flatpack: connection points are prepared at the factory; you make the plumbing and electrical connections on site.',
    wetMono:'Monoblock: plumbing and electrics are installed at the factory.',
    edited:'modified',innerDoor:'interior door',innerDoors:'interior doors',
    f:{desk:'Desk',chair:'Office chair',visitor:'Visitor chair',cabinet:'Side cabinet',sofa:'Sofa',ctable:'Coffee table',mtable:'Meeting table',
      acin:'AC indoor unit',kitchen:'Kitchenette',wc:'WC',basin:'Washbasin',shower:'Shower tray',wall:'Partition wall',socket:'Double socket',light:'LED light fitting 2×36 W'},
    fl:{desk:['desk','desks'],chair:['office chair','office chairs'],visitor:['visitor chair','visitor chairs'],cabinet:['side cabinet','side cabinets'],
      sofa:['sofa','sofas'],ctable:['coffee table','coffee tables'],mtable:['meeting table','meeting tables'],acin:['AC indoor unit','AC indoor units'],
      kitchen:['kitchenette','kitchenettes'],wc:['WC','WCs'],basin:['washbasin','washbasins'],shower:['shower tray','shower trays'],wall:['partition wall','partition walls']}},
  tr:{
    mbName:'Monoblok',stDelivery:'Teslimat',delTitle:'Nasıl teslim edilsin?',fpTag:'Kendin kur',fpSub:'Paket halinde gelir, sahada sen kurarsın',
    fp1:'Bir tıra 10 adet sığar — daha düşük nakliye maliyeti',fp2:'Kurulumu sahada sen yaparsın; ekibimiz uzaktan destek verebilir',
    fp3:'Bağlantı noktaları fabrikada açılır; tesisat ve elektrik bağlantılarını sen yaparsın',
    mbTag:'Kullanıma hazır',mbSub:'Tek parça, tamamen monte edilmiş gelir',mb1:'Sahada kurulum gerekmez',mb2:'Elektrik ve tesisat fabrikada yapılır',mb3:'Bağlanmaya ve kullanıma hazır gelir',
    delNote:'Üç standart ölçü de iki tipte mevcuttur.',tPack:'Teslim halini göster',chooseFirst:'Devam etmek için teslimat tipini seç.',
    packFlat:'Flatpack · teslim hali — bir tıra 10 adet sığar',packMono:'Monoblok · tamamen monte teslim',
    delivery:{flatpack:'Flatpack (kendin kur)',monoblock:'Monoblok (monte edilmiş)'},
    eyebrow:'Ofis konteynerleri',title:'Konfigüratör',quote:'Teklif al',fullscreen:'Tam ekran',wallsLabel:'Duvar',
    wFront:'Ön',wRight:'Sağ',wBack:'Arka',wLeft:'Sol',hint:'Döndürmek için sürükle · seçmek için duvara dokun',loading:'Sahne hazırlanıyor',
    errTitle:'Bu tarayıcıda 3D kullanılamıyor.',errText:'Seçimlerini yine de yapıp teklif isteyebilirsin.',
    tDims:'Ölçüler',t3d:'3D görünüm',reset:'Baştan başla',stSize:'Ölçü',stColour:'Renk',stOpenings:'Açıklıklar',stSummary:'Özet',
    sizeTitle:'Standart ölçü seç',sizeNote:'Dış yükseklik 260 cm. 4. adımda standart bir iç plan seçebilir, 5. adımda kapı ve pencereleri değiştirebilirsin.',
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
    names:{door:'Kapı',window:'Pencere',wcwindow:'Küçük pencere',ac:'Klima dış ünitesi'},
    walls:{front:'Ön',right:'Sağ',back:'Arka',left:'Sol'},
    rows:{ac:'Klima',sanitary:'Islak hacim ve mutfak',furnTag:'temsili, dahil değil',extras:'Ekstralar',delivery:'Teslimat',model:'Model',size:'Ölçü',area:'Taban alanı',frame:'Şase',panel:'Panel ve kapı',openings:'Açıklıklar',none:'Yok',layout:'Yerleşim',furniture:'İç mekân',walls:'Bölmeler',electric:'Elektrik',custom:'Özel'},
    readout:(s,d)=>`${s.ref} · ${fmt(s.length)} × ${fmt(s.depth)} × ${fmt(s.height)} m${d?' · '+(d==='flatpack'?'Flatpack':'Monoblok'):''}`,
    count:(n,k)=>`${n} ${k==='door'?'kapı':k==='window'?'pencere':k==='wcwindow'?'küçük pencere':'klima'}`,
    moveL:'Sola kaydır',moveR:'Sağa kaydır',remove:'Kaldır',heading:'OFİS KONTEYNERİ YAPILANDIRMASI — MODULE-T UK',
    addSmallWin:'WC penceresi',acIn:'iç ünite',acOut:'dış ünite',hingeFlip:'Açılış yönünü değiştir',hingeL:'menteşe solda',hingeR:'menteşe sağda',doorPos:'Kapı konumu',acPaired:'Aynı duvarın dışına klima dış ünitesi eklendi.',acNoOut:'Bu duvarda dış üniteye yer yok; 5. adımda ekleyebilirsin.',grpScope:'Ürüne dahil olanlar',grpTry:'Yerleşimi deneyin (ürüne dahil değil)',
    cfText:'İçerideki {what} bu {opening} önünü kapatıyor.',cfDoor:'kapının',cfWin:'pencerenin',cfMove:'Eşyayı kenara kaydır',cfSkip:'Engelin ötesine atla',cfCancel:'Vazgeç',
    cfNoRoom:'İçeride kaydıracak boş yer yok. 4. adımda eşyayı taşı veya kaldır.',cfPart:'Bir bölme duvarı bu {opening} önünü kapatıyor. Bölmeyi 4. adımda taşıyabilir ya da engelin ötesine atlayabilirsin.',otherColours:'Diğer renkler',woodNote:'Ahşap görünümlü panelde çerçeve her zaman RAL 7016 antrasittir.',furnNote:'Mobilyalar yalnızca temsilidir ve ürüne dahil değildir; alanı görmeniz ve yerleşimi planlamanız için gösterilir.',furnChip:'Mobilyalar temsilidir – ürüne dahil değildir',omegaNote:'Kapı ve pencereler sabit ara dikmelerin (omega) arasına yerleşir.',extrasTitle:'Ekstra seçenekler',exShutters:'Pencerelerde panjur',exBars:'Pencerelerde güvenlik parmaklığı',exPmr:'Engelli erişimine uygun (PMR) kapı ve WC',exHeight:'İç yükseklik',
    extrasNote:'Ekstralar fiyatı etkiler; ekibimiz teklifte netleştirir.',techTitle:'Teknik seçenekler (iç ekip)',tIns:'Yalıtım',tFloor:'Zemin',
    insStd:'Standart (duvar 50 mm PU, tavan 40 mm PU)',insPu:'100 mm poliüretan (duvar, tavan) + zemin',insRw:'100 mm taş yünü (duvar, tavan) + zemin',floorStd:'Standart (200 kg/m²)',floorRf:'Güçlendirilmiş',teamTitle:'Module-T ekip girişi',teamText:'Bu bağlantı ekip içi araçları (teknik föy) açar. Şifre girmezsen konfigüratör normal müşteri görünümünde açılır.',teamPwL:'Ekip şifresi',teamGo:'Giriş yap',teamSkip:'Müşteri görünümüyle devam et',teamBad:'Şifre yanlış.',teamOk:'Ekip modu açık',teamMode:'Ekip modu',teamOut:'Çıkış',sheetOpen:'Teknik föy (PDF)',sheetPrint:'PDF olarak kaydet / yazdır',sheetClose:'Kapat',sheetRef:'Referans',sheetDate:'Tarih',sheetClient:'Müşteri',sheetProject:'Proje / şantiye',sheetBy:'Hazırlayan',sheetNotes:'Notlar',sheetHint:'Yazdırma penceresinde “PDF olarak kaydet”, A4 ve kenar boşluğu: yok seç.',why:{item:'Başka bir eşyayla çakışıyor',furn:'Bir eşyanın üstüne geliyor',wall:'Bölme duvarına çarpıyor',door:'Kapının önünü kapatıyor',window:'Pencerenin üstüne denk geliyor',
      idoor:'İç kapının geçişini kapatıyor',out:'Konteynerin dışına taşıyor',short:'Kapısı için çok kısa kalıyor',min:'Bölme en az 40 cm olmalı',inside:'İçerideki bir eşya veya bölme önünü kapatıyor',full:'Boş yer kalmadı'},undo:'Geri al',undoAll:'Tümünü geri al',rights:'Tüm hakları saklıdır.',undone:'Geri alındı',undoneAll:'Başlangıç yapılandırmasına dönüldü',hintRoom:'Taşımak için öğeyi sürükle · görünümü çevirmek için boş alanı sürükle',stInterior:'İç mekân',intTitle:'İç mekân yerleşimi',intPlans:'Standart bir planla başla',
    planEmpty:'Boş iç mekân',planEmptySub:'Kendin döşe',wetTag:'WC',
    planApplied:'{id} uygulandı. Kapı ve pencereler plandaki yerlerine kondu; 5. adımda değiştirebilirsin.',
    planKept:'{id} iç yerleşimi uygulandı. Kendi kapı ve pencerelerin korundu.',planKeptMoved:'{id} iç yerleşimi uygulandı. Kendi kapı ve pencerelerin korundu; {n} tanesi bir bölme veya eşyaya denk geldiği için biraz kaydırıldı.',planOpenings:'Kapı ve pencereleri de plana göre yerleştir',
    noSpace:'Bu eşya için boş yer yok. Önce bir şeyi taşı veya kaldır.',noRotate:'Burada döndürmeye yer yok. Önce biraz taşı.',
    noWallSpace:'Bölme duvarı için boş bir hat yok. Önce bazı eşyaları taşı.',
    planNote:'Yerleşimler Module-T kataloğundaki planlardan alınmıştır; konumlar yaklaşıktır.',
    intEdit:'Düzenle',intHint:'Mobilya ve bölme duvarlarını sürükleyerek taşı. Döndürmek veya kaldırmak için öğeye dokun; bölmenin uçlarındaki ↔ tutamaçlarıyla uzunluğunu değiştir.',
    grpFurniture:'Mobilya',grpSanitary:'Islak hacim ve mutfak',grpServices:'Bölme, klima ve elektrik',
    addWall:'Bölme duvarı',length:'Uzunluk',noResize:'Bölme bu kadar uzatılamaz ya da kısaltılamaz (bir şeye çarpıyor, konteynerden taşıyor veya kapısına göre çok kısa kalıyor).',rotate:'Döndür',addDoorIn:'Kapı ekle',removeDoorIn:'Kapıyı kaldır',
    sockets:'Priz',lights:'LED aydınlatma',
    wetFlat:'Flatpack: bağlantı noktaları fabrikada açılır; sıhhi tesisat ve elektrik bağlantılarını sahada sen yaparsın.',
    wetMono:'Monoblok: sıhhi tesisat ve elektrik fabrikada yapılır.',
    edited:'düzenlendi',innerDoor:'iç kapı',innerDoors:'iç kapı',
    f:{desk:'Çalışma masası',chair:'Ofis koltuğu',visitor:'Misafir sandalyesi',cabinet:'Yan dolap',sofa:'Kanepe',ctable:'Sehpa',mtable:'Toplantı masası',
      acin:'Klima iç ünitesi',kitchen:'Mutfak tezgâhı',wc:'Klozet',basin:'Lavabo',shower:'Duş teknesi',wall:'Bölme duvarı',socket:'İkili priz',light:'LED armatür 2×36 W'},
    fl:{desk:['masa','masa'],chair:['ofis koltuğu','ofis koltuğu'],visitor:['misafir sandalyesi','misafir sandalyesi'],cabinet:['yan dolap','yan dolap'],
      sofa:['kanepe','kanepe'],ctable:['sehpa','sehpa'],mtable:['toplantı masası','toplantı masası'],acin:['klima iç ünitesi','klima iç ünitesi'],
      kitchen:['mutfak tezgâhı','mutfak tezgâhı'],wc:['klozet','klozet'],basin:['lavabo','lavabo'],shower:['duş teknesi','duş teknesi'],wall:['bölme duvarı','bölme duvarı']}}
};
const WALLS=['front','right','back','left'],AZ={front:0,right:90,back:180,left:-90},GAP=.12,STEP=.25;
const $=id=>document.getElementById(id);
const INT=3,OPEN=4,SUM=5;
const LIGHTS={'3000':1,'6000':2,'10000':3};
const S={lang:'en',delivery:null,packed:false,size:SIZES[1],frame:'white',panel:'white',items:[],wall:'front',step:0,dims:true,
  plan:null,edited:false,furn:[],parts:[],sel:null,openEdited:false,kept:false,opts:null};
// Extra options: shutters, bars, pmr, h = net internal height (cm) are offered to visitors; ins/th/floor only to the internal team.
// ins: 'std' (walls 50 mm PU, ceiling 40 mm PU, no floor insulation) or the 100 mm package 'pu100' / 'rw100' (walls and ceiling 100 mm, floor 100 mm rock wool).
const OPTS0={shutters:false,bars:false,pmr:false,h:240,ins:'std',floor:'std'};S.opts={...OPTS0};
// Effective size: a higher ceiling makes the cabin taller.
const sz=()=>({...S.size,height:+(S.size.height+(S.opts.h-240)/100).toFixed(2)});
let scene=null,nextId=1;
const T=()=>STR[S.lang];
function fmt(v,d=2){const s=v.toFixed(d).replace(/\.?0+$/,'');return S.lang==='tr'?s.replace('.',','):s;}
const colour=id=>COLOURS.find(c=>c.id===id)||COLOURS[0];
const say=t=>{$('announce').textContent=t;};

// ---------- Placement rules ----------
const span=(wall)=>{const len=wall==='front'||wall==='back'?S.size.length:S.size.depth;return [0.16+.08,len-.16-.08];};
// Omegas: fixed intermediate frame posts on the long walls; openings must sit between them.
const OMEGA_W=.15,OMEGA_GAP=.03;
// panel openings may come close to an omega but never overlap it
const omegaClash=(wall,u,w)=>(wall==='front'||wall==='back')&&(S.size.omegas||[]).some(p=>Math.abs(p-u)<w/2+OMEGA_W/2+.01);
const omegaHit=(wall,u,w)=>(wall==='front'||wall==='back')&&(S.size.omegas||[]).some(p=>Math.abs(p-u)<w/2+OMEGA_W/2+OMEGA_GAP-1e-6);
// Panel slots: walls are built from 1000 mm panels; a standard door or window replaces one panel.
// 6 m long walls use the slots from the factory drawing; other walls: 1000 mm panels centred between
// the corner posts and omegas (estimate until the drawings arrive); short walls: one slot in the middle.
const PANEL=1.0,SLOTTED=new Set(['door','window']);
function slotsFor(wall){
  const long=wall==='front'||wall==='back',len=long?S.size.length:S.size.depth;
  if(!long)return [+(len/2).toFixed(3)];
  if(S.size.slots)return S.size.slots;
  const edges=[0.16,...(S.size.omegas||[]).flatMap(p=>[p-OMEGA_W/2,p+OMEGA_W/2]),len-0.16],out=[];
  for(let i=0;i<edges.length;i+=2){const a=edges[i],b=edges[i+1],n=Math.floor((b-a)/PANEL+.08);
    for(let k=0;k<n;k++)out.push(+((a+b)/2+(k-(n-1)/2)*PANEL).toFixed(3));}
  return out;
}
// Candidate positions for an opening on a wall: panel slots, or a 2.5 cm grid for small items.
function cands(wall,type){
  if(SLOTTED.has(type))return slotsFor(wall);
  const w=ITEMS[type].width,[a,b]=span(wall),c=[];for(let u=a+w/2;u<=b-w/2+1e-6;u+=.025)c.push(+u.toFixed(3));return c;
}
function fits(wall,type,u,ignoreId,interior=true){
  const w=ITEMS[type].width,[a,b]=span(wall),slot=SLOTTED.has(type);
  if(slot&&!slotsFor(wall).some(s=>Math.abs(s-u)<.005))return false;
  if(!slot&&(u-w/2<a-1e-6||u+w/2>b+1e-6))return false;
  if(slot?omegaClash(wall,u,w):omegaHit(wall,u,w))return false;
  // two panel openings may sit in neighbouring slots; otherwise keep the usual gap
  if(!S.items.every(it=>it.id===ignoreId||it.wall!==wall||(slot&&SLOTTED.has(it.type)?Math.abs(it.u-u)>.01:Math.abs(it.u-u)>=(w+ITEMS[it.type].width)/2+GAP-1e-6)))return false;
  return !interior||!openingBlocked(wall,type,u);
}
// What inside blocks an opening at u: furniture items (only for doors) and partitions.
function blockersAt(wall,type,u){
  const z=openingZones([{wall,type,u}],ITEMS,LC(),DC())[0];if(!z)return {furn:[],parts:[]};
  return {furn:type==='door'?S.furn.filter(i=>layer(i.t)==='floor'&&hits(z.rect,itemRect(i))):[],parts:S.parts.filter(p=>hits(z.rect,wallRect(p)))};
}
// ---------- Opening vs. interior conflicts (step 5) ----------
let conflict=null;
function hideConflict(){const was=!!conflict;conflict=null;$('open-conflict').hidden=true;if(was&&S.step===OPEN)scene?.look(AZ[S.wall],8,{wall:S.wall});}
function showConflict(c){
  const t=T(),b=blockersAt(c.wall,c.type,c.u),op=c.type==='door'?t.cfDoor:t.cfWin;conflict={...c,blk:b};
  const names=[...new Set(b.furn.map(i=>t.f[i.t].toLowerCase()))].join(', ');
  $('conflict-text').textContent=b.parts.length?t.cfPart.replace('{opening}',op):t.cfText.replace('{what}',names).replace('{opening}',op);
  $('conflict-move').hidden=!!b.parts.length||!b.furn.length;$('conflict-skip').hidden=c.skipU===undefined;
  $('open-conflict').hidden=false;rebuild();scene?.look(AZ[c.wall],55);
}
// Place the opening where asked and move the furniture in its way to the nearest free spots.
function resolveMove(){
  const c=conflict;if(!c||c.blk.parts.length)return;const t=T(),backup=JSON.stringify({i:S.items,f:S.furn});
  let it=S.items.find(i=>i.id===c.id);
  if(it)it.u=c.u;else{it={id:nextId++,wall:c.wall,type:c.type,u:c.u};S.items.push(it);}
  for(const b of c.blk.furn){
    S.furn=S.furn.filter(i=>i.id!==b.id);
    const spot=freeItemSpot({...b},b.x,b.y);
    if(!spot){const o=JSON.parse(backup);S.items=o.i;S.furn=o.f;$('conflict-text').textContent=t.cfNoRoom;$('conflict-move').hidden=true;rebuild();return;}
    S.furn.push(spot);
  }
  S.openEdited=true;markEdited();hideConflict();rebuild();
}
function resolveSkip(){
  const c=conflict;if(!c||c.skipU===undefined)return;
  const it=S.items.find(i=>i.id===c.id);if(it)it.u=c.skipU;else S.items.push({id:nextId++,wall:c.wall,type:c.type,u:c.skipU});
  S.openEdited=true;markEdited();hideConflict();rebuild();
}
// A door needs a free passage inside; a window must not have a partition running into it.
function openingBlocked(wall,type,u){
  if(!ITEMS[type].opening||(!S.furn.length&&!S.parts.length))return false;
  const z=openingZones([{wall,type,u}],ITEMS,LC(),DC())[0];if(!z)return false;
  if(S.parts.some(p=>hits(z.rect,wallRect(p))))return true;
  return type==='door'&&S.furn.some(i=>layer(i.t)==='floor'&&hits(z.rect,itemRect(i)));
}
function freeSpot(wall,type){
  const [a,b]=span(wall),mid=(a+b)/2,c=[...cands(wall,type)].sort((p,q)=>Math.abs(p-mid)-Math.abs(q-mid));
  return c.find(u=>fits(wall,type,u));
}
function resetItems(){S.items=[];for(const [wall,type,u] of S.size.defaults){const v=nearestFit(wall,type,u);if(v!==undefined)S.items.push({id:nextId++,wall,type,u:v});}}
// Nearest position to u where the opening fits (plans are read from drawings, so nudge if needed).
function nearestFit(wall,type,u){return [...cands(wall,type)].sort((p,q)=>Math.abs(p-u)-Math.abs(q-u)).find(v=>fits(wall,type,v));}

// ---------- Interior ----------
const LC=()=>Math.round(S.size.length*100),DC=()=>Math.round(S.size.depth*100),MARGIN=10;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function resetInterior(){S.openEdited=false;S.kept=false;S.plan=null;S.edited=false;S.furn=[];S.parts=[];S.sel=null;autoElectrics(2);}
const nEl=t=>S.furn.filter(i=>i.t===t).length;
// Sockets and LED lights are real items: placed automatically (lights spread along the cabin, sockets on the walls
// near the desks) and then moved like furniture.
function placeNear(t,tx,ty){const it=freeItemSpot({id:nextId++,t,x:tx,y:ty,r:0},tx,ty);if(it)S.furn.push(it);return it;}
function autoElectrics(nSock){
  const L=LC(),D=DC();
  // LED fittings: every room gets its own, one per ~8 m², spread along the room, in its back half
  for(const r of roomAreas(L,D,S.parts)){const n=Math.max(1,Math.round(r.area/8)),wide=n===1||r.x1-r.x0>=r.y1-r.y0;
    for(let i=0;i<n;i++)wide?placeNear('light',Math.round(r.x0+(r.x1-r.x0)*(i+.5)/n),Math.round(r.y0+(r.y1-r.y0)*.3)):placeNear('light',Math.round(r.x0+(r.x1-r.x0)*.5),Math.round(r.y0+(r.y1-r.y0)*(i+.5)/n));}
  const desks=S.furn.filter(i=>i.t==='desk');
  for(let i=0;i<nSock;i++){const d=desks[i];placeNear('socket',d?d.x:Math.round(L*(i+.5)/nSock),d?Math.max(0,d.y-60):0);}
}
const markEdited=()=>{if(S.plan)S.edited=true;};
function footprint(it){const sp=FURN[it.t],w=it.w||sp.w,d=it.d||sp.d;return (it.r||0)%180?[d,w]:[w,d];}
function clampItem(it){
  it.r=(((it.r||0)%360)+360)%360;const L=LC(),D=DC(),sp=FURN[it.t];
  if(sp.wall){ // wall-mounted: snap to the nearest wall, back against it
    const d=it.d||sp.d,side=[[it.y,'b'],[D-it.y,'f'],[it.x,'l'],[L-it.x,'r']].sort((p,q)=>p[0]-q[0])[0][1];
    if(side==='b'){it.r=0;it.y=MARGIN+d/2;}else if(side==='f'){it.r=180;it.y=D-MARGIN-d/2;}else if(side==='l'){it.r=90;it.x=MARGIN+d/2;}else{it.r=270;it.x=L-MARGIN-d/2;}
  }
  if(sp.against)snapToWall(it);
  const [fw,fd]=footprint(it);it.x=Math.round(clamp(it.x,MARGIN+fw/2,L-MARGIN-fw/2));it.y=Math.round(clamp(it.y,MARGIN+fd/2,D-MARGIN-fd/2));return it;
}
// WC, washbasin, shower and kitchenette stand with their back to the nearest wall face: an outer wall or a
// side of a partition (only where the partition actually runs). r = direction the front faces.
function snapToWall(it){
  const L=LC(),D=DC(),sp=FURN[it.t],d=it.d||sp.d,w=it.w||sp.w,h=3,faces=[
    {dist:it.y,      r:0,  set:()=>{it.y=MARGIN+d/2;}},
    {dist:D-it.y,    r:180,set:()=>{it.y=D-MARGIN-d/2;}},
    {dist:it.x,      r:90, set:()=>{it.x=MARGIN+d/2;}},
    {dist:L-it.x,    r:270,set:()=>{it.x=L-MARGIN-d/2;}}];
  for(const p of S.parts){
    // only where the partition backs the item's whole width
    if(p.a[0]===p.b[0]){const x=p.a[0],y0=Math.min(p.a[1],p.b[1]),y1=Math.max(p.a[1],p.b[1]),yc=clamp(it.y,Math.max(y0,MARGIN)+w/2,Math.min(y1,D-MARGIN)-w/2);
      if(yc-w/2<y0-5||yc+w/2>y1+5||Math.abs(yc-it.y)>w/2)continue;
      if(it.x<x)faces.push({dist:x-it.x,r:270,set:()=>{it.x=x-h-d/2;it.y=yc;}});else faces.push({dist:it.x-x,r:90,set:()=>{it.x=x+h+d/2;it.y=yc;}});}
    else if(p.a[1]===p.b[1]){const y=p.a[1],x0=Math.min(p.a[0],p.b[0]),x1=Math.max(p.a[0],p.b[0]),xc=clamp(it.x,Math.max(x0,MARGIN)+w/2,Math.min(x1,L-MARGIN)-w/2);
      if(xc-w/2<x0-5||xc+w/2>x1+5||Math.abs(xc-it.x)>w/2)continue;
      if(it.y<y)faces.push({dist:y-it.y,r:180,set:()=>{it.y=y-h-d/2;it.x=xc;}});else faces.push({dist:it.y-y,r:0,set:()=>{it.y=y+h+d/2;it.x=xc;}});}
  }
  // keep the current facing when that wall is almost as close (so plans keep their drawn orientation)
  const score=f=>f.dist-(f.r===(it.r||0)?15:0),f=faces.sort((p,q)=>score(p)-score(q))[0];it.r=f.r;f.set();
}
function clampWall(w){
  const L=LC(),D=DC();
  if(w.a[0]===w.b[0]){const x=clamp(w.a[0],20,L-20);w.a[0]=w.b[0]=Math.round(x);}
  else if(w.a[1]===w.b[1]){const y=clamp(w.a[1],20,D-20);w.a[1]=w.b[1]=Math.round(y);}
  return w;
}
function planOpenings(p){S.items=[];for(const [wall,type,u] of p.openings){const v=nearestFit(wall,type,u);if(v!==undefined)S.items.push({id:nextId++,wall,type,u:v});}S.openEdited=false;S.kept=false;}
// A plan brings its doors and windows, unless the visitor has already arranged their own: then only the interior changes.
function applyPlan(p){
  const t=T(),keep=S.openEdited;$('int-status').textContent='';
  S.parts=p.walls.map(w=>clampWall({id:nextId++,a:[...w.a],b:[...w.b],door:w.door?{...w.door}:null}));
  S.furn=p.items.map(i=>clampItem({...i,id:nextId++}));
  let shifted=0;
  if(!keep)planOpenings(p);
  else{ // the visitor's own doors/windows stay, but any that a partition or furniture of the new plan would block move along their wall
    for(const it of [...S.items]){
      if(!ITEMS[it.type].opening||!openingBlocked(it.wall,it.type,it.u))continue;
      S.items=S.items.filter(i=>i!==it);const v=nearestFit(it.wall,it.type,it.u);
      if(v!==undefined){S.items.push({...it,u:v});shifted++;}
      else{planOpenings(p);shifted=-1;break;} // no room on that wall: fall back to the plan's own doors and windows
    }
  }
  S.kept=keep&&shifted>=0;fixAcPairs();
  S.plan=p.id;S.edited=false;S.sel=null;
  autoElectrics(Math.max(2,S.furn.filter(i=>i.t==='desk').length));
  $('plan-status').textContent=(!S.kept?t.planApplied:shifted>0?t.planKeptMoved.replace('{n}',shifted):t.planKept).replace('{id}',p.id);rebuild();say(p.id);
}
function chooseEmpty(){resetInterior();fixAcPairs();$('plan-status').textContent='';$('int-status').textContent='';rebuild();}
// Every outdoor AC unit needs its indoor unit (and the other way round), e.g. after the interior was replaced.
function fixAcPairs(){
  for(const ac of S.items.filter(i=>i.type==='ac'))if(!S.furn.some(f=>f.pair===ac.id))pairIndoor(ac);
  for(const f of S.furn.filter(f=>f.t==='acin'))if(!f.pair||!S.items.some(i=>i.id===f.pair))pairOutdoor(f);
  for(const ac of S.items.filter(i=>i.type==='ac'))if(!S.furn.some(f=>f.pair===ac.id))S.items=S.items.filter(i=>i!==ac);
  S.furn=S.furn.filter(f=>f.t!=='acin'||S.items.some(i=>i.id===f.pair));
}
function usePlanOpenings(){const p=PLANS.find(q=>q.id===S.plan);if(!p)return;planOpenings(p);$('plan-status').textContent=T().planApplied.replace('{id}',p.id);rebuild();}

// Short reason under the scene when something cannot be placed; fades out by itself.
let reasonTimer=0;
function showReason(code){
  const el=$('reason');clearTimeout(reasonTimer);
  if(!code){el.classList.remove('on');return;}
  el.textContent=T().why[code]||code;el.classList.add('on');reasonTimer=setTimeout(()=>el.classList.remove('on'),2600);
}
// ---------- Collisions: nothing may overlap another item or a partition ----------
// Why an item or partition cannot stand where it is (null = it fits). Doors keep a free passage, partitions keep off windows.
function blockReason(o,ignore){
  const zones=openingZones(S.items,ITEMS,LC(),DC()),walls=S.parts.filter(w=>w.id!==ignore);
  if(o.a){
    const r=wallRect(o);
    if(S.furn.some(i=>hits(r,itemRect(i))))return 'furn';
    for(const z of zones)if(hits(r,z.rect))return z.kind;
    if(innerDoorZones(walls).some(z=>hits(r,z.rect)))return 'idoor';
    if(innerDoorZones([o]).some(z=>walls.some(w=>hits(z.rect,wallRect(w)))))return 'idoor';
    if(innerDoorZones([o]).some(z=>S.furn.some(i=>layer(i.t)==='floor'&&hits(z.rect,itemRect(i)))))return 'idoor';
    return null;
  }
  const r=itemRect(o),lay=layer(o.t);
  if(S.furn.some(i=>i.id!==ignore&&layer(i.t)===lay&&hits(r,itemRect(i))))return 'item';
  if(walls.some(w=>hits(r,wallRect(w)))||S.parts.some(w=>w.id===ignore&&hits(r,wallRect(w))))return 'wall';
  if(lay==='floor'){
    if(zones.some(z=>z.kind==='door'&&hits(r,z.rect)))return 'door';
    if(innerDoorZones(S.parts).some(z=>hits(r,z.rect)))return 'idoor';
  }
  return null;
}
const blocked=(o,ignore)=>!!blockReason(o,ignore);
const moved=(o,dx,dy)=>o.a?clampWall({...o,a:[o.a[0]+dx,o.a[1]+dy],b:[o.b[0]+dx,o.b[1]+dy]}):clampItem({...o,x:o.x+dx,y:o.y+dy});
function canMove(kind,id,dx,dy){
  const o=findRoom(id);if(!o)return false;const m=moved(o,dx,dy);
  // Also stop at the outer walls (wall-mounted units snap to a wall anyway).
  const out=o.a?(m.a[0]!==o.a[0]+dx||m.a[1]!==o.a[1]+dy):(!FURN[o.t].wall&&(Math.abs(m.x-o.x-dx)>1||Math.abs(m.y-o.y-dy)>1));
  const why=out?'out':blockReason(m,id);showReason(why);return !why;
}
// Free spot nearest to the middle of the cabin, on a 10 cm grid.
function freeItemSpot(it,tx,ty){
  const L=LC(),D=DC(),c=[];tx=tx??L/2;ty=ty??D/2;
  for(let x=MARGIN;x<=L-MARGIN;x+=10)for(let y=MARGIN;y<=D-MARGIN;y+=10)c.push([x,y]);
  c.sort((p,q)=>Math.hypot(p[0]-tx,p[1]-ty)-Math.hypot(q[0]-tx,q[1]-ty));
  for(const r of FURN[it.t].wall?[0]:[0,90])for(const [x,y] of c){const o=clampItem({...it,x,y,r});if(!blocked(o,it.id))return o;}
}
const findRoom=id=>S.furn.find(i=>i.id===id)||S.parts.find(w=>w.id===id);
function moveRoom(kind,id,dx,dy){
  const o=findRoom(id);if(!o)return;
  if(kind==='wall'){if(o.a[0]===o.b[0])dy=0;else dx=0;} // partitions slide across, not along themselves
  if(!canMove(kind,id,dx,dy))return;
  if(kind==='item'){o.x+=dx;o.y+=dy;clampItem(o);}
  else if(!withPartitionChange(()=>{o.a[0]+=dx;o.b[0]+=dx;o.a[1]+=dy;o.b[1]+=dy;clampWall(o);}))return;
  S.sel=id;markEdited();rebuild();
}
// Changing a partition: sanitary items leaning on it move to the nearest wall; if one cannot, the change is undone.
function withPartitionChange(fn){
  const backup=JSON.stringify({p:S.parts,f:S.furn});fn();
  for(const f of S.furn.filter(i=>FURN[i.t].against)){
    const c=clampItem({...f});
    if(!blocked(c,f.id)){Object.assign(f,c);continue;}
    const s=freeItemSpot({...f},f.x,f.y);if(s){Object.assign(f,s);continue;}
    const o=JSON.parse(backup);S.parts=o.p;S.furn=o.f;showReason('full');rebuild();return false;
  }
  return true;
}
function addFurn(t){
  const it=freeItemSpot({id:nextId++,t,x:LC()/2,y:DC()/2,r:0});
  if(!it){$('int-status').textContent=T().noSpace;say(T().noSpace);showReason('full');return;}
  $('int-status').textContent='';S.furn.push(it);S.sel=it.id;
  if(t==='acin')pairOutdoor(it);
  markEdited();rebuild();say(T().f[t]);
}
// Air conditioning comes as a pair: an indoor unit on the inside of a wall and an outdoor unit on the outside.
// Wall and position along the wall (u, m from its left end seen from outside) for a point near an outer wall.
function wallOf(it){const L=LC(),D=DC();return it.r===0?['back',(L-it.x)/100]:it.r===180?['front',it.x/100]:it.r===90?['left',it.y/100]:['right',(D-it.y)/100];}
function pairOutdoor(indoor){
  const [wall,u]=wallOf(indoor),v=nearestFit(wall,'ac',u);
  if(v===undefined){$('int-status').textContent=T().acNoOut;return;}
  const ac={id:nextId++,wall,type:'ac',u:v};S.items.push(ac);indoor.pair=ac.id;$('int-status').textContent=T().acPaired;
}
function pairIndoor(ac){
  const L=LC(),D=DC(),u=ac.u*100,[x,y]=ac.wall==='front'?[u,D-20]:ac.wall==='back'?[L-u,20]:ac.wall==='left'?[20,u]:[L-20,D-u];
  const it=freeItemSpot({id:nextId++,t:'acin',x,y,r:0},x,y);if(it){it.pair=ac.id;S.furn.push(it);}
}
function addWall(){
  const L=LC(),xs=[];for(let x=20;x<=L-20;x+=10)xs.push(x);xs.sort((p,q)=>Math.abs(p-L/2)-Math.abs(q-L/2));
  for(const x of xs){
    const w={id:nextId,a:[x,0],b:[x,DC()],door:{at:150,w:80}};
    if(blocked(w)||S.parts.some(p=>Math.abs(p.a[0]-x)<40&&p.a[0]===p.b[0]))continue;
    nextId++;S.parts.push(w);S.sel=w.id;$('int-status').textContent='';markEdited();rebuild();say(T().f.wall);return;
  }
  $('int-status').textContent=T().noWallSpace;say(T().noWallSpace);showReason('full');
}
function rotateSel(){
  const o=S.furn.find(i=>i.id===S.sel);if(!o||FURN[o.t].wall||FURN[o.t].against)return;
  // Rotate in place; if that overlaps something, try the nearest free spot within 40 cm.
  const r=(o.r||0)+90;let best=null;
  for(let k=0;k<=4&&!best;k++)for(let dx=-k*10;dx<=k*10&&!best;dx+=10)for(let dy=-k*10;dy<=k*10&&!best;dy+=10){
    if(Math.max(Math.abs(dx),Math.abs(dy))!==k*10)continue;const c=clampItem({...o,r,x:o.x+dx,y:o.y+dy});if(!blocked(c,o.id))best=c;}
  if(!best){$('int-status').textContent=T().noRotate;say(T().noRotate);showReason(blockReason(clampItem({...o,r}),o.id)||'full');return;}
  Object.assign(o,best);$('int-status').textContent='';markEdited();rebuild();
}
function deleteSel(){const id=S.sel;if(id==null)return;const f=S.furn.find(i=>i.id===id);if(f?.pair)S.items=S.items.filter(i=>i.id!==f.pair);S.furn=S.furn.filter(i=>i.id!==id);
  if(S.parts.some(w=>w.id===id)&&!withPartitionChange(()=>{S.parts=S.parts.filter(w=>w.id!==id);}))return;S.sel=null;markEdited();rebuild();}
// Lengthen (dl > 0) or shorten a partition at one end. The far end and the door stay where they are.
const wallLen=w=>Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]);
function resized(w,end,dl){
  const len=wallLen(w),ux=(w.b[0]-w.a[0])/len,uy=(w.b[1]-w.a[1])/len,n={...w,a:[...w.a],b:[...w.b],door:w.door?{...w.door}:null};
  if(end==='a'){n.a=[Math.round(w.a[0]-ux*dl),Math.round(w.a[1]-uy*dl)];if(n.door)n.door.at+=dl;}else n.b=[Math.round(w.b[0]+ux*dl),Math.round(w.b[1]+uy*dl)];
  const nl=wallLen(n),L=LC(),D=DC();n.why=null;
  if(nl<40)n.why='min';else if([n.a,n.b].some(([x,y])=>x<0||y<0||x>L||y>D))n.why='out';
  else if(n.door&&nl<n.door.w+10)n.why='short';
  else{if(n.door)n.door.at=Math.round(clamp(n.door.at,5+n.door.w/2,nl-5-n.door.w/2)); // the door slides along if needed
    n.why=blockReason(n,w.id);}
  return n;
}
function canResize(id,end,dl){const w=S.parts.find(p=>p.id===id);if(!w)return false;const n=resized(w,end,dl);showReason(n.why);return !n.why;}
function resizeWall(id,end,dl){
  const w=S.parts.find(p=>p.id===id),n=w&&resized(w,end,dl);
  if(!n||n.why){if(n){showReason(n.why);$('int-status').textContent=T().noResize;}rebuild();return;}
  delete n.why;
  if(!withPartitionChange(()=>Object.assign(w,n)))return;$('int-status').textContent='';S.sel=id;markEdited();rebuild();
}
// The +/- buttons change the free end (the one not touching an outer wall).
function stepWall(dl){
  const w=S.parts.find(p=>p.id===S.sel);if(!w)return;
  const atEdge=([x,y])=>x<=0||y<=0||x>=LC()||y>=DC();
  resizeWall(w.id,atEdge(w.b)&&!atEdge(w.a)?'a':'b',dl);
}
function stepDoor(dd){
  const w=S.parts.find(p=>p.id===S.sel);if(!w||!w.door)return;const len=wallLen(w),n={...w,door:{...w.door,at:w.door.at+dd}};
  if(n.door.at-n.door.w/2<5||n.door.at+n.door.w/2>len-5){showReason('out');return;}
  const why=blockReason(n,w.id);if(why){showReason(why);return;}
  w.door.at=n.door.at;markEdited();rebuild();
}
function toggleInnerDoor(){
  const w=S.parts.find(p=>p.id===S.sel);if(!w)return;
  const len=Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]);
  w.door=w.door?null:(len>=100?{at:Math.round(Math.min(len-50,Math.max(50,len*.62))),w:80}:null);markEdited();rebuild();
}
// Small top-down drawing of a plan for the plan cards.
function planSvg(p){
  const L=Math.round((SIZES.find(s=>s.id===p.size)||S.size).length*100),D=240,o=[];
  o.push(`<rect x="0" y="0" width="${L}" height="${D}" class="pl-out"/>`);
  for(const w of p.walls)o.push(`<line x1="${w.a[0]}" y1="${w.a[1]}" x2="${w.b[0]}" y2="${w.b[1]}" class="pl-wall"/>`);
  for(const it of p.items){const sp=FURN[it.t];if(!sp||sp.wall||sp.ceil)continue;const [fw,fd]=footprint(it);
    o.push(`<rect x="${it.x-fw/2}" y="${it.y-fd/2}" width="${fw}" height="${fd}" class="${WET.has(it.t)?'pl-wet':'pl-f'}"/>`);}
  for(const [wall,type,u] of p.openings){
    const w=ITEMS[type].width*100,c=u*100,cls=type==='door'?'pl-door':'pl-win';
    const seg=wall==='front'?[c-w/2,D,c+w/2,D]:wall==='back'?[L-c-w/2,0,L-c+w/2,0]:wall==='left'?[0,c-w/2,0,c+w/2]:[L,D-c-w/2,L,D-c+w/2];
    o.push(`<line x1="${seg[0]}" y1="${seg[1]}" x2="${seg[2]}" y2="${seg[3]}" class="${cls}"/>`);
  }
  return `<svg viewBox="-12 -12 ${L+24} ${D+24}" aria-hidden="true">${o.join('')}</svg>`;
}
function renderInterior(){
  const t=T();
  const plans=PLANS.filter(p=>p.size===S.size.id);
  const mk=(p)=>{
    const b=document.createElement('button'),on=p?S.plan===p.id:!S.plan;b.className='plan'+(on?' active':'');b.setAttribute('aria-pressed',String(on));
    b.innerHTML='<span class="pl-svg"></span><span class="pl-txt"><b></b><small></small></span>';
    if(p){b.querySelector('.pl-svg').innerHTML=planSvg(p);b.querySelector('b').textContent=p.id+(on&&S.edited?` · ${t.edited}`:'');b.querySelector('small').textContent=p[S.lang];
      if(p.items.some(i=>WET.has(i.t))){const w=document.createElement('i');w.className='pl-tag';w.textContent=t.wetTag;b.querySelector('b').append(' ',w);}
      b.addEventListener('click',()=>applyPlan(p));}
    else{b.querySelector('.pl-svg').innerHTML=planSvg({size:S.size.id,walls:[],items:[],openings:S.size.defaults});b.querySelector('b').textContent=t.planEmpty;b.querySelector('small').textContent=t.planEmptySub;b.addEventListener('click',chooseEmpty);}
    return b;
  };
  $('plan-list').replaceChildren(mk(null),...plans.map(mk));
  const sel=S.sel!=null?findRoom(S.sel):null,bar=$('sel-bar');bar.hidden=!sel;
  if(sel){
    const isWall=!!sel.a;$('sel-name').textContent=isWall?t.f.wall:t.f[sel.t];
    $('sel-dpos').hidden=!(isWall&&sel.door);
    $('sel-rot').hidden=isWall||!!FURN[sel.t].wall||!!FURN[sel.t].against;$('sel-door').hidden=!isWall;$('sel-len').hidden=!isWall;
    if(isWall)$('n-len').textContent=`${Math.round(wallLen(sel))} cm`;
    if(isWall)$('sel-door').textContent=sel.door?t.removeDoorIn:t.addDoorIn;
  }
  $('plan-openings').hidden=!(S.plan&&S.kept);$('plan-openings').textContent=t.planOpenings;
  $('n-sockets').textContent=nEl('socket');$('n-lights').textContent=nEl('light');
  const wet=S.furn.some(i=>WET.has(i.t)),note=$('wet-note');
  note.hidden=!wet||!S.delivery;note.textContent=S.delivery==='flatpack'?t.wetFlat:t.wetMono;
  for(const b of document.querySelectorAll('[data-furn]'))b.querySelector('span').textContent=t.f[b.dataset.furn];
}

// ---------- Rendering ----------
// ---------- Undo history ----------
// Every change to the configuration (not the view, step or language) is recorded; undo restores the previous one.
const HIST=[];let CUR=null,START=null;
const snap=()=>JSON.stringify({d:S.delivery,z:S.size.id,f:S.frame,p:S.panel,i:S.items,pl:S.plan,e:S.edited,fu:S.furn,pa:S.parts,op:S.opts,oe:S.openEdited,k:S.kept});
function record(){const s=snap();if(CUR!==null&&s!==CUR){HIST.push(CUR);if(HIST.length>200)HIST.shift();}CUR=s;}
function restore(json){
  const o=JSON.parse(json);
  Object.assign(S,{delivery:o.d,size:SIZES.find(x=>x.id===o.z)||SIZES[1],frame:o.f,panel:o.p,items:o.i,plan:o.pl,edited:o.e,furn:o.fu,parts:o.pa,opts:{...OPTS0,...(o.op||{}),ins:['std','pu100','rw100'].includes(o.op?.ins)?o.op.ins:'std'},openEdited:o.oe,kept:o.k,sel:null});
  CUR=json;$('plan-status').textContent='';$('int-status').textContent='';$('add-status').textContent='';
  if(S.packed&&S.delivery!=='flatpack')setPacked(false);
  if(!S.delivery&&S.step>0)setStep(0);else rebuild();
}
function undo(){if(!HIST.length)return;restore(HIST.pop());say(T().undone);}
// "Undo all" goes back to the starting configuration but keeps the chosen delivery type, so the visitor stays on the current step.
function startState(){if(START===null)return null;const o=JSON.parse(START);if(!o.d)o.d=S.delivery;return JSON.stringify(o);}
function undoAll(){const st=startState();if(!st||CUR===st)return;HIST.push(CUR);restore(st);say(T().undoneAll);}
function renderHistory(){const st=startState();$('undo').disabled=!HIST.length;$('undo-all').disabled=!st||CUR===st;}

function rebuild(){
  record();
  if(scene)scene.build({size:sz(),extras:S.opts,frameHex:colour(S.frame).hex,panelHex:colour(S.panel).hex,wood:S.panel==='wood',omegas:S.size.omegas||[],slots:Object.fromEntries(WALLS.map(w=>[w,slotsFor(w)])),items:S.items,selectedWall:S.step===OPEN?S.wall:null,
    showDims:S.dims&&S.step!==OPEN&&S.step!==INT,interior:{items:S.furn,walls:S.parts,sel:S.step===INT?S.sel:null,rooms:S.step===INT&&!S.packed?roomAreas(LC(),DC(),S.parts):[],dec:S.lang==='tr'?',':'.',warn:conflict&&S.step===OPEN?[...conflict.blk.furn,...conflict.blk.parts].map(o=>o.id):[]},cutaway:S.step===INT||!!(conflict&&S.step===OPEN),editRoom:S.step===INT});
  $('readout').textContent=T().readout(sz(),S.delivery);renderDelivery();$('head-ref').textContent=S.plan&&!S.edited?S.plan:S.size.ref;
  $('hint').textContent=S.step===INT?T().hintRoom:T().hint;$('furn-chip').hidden=!(S.step===INT&&S.furn.some(i=>!FURN[i.t].elec&&!WET.has(i.t)));$('stage').dataset.mode=S.step===INT?'interior':'';
  renderSizes();renderSwatches();renderWalls();renderItems();renderInterior();renderExtras();renderSummary();renderHistory();
}
function renderSizes(){
  const t=T();$('size-list').replaceChildren(...SIZES.map(s=>{
    const b=document.createElement('button');b.className='size'+(s===S.size?' active':'');b.setAttribute('aria-pressed',String(s===S.size));
    const area=fmt(s.length*s.depth,1);
    b.innerHTML='<span class="sz-ref"></span><span class="sz-dim"></span><span class="sz-area"></span><span class="sz-bar"><i></i></span>';
    b.querySelector('.sz-ref').textContent=s.ref;b.querySelector('.sz-dim').textContent=`${Math.round(s.length*100)} × ${Math.round(s.depth*100)} cm`;
    b.querySelector('.sz-area').textContent=`${area} m²`;b.querySelector('.sz-bar i').style.width=`${s.length/SIZES[SIZES.length-1].length*100}%`;
    b.addEventListener('click',()=>{if(S.size===s)return;S.size=s;resetItems();resetInterior();$('plan-status').textContent='';rebuild();scene?.look(35,18);say(`${s.ref} ${t.area} ${area} m²`);});
    return b;
  }));
}
// Frame: RAL 9002, RAL 7016 or another standard RAL. Panels: the same plus wood effect.
// Wood-effect panels always come with an RAL 7016 frame.
function setColour(key,id){
  S[key]=id;if(key==='panel'&&id==='wood')S.frame='anthracite';rebuild();
}
function renderSwatches(){
  const t=T(),wood=S.panel==='wood';
  for(const [host,key,out] of [['frame-swatches','frame','frame-name'],['panel-swatches','panel','panel-name']]){
    const locked=key==='frame'&&wood;
    const main=MAIN_COLOURS.filter(c=>key==='panel'||!c.panelOnly).map(c=>{
      const b=document.createElement('button');b.className='swatch'+(S[key]===c.id?' selected':'')+(c.id==='wood'?' wood':'');b.style.setProperty('--c',c.hex);
      b.setAttribute('aria-pressed',String(S[key]===c.id));b.setAttribute('aria-label',`${c[S.lang]} ${c.ral}`);b.title=`${c[S.lang]} · ${c.ral}`;
      b.disabled=locked&&c.id!=='anthracite';
      b.addEventListener('click',()=>setColour(key,c.id));return b;
    });
    const sel=document.createElement('select');sel.className='mini other-ral'+(colour(S[key]).other?' on':'');sel.disabled=locked;sel.setAttribute('aria-label',t.otherColours);
    sel.innerHTML=`<option value="">${t.otherColours} ▾</option>`+RAL_OTHER.map(c=>`<option value="${c.id}"${S[key]===c.id?' selected':''}>${c.ral} · ${c[S.lang]}</option>`).join('');
    sel.addEventListener('change',()=>{if(sel.value)setColour(key,sel.value);});
    const dot=document.createElement('span');dot.className='other-dot';if(colour(S[key]).other)dot.style.background=colour(S[key]).hex;
    $(host).replaceChildren(...main,sel,dot);
    const c=colour(S[key]);$(out).value=c.id==='wood'?c[S.lang]:`${c[S.lang]} (${c.ral})`;
  }
  $('wood-note').hidden=!wood;
}
function renderWalls(){
  const t=T();
  $('wall-tabs').replaceChildren(...WALLS.map(w=>{
    const n=S.items.filter(i=>i.wall===w).length,b=document.createElement('button');
    b.className='wall-tab'+(w===S.wall?' active':'');b.setAttribute('aria-pressed',String(w===S.wall));
    b.textContent=t.walls[w];if(n){const s=document.createElement('b');s.textContent=n;b.append(s);}
    b.addEventListener('click',()=>selectWall(w));return b;
  }));
  document.querySelectorAll('[data-wall]').forEach(b=>b.classList.toggle('active',S.step===OPEN&&b.dataset.wall===S.wall));
}
function renderItems(){
  const t=T(),list=$('item-list'),items=S.items.filter(i=>i.wall===S.wall).sort((p,q)=>p.u-q.u);
  if(!items.length){const li=document.createElement('li');li.className='empty';li.textContent=t.emptyWall;list.replaceChildren(li);return;}
  list.replaceChildren(...items.map(it=>{
    const spec=ITEMS[it.type],li=document.createElement('li');
    li.innerHTML='<span class="it-ico"></span><span class="it-txt"><b></b><small></small></span><span class="it-btns"><button class="icon" data-act="l">‹</button><button class="icon" data-act="r">›</button><button class="icon del" data-act="x">×</button></span>';
    if(it.type==='door'){const h=document.createElement('button');h.className='icon hinge';h.textContent='⇄';h.title=t.hingeFlip;h.setAttribute('aria-label',t.hingeFlip);
      h.addEventListener('click',()=>{it.hinge=it.hinge==='r'?'l':'r';S.openEdited=true;markEdited();rebuild();say(t.hingeFlip);});li.querySelector('.it-btns').prepend(h);}
    li.querySelector('.it-ico').dataset.type=it.type;
    li.querySelector('b').textContent=`${t.names[it.type]} ${spec.code}`;
    li.querySelector('small').textContent=`${Math.round(spec.width*100)} × ${Math.round(spec.height*100)} cm · ${t.at} ${fmt(it.u)} m`+(it.type==='door'?` · ${it.hinge==='r'?t.hingeR:t.hingeL}`:'');
    const [l,r,x]=li.querySelectorAll('button');l.setAttribute('aria-label',t.moveL);r.setAttribute('aria-label',t.moveR);x.setAttribute('aria-label',t.remove);
    l.addEventListener('click',()=>move(it,-1));r.addEventListener('click',()=>move(it,1));
    x.addEventListener('click',()=>{S.items=S.items.filter(i=>i!==it);if(it.type==='ac')S.furn=S.furn.filter(f=>f.pair!==it.id);S.openEdited=true;markEdited();rebuild();});
    return li;
  }));
}
function counts(wall){
  const out={};for(const it of S.items.filter(i=>!wall||i.wall===wall))out[it.type]=(out[it.type]||0)+1;return out;
}
function extrasText(){
  const t=T(),o=S.opts,x=[];
  if(o.shutters)x.push(t.exShutters);if(o.bars)x.push(t.exBars);if(o.pmr)x.push(t.exPmr);if(o.h!==240)x.push(`${t.exHeight} ${o.h} cm`);
  return x.join(', ');
}
function renderExtras(){
  const f=$('extras');if(!f)return;
  f.shutters.checked=S.opts.shutters;f.bars.checked=S.opts.bars;f.pmr.checked=S.opts.pmr;f.h.value=String(S.opts.h);
}
function summaryRows(){
  const t=T(),r=t.rows,f=colour(S.frame),p=colour(S.panel);
  const rows=[[r.delivery,S.delivery?t.delivery[S.delivery]:'—'],[r.model,S.size.ref],[r.size,`${Math.round(S.size.length*100)} × ${Math.round(S.size.depth*100)} × ${Math.round(sz().height*100)} cm`],
    [r.area,`${fmt(S.size.length*S.size.depth,1)} m²`],[r.frame,`${f[S.lang]} (${f.ral})`],[r.panel,p.id==="wood"?p[S.lang]:`${p[S.lang]} (${p.ral})`]];
  for(const w of WALLS){
    const c=counts(w),parts=Object.entries(c).map(([k,n])=>t.count(n,k));
    rows.push([`${t.walls[w]}`,parts.length?parts.join(', '):r.none]);
  }
  rows.push([r.layout,S.plan?`${S.plan}${S.edited?` (${t.edited})`:''}`:(S.furn.length||S.parts.length?r.custom:r.none)]);
  const fc={},wc={};for(const i of S.furn){if(FURN[i.t].elec||i.t==='acin')continue;const m=WET.has(i.t)?wc:fc;m[i.t]=(m[i.t]||0)+1;}
  rows.push([`${r.furniture} (${r.furnTag})`,Object.keys(fc).length?Object.entries(fc).map(([k,n])=>`${n} ${t.fl[k][n>1?1:0]}`).join(', '):r.none]);
  if(Object.keys(wc).length)rows.push([r.sanitary,Object.entries(wc).map(([k,n])=>`${n} ${t.fl[k][n>1?1:0]}`).join(', ')]);
  if(S.parts.length){const dn=S.parts.filter(w=>w.door).length;rows.push([r.walls,`${S.parts.length} ${t.fl.wall[S.parts.length>1?1:0]}${dn?`, ${dn} ${dn>1?t.innerDoors:t.innerDoor}`:''}`]);}
  rows.push([r.extras,extrasText()||r.none]);
  {const ai=S.furn.filter(i=>i.t==='acin').length,ao=S.items.filter(i=>i.type==='ac').length;if(ai||ao)rows.push([r.ac,`${ai} ${t.acIn}, ${ao} ${t.acOut}`]);}
  rows.push([r.electric,`${nEl('socket')} ${t.sockets.toLowerCase()}, ${nEl('light')} ${t.lights}`]);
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
  let first;hideConflict();
  const slot=SLOTTED.has(it.type),list=cands(it.wall,it.type).filter(v=>dir>0?v>it.u+.005:v<it.u-.005).sort((p,q)=>dir*(p-q));
  for(const u of list){
    if(!slot&&Math.abs(u-it.u)<STEP-1e-6)continue;
    if(fits(it.wall,it.type,u,it.id)){
      if(first!==undefined){showConflict({id:it.id,wall:it.wall,type:it.type,u:first,skipU:u});return;}
      it.u=u;S.openEdited=true;markEdited();rebuild();return;}
    // free apart from what is inside: remember it and offer to clear it
    if(first===undefined&&fits(it.wall,it.type,u,it.id,false))first=u;
  }
  if(first!==undefined)showConflict({id:it.id,wall:it.wall,type:it.type,u:first});
}
function addItem(type){
  const u=freeSpot(S.wall,type),t=T();hideConflict();
  if(u===undefined){
    // room on the wall, but something inside is in the way: offer to move it
    const [a,b]=span(S.wall),mid=(a+b)/2,c=[...cands(S.wall,type)];
    c.sort((p,q)=>Math.abs(p-mid)-Math.abs(q-mid));const v=c.find(x=>fits(S.wall,type,x,undefined,false));
    if(v!==undefined){showConflict({wall:S.wall,type,u:v});return;}
    $('add-status').textContent=t.noRoom.replace('{wall}',t.walls[S.wall].toLowerCase());return;}
  $('add-status').textContent='';const ni={id:nextId++,wall:S.wall,type,u};S.items.push(ni);if(type==='ac')pairIndoor(ni);S.openEdited=true;markEdited();rebuild();
}
function selectWall(w,{look=true}={}){
  hideConflict();S.wall=w;$('add-status').textContent='';if(S.step!==OPEN)setStep(OPEN,{look:false});else rebuild();
  if(look)scene?.look(AZ[w],8,{wall:w});
}
function renderDelivery(){
  const t=T();
  document.querySelectorAll('[data-delivery]').forEach(b=>{const on=b.dataset.delivery===S.delivery;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  $('t-pack').hidden=S.delivery!=='flatpack';$('t-pack').setAttribute('aria-pressed',String(S.packed));
  const lab=$('pack-label');lab.hidden=!(S.step===0&&S.delivery)&&!S.packed;
  lab.textContent=S.delivery==='flatpack'&&S.packed?t.packFlat:S.delivery==='monoblock'?t.packMono:'';
  if(!lab.textContent)lab.hidden=true;
  $('step-next').disabled=S.step===0&&!S.delivery;
  document.querySelectorAll('[data-step]').forEach(b=>{if(+b.dataset.step>0)b.disabled=!S.delivery;});
}
function setPacked(on){S.packed=on&&S.delivery==='flatpack';scene?.setPacked(S.packed);renderDelivery();}
function setStep(i,{look=true}={}){
  if(i>0&&!S.delivery){say(T().chooseFirst);i=0;}
  S.step=Math.max(0,Math.min(SUM,i));if(S.step!==OPEN)hideConflict?.();if(S.step!==INT)S.sel=null;
  if(S.step!==0&&S.packed)setPacked(false);
  document.querySelectorAll('[data-panel]').forEach(p=>{p.hidden=+p.dataset.panel!==S.step;});
  document.querySelectorAll('[data-step]').forEach(b=>{const on=+b.dataset.step===S.step;b.classList.toggle('active',on);b.classList.toggle('done',+b.dataset.step<S.step);});
  $('step-prev').hidden=S.step===0;$('step-next').hidden=S.step===SUM;
  // The next button names the next step; the quote button stays secondary until the summary step.
  {const t=T(),names=[...document.querySelectorAll('.step span')].map(e=>e.textContent);$('next-label').textContent=S.step<SUM?`${t.next}: ${names[S.step+1]||''}`:t.next;}
  $('quote-main').classList.toggle('is-final',S.step===SUM);
  rebuild();
  if(look&&scene){if(S.step===OPEN)scene.look(AZ[S.wall],8,{wall:S.wall});else if(S.step===INT)scene.look(0,76,{room:true});else scene.look(35,18);}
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
  const payload={...data,configuration:summaryText(),items:S.items.map(({wall,type,u})=>({wall,type,code:ITEMS[type].code,u})),size:S.size.ref,plan:S.plan,planEdited:S.edited,interior:S.furn.map(({t,x,y,r})=>({t,x,y,r})),partitions:S.parts.map(({a,b,door})=>({a,b,door})),sockets:nEl('socket'),lights:nEl('light'),options:S.opts,lang:S.lang,page:location.href};
  $('form-submit').disabled=true;
  try{
    await fetch(QUOTE_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
    $('form-status').textContent=t.sent;$('form-status').className='status ok';f.reset();
  }catch{$('form-status').textContent=t.sendFail;$('form-status').className='status warn';}
  finally{$('form-submit').disabled=false;}
});
$('quote-close').addEventListener('click',()=>$('quote-dialog').close());

// ---------- Technical sheet (internal team) ----------
// Internal mode: open the configurator once with ?internal=1 (remembered in this browser; ?internal=0 turns it off).
// The team password is checked against its SHA-256 hash; the password itself is not in the code.
// This keeps visitors out of the internal tools; it is not real access control (the site is static and public).
const TEAM_HASH='b7461ee015d8c7268b60d0e01ec60d79a50fdd97a8e065e6b37a5dace5dfda45';
let INTERNAL=false;
async function sha256(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function setInternal(on){INTERNAL=on;$('sheet-open').hidden=!on;$('team-badge').hidden=!on;}
// Team sign-in card (only with ?internal=1). Cancelling simply continues in the normal visitor view.
async function initInternal(){
  const v=new URLSearchParams(location.search).get('internal');
  try{
    localStorage.removeItem('mt-internal');
    if(v==='0')localStorage.removeItem('mt-team');
    if(localStorage.getItem('mt-team')===TEAM_HASH){setInternal(true);return;}
  }catch{}
  setInternal(false);
  if(v==='1'){$('team-login').hidden=false;setTimeout(()=>$('team-pw').focus(),50);}
}
$('team-form').addEventListener('submit',async e=>{
  e.preventDefault();const pw=$('team-pw').value.trim();
  if(pw&&await sha256(pw)===TEAM_HASH){try{localStorage.setItem('mt-team',TEAM_HASH);}catch{}$('team-login').hidden=true;setInternal(true);say(T().teamOk);}
  else{$('team-err').textContent=T().teamBad;$('team-pw').select();}
});
$('team-skip').addEventListener('click',()=>{$('team-login').hidden=true;});
$('team-out').addEventListener('click',()=>{try{localStorage.removeItem('mt-team');}catch{}setInternal(false);closeSheet();});
const pad=n=>String(n).padStart(2,'0');
// Reference: company prefix + YYMM + running number for the month (kept per browser, editable).
function suggestRef(company='uk'){
  const d=new Date(),ym=`${String(d.getFullYear()).slice(2)}${pad(d.getMonth()+1)}`,key=`mt-ref-${company}-${ym}`;
  let n=1;try{n=(+localStorage.getItem(key)||0)+1;}catch{}
  return `${COMPANIES[company].prefix}${ym}${pad(n)}`;
}
function useRef(ref){const m=/^([A-Z]+)(\d{4})(\d+)$/.exec(ref);if(!m)return;try{const key=`mt-ref-${m[1].toLowerCase()}-${m[2]}`;if((+localStorage.getItem(key)||0)<+m[3])localStorage.setItem(key,String(+m[3]));}catch{}}
let views=[];
function captureViews(){
  if(!scene)return [];
  const base={size:sz(),extras:S.opts,frameHex:colour(S.frame).hex,panelHex:colour(S.panel).hex,wood:S.panel==='wood',omegas:S.size.omegas||[],slots:Object.fromEntries(WALLS.map(w=>[w,slotsFor(w)])),items:S.items,selectedWall:null,showDims:false,interior:{items:S.furn,walls:S.parts,sel:null},editRoom:false};
  const out=[{src:scene.capture({...base,cutaway:false},35,18),cap:'Exterior'},{src:scene.capture({...base,cutaway:false},-145,18),cap:'Exterior, rear side'}];
  if(S.furn.length||S.parts.length)out.push({src:scene.capture({...base,cutaway:true},0,76,{room:true}),cap:'Interior layout'});
  rebuild();return out;
}
function renderSheet(){
  const f=$('sheet-form');
  $('sheet-pages').innerHTML=sheetHtml({S:{...S,size:sz()},SIZES,ITEMS,COLOURS,company:'uk',ref:f.ref.value,date:f.date.value,client:f.client.value,project:f.project.value,by:f.by.value,notes:f.notes.value,views,logo:'./assets/module-t-logo.png',slots:Object.fromEntries(WALLS.map(w=>[w,slotsFor(w)]))});
}
function openSheet(){
  const f=$('sheet-form'),d=new Date();
  if(!f.ref.value)f.ref.value=suggestRef('uk');
  f.date.value=`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`;
  try{f.by.value=f.by.value||localStorage.getItem('mt-sheet-by')||'';}catch{}
  syncSheetOpts();views=captureViews();renderSheet();$('sheet').hidden=false;document.body.classList.add('sheet-open');
}
function closeSheet(){$('sheet').hidden=true;document.body.classList.remove('sheet-open');rebuild();}
$('sheet-form').addEventListener('input',e=>{
  const f=$('sheet-form'),n=e.target.name;
  if(['shutters','bars','pmr'].includes(n))S.opts[n]=e.target.checked;
  else if(n==='h')S.opts.h=+e.target.value;else if(['ins','floor'].includes(n))S.opts[n]=e.target.value;
  renderSheet();
});
function syncSheetOpts(){const f=$('sheet-form');for(const k of ['shutters','bars','pmr'])f[k].checked=S.opts[k];for(const k of ['h','ins','floor'])f[k].value=String(S.opts[k]);}
$('sheet-close').addEventListener('click',closeSheet);
$('sheet-print').addEventListener('click',()=>{const f=$('sheet-form');useRef(f.ref.value);try{localStorage.setItem('mt-sheet-by',f.by.value);}catch{}
  const t=document.title;document.title=f.ref.value+'_TECHNICAL_SHEET';window.print();document.title=t;});
$('sheet-open').addEventListener('click',()=>{if(INTERNAL)openSheet();});
$('sheet-open').hidden=true;

// ---------- Wiring ----------
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{S.lang=b.dataset.lang;applyLang();}));
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>setStep(+b.dataset.step)));
document.querySelectorAll('[data-wall]').forEach(b=>b.addEventListener('click',()=>selectWall(b.dataset.wall)));
document.querySelectorAll('[data-delivery]').forEach(b=>b.addEventListener('click',()=>{S.delivery=b.dataset.delivery;rebuild();setPacked(S.delivery==='flatpack');scene?.look(35,S.delivery==='flatpack'?24:18);}));
$('t-pack').addEventListener('click',()=>{if(S.step===OPEN)setStep(1,{look:false});setPacked(!S.packed);scene?.look(35,S.packed?24:18);});
document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>addItem(b.dataset.add)));
$('step-prev').addEventListener('click',()=>setStep(S.step-1));$('step-next').addEventListener('click',()=>setStep(S.step+1));
$('t-dims').addEventListener('click',()=>{S.dims=!S.dims;$('t-dims').setAttribute('aria-pressed',String(S.dims));rebuild();});
$('t-3d').addEventListener('click',()=>scene?.look(35,18));
$('reset').addEventListener('click',()=>{S.delivery=null;setPacked(false);S.size=SIZES[1];S.frame='white';S.panel='white';S.wall='front';resetItems();resetInterior();S.opts={...OPTS0};$('plan-status').textContent='';setStep(0);});
document.querySelectorAll('[data-furn]').forEach(b=>b.addEventListener('click',()=>addFurn(b.dataset.furn)));
$('extras').addEventListener('input',e=>{const n=e.target.name;if(n==='h')S.opts.h=+e.target.value;else if(n in S.opts)S.opts[n]=e.target.checked;rebuild();});
$('conflict-move').addEventListener('click',resolveMove);$('conflict-skip').addEventListener('click',resolveSkip);$('conflict-cancel').addEventListener('click',()=>{hideConflict();rebuild();});
$('dpos-m').addEventListener('click',()=>stepDoor(-10));$('dpos-p').addEventListener('click',()=>stepDoor(10));
$('add-wall').addEventListener('click',addWall);$('undo').addEventListener('click',undo);$('undo-all').addEventListener('click',undoAll);$('len-m').addEventListener('click',()=>stepWall(-10));$('len-p').addEventListener('click',()=>stepWall(10));$('plan-openings').addEventListener('click',usePlanOpenings);$('sel-rot').addEventListener('click',rotateSel);$('sel-del').addEventListener('click',deleteSel);$('sel-door').addEventListener('click',toggleInnerDoor);
// +/- add a socket or light at the nearest free place, or remove the last one added.
for(const [id,t,d] of [['sockets-m','socket',-1],['sockets-p','socket',1],['lights-m','light',-1],['lights-p','light',1]])
  $(id).addEventListener('click',()=>{
    if(d>0){addFurn(t);return;}
    const last=[...S.furn].reverse().find(i=>i.t===t);if(!last)return;S.furn=S.furn.filter(i=>i!==last);if(S.sel===last.id)S.sel=null;markEdited();rebuild();
  });
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&(e.key==='z'||e.key==='Z')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();undo();return;}
  if(S.step!==INT||S.sel==null||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();deleteSel();}else if(e.key==='r'||e.key==='R')rotateSel();else if(e.key==='Escape'){S.sel=null;rebuild();}
});
for(const id of ['quote-top','quote-main'])$(id).addEventListener('click',openQuote);
$('fullscreen').addEventListener('click',async()=>{const c=$('viewer-card');try{if(document.fullscreenElement)await document.exitFullscreen();else await c.requestFullscreen();}catch{c.classList.toggle('expanded');}});
const postHeight=()=>{try{parent.postMessage({type:'mt-viewer-height',height:document.documentElement.scrollHeight},'*');}catch{}};
new ResizeObserver(postHeight).observe(document.body);

// ---------- Start ----------
const q=new URLSearchParams(location.search);let saved=null;try{saved=localStorage.getItem('mt-lang');}catch{}
S.lang=(q.get('lang')||saved)==='tr'?'tr':'en';
const startSize=SIZES.find(s=>s.id===q.get('size'));if(startSize)S.size=startSize;
if(['flatpack','monoblock'].includes(q.get('delivery')))S.delivery=q.get('delivery');
resetItems();resetInterior();
const startPlan=PLANS.find(p=>p.id===q.get('plan'));if(startPlan){S.size=SIZES.find(s=>s.id===startPlan.size);resetInterior();}
try{
  const {ContainerScene}=await import('./scene.js?v=24');
  scene=new ContainerScene($('canvas-host'),$('label-host'));
  scene.onPick=({wall})=>{if(wall&&S.step!==INT)selectWall(wall);};
  scene.onRoomPick=sel=>{S.sel=sel?sel.id:null;rebuild();};
  scene.onRoomMove=(kind,id,dx,dy)=>moveRoom(kind,id,dx,dy);
  scene.onRoomHover=(ud,e)=>{const tip=$('room-tip');if(!ud||ud.kind==='end'){tip.hidden=true;return;}
    const o=findRoom(ud.id);if(!o){tip.hidden=true;return;}const t=T();tip.textContent=o.a?t.f.wall:t.f[o.t]+(FURN[o.t].elec||WET.has(o.t)||o.t==='acin'?'':` · ${t.rows.furnTag}`);
    const r=$('stage').getBoundingClientRect();tip.style.left=`${e.clientX-r.left+14}px`;tip.style.top=`${e.clientY-r.top+14}px`;tip.hidden=false;};
  $('stage').addEventListener('pointerleave',()=>{$('room-tip').hidden=true;});
  scene.canMove=canMove;scene.canResize=canResize;scene.onWallResize=resizeWall;
  applyLang();scene.look(80,30,{instant:true});requestAnimationFrame(()=>scene.look(35,18));
  $('loading').hidden=true;
}catch(err){console.error(err);$('loading').hidden=true;$('gl-error').hidden=false;$('err-detail').textContent=String(err&&err.message||err).slice(0,300);applyLang();}
if(startPlan)applyPlan(startPlan);
setStep(0,{look:false});
initInternal();
HIST.length=0;CUR=START=snap();renderHistory();

// ---------- Test hook (only with ?debug=1): used by the automated rule tests ----------
if(new URLSearchParams(location.search).get('debug')==='1')window.__mt={S,SIZES,ITEMS,PLANS,FURN,WALLS,fits,slotsFor,span,openingBlocked,blockReason,roomAreas,LC,DC,
  applyPlan,chooseEmpty,addItem,move,addFurn,moveRoom,addWall,resizeWall,stepDoor,deleteSel,setColour,rebuild,resetItems,resetInterior,resolveMove,resolveSkip,
  getConflict:()=>conflict,undo,clampItem,blocked,freeItemSpot,setSize:s=>{S.size=s;resetItems();resetInterior();rebuild();},itemRect,wallRect,hits,layer,omegaClash,wallLen};
