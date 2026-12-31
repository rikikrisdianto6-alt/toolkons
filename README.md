# ToolKons v3 — Free Online Tools & Articles
Official domain: https://toolkons.web.id
50 functional browser tools in ten categories, 50 practical English articles, 107 indexable content pages. Responsive static HTML, CSS and JavaScript with offline build-generation Python; no application server or database.

## Update existing GitHub repository (recommended)
Extract this archive. Keep the existing toolkons repository and Cloudflare project. 
### Option A: GitHub Desktop (complete source)
Clone or open your repository, copy/replace all files from this ZIP including dist/, commit to main and Push origin. There are over 100 content files, so GitHub Desktop avoids the web uploader's file-count limits.
### Option B: GitHub web (small update)
Upload the ROOT files build.py, extra_tools.py, articles.tsv, article_deep_dive.json, README.md, wrangler.jsonc and smoke-test.cjs. Next open your existing dist folder in GitHub and upload the two replacement assets dist/app.js and dist/style.css INTO that folder. You do not need to upload every new HTML file: the Cloudflare build regenerates all 107 pages and metadata. Intermediate deployment attempts may occur; check the final commit after all files are uploaded.
Never upload the ZIP itself. Do not remove dist/app.js or dist/style.css.

## Cloudflare Workers settings
- Build: python3 build.py
- Deploy: npx wrangler deploy
- Root: /
- Branch: main
- SITE_URL: https://toolkons.web.id (already the default)
- CONTACT_EMAIL: set to a real monitored email when available. The contact page currently points to public GitHub Issues; don't use public issues for private requests.
- ADSENSE_ENABLED: 1 (default); 0 disables the AdSense script without removing ads.txt.
No new environment variables or hosting changes are necessary.
Run `python3 build.py` from the repository root; it reads extra_tools.py, articles.tsv and article_deep_dive.json and automatically generates all HTML/SEO/ads.txt in dist/. Existing slugs remain valid.

## AdSense
Publisher: ca-pub-8045604981433224
Expected ads.txt: google.com, pub-8045604981433224, DIRECT, f08c47fec0942fa0
Public URL https://toolkons.web.id/ads.txt must return the record as plain text. The Google tag is on the home and article pages, not interactive tools, legal pages or error screens. No manually created ad slots. Configure certified consent controls and Privacy & messaging where required before enabling serving. Keep ads away from navigation and tool controls. AdSense approval is not guaranteed. Do not edit a correct ads.txt repeatedly while waiting for Google to crawl it.

## Tool limits
PDF converters: image to single-page PDF (no OCR) and plain ASCII text to paginated PDF. Existing PDF merging, extraction, PDF-to-image and compression are not provided.
Image tools accept JPEG, PNG and WebP up to 30 MB; processed images limited to 20 megapixels. Output formats depend on the browser. Keep originals. Browser cryptography requires secure context. Do not paste secrets into casual demos.
Articles use focused, topic-specific examples; they are concise rather than padded to an arbitrary word count. Review and expand with your own experience before requesting AdSense review.

## Verification
`python3 build.py` regenerates the site. `node --check dist/app.js` validates syntax. `node smoke-test.cjs` runs all 50 logic branches against fixtures with mock DOM and mock Canvas. Real browser codec/file tests are still required on deployment.
Open https://toolkons.web.id/, /guides/, /ads.txt, /robots.txt, /sitemap.xml and check actual image and PDF downloads on desktop and mobile. Use Ctrl+0 for Chrome's normal zoom.
