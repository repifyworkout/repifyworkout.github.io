# Repify Website

Official static landing page and policy site for **Repify** (`com.repify.workout`), ready for **GitHub Pages** hosting.

## Contents
- `index.html` — App overview, Google Play download CTA & QR code, interactive 3D exercise demos, all 16 workout plans (filterable), 6 meal guides, live BMI / Calorie & Macro / 1RM calculators, screenshot gallery with lightbox, and FAQ.
- `privacy-policy.html` — Google Play–ready Privacy Policy with AdMob/Firebase disclosures and Account Deletion instructions.
- `terms-and-conditions.html` — Terms & Conditions and medical disclaimer.
- `app-ads.txt`, `robots.txt`, `sitemap.xml`, `.nojekyll` — Publishing, ads verification, and crawler files.
- `assets/` — Optimized WebP images, Play Store screenshots, muscle anatomy diagrams, QR code, and muted looping exercise videos.
- `css/style.css` — Responsive obsidian-slate & cobalt blue design system.
- `js/main.js` — Zero-dependency interactive script (screen dock, exercise switcher, plan filters, calculators, lightbox, QR modal, FAQ, mobile drawer).

## Deploy on GitHub Pages
1. Create a public GitHub repository (for example `RepifyWebsite` or `<username>.github.io`).
2. Push the contents of this folder to the `main` branch.
3. Open **Settings → Pages → Build and deployment**.
4. Choose **Deploy from a branch**, select **`main`** and **`/(root)`**, and click **Save**.
5. Once live, your URLs will be:
   - Landing page: `https://<username>.github.io/<repo>/`
   - Privacy Policy: `https://<username>.github.io/<repo>/privacy-policy.html`
   - Terms & Conditions: `https://<username>.github.io/<repo>/terms-and-conditions.html`

> Note: `app-ads.txt` is currently empty—add your Repify AdMob publisher line before publishing if you run ads.
