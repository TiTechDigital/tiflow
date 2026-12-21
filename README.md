# Tiflow — by TiTech Digital (Novara, Italy)

Self-healing web automation for Italian SMEs and accounting firms collecting credit notes, rebates, deductions, and CSV/PDF reports from API-free GDO retail supplier portals.

> **Regulatory scope:** Explicitly **excludes** bank integrations (EU PSD2 licence required) and Italy's **SdI** e-invoicing system. Production hosting must be located in the **EU** (e.g. Milan / Frankfurt) for GDPR compliance.

---

## Monorepo Structure

```text
tiflow/
├── packages/
│   └── shared/          # Zod schemas, AES-256-GCM encryption, PII/DOM masking, IT/EN repair notes
├── apps/
│   ├── web/             # Next.js dashboard & landing page (deployed on Vercel)
│   ├── demo-portal/     # "Portale Fornitori SuperMercati Demo" (offline, v1 <-> v2 toggle, PDF/CSV)
│   ├── worker/          # Step runner, page/output checks, Anthropic + cached AI self-repair, BullMQ
│   └── api/             # Express REST API, Zod validation, Prisma PostgreSQL schema, audit log
├── docker-compose.yml   # postgres, redis, minio, demo-portal, api, worker, web
├── tsconfig.base.json   # strict: true + noUncheckedIndexedAccess: true
└── .env.example
```

---

## Quick Start (One Command)

```bash
cp .env.example .env
docker compose up --build
```

Services:
- **Web Dashboard & Landing:** `http://localhost:3000`
- **REST API:** `http://localhost:4000` (`/health`)
- **Demo Portal (v1/v2):** `http://localhost:4100` (`fornitore@caseificio.it` / `demo2026`, OTP `123456`)
- **MinIO Console (S3):** `http://localhost:9001` (`minioadmin` / `minioadmin`)

---

## Run Backend Build & Tests Locally

```bash
npm install
npm run build:backend
npm test
```

Tests use Node's built-in `node:test` runner and cover:
- AES-256-GCM session encryption, wrong-key rejection, and tamper detection
- PII & password masking (`email`, `IBAN`, Italian `Codice Fiscale`, `P.IVA`, phone, `<input>`, `<textarea>`, `<script>`)
- Zod runtime validation for robot steps & AI repair JSON
- Output checks (0 docs anomaly, baseline deviation, missing columns)
- Step runner fallback selector resolution
- Self-repair policy (`confidence >= 0.80` + dry-run passed → apply; otherwise → pause)
- **End-to-end demo test** against the live `apps/demo-portal` HTTP server (`v1` succeeds → toggle `v2` → classic fixed-selector fails → Tiflow self-repairs, validates in dry-run, saves `v2`, and collects all 5 real PDFs)

---

## Summit Demo Script (`v1 → v2`)

1. Start `demo-portal` (`http://localhost:4100`) and set `DEMO_AI_CACHE="true"` in `.env` so the demo works offline even if conference Wi-Fi drops.
2. Log in with `fornitore@caseificio.it` / `demo2026` (optionally toggle **2FA: ON** to show paused OTP handling with code `123456`).
3. Confirm layout is **`v1`**: menu says **Note di credito**, direct **Scarica PDF** buttons, column **Importo**. Run robot → **Healthy**, 5 PDFs collected, 0 AI calls.
4. Click **Passa a v2** in the admin bar:
   - Menu renamed: **Note di credito → Documenti contabili**
   - Download button moved into row menu **`⋮`**
   - Column renamed: **Importo → Totale netto**
   - Cookie banner appears
5. Watch the classic fixed-selector robot fail immediately while **Tiflow** fires a page check alarm, masks sensitive fields, proposes `nav a[data-nav="doc-contabili"]` (`0.94`), verifies in sandbox dry-run, saves **`v2`**, delivers all 5 PDFs, and writes a plain-language IT/EN repair note.

---

## Environment Variables

See [`.env.example`](.env.example):
- `DATABASE_URL` — PostgreSQL connection string
- `REDIS_URL` — Redis URL for BullMQ job queue
- `TIFLOW_ENCRYPTION_KEY` — 32-byte key (64 hex chars or base64) for AES-256-GCM encryption
- `ANTHROPIC_API_KEY` / `ANTHROPIC_MODEL` — Claude API credentials for live self-repair
- `DEMO_AI_CACHE` — `"true"` enables offline deterministic demo repair responses
- `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY` — S3/MinIO storage
- `API_PORT`, `DEMO_PORTAL_PORT`, `CORS_ORIGIN`, `DELIVERY_LOCAL_DIR`
