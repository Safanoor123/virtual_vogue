# VIRTUAL VOGUE website
Static site, no build step.

## Before you go live
Open `config.js` and set `whatsapp` (required), `usdRate`, `email` and social links.

## Deploy on Vercel
1. Unzip, then upload the files to a new GitHub repository (index.html at the top level).
2. On vercel.com choose Add New > Project, import the repository.
3. Framework preset: Other. Leave build command empty. Deploy.
Or, with Node installed, run `npx vercel` inside the folder.

## Files
index.html, styles.css, script.js, config.js, favicon.svg, vercel.json, assets/

## Notes
- Images in `assets/` were cut from your reference design. Replace them with higher-resolution files (same names) for a sharper site.
- Client reference images are previewed in the browser only. Clients attach them in WhatsApp.
- Package rates apply to 5 or more UGC, advertisement or impression videos of one length.
