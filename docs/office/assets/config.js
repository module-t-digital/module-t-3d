// © 2026 Module-T. All rights reserved. Proprietary software — see docs/office/LICENSE.txt.
// No copying, modification or redistribution without written permission from Module-T.
// Office container configurator: product data.
// Edit this file to add sizes, colours or opening types. Lengths are in metres.

// Optional: Google Apps Script web-app URL that e-mails quote requests (see office/apps-script.gs).
// Leave empty to send visitors to the contact page with their configuration copied.
export const QUOTE_ENDPOINT = '';
export const CONTACT_URL = 'https://module-t.co.uk/contact/';

// Standard sizes. External height 2.60 m for every cabin larger than 240 × 240 cm.
// `defaults` are the openings each size starts with (wall, type, centre position from the wall's left end).
export const SIZES = [
  {id:'3000', ref:'OC-A3000', length:3.0, depth:2.4, height:2.6,
    defaults:[['front','door',0.85],['front','window',2.05]],
    omegas:[]},
  {id:'6000', ref:'OC-A6000', length:6.0, depth:2.4, height:2.6,
    defaults:[['front','window',0.74],['front','door',3.0],['front','window',5.26]],
    omegas:[1.35,4.65],
    // Panel slots (centres, m) on the long walls, from the factory drawing: 1000 mm panels between the omegas.
    slots:[0.85,1.99,2.99,3.99,5.13]},
  {id:'10000', ref:'OC-A10000', length:10.0, depth:2.4, height:2.6,
    defaults:[['front','window',1.1],['front','door',3.15],['front','window',6.4],['front','window',8.9]],
    omegas:[2.15,5.0,7.85]}
];

// Opening and fitting types. bottom = height of the lower edge above the ground.
// D01 and W01 follow the catalogue plans (845 × 1960 mm door, 970 × 1200 mm window); W02 is the small WC window (600 × 400 mm).
export const ITEMS = {
  door:  {code:'D01', width:0.845, height:1.96, bottom:0.22, opening:true},
  window:{code:'W01', width:0.97,  height:1.20, bottom:1.12, opening:true},
  wcwindow:{code:'W02', width:0.60, height:0.40, bottom:1.92, opening:true},
  ac:    {code:'AC',  width:0.80,  height:0.55, bottom:0.55, opening:false}
};

// Main colours (swatches). wood = wood-effect panels; the frame is then always RAL 7016.
export const COLOURS = [
  {id:'white',      hex:'#e9ecec', ral:'RAL 9002', en:'Grey white', tr:'Gri beyaz'},
  {id:'anthracite', hex:'#383e42', ral:'RAL 7016', en:'Anthracite', tr:'Antrasit'},
  {id:'wood',       hex:'#b8642e', ral:'Wood effect', en:'Wood effect', tr:'Ahşap görünümlü', panelOnly:true}
];
// "Other colours": standard RAL shades offered in a drop-down (screen colours are approximate).
export const RAL_OTHER = [
  ['1013','#e3d9c6','Oyster white','İstiridye beyazı'],['1015','#e6d2b5','Light ivory','Açık fildişi'],['1021','#eec900','Rape yellow','Kolza sarısı'],
  ['3000','#a72920','Flame red','Alev kırmızısı'],['3020','#c1121c','Traffic red','Trafik kırmızısı'],['5010','#13447c','Gentian blue','Centiyan mavisi'],
  ['5015','#2874b2','Sky blue','Gök mavisi'],['6005','#0f4336','Moss green','Yosun yeşili'],['6011','#587246','Reseda green','Reseda yeşili'],
  ['7001','#8c969d','Silver grey','Gümüş gri'],['7015','#51565c','Slate grey','Arduvaz gri'],['7035','#cbd0cc','Light grey','Açık gri'],
  ['7037','#7a7b7a','Dusty grey','Toz gri'],['7040','#9da3a6','Window grey','Pencere gri'],['8014','#4a3526','Sepia brown','Sepya kahve'],
  ['8017','#44322d','Chocolate brown','Çikolata kahve'],['9005','#0e0e10','Jet black','Siyah'],['9006','#a1a1a0','White aluminium','Beyaz alüminyum'],
  ['9010','#f1ede1','Pure white','Saf beyaz']
].map(([code,hex,en,tr])=>({id:'ral'+code,hex,ral:'RAL '+code,en,tr,other:true}));
