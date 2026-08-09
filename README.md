# Thesis Guideline Administration

An administration-first system for the **Dự án phần mềm định dạng luận văn, Khoa Mắt, Trường Đại học Y Hà Nội**. It gives university administrators a governed way to upload, version, review, publish, and audit the formatting guidelines that will later drive thesis-compliance rules.

The UI follows the selected **Editorial Guideline Library** direction: a document-first cream paper surface, institutional navy navigation, burgundy actions, serif editorial headings, and compact governance metadata.

## Included functionality

- Angular 21 standalone application with responsive dashboard, guideline library, guided upload, record detail, review queue, rule-profile placeholder, audit history, and settings screens.
- FastAPI service with OpenAPI documentation, SQLite for local use, and PostgreSQL-compatible SQLAlchemy models.
- PDF and DOCX allowlisting plus file-signature/package validation.
- 20 MB streaming upload limit, SHA-256 checksum, UUID storage names, and path traversal protection.
- Immutable source versions and separate guideline metadata.
- Controlled workflow: Draft → In review → Published / Needs changes → Archived.
- Separation-of-duties check preventing the uploader from approving their own version.
- Download endpoint, dashboard summary, searching/filtering, and append-only audit events.
- Demonstration data fallback when the Angular UI cannot reach the API.
- Docker Compose deployment for the Angular frontend and FastAPI backend.

## Project structure

```text
frontend/              Angular application, workspace config, and container definition
backend/app/           FastAPI service and SQLAlchemy models
backend/tests/         API contract and upload-security tests
app/                   Thin Vinext host shell used by the private Sites preview
docker-compose.yml     Local/institutional container deployment
```

## Run with Docker

Prerequisites: Docker Engine with Compose v2.

```bash
docker compose up --build
```

- Administration UI: `http://localhost:8080/admin/`
- API: `http://localhost:8000/api/v1/health`
- OpenAPI: `http://localhost:8000/docs`

The default Compose profile persists SQLite and uploaded files in the `guideline_data` volume. For production, set `DATABASE_URL` to PostgreSQL, mount encrypted document storage, terminate HTTPS at the university reverse proxy, and integrate university identity/roles before allowing write access.

## Run for development

### FastAPI

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements-dev.txt
PYTHONPATH=. .venv/bin/uvicorn app.main:app --reload
```

### Angular

From the frontend directory:

```bash
cd frontend
npm ci
npm start
```

Angular runs at `http://localhost:4200` and proxies `/api` to FastAPI at port 8000.

## Verification

```bash
cd frontend
npm run build
cd backend
PYTHONPATH=. .venv/bin/python -m pytest -q
.venv/bin/ruff check app tests
```

The API tests cover health, PDF ingestion/list/download, valid DOCX ingestion, spoofed-PDF rejection, the review/publication lifecycle, audit recording, and invalid status transitions.

## Production checklist

- Replace local SQLite with PostgreSQL.
- Put originals and new versions in encrypted object or file storage with backup and retention policies.
- Add OIDC/SAML authentication and enforce Administrator, Uploader, Reviewer, and Auditor roles in the API.
- Add ClamAV or the university malware-scanning service before final storage.
- Configure HTTPS, request-rate limits, centralized logs, monitoring, and database backups.
- Preserve uploaded originals; never modify a source document in place.
- Have the university confirm accepted file types, size/retention limits, authoritative owners, and reviewer separation policy.

## Scope note

This first module governs **formatting-guideline data entry**. It does not yet extract executable rules or process student theses. The data model and version workflow are designed so those modules can be added without replacing the source-governance layer.
