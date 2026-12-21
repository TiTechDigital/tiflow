import express, { type Request, type Response } from "express";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import {
  createMinimalPdf,
  DEMO_DOCUMENTS,
  type PortalLayoutVersion,
  type PortalState,
} from "./state.js";

const LayoutSchema = z.object({
  layoutVersion: z.enum(["v1", "v2"]),
});

const Toggle2faSchema = z.object({
  require2fa: z.boolean(),
});

export function createDemoPortalApp() {
  const app = express();
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());

  const state: PortalState = {
    layoutVersion: "v1",
    require2fa: false,
    documents: DEMO_DOCUMENTS,
  };

  const sessions = new Set<string>();
  const pending2fa = new Set<string>();

  function parseCookie(req: Request, name: string): string | undefined {
    const raw = req.headers.cookie;
    if (!raw) return undefined;
    for (const part of raw.split(";")) {
      const [k, ...v] = part.trim().split("=");
      if (k === name) return decodeURIComponent(v.join("="));
    }
    return undefined;
  }

  function isAuthenticated(req: Request): boolean {
    const sid = parseCookie(req, "demo_sid");
    return sid !== undefined && sessions.has(sid);
  }

  function layoutStyles(): string {
    return `
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; background: #f5f6f8; color: #191918; }
      header { background: #101923; color: #fff; padding: 12px 24px; display: flex; justify-content: space-between; align-items: center; }
      .admin-bar { background: #eef2ff; border-bottom: 1px solid #c7d2fe; padding: 8px 24px; font-size: 13px; display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
      .layout { display: flex; min-height: calc(100vh - 92px); }
      nav { width: 220px; background: #fff; border-right: 1px solid #e5e7eb; padding: 16px; display: flex; flex-direction: column; gap: 6px; }
      nav a { color: #374151; text-decoration: none; padding: 8px 12px; border-radius: 6px; font-size: 14px; }
      nav a.active, nav a:hover { background: #eef2ff; color: #1d4ed8; font-weight: 600; }
      main { flex: 1; padding: 24px; }
      .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; }
      table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px; }
      th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #f1f5f9; }
      .btn { display: inline-block; background: #0066c4; color: #fff; border: none; border-radius: 6px; padding: 7px 12px; font-size: 13px; cursor: pointer; text-decoration: none; }
      .btn-secondary { background: #fff; color: #191918; border: 1px solid #d1d5db; }
      .cookie-banner { position: fixed; inset: auto 0 0 0; background: #101923; color: #fff; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; z-index: 999; }
      .row-menu { position: relative; display: inline-block; }
      .row-menu-panel { display: none; position: absolute; right: 0; top: 100%; background: #fff; border: 1px solid #d1d5db; border-radius: 6px; padding: 6px; min-width: 140px; z-index: 10; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
      .row-menu.open .row-menu-panel { display: block; }
    `;
  }

  function adminBar(): string {
    const nextVer: PortalLayoutVersion = state.layoutVersion === "v1" ? "v2" : "v1";
    return `
      <div class="admin-bar" data-testid="admin-bar">
        <strong>Admin Demo:</strong>
        <span>Layout attivo: <strong data-testid="active-layout">${state.layoutVersion}</strong></span>
        <form method="POST" action="/admin/layout" style="margin:0;">
          <input type="hidden" name="layoutVersion" value="${nextVer}" />
          <button type="submit" class="btn btn-secondary" data-testid="toggle-layout">Passa a ${nextVer}</button>
        </form>
        <form method="POST" action="/admin/2fa" style="margin:0;">
          <input type="hidden" name="require2fa" value="${String(!state.require2fa)}" />
          <button type="submit" class="btn btn-secondary">2FA: ${state.require2fa ? "ON" : "OFF"}</button>
        </form>
      </div>
    `;
  }

  // Health & admin JSON API (used by tests & Summit demo scripts)
  app.get("/health", (_req, res) => {
    res.json({ ok: true, layoutVersion: state.layoutVersion, require2fa: state.require2fa });
  });

  app.get("/api/state", (_req, res) => {
    res.json({ layoutVersion: state.layoutVersion, require2fa: state.require2fa, docCount: state.documents.length });
  });

  app.post("/admin/layout", (req, res) => {
    const parsed = LayoutSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid layoutVersion" });
      return;
    }
    state.layoutVersion = parsed.data.layoutVersion;
    if (req.headers.accept?.includes("application/json")) {
      res.json({ ok: true, layoutVersion: state.layoutVersion });
      return;
    }
    res.redirect(req.headers.referer || "/");
  });

  app.post("/admin/2fa", (req, res) => {
    const raw = req.body as { require2fa?: string | boolean };
    const coerced = raw.require2fa === true || raw.require2fa === "true";
    const parsed = Toggle2faSchema.safeParse({ require2fa: coerced });
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid require2fa flag" });
      return;
    }
    state.require2fa = parsed.data.require2fa;
    res.redirect(req.headers.referer || "/");
  });

  // Login page
  app.get("/login", (_req, res) => {
    res.send(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Login · SuperMercati Demo</title><style>${layoutStyles()}</style></head>
    <body>
      <header><strong>Portale Fornitori SuperMercati Demo</strong></header>
      ${adminBar()}
      <main style="max-width:420px;margin:48px auto;">
        <div class="card">
          <h2 style="margin-top:0;">Accesso Fornitori</h2>
          <p style="color:#52606b;font-size:13px;">Credenziali demo: <code>fornitore@caseificio.it</code> / <code>demo2026</code></p>
          <form method="POST" action="/login" style="display:flex;flex-direction:column;gap:12px;">
            <label>Email <input name="email" type="email" value="fornitore@caseificio.it" required style="width:100%;padding:8px;box-sizing:border-box;" /></label>
            <label>Password <input name="password" type="password" value="demo2026" required style="width:100%;padding:8px;box-sizing:border-box;" /></label>
            <button type="submit" class="btn">Accedi al portale</button>
          </form>
        </div>
      </main>
    </body></html>`);
  });

  app.post("/login", (req, res) => {
    const { email, password } = req.body as { email?: string; password?: string };
    if (email !== "fornitore@caseificio.it" || password !== "demo2026") {
      res.status(401).send("Credenziali demo non valide.");
      return;
    }
    if (state.require2fa) {
      const challenge = randomBytes(12).toString("hex");
      pending2fa.add(challenge);
      res.setHeader("Set-Cookie", `demo_2fa=${challenge}; Path=/; HttpOnly`);
      res.redirect("/2fa");
      return;
    }
    const sid = randomBytes(16).toString("hex");
    sessions.add(sid);
    res.setHeader("Set-Cookie", `demo_sid=${sid}; Path=/; HttpOnly`);
    res.redirect("/");
  });

  app.get("/2fa", (_req, res) => {
    res.send(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>2FA · SuperMercati Demo</title><style>${layoutStyles()}</style></head>
    <body>
      <header><strong>Portale Fornitori SuperMercati Demo</strong></header>
      <main style="max-width:420px;margin:48px auto;">
        <div class="card">
          <h2 style="margin-top:0;">Verifica in due passaggi</h2>
          <p style="font-size:13px;color:#52606b;">Inserisci il codice OTP demo: <strong>123456</strong></p>
          <form method="POST" action="/2fa" style="display:flex;flex-direction:column;gap:12px;">
            <input name="code" placeholder="123456" required style="padding:8px;font-size:16px;letter-spacing:4px;" />
            <button type="submit" class="btn">Conferma OTP</button>
          </form>
        </div>
      </main>
    </body></html>`);
  });

  app.post("/2fa", (req, res) => {
    const challenge = parseCookie(req, "demo_2fa");
    const { code } = req.body as { code?: string };
    if (!challenge || !pending2fa.has(challenge) || code !== "123456") {
      res.status(401).send("Codice OTP non valido (usa 123456).");
      return;
    }
    pending2fa.delete(challenge);
    const sid = randomBytes(16).toString("hex");
    sessions.add(sid);
    res.setHeader("Set-Cookie", `demo_sid=${sid}; Path=/; HttpOnly`);
    res.redirect("/");
  });

  // Home dashboard (v1 and v2 mutate menu labels + banners)
  app.get("/", (req: Request, res: Response) => {
    if (!isAuthenticated(req)) {
      res.redirect("/login");
      return;
    }
    const isV2 = state.layoutVersion === "v2";
    const menuLabel = isV2 ? "Documenti contabili" : "Note di credito";
    const menuHref = isV2 ? "/documenti-contabili" : "/note-credito";
    const navAttr = isV2 ? 'data-nav="doc-contabili"' : 'data-nav="note-credito"';

    const cookieBanner = isV2
      ? `<div class="cookie-banner" id="cookie-banner"><span>Questo portale aggiornato utilizza cookie tecnici.</span><button class="btn" id="accept-cookies" onclick="document.getElementById('cookie-banner').remove()">Accetta</button></div>`
      : "";

    res.send(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Dashboard · SuperMercati Demo</title><style>${layoutStyles()}</style></head>
    <body>
      <header><strong>Portale Fornitori SuperMercati Demo</strong><span style="font-size:13px;">Caseificio Piemonte Srl</span></header>
      ${adminBar()}
      <div class="layout">
        <nav aria-label="Menu principale">
          <a href="/" class="active">Dashboard</a>
          <a href="${menuHref}" ${navAttr}>${menuLabel}</a>
          <a href="/anagrafica">Anagrafica</a>
        </nav>
        <main>
          <div class="card">
            <h1 style="margin-top:0;">Benvenuto nel portale fornitori</h1>
            <p>Usa il menu laterale per accedere ai documenti contabili disponibili.</p>
          </div>
        </main>
      </div>
      ${cookieBanner}
    </body></html>`);
  });

  function renderDocumentsPage(req: Request, res: Response, expectedVersion: PortalLayoutVersion) {
    if (!isAuthenticated(req)) {
      res.redirect("/login");
      return;
    }
    const isV2 = state.layoutVersion === "v2";
    const title = isV2 ? "Documenti contabili" : "Note di credito";
    const amountCol = isV2 ? "Totale netto" : "Importo";
    const menuHref = isV2 ? "/documenti-contabili" : "/note-credito";
    const navAttr = isV2 ? 'data-nav="doc-contabili"' : 'data-nav="note-credito"';

    const rowsHtml = state.documents
      .map((doc) => {
        const actionCell = isV2
          ? `<div class="row-menu" id="menu-${doc.id}">
               <button type="button" class="btn btn-secondary" data-action="row-menu" onclick="this.parentElement.classList.toggle('open')">⋮</button>
               <div class="row-menu-panel">
                 <a href="/documents/${doc.id}.pdf" data-download-pdf="${doc.id}" style="display:block;padding:4px 6px;color:#191918;text-decoration:none;font-size:13px;">Scarica PDF</a>
               </div>
             </div>`
          : `<a href="/documents/${doc.id}.pdf" class="btn download-pdf" data-download-pdf="${doc.id}">Scarica PDF</a>`;

        return `<tr data-doc-id="${doc.id}">
          <td>${doc.number}</td>
          <td>${doc.date}</td>
          <td>${doc.type}</td>
          <td>${doc.amountEur.toFixed(2)} EUR</td>
          <td>${doc.status}</td>
          <td>${actionCell}</td>
        </tr>`;
      })
      .join("");

    const cookieBanner = isV2
      ? `<div class="cookie-banner" id="cookie-banner"><span>Questo portale aggiornato utilizza cookie tecnici.</span><button class="btn" id="accept-cookies" onclick="document.getElementById('cookie-banner').remove()">Accetta</button></div>`
      : "";

    res.send(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${title} · SuperMercati Demo</title><style>${layoutStyles()}</style></head>
    <body>
      <header><strong>Portale Fornitori SuperMercati Demo</strong><span style="font-size:13px;">Layout ${expectedVersion}</span></header>
      ${adminBar()}
      <div class="layout">
        <nav aria-label="Menu principale">
          <a href="/">Dashboard</a>
          <a href="${menuHref}" ${navAttr} class="active">${title}</a>
          <a href="/anagrafica">Anagrafica</a>
        </nav>
        <main>
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <h1 style="margin:0;">${title}</h1>
              <a href="/documents/export.csv" class="btn btn-secondary" data-export="csv">Esporta CSV</a>
            </div>
            <table class="documents-list">
              <thead>
                <tr>
                  <th>Numero</th>
                  <th>Data</th>
                  <th>Tipo</th>
                  <th>${amountCol}</th>
                  <th>Stato</th>
                  <th>Azioni</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </main>
      </div>
      ${cookieBanner}
    </body></html>`);
  }

  app.get("/note-credito", (req, res) => renderDocumentsPage(req, res, "v1"));
  app.get("/documenti-contabili", (req, res) => renderDocumentsPage(req, res, "v2"));

  app.get("/documents/export.csv", (req, res) => {
    if (!isAuthenticated(req)) {
      res.status(401).send("Unauthorized");
      return;
    }
    const header = "Numero,Data,Tipo,ImportoEUR,Stato\n";
    const lines = state.documents
      .map((d) => `${d.number},${d.date},"${d.type}",${d.amountEur.toFixed(2)},${d.status}`)
      .join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="documenti-supermercati-demo.csv"');
    res.send(header + lines);
  });

  app.get("/documents/:id.pdf", (req, res) => {
    if (!isAuthenticated(req)) {
      res.status(401).send("Unauthorized");
      return;
    }
    const doc = state.documents.find((d) => d.id === req.params.id);
    if (!doc) {
      res.status(404).send("Not found");
      return;
    }
    const pdf = createMinimalPdf(`SuperMercati Demo - ${doc.number}`, [
      `Documento: ${doc.type}`,
      `Data emissione: ${doc.date}`,
      `Importo: EUR ${doc.amountEur.toFixed(2)}`,
      `Stato: ${doc.status}`,
      "Fornitore: Caseificio Piemonte Srl (Demo)",
    ]);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${doc.id}.pdf"`);
    res.send(pdf);
  });

  app.get("/anagrafica", (req, res) => {
    if (!isAuthenticated(req)) {
      res.redirect("/login");
      return;
    }
    res.send(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Anagrafica</title><style>${layoutStyles()}</style></head>
    <body><header><strong>Portale Fornitori SuperMercati Demo</strong></header>${adminBar()}<main><div class="card"><h1>Anagrafica Fornitore</h1><p>Ragione sociale: Caseificio Piemonte Srl</p><p>P.IVA: 01234567890</p><p>Email: amministrazione@caseificiopiemonte.it</p></div></main></body></html>`);
  });

  return app;
}

// Start server only when executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.DEMO_PORTAL_PORT ?? 4100);
  const app = createDemoPortalApp();
  app.listen(port, () => {
    console.log(`[demo-portal] listening on http://localhost:${port}`);
  });
}
