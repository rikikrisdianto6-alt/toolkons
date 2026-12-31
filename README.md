# ToolNest – static tools and tutorials
20 browser-only tools, six original tutorials, per-tool instructions, example and limitations, accessible responsive layouts, legal pages, sitemap and robots.txt. No application backend, dependencies or database required.

## Deploy via GitHub and Cloudflare Pages
1. Create a GitHub repository and commit this project's files. Use GitHub's web interface or Git CLI.
2. Before deployment, replace the temporary public origin with your domain and configure a real support address: 
   `SITE_URL=https://your-domain.com CONTACT_EMAIL=support@your-domain.com python3 build.py`
   Commit the regenerated dist/ folder. The site is built to run at the domain root, not a GitHub project subpath.
3. In Cloudflare Pages, connect the GitHub repository. Use framework preset None, leave build command blank, and set output directory to dist. Or use build command `python3 build.py` and set SITE_URL and CONTACT_EMAIL as environment variables.
4. Add your custom domain in Pages, complete DNS verification, enable HTTPS, and confirm the canonical URLs and sitemap use your chosen domain.
5. Submit sitemap.xml in Google Search Console. Test all tools and links on your final domain.

## Google AdSense preparation
No ad scripts or fictitious publisher ID are included. Before applying, replace contact placeholders, review the legal policies, revise the editorial guides to match your actual site and ownership, and check all tools and mobile rendering. AdSense approval is not guaranteed.
After acquiring a real publisher ID, add Google's account-specific verification script to the head template in build.py as instructed in AdSense, regenerate, and verify ownership. Add the exact ads.txt record supplied by Google to the build template, not a dummy publisher ID. Implement a Google-certified CMP when required for the visitor's region, update the privacy policy to explain advertising cookies and data use, and confirm all consent requirements before enabling ads.
Keep ads away from tool controls, downloads and results. Start with ad placements on content-rich guides; do not display ads on empty/error screens. Check the AdSense policies and any hosting terms for your specific account.
## Limits
Image input: JPEG, PNG, WebP; 30 MB file size, 20 MP processed output; resize max 4096 px. Image codecs and clipboard require a compatible browser. Output is not guaranteed to be smaller. No PDF tools in this release.
