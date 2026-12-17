# Jawwad Ahmed – Formulation Consultancy Website

Static website (HTML, CSS, vanilla JavaScript). No build step, no dependencies to install.

## Publish on GitHub Pages
1. Create a repository named `jawwad-ahmed-website`.
2. "Add file" > "Upload files", then drag **the contents of this folder** (not the folder itself), so `index.html` is at the top level. Commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/jawwad-ahmed-website/`.

Hidden files (`.gitignore`, `.nojekyll`) may not be selected by drag and drop; the site works without them.

## Before going live
- **Replace `YOUR-USERNAME`** in all `.html` files, `sitemap.xml` and `robots.txt` with your GitHub username (canonical and sharing links).
- **Automatic email:** follow `backend/README.md`.
- **Testimonials:** the four cards are labelled placeholders. Replace with real feedback only (`index.html`).

## Editing
| What | Where |
|---|---|
| Products, descriptions, photos, services | `assets/js/products.js` |
| WhatsApp, email, endpoints | `assets/js/config.js` (also update the links in the HTML) |
| Colours | top of `assets/css/style.css` |
| Chat answers | `assets/js/chatbot.js` |

Products showing "Photo coming soon": add a square `.webp` to the matching folder in `assets/images/products/`
and set its file name in `products.js`.

`robots.txt` is only read by search engines at a domain root; on a project URL, submit `sitemap.xml` in Google Search Console.

Fonts: Manrope and Cormorant Garamond, SIL Open Font License.

## Logo and contact links
- Logo files: `assets/images/logo/` (header emblem, favicon and full lockup).
- Email buttons: "Open Gmail" opens a Gmail compose window addressed to jawwad.ahmedjsak88@gmail.com; "Mail app" uses the device's mail program. The visitor still presses Send.
- LinkedIn and WhatsApp numbers are set in `assets/js/config.js` and the page footers.
