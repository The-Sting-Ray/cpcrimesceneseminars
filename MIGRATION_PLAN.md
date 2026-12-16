# Migration plan: cpcrimesceneseminars.com → GitHub Pages

## What's on the current site

| Page | Path | Content |
|---|---|---|
| Home | `/` | Hero (crime-scene tape banner), mission, contact box, 5 course-area cards with photos, "See list of classes" button |
| Courses | `/courses` | Course list, printable PDF class list, "Practical Application" photo gallery (24 images) |
| Our Team | `/bios` | 9 instructor bios with headshots |
| Contact | `/contact` | Intro text, contact info, Squarespace form (Organization, Email, Subject, Message) |

Issues found on the live site, fixed in the rebuild:
- The home page's **"See list of classes"** button links to `/classes`, which returns **404**. The rebuild points it to `/courses`.
- The fonts (Futura PT, Calluna, Freight Sans) are Adobe Typekit fonts licensed through Squarespace and can't be used after you leave. The rebuild uses free Google Fonts that look close: Jost and Crimson Pro.
- Squarespace runs the contact form. A static site needs a form service instead (see step 3).

## Phase 1: Rebuild and test locally (started)
1. Download every image and the class-list PDF from the Squarespace CDN into `assets/`.
2. Rebuild the pages as plain HTML and CSS, with no build step: `index.html`, `courses/index.html`, `bios/index.html`, `contact/index.html`. This keeps the old URLs (`/courses`, `/bios`, `/contact`) working, so existing links and search results don't break.
3. Contact form: point it at **Formspree** (free tier, about 50 submissions a month) or a similar service such as Web3Forms or Basin. Create a Formspree form tied to the business email and paste its ID into `contact/index.html`. Until then, the form falls back to opening the visitor's email app.
4. Preview locally with `python -m http.server` and compare the pages side by side with the live site.

## Phase 2: Put it on GitHub
1. Create a repo, for example `cpcrimesceneseminars` (public; a private repo needs a paid plan for Pages).
2. Commit and push the site to the `main` branch.
3. Go to **Settings → Pages → Source: Deploy from a branch → `main` / root**.
4. Confirm the site works at `https://<user>.github.io/cpcrimesceneseminars/`. Pages use root-relative links, so they show correctly only once the custom domain is set or when served from the root. Check paths on the custom domain.

## Phase 3: Move the domain (no downtime if done in this order)
First, find out where the domain is **registered**. Squarespace Domains took over Google Domains, so it's probably Squarespace.

**Option A: keep the domain registered at Squarespace and change only the DNS** (simplest, recommended to start)
1. In GitHub, go to **Settings → Pages → Custom domain** and enter `www.cpcrimesceneseminars.com`. This adds a `CNAME` file to the repo.
2. *(Recommended)* Verify the domain under GitHub **Settings (account) → Pages → Verified domains**. This adds a TXT record and prevents takeover.
3. In **Squarespace → Domains → cpcrimesceneseminars.com → DNS settings**:
   - Delete the Squarespace Defaults preset records that point to Squarespace.
   - Add **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - *(Optional)* Add **AAAA** records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Add a **CNAME** record: `www` → `<github-username>.github.io`
   - **Keep any MX, TXT or SPF records** for email. The site's email is Gmail, so there may be none, but check before deleting anything.
4. Wait for DNS to update (minutes to a few hours). Check with `nslookup www.cpcrimesceneseminars.com`.
5. In GitHub Pages, once the certificate is issued, tick **Enforce HTTPS**.

**Option B: move the registration away from Squarespace** (lets you cancel Squarespace completely)
1. In Squarespace Domains, unlock the domain and get the **transfer authorization code**.
2. Start the transfer at a registrar such as Cloudflare Registrar, Porkbun or Namecheap. This costs about one year of renewal and takes 5–7 days.
3. Before the transfer finishes, recreate the DNS records from Option A at the new registrar so nothing goes down.
4. Note: you can't transfer a domain within 60 days of registering it or of a previous transfer.

## Phase 4: Cut over and clean up
1. Wait until the GitHub site is live on the domain with HTTPS. Then check every page, image, PDF link and a test form submission.
2. **Before cancelling Squarespace**, export anything you want to keep: past form submissions (Squarespace → Contacts / Form storage) and any analytics.
3. Cancel the Squarespace **website** subscription. If the domain stays there (Option A), keep the **domain** renewal running, or the domain will expire.
4. *(Optional)* Submit the new site to Google Search Console. Because the URLs are unchanged, SEO shouldn't be affected.

## Rough cost after migration
- GitHub Pages: free
- Domain: about $12–20 a year (wherever it's registered)
- Form service: free tier
