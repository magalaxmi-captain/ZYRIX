# ALTIUS — Fake Identity & Document Screening

An identity and document screening web application for inspecting Indian documents and certificates, running live camera scans, managing screening records, and reviewing simulated government verification gateway status.

> **Note:** This repository runs fully in the browser as a React + Vite frontend. Screening records are seeded with baseline sample data and persisted locally in `localStorage`. Government gateway statuses and cross-checks are simulated for demonstration.

## Features

- **Verify Document** — Inspect uploaded or preloaded document cases, review screening verdicts, save records to the database, and escalate flagged cases into an investigation docket.
- **Live Camera Scanner** — Capture live document scans using your device camera (`navigator.mediaDevices.getUserMedia`) and automatically record screening results.
- **Records Database (DB)** — Browse, inspect, delete, and reset stored verification records persisted in browser `localStorage`.
- **Gov Gateways** — View DigiLocker and central verification gateway views alongside checkpoint switching and officer session context.
- **Upload & Investigation Modals** — Ingest new document cases and log formal rejection/escalation decisions with officer notes and legal sections.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **UI & Motion:** `lucide-react`, `motion`
- **Fonts:** Plus Jakarta Sans & JetBrains Mono

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** (or **Bun**, as a `bun.lock` file is included)
- A modern browser with camera access enabled if using the **Live Camera Scanner** (note: camera APIs require `localhost` or `https://`).

## Local Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd <your-repo-directory>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` if you plan to connect server-side services or Gemini API integrations:

   ```bash
   cp .env.example .env
   ```

   Available variables in `.env.example`:

   | Variable | Description |
   | --- | --- |
   | `GEMINI_API_KEY` | Optional Gemini API key for future or server-side AI features. Never commit real keys. |
   | `APP_URL` | Hosted application URL for self-referential links or callbacks. |

   *(No API keys are required to run the current frontend locally.)*

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The app runs on `http://localhost:3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` (`--host=0.0.0.0`) |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist/` and `server.js`) |

## Project Structure

```text
.
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                       # Root layout, tabs, modals, and state
    ├── index.css                     # Tailwind CSS entry
    ├── main.tsx                      # React mount point
    ├── components/
    │   ├── DocumentGraphic.tsx       # Rendered document preview graphics
    │   ├── DocumentVerificationView.tsx
    │   ├── GovApiGatewayView.tsx
    │   ├── InvestigationModal.tsx
    │   ├── LiveCameraScanner.tsx
    │   ├── RecordsDatabaseView.tsx
    │   ├── TopNavbar.tsx
    │   └── UploadModal.tsx
    ├── data/
    │   └── mockCases.ts              # Sample cases, checkpoints, officer profile
    ├── types/
    │   └── screening.ts              # TypeScript interfaces
    └── utils/
        └── database.ts               # localStorage record persistence helpers
```

## Pushing to GitHub

If you are exporting directly from AI Studio, use the **GitHub** panel button in the workspace to connect a repository and push your changes.

To push from a local clone instead:

```bash
git init
git add .
git commit -m "Initial commit with setup README"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

Make sure `.env` files remain ignored (already configured in `.gitignore`).
