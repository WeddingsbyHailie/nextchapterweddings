# The Next Chapter Weddings: step-by-step guide

## Included
Home, Services, and Contact are separate pages. Cream, warm brown, and muted blue styling follows your references. Your supplied mission text is included with light punctuation cleanup. Service packages are editable examples, not confirmed offerings. No copied logos or stock photos are included; the homepage uses a typography panel with support for your own photo.

## Important
This is website code, not an already published site. Add your real contact details, service area, package scope, and prices before launch. The contact form PREPARES AN EMAIL DRAFT. It does not automatically send email, store inquiries, take payments, or reserve dates. Visitors must send the draft from their email app. A copy fallback is included. Direct submission would require a separate form service/backend. No analytics or third-party fonts are included.

GitHub Pages restricts using its hosting to run an online business or a site primarily facilitating commercial transactions. Keep the code on GitHub and publish this business website using Cloudflare Pages instead. Cloudflare static asset requests are free on free and paid plans. Domain registration and domain-based email are separate services. Review current provider terms before launch.

## 1. Preview on Windows
Download the ZIP, right-click it, and choose Extract All. Open the extracted folder and double-click index.html. Do not open the HTML inside the ZIP. Navigate between Home, Services, and Contact.

## 2. Edit your content without AI
Open site-content.js in Notepad or a code editor. Keep quotes, commas, and brackets intact. Save as UTF-8, without adding a .txt extension.
- businessName: business name.
- serviceArea: replace the placeholder with your actual area.
- email: enter your real business email inside the empty quotes. Until then, email sending is disabled.
- phone: optional; leave empty to hide.
- instagram: optional full HTTPS profile link; leave empty to hide.
- hero: heading, description, optional photo path and photo description.
- mission.paragraphs: mission text.
- servicesIntro: replace the sample-package notice with your final introduction.
- packages: names, prices, descriptions, inclusions, and notes.
- contactIntro and footerNote: contact introduction and footer text.

For example, replace `"price": "Pricing coming soon"` with `"price": "Starting at $1,500"`. This is an editing example, NOT a recommended price. Confirm coverage hours, staffing, meetings, travel, rehearsal support, setup/teardown, and exclusions before advertising inclusions. Replace sample package notes with your real details or empty strings.

Most content is centralized, but short navigation labels and some supporting headings are in the HTML files. This is straightforward file editing, not a visual drag-and-drop editor.

## 3. Edit colors
Open styles.css. Change the hexadecimal values in the :root block at the top:
--cream: page background; --paper: panels; --brown: headings/buttons; --blue: mission section; --white: cards/form; --line: borders; --muted: supporting text.

## 4. Add a photo
Create an images folder beside index.html. Add a photo you own or have permission to use, named wedding.jpg. Set hero.photo in site-content.js to `images/wedding.jpg` and set hero.photoAlt to an accurate description. Upload the images folder too. Capitalization must match. If the image cannot load, the typography panel remains.

## 5. Upload to GitHub
1. Sign in and create a repository named next-chapter-weddings.
2. Choose public if you are comfortable sharing the website source. Never include passwords, private contracts, client information, or API secrets.
3. Use Add file > Upload files (an empty repository may show an uploading an existing file link).
4. Upload the EXTRACTED files, not the ZIP. index.html must be at the repository root, not inside an extra folder.
5. Commit to main. README.md can stay as your guide.

## 6. Publish free static hosting with Cloudflare Pages
1. Create/sign in to Cloudflare and choose its free option for this static site.
2. Go to Workers & Pages > Create application > Pages.
3. Choose Import an existing Git repository and connect GitHub.
4. Grant access to only this repository if possible.
5. Select next-chapter-weddings > Begin setup.
6. Production branch: main. Framework preset: None.
7. Build command: `exit 0`.
8. Build output directory: `.` (the repository root containing index.html). Leave root directory at the repository root.
9. Save and deploy. Open the project address shown in the dashboard.
10. Test all three pages on a computer and phone.
Dashboard wording can change; see the official static HTML guide below.

## 7. Connect your purchased domain
1. Purchase your chosen domain; availability has not been checked.
2. Open your Cloudflare Pages project > Custom domains > Set up a domain.
3. Enter your domain and follow the displayed steps.
4. For a root domain, add it to the same Cloudflare account and change registrar nameservers to the EXACT Cloudflare nameservers assigned to your domain. Do not copy someone else's nameservers.
5. Preserve existing DNS records, especially email MX/TXT records, before changing nameservers.
6. For a www subdomain without changing nameservers, add the subdomain in the Pages dashboard FIRST, then add the CNAME at your DNS provider pointing to the exact project hostname Cloudflare supplies.
7. Confirm domain activation and HTTPS. Test your advertised domain and any www variant you configure.
Do not use GitHub Pages DNS records for Cloudflare hosting.

## 8. Make future edits without AI
Open site-content.js in your GitHub repository, click the pencil/Edit button, change text/prices, and commit to main. Cloudflare automatically deploys repository changes. Check deployment success, then refresh the live site. Use Ctrl+F5 if needed. Keep a backup. For safer changes, edit a separate branch, inspect its Cloudflare preview, then merge into main. Restore a previous version through GitHub history if a change breaks the site.

## 9. Before launch
Replace all placeholders and sample disclaimers. Confirm prices and inclusions. Add your real email. Prepare a test inquiry, send it from your email app, and confirm receipt. Test copy fallback, package links, phone layout, and HTTPS. Use only permitted photos. If adding analytics or a form provider, review data handling and provide appropriate privacy information.

## Files
index.html: Home structure.
services.html: Services structure.
contact.html: Contact structure and inquiry fields.
site-content.js: editable content/prices/details.
site.js: rendering and inquiry logic.
styles.css: colors and responsive layout.
404.html: page-not-found screen.
.nojekyll: compatibility file, harmless on Cloudflare.
README.md: this guide.

## Checks performed
Both JavaScript files passed syntax checks. Internal links, content keys, duplicate HTML IDs, and ZIP integrity were checked. Automated browser testing could not run because the environment lacked a browser executable. Visual/mobile and email-app tests are still required. No live deployment, domain purchase, or email delivery was performed.

## Official references
- [GitHub Pages restrictions](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Cloudflare static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
- [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare static asset pricing](https://developers.cloudflare.com/pages/functions/pricing/)
