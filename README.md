# SHOTHOUSE WEDDINGS

Editorial Luxury Wedding Photography & Cinematography web application built with React, Vite, and Tailwind CSS.

## Folder Structure

```text
shot_house_wedding/
├── public/
│   └── images/          (hero-1..5, gallery-1..2, logo.png)
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Implemented Pages

1. **Home (`/`)** — 5-slide horizontal hero carousel, curated wedding galleries with category filtering & lightbox viewer, cinema & production plinths, featured love chronicles, client testimonials, and atelier concierge CTA.
2. **Wedding Packages (`/packages`)** — Classic (`₹20,000`), Premium (`₹40,000`), Luxury Cinematic (`₹80,000`), Engagement packages (`₹15,000/-`, `₹25,000/-`), Pre-Wedding packages (`₹80,000/-`, `₹1,50,000/-`), delivery promises, and comparison table with direct package carry-over to booking.
3. **Services (`/services`)** — Short Films, Documentaries, Commercial Advertisements, and Feature Films with 9:16 vertical reel lightbox previews and an interactive Order Confirmation Drawer.
4. **About Us (`/about`)** — Atelier philosophy, editorial collage, 4 wedding reels with 5-star couple feedback, Founders profiles (Pavan Shimpi & Lokesh Bhalerao), and inquiry banner.
5. **Book Your Date (`/book`)** — Sequential reservation form with package pre-fill, validation, reference code generation, local persistence, optional Google Sheets Apps Script webhook sync, and direct Phone/WhatsApp/Instagram/Facebook/Email channels.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Deploying on Vercel

This repository is structured at the root for zero-config Vercel deployment (`vercel.json` handles Vite build output and React Router SPA rewrites):

1. Push the repository to GitHub.
2. In Vercel, click **Add New → Project** and import your GitHub repository (`Shot-house-wedding`).
3. Keep the default **Root Directory** (`./`) and **Vite** framework preset (`npm run build` → `dist`).
4. *(Optional)* Under **Environment Variables**, add `VITE_GOOGLE_APPS_SCRIPT_WEBHOOK_URL` if using direct Google Sheets booking sync.
5. Click **Deploy**.
