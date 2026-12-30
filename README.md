# Honolulu Urgent Care — Site 3: Waikiki Visitor Care

Static HTML SEO support site (not WordPress). Upload the contents of this folder / ZIP to cloud static hosting.

## Publish on GitHub Pages
1. Create a GitHub repository and upload all files in this folder (contents at the repository root, including `.nojekyll`).
2. In the repository, go to Settings → Pages.
3. Under "Build and deployment", choose "Deploy from a branch", select the `main` branch and `/ (root)`, then save.
4. Wait for the Pages URL to appear, then open it and check the home page, services dropdown, contact map and mobile menu.

## Publish on other cloud/static hosting
Upload the ZIP contents (not the ZIP itself, unless your host extracts ZIPs) to the web root / public folder of any static host (for example Netlify, Cloudflare Pages, Vercel static, or a cPanel `public_html` folder). Keep `index.html` at the root and preserve the `assets/` folder.

## Before going live: replace the placeholder domain
Replace every occurrence of `YOUR-DOMAIN.example` with the real published domain (no trailing slash needed beyond what is already written). It appears in canonical tags, Open Graph URLs, MedicalClinic JSON-LD schema, `sitemap.xml` and `robots.txt`. Then submit `sitemap.xml` in Google Search Console.

## Hours note
This site states clinic hours as Monday–Friday, 9:00 AM–6:00 PM only, per confirmed information. Do not add other days or hours unless the clinic confirms a change.

## Clinic details used
Honolulu Urgent Care Clinic, Ala Moana Medical Building, 1441 Kapiolani Blvd Suite 713, Honolulu, HI 96814 · Phone (808) 470-5555 · Fax (808) 260-4147 · Email Hello@honoluluurgentcare.com
