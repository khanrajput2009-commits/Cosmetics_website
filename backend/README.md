# Automatic inquiry email (about 5 minutes)

GitHub Pages cannot send email, so this small script runs on Google's servers.
Until it is set up, visitors can still send inquiries by WhatsApp or email.

1. Sign in to Google with the account that should send the mail and open https://script.google.com
2. New project. Delete the sample code and paste all of `email-config.example.js`.
3. Deploy > New deployment > type "Web app".
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorise it, then copy the Web app URL (ends in `/exec`).
5. Open `assets/js/config.js` and paste it: `inquiryEndpoint: 'https://script.google.com/macros/s/.../exec',`
6. Upload the changed `config.js`, then send a test inquiry from the live site and check the inbox (and spam).

A "Submit inquiry" button then appears. It reports success only when the script confirms it.
Gmail accounts have a daily sending limit. After editing the script, deploy a new version.
