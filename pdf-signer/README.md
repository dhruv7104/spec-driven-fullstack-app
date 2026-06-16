# BoloSign – PDF Signer

A browser-based PDF signing tool built with **Next.js 16**, **pdf-lib**, and **react-signature-canvas**.

Upload any PDF, place draggable field overlays on top of it, draw or paste content, then download the signed PDF — all processed server-side so signatures are embedded directly in the document.

---

## Features

- 📝 **Signature field** — draw a freehand signature on a canvas and embed it in the PDF
- ✏️ **Text field** — type any text and position it anywhere on the page
- 📅 **Date field** — stamp a date (YYYY-MM-DD) validated on input
- 🖼️ **Image field** — upload a PNG/JPEG and embed it as an image overlay
- 🔘 **Radio button** — place a radio indicator that can be toggled checked
- 🔒 **SHA-256 audit trail** — original and signed file hashes displayed after signing and optionally stored in MongoDB
- 🗑️ **Delete boxes** — remove any field overlay with the × button

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `MONGODB_URI` | *(Optional)* MongoDB connection string for audit log storage |

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Use

1. **Upload a PDF** using the file input.
2. Click a **field button** (Signature, Text, Image, Date, Radio) to add a draggable box onto the PDF preview.
3. **Drag** the box to position it. Resize by adjusting percentages (future feature).
4. **Double-click** a box to fill it:
   - *Signature*: opens a drawing popup
   - *Text / Date*: shows a prompt
   - *Image*: opens a file picker
   - *Radio*: toggles checked/unchecked
5. Click **Download Signed PDF** — the file is processed server-side and downloaded automatically.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| PDF processing | pdf-lib |
| Signature drawing | react-signature-canvas |
| Database (optional) | MongoDB via Mongoose |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |

---

## Project Structure

```
├── app/
│   ├── api/sign-pdf/route.ts   # Server-side PDF signing endpoint
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Home page (renders PdfViewer)
├── components/
│   ├── PdfViewer.tsx           # Main UI: upload, field placement, download
│   └── SignaturePopup.tsx      # Signature drawing modal
├── public/                     # Static assets
└── .env.example                # Environment variable template
```

---

## Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Set `MONGODB_URI` in your Vercel project environment variables if you want audit logging.