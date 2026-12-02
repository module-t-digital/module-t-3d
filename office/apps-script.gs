// © 2026 Module-T. All rights reserved. Proprietary — see office/LICENSE.txt.
/**
 * Module-T office container configurator — quote request e-mails.
 *
 * Setup (about 5 minutes):
 * 1. script.google.com → New project → paste this file.
 * 2. Set NOTIFY_TO below to the address that should receive requests.
 * 3. Deploy → New deployment → type "Web app"; Execute as: Me; Who has access: Anyone → Deploy.
 * 4. Copy the web-app URL into QUOTE_ENDPOINT in docs/office/assets/config.js and push.
 */
const NOTIFY_TO = 'CHANGE-ME@example.com';

function doPost(e) {
  const d = JSON.parse(e.postData.contents || '{}');
  const clean = v => String(v || '').slice(0, 2000);
  const subject = 'Office container quote request — ' + clean(d.size) + ' — ' + clean(d.company || d.name);
  const body = [
    'Name: ' + clean(d.name),
    'Company: ' + clean(d.company),
    'Email: ' + clean(d.email),
    'Phone: ' + clean(d.phone),
    'Site / postcode: ' + clean(d.site),
    '',
    'Message:', clean(d.message),
    '',
    clean(d.configuration),
    '',
    'Page: ' + clean(d.page)
  ].join('\n');
  MailApp.sendEmail({to: NOTIFY_TO, replyTo: clean(d.email), subject: subject, body: body});
  return ContentService.createTextOutput('ok');
}
