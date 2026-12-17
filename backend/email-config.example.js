/**
 * Google Apps Script: receives website inquiries and emails them to Jawwad Ahmed.
 * Copy this whole file into https://script.google.com (it runs on Google, not on GitHub Pages).
 * No API key or password is needed.
 */
var TO = 'jawwad.ahmedjsak88@gmail.com';

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var required = ['name', 'whatsapp', 'email', 'country', 'category', 'product', 'description', 'reference'];
    for (var i = 0; i < required.length; i++) {
      if (!d[required[i]]) return reply(false);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) || e.postData.contents.length > 8000) return reply(false);

    var cache = CacheService.getScriptCache();
    if (cache.get(d.reference)) return reply(true);                       // same submission repeated
    var count = Number(cache.get('hour') || 0);
    if (count >= 30) return reply(false);                                 // simple spam limit per hour

    var body = Object.keys(d).map(function (k) { return k.toUpperCase() + ': ' + String(d[k]).slice(0, 1500); }).join('\n\n');
    MailApp.sendEmail({ to: TO, replyTo: d.email, subject: 'Website inquiry ' + String(d.reference).slice(0, 30), body: body });

    cache.put(d.reference, '1', 21600);
    cache.put('hour', String(count + 1), 3600);
    return reply(true);
  } catch (err) {
    return reply(false);
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
