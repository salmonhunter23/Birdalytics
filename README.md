# Birdalytics — AI-assisted wildlife monitoring

A full-stack, team-built RIT senior capstone (Fall 2025–Spring 2026) designed to help conservation staff review wildlife activity at camera-equipped nest boxes. The web application brings image uploads, observations, AI-assisted species identification, manual validation and reporting together.

**Status:** sanitized portfolio review copy. This is a local demonstration candidate, not a production deployment. The client dataset, credentials, camera photos, device configuration, original branding, archived experiments and model weights are intentionally excluded. Do not publish until the team and any applicable client/university rights holders have approved the code and the intended license and attribution.

## What it demonstrates

- React/Vite dashboard with observation maps, camera detail, validation grid and reporting.
- Express REST API with PostgreSQL/Sequelize models for cameras, observations, images and species predictions.
- Python background worker that polls an event queue, detects image regions using YOLO, classifies crops with a Hugging Face model and stores confidence scores.
- Human review and species correction; CSV, Excel and PDF reporting.
- Containerized development and production configuration; Jest, React Testing Library and Pytest test cases.

## Architecture

```mermaid
flowchart LR
    A[Camera images] --> B[React web application]
    B --> C[Express REST API]
    C <--> D[(PostgreSQL)]
    D --> E[Python event worker]
    E --> F[YOLO detection and Hugging Face classification]
    F --> D
    D --> C
    C --> B
```

## Anthony Garcia's contributions

My work spanned the data-driven React dashboard and API integration, Python inference worker integration, CSV reporting, Docker Compose development and production setup, and frontend/backend/worker tests. The overall application is a team project; this is not a claim of sole authorship. Add team-approved attribution before public release.

## Running a safe local demo

Prerequisites: Docker and Docker Compose. No real customer data or shared credentials are needed.

1. Copy `.env.example` to `.env` (`Copy-Item .env.example .env` on PowerShell; `cp .env.example .env` on Linux/macOS). Set unique, nonempty `DB_PASSWORD` and `JWT_SECRET` (a password manager can generate both). Use a new empty database volume. Leave `SYNC_DB=true` for this initial run only.
2. Start the development stack (without the ML worker):

   ```sh
   docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build
   ```

   Wait for the backend to report that database synchronization succeeded and the API is running. The app is bound to localhost at `http://localhost:5173`; the API is at `http://localhost:8000/api`. Set `SYNC_DB=false` in `.env` before future restarts to avoid automatic schema alteration.
3. Set a fresh demo-only password in your current terminal, then run the initialization script. For example, in Bash:

   ```sh
   read -r -s -p 'New local demo password: ' DEMO_PASSWORD; echo
   export DEMO_PASSWORD
   docker compose -f docker-compose.yml -f docker-compose.dev.yml exec -e DEMO_PASSWORD backend node scripts/create-demo-user.js
   unset DEMO_PASSWORD
   ```

   On Windows PowerShell, use a secure prompt and pass the result as a temporary environment variable:

   ```powershell
   $secure = Read-Host 'New local demo password' -AsSecureString
   $env:DEMO_PASSWORD = [System.Net.NetworkCredential]::new('', $secure).Password
   docker compose -f docker-compose.yml -f docker-compose.dev.yml exec -e DEMO_PASSWORD backend node scripts/create-demo-user.js
   Remove-Item Env:DEMO_PASSWORD
   ```

   Username is `demo`; the password is the one you entered (min. 12 characters). A fictional camera is created. The demo begins without real observations. Use only images you have permission to process. Do not reuse the old capstone credentials.
4. To enable ML processing in development, run:

   ```sh
   docker compose -f docker-compose.yml -f docker-compose.dev.yml --profile ml up -d --build
   ```

   The worker requires internet access on first run to obtain the referenced YOLO and Hugging Face model weights (not redistributed in this repository). Check applicable model/dependency licenses before distribution or use. The demo map uses OpenStreetMap tiles and requires internet access; observe the tile provider's usage terms.
5. For the original production-style local build, stop the development stack first and start:

   ```sh
   docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
   ```

   The frontend is built and served by Express at localhost:8000. The production-style configuration includes the worker; it is still a **local demonstration**, not production-ready hosting. Do not expose it to the internet without a security review.

## Tests in the original project

- `backend/`: `npm test` (Jest/Supertest; API status and box statistics).
- `frontend/website/`: `npm test` (React Testing Library/Jest; camera navigation and empty states).
- `ai-model-test/`: `python -m pytest` (worker behavior, mocked database interactions; install requirements first).

Dependency manifests and lockfiles are retained. This sanitized copy has been statically inspected but not executed, built or deployed. The user should run clean local builds and tests before making it public.

## Review before publication

1. Confirm permission and credit all contributors; establish a consistent, approved repository license. Original package metadata is not a grant of permission to publish the team project.
2. Use approved, anonymized screenshots with sample data only. Do not include original location/observation exports or client logos unless authorized.
3. Review the sanitized snapshot and independently run secret scanning. Do not commit `.env`, credentials, backups, model weights or real test uploads. Rotate any credentials that were ever present in a public commit.
4. Use a **new clean Git history** rather than adding this snapshot on top of a commit that contained private files. Keep the previous repository private and handle any exposed history securely. No original Git history is included in this archive.
