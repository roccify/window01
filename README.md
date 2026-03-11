# CrystalClear Window Cleaning — Website

Built with Astro + Tailwind CSS.

---

## How to Run This Project

### Step 1 — Install dependencies
Open a terminal inside this folder and run:
```
npm install
```

### Step 2 — Start the local preview
```
npm run dev
```
Then open your browser at: `http://localhost:4321`

### Step 3 — Build for production
```
npm run build
```
This creates a `dist/` folder ready to upload or deploy.

---

## Project Structure

```
crystalclear/
├── public/
│   ├── images/         ← All photos go here
│   ├── logo.svg        ← Logo file
│   └── favicon.png     ← Website icon (tab icon)
├── src/
│   ├── components/
│   │   ├── Header.astro         ← Navigation bar
│   │   ├── Footer.astro         ← Footer with form
│   │   └── MobilePhoneBar.astro ← Sticky phone bar on mobile
│   ├── layouts/
│   │   └── MainLayout.astro     ← Main page wrapper (head, header, footer)
│   ├── pages/
│   │   ├── index.astro          ← Home page
│   │   ├── services.astro       ← Services page
│   │   ├── about.astro          ← About page
│   │   ├── contact.astro        ← Contact page
│   │   └── thank-you.astro      ← Thank you page after form submit
│   └── styles/
│       └── global.css           ← All global styles and colors
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## How to Change the Business Name

1. Open `src/layouts/MainLayout.astro`
2. Find `CrystalClear Window Cleaning` and replace it
3. Also update the `<title>` and `<meta description>` on each page in `src/pages/`

---

## How to Change the Phone Number

The phone number appears in several places. Search for `(512) 843-2197` across all files and replace it.

The clickable link uses `tel:+15128432197` — replace this too.

Files to check:
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/components/MobilePhoneBar.astro`
- `src/pages/contact.astro`
- `src/pages/thank-you.astro`

---

## How to Change the Email Address

Search for `info@crystalclearwindowsatx.com` and replace it everywhere.

Also change the FormSubmit address in `src/components/Footer.astro` and `src/pages/contact.astro`:
```
action="https://formsubmit.co/YOUR-EMAIL-HERE"
```

---

## How to Change Text Content

- **Home page text**: Open `src/pages/index.astro`
- **Services descriptions**: Open `src/pages/services.astro` — find the `services` array at the top
- **About text**: Open `src/pages/about.astro`
- **FAQ questions**: Open `src/pages/contact.astro` — find the `faqs` array at the top
- **Testimonials**: Search for `blockquote` in any page file

---

## How to Change Navigation Links

Open `src/components/Header.astro`.

The navigation items are listed clearly near the top of the file.
The services dropdown list is an array called `services` at the very top.

---

## How to Replace Images

All images are stored in: `/public/images/`

To replace an image:
1. Prepare your new photo
2. Rename it to match the existing filename (example: `hero01.jpg`)
3. Copy it into `/public/images/` replacing the old file

**Recommended image sizes:**

| File | Used on | Size |
|------|---------|------|
| hero01.jpg | Home page hero circular image | 1920×1080 |
| service01.jpg | Residential service section | 600×600 |
| service02.jpg | Commercial service section | 600×600 |
| service03.jpg | Hard water stain section | 600×600 |
| service04.jpg | Screen cleaning section | 600×600 |
| service05.jpg | High-rise section | 600×600 |
| service06.jpg | Track & frame section | 600×600 |
| about01.jpg | About page story section (large) | 800×600 |
| about02.jpg | About page wide banner | 800×600 |
| about03.jpg | About page story (small circle) | 800×600 |
| about04.jpg | About page story (medium circle) | 800×600 |

---

## How to Replace the Logo

The logo is located at: `/public/logo.svg`

To replace it:
1. Create your new logo file (SVG recommended, or PNG)
2. Name it `logo.svg` (or `logo.png`)
3. Copy it into `/public/`
4. If you use PNG, open `src/components/Header.astro` and change `logo.svg` to `logo.png`

**Recommended size**: Height 40px, any width. SVG is best because it scales perfectly.

---

## How to Replace the Favicon

The favicon is located at: `/public/favicon.png`

To replace it:
1. Create a square image (recommended: 64×64 or 512×512 pixels)
2. Save it as `favicon.png`
3. Copy it into `/public/` replacing the old file

The favicon is linked in `src/layouts/MainLayout.astro`:
```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

---

## How to Change Colors

All colors are defined in two places:

1. `src/styles/global.css` — CSS variables at the top under `:root {}`
2. `tailwind.config.mjs` — Tailwind color names

Main colors:
- Page background: `#e8eaf0`
- Blob blue (large circles): `#8090d0`
- Blob orange: `#f0b870`
- Blob pink: `#e8a0b0`
- Gold buttons: `#d4a060`
- Lavender buttons: `#c0a8d8`
- Link / accent color: `#7878c8`
- Heading text: `#1a1a2a`
- Body text: `#4a4a5a`
- Footer background: `#e2d8ec`

---

## About Client Customization

When setting up this template for a real client, replace these items:

| What | Where to find it |
|------|-----------------|
| Business name | All page `<title>` tags + Header logo |
| Phone number | Header, Footer, MobilePhoneBar, Contact page |
| Email address | Footer form, Contact page form |
| Street address | Footer, Contact page |
| Business hours | Footer, Contact page |
| Services list | `src/pages/services.astro` (top array) |
| About text | `src/pages/about.astro` |
| Testimonials | `index.astro` and `about.astro` |
| Logo | `/public/logo.svg` |
| Favicon | `/public/favicon.png` |
| All photos | `/public/images/` |
| FormSubmit email | Footer form + Contact form `action=""` |
| Google Maps link | `src/pages/contact.astro` — `mapsUrl` variable |

---

## Deployment Guide

### Step 1 — Upload to GitHub
1. Go to github.com and create a new repository
2. Open a terminal in this project folder
3. Run these commands:
```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 2 — Connect to Vercel
1. Go to vercel.com and sign in (free account)
2. Click "Add New Project"
3. Select your GitHub repository
4. Click "Deploy" — Vercel detects Astro automatically

### Step 3 — Automatic Redeploy
Every time you push changes to GitHub, Vercel automatically redeploys the website.

### Step 4 — Add a Custom Domain
1. In your Vercel project, go to Settings → Domains
2. Add your domain name
3. Follow Vercel's instructions to update your DNS settings

---

## Image Usage Map

| File | Where used | Recommended size |
|------|-----------|-----------------|
| hero01.jpg | Home page hero circular image | 1920×1080 |
| service01.jpg | Residential Window Cleaning section | 600×600 |
| service02.jpg | Commercial Window Cleaning section | 600×600 |
| service03.jpg | Hard Water Stain Removal section | 600×600 |
| service04.jpg | Window Screen Cleaning section | 600×600 |
| service05.jpg | High-Rise Window Cleaning section | 600×600 |
| service06.jpg | Window Track & Frame Cleaning section | 600×600 |
| about01.jpg | About page — large story circle | 800×600 |
| about02.jpg | About page — wide banner image | 800×600 |
| about03.jpg | About page — small story circle | 800×600 |
| about04.jpg | About page — medium story circle | 800×600 |

---

*Template built by [SiteForge](https://www.siteforgeonline.com)*
