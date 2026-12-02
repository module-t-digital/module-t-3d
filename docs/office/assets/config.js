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
    defaults:[['front','door',0.85],['front','window',2.05]]},
  {id:'6000', ref:'OC-A6000', length:6.0, depth:2.4, height:2.6,
    defaults:[['front','window',1.1],['front','door',3.0],['front','window',4.9]]},
  {id:'10000', ref:'OC-A10000', length:10.0, depth:2.4, height:2.6,
    defaults:[['front','window',1.1],['front','door',3.15],['front','window',6.4],['front','window',8.9]]}
];

// Opening and fitting types. bottom = height of the lower edge above the ground.
// D01 and W01 follow the catalogue plans (845 × 1960 mm door, 970 × 1200 mm window); W02 is the small WC window (600 × 400 mm).
export const ITEMS = {
  door:  {code:'D01', width:0.845, height:1.96, bottom:0.22, opening:true},
  window:{code:'W01', width:0.97,  height:1.20, bottom:1.12, opening:true},
  wcwindow:{code:'W02', width:0.60, height:0.40, bottom:1.92, opening:true},
  ac:    {code:'AC',  width:0.80,  height:0.55, bottom:0.55, opening:false}
};

export const COLOURS = [
  {id:'white',      hex:'#e9ecec', ral:'RAL 9002', en:'Grey white', tr:'Gri beyaz'},
  {id:'grey',       hex:'#b4babd', ral:'RAL 7035', en:'Light grey', tr:'Açık gri'},
  {id:'anthracite', hex:'#383e42', ral:'RAL 7016', en:'Anthracite', tr:'Antrasit'}
];
