# Ajay Kumar KR — Portfolio

Clean split architecture organized into `frontend/` and `backend/`, ready for local development and deployment on **Google Cloud Run**.

## Structure

```text
├── frontend/                  # Vite + React + TypeScript + Tailwind CSS UI
│   ├── src/
│   │   ├── assets/            # Profile portrait asset
│   │   ├── components/        # Modular UI sections and modals
│   │   ├── data/portfolio.ts  # Central profile, projects, skills, credentials
│   │   ├── hooks/             # Reusable reveal, scroll, and modal hooks
│   │   └── services/          # Typed API client (POST /api/connect)
│   └── vite.config.ts         # Dev proxy (/api -> http://localhost:8081)
├── backend/                   # Express + TypeScript API service
│   ├── src/
│   │   ├── config/env.ts      # Environment & Cloud Run PORT configuration
│   │   ├── routes/api.ts      # GET /api/health & POST /api/connect
│   │   ├── services/          # Inquiry validation, Cloud Logging & optional webhook
│   │   ├── utils/             # Input validation helpers
│   │   ├── app.ts             # Express app, CORS, static SPA serving, error handler
│   │   └── server.ts          # Graceful HTTP entrypoint (0.0.0.0:8080)
│   └── tsconfig.json
├── Dockerfile                 # Multi-stage Cloud Run image serving frontend + backend
└── package.json               # Root convenience scripts
```

## Run Locally

Open two terminals in the project root:

```powershell
# Terminal 1 — Backend API (http://localhost:8081)
cd c:\Users\ajayk\OneDrive\Desktop\Portpolio\backend
npm run dev

# Terminal 2 — Frontend Dev Server (http://localhost:5173)
cd c:\Users\ajayk\OneDrive\Desktop\Portpolio\frontend
npm run dev
```

Vite automatically proxies `/api/*` requests from `http://localhost:5173` to `http://localhost:8081`.

## Build Both Projects

```powershell
npm run build
```

## Deploy on Google Cloud Run

From the repository root with the Google Cloud CLI (`gcloud`):

```powershell
gcloud run deploy portfolio `
  --source . `
  --region asia-south1 `
  --allow-unauthenticated
```

Optional environment variables on Cloud Run:
- `WEBHOOK_URL`: Forward `POST /api/connect` submissions to Slack, Discord, or Google Apps Script.
- `CORS_ORIGIN`: Comma-separated allowed origins if hosting `frontend/` separately (e.g. Firebase Hosting).
