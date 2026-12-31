# ToolKons — Free Online Tools & Tutorials
Production domain: https://toolkons.web.id
20 browser-based tools, six original practical guides, per-tool instructions and examples, responsive UI, legal pages and SEO. No application backend or database needed.

## Update the existing GitHub repository (Windows or browser)
Extract this ZIP. Upload the entire **dist** folder, build.py, README.md and wrangler.jsonc into the ROOT of the existing toolkons repository, replacing matching files. Keep the directory structure; do not upload the ZIP itself. In GitHub's upload screen, drag the folder from File Explorer instead of using the file picker. Alternatively use GitHub Desktop, commit and push. Do not delete other repository content unless you know it is obsolete.

## Cloudflare Workers production deployment
- Build command: python3 build.py
- Deploy command: npx wrangler deploy
- Root directory: /
- Production branch: main
- SITE_URL: https://toolkons.web.id (optional, already the default)
- CONTACT_EMAIL: set to a real monitored address when available (optional; GitHub issues link by default)
- ADSENSE_ENABLED: 1 (default); set to 0 if you need to disable the AdSense loader while configuring privacy/consent

The build regenerates all HTML and SEO/ads.txt files in dist/ and preserves app.js and style.css. Both publisher code and ads.txt are part of the build template so they survive future deployments. The published output is dist/. Verify the newest deployment is Ready.

## AdSense
Publisher: ca-pub-8045604981433224
ads.txt: https://toolkons.web.id/ads.txt
Expected record: google.com, pub-8045604981433224, DIRECT, f08c47fec0942fa0

The provided Google script is installed in the head of the homepage, guide index, and six tutorial articles. It is intentionally absent from tools, legal pages and the 404 page so tool inputs are not exposed to third-party scripts on those pages and ads do not interfere with interactive controls. No invented ad-slot IDs or manual ad units were added. Before enabling ad serving, configure the necessary consent and privacy messages in AdSense > Privacy & messaging. Use a Google-certified CMP as required for personalized ads in the EEA, UK and Switzerland, and check applicable regional requirements. Set exclusions as necessary and review the real user experience on mobile. If privacy setup is not ready, keep Auto ads off and use ADSENSE_ENABLED=0 if needed; ads.txt stays available for verification. Compare the ads.txt line with your actual AdSense dashboard and check updates.
AdSense verification, approval and revenue are not guaranteed. Keep publishing helpful original content and verify the site in Search Console by DNS or another offered method. Do not click your own ads or use artificial traffic.

## Verify after deployment
- https://toolkons.web.id/
- https://toolkons.web.id/sitemap.xml
- https://toolkons.web.id/robots.txt
- https://toolkons.web.id/ads.txt
- https://toolkons.web.id/privacy/
- Test each tool and check the public site on a phone and desktop. Use Ctrl+0 to restore default browser zoom.

No support email has been invented. Contact currently links to the public GitHub issue tracker; add an actual private support email in CONTACT_EMAIL before accepting private inquiries.
