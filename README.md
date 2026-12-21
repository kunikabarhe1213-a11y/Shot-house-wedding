# SHOTHOUSE WEDDINGS

Editorial Luxury Wedding Photography & Cinematography full-stack web application converted from the Google Stitch design export.

## Folder Structure

```text
SHOTHOUSE-WEDDINGS/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   ├── videos/
│   │   └── assets/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── data/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   └── package.json
└── README.md
```

## Implemented Pages

1. **Home (`/`)** — 5-slide hero carousel, curated wedding galleries with category filtering & lightbox viewer, cinema & production plinths, featured love chronicles, client testimonials, and atelier concierge CTA.
2. **Wedding Packages (`/packages`)** — Classic (`₹20,000`), Premium (`₹40,000`), Luxury Cinematic (`₹80,000`), Engagement packages (`₹15,000/-`, `₹25,000/-`), Pre-Wedding packages (`₹80,000/-`, `₹1,50,000/-`), delivery promises, and comparison table with direct package carry-over to booking.
3. **Services (`/services`)** — Short Films, Documentaries, Commercial Advertisements, and Feature Films with 9:16 vertical reel lightbox previews and an interactive Order Confirmation Drawer connected to the backend API.
4. **About Us (`/about`)** — Atelier philosophy, editorial collage, 4 wedding reels with 5-star couple feedback, Founders profiles (Pavan Shimpi & Lokesh Bhalerao), and inquiry banner.
5. **Book Your Date (`/book`)** — Sequential reservation form with package pre-fill, validation, SQLite persistence, booking reference generation, and direct Phone/WhatsApp/Instagram/Facebook/Email channels.

## Running Locally

### 1. Backend (Express + SQLite)
```bash
cd backend
npm install
npm run dev
```
Runs at `http://localhost:5000`.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## Google Sheets Booking Sync

Every booking submitted from `/book` or the `/services` Order Drawer is stored in SQLite (`backend/data/shothouse.db`) and automatically forwarded to your Google Sheet when configured in `backend/.env`.

### Option 1 (Recommended, 2-Minute Setup): Google Apps Script Web App
1. Create a Google Sheet (with a tab named `Bookings` or any first sheet).
2. Open **Extensions → Apps Script** and paste the contents of `backend/google-apps-script/Code.gs`.
3. Click **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone**, and copy the Web App URL.
4. Paste it into `backend/.env`:
   ```env
   GOOGLE_APPS_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
5. Restart the backend server.

### Option 2: Google Sheets API v4 (Service Account)
1. Enable the **Google Sheets API** in Google Cloud Console and create a **Service Account** JSON key.
2. Share your target Google Sheet (Editor access) with the Service Account email.
3. Add these values to `backend/.env`:
   ```env
   GOOGLE_SHEET_ID=your_spreadsheet_id_from_url
   GOOGLE_SHEET_TAB=Bookings
   GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```
4. Restart the backend server and check `GET http://localhost:5000/api/bookings/sheets/status`.

