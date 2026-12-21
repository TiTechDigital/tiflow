export type Locale = "it" | "en";

export const copy = {
  it: {
    nav: {
      how: "Come funziona",
      repair: "Auto-riparazione",
      security: "Sicurezza",
      pricing: "Prezzi",
      about: "Chi siamo",
      login: "Demo",
      cta: "Richiedi demo",
    },
    hero: {
      badge: "Nuovo · Automazione GDO senza API",
      title: "I tuoi robot non si rompono quando i portali cambiano.",
      subtitle:
        "Tiflow accede ai portali fornitori della GDO privi di API, raccoglie note di credito, premi e report PDF/CSV e li consegna al tuo studio o gestionale. Se il sito cambia layout, l'IA trova il nuovo percorso, lo testa in sandbox e si ripara da sola.",
      primaryCta: "Prenota una demo",
      secondaryCta: "Prova la simulazione v1 → v2",
      trustLine: "Hosting UE · Sessioni cifrate AES-256 · Esclusi banche (PSD2) e fatture SdI",
    },
    simulator: {
      windowTitle: "Tiflow Console · SuperMercati Demo",
      layoutLabel: "Layout portale:",
      v1Btn: "Portale v1",
      v2Btn: "Portale v2 (modificato)",
      runBtn: "Simula esecuzione",
      runningBtn: "Esecuzione in corso...",
      replayBtn: "Ripeti simulazione",
      statusHealthy: "Sano",
      statusRepairing: "Riparazione...",
      statusRepaired: "Auto-riparato",
      statusIdle: "Pronto",
      docsCollected: "Documenti raccolti",
      aiCalls: "Chiamate IA",
      duration: "Durata",
      confidence: "Confidenza IA",
      stepsTitle: "Passaggi del robot",
      portalBannerTitle: "Cosa è cambiato in v2:",
      portalChanges: [
        "Menu rinominato: «Note di credito» → «Documenti contabili»",
        "Pulsante Download spostato nel menu di riga (⋮)",
        "Colonna tabella rinominata + banner cookie aggiunto",
      ],
      v1Steps: [
        { label: "Apri sessione autenticata", detail: "Cookie cifrati AES-256 validi" },
        { label: "Clicca «Note di credito»", detail: "nav a[href='/note-credito']" },
        { label: "Scarica PDF e CSV", detail: "14 documenti · 4 colonne verificate" },
        { label: "Consegna destinazione", detail: "Cartella condivisa + webhook studio" },
      ],
      v2Steps: [
        { label: "Apri sessione autenticata", detail: "Banner cookie rilevato e gestito" },
        { label: "Page check alarm · «Note di credito» assente", detail: "Dati personali mascherati → analisi IA" },
        { label: "Dry-run sandbox superato", detail: "nav a[data-nav='doc-contabili'] · confidenza 0.94" },
        { label: "Salva v2, raccogli & consegna", detail: "14 documenti verificati · Nota salvata" },
      ],
      repairNoteTitle: "Nota di riparazione · v1 → v2",
      repairNoteBody:
        "Il portale ha rinominato «Note di credito» in «Documenti contabili» e spostato il download nel menu di riga. Nuovo percorso individuato, verificato su 3 documenti in sandbox (confidenza 0.94) e applicato automaticamente.",
      v1NoteBody:
        "Esecuzione deterministica completata senza chiamare l'IA. Controllo pagina e controllo output (14 documenti attesi) superati.",
    },
    strip: {
      label: "Progettato per fornitori agroalimentari e studi commercialisti italiani",
      items: [
        "Note di credito",
        "Premi fine anno",
        "Addebiti & penali",
        "Report sell-out",
        "Export CSV / Excel",
        "Archivi PDF",
      ],
    },
    how: {
      eyebrow: "Come funziona",
      title: "Velocità da script nei giorni normali. Intelligenza solo quando serve.",
      subtitle:
        "Niente prompt lenti o costi imprevedibili a ogni esecuzione. L'IA entra in gioco solo quando un allarme reale rileva un cambiamento sul portale.",
      steps: [
        {
          num: "01",
          title: "Accesso programmato",
          desc: "All’orario scelto, il robot apre il portale e segue la procedura salvata.",
          tag: "Deterministico · 0 token",
        },
        {
          num: "02",
          title: "Verifica dei documenti",
          desc: "Se manca una colonna o il portale restituisce zero documenti invece dei soliti 14, Tiflow interrompe la consegna.",
          tag: "Page check + Output check",
        },
        {
          num: "03",
          title: "Controllo delle modifiche",
          desc: "Se il portale è cambiato, Tiflow prova il nuovo percorso in un ambiente separato. Se il test fallisce, ti avvisa.",
          tag: "Confidenza ≥ 0.8 · Mai alla cieca",
        },
      ],
    },
    diff: {
      eyebrow: "Auto-riparazione trasparente",
      title: "Ogni modifica è testata, versionata e spiegata in italiano chiaro.",
      subtitle:
        "Niente scatole nere: puoi ispezionare il vecchio selettore, il DOM mascherato inviato all'IA, il punteggio di confidenza e fare rollback con un clic.",
      oldLabel: "Selettore precedente · v1 (fallito)",
      newLabel: "Nuovo selettore · v2 (verificato in sandbox)",
      maskedBadge: "PII & password mascherate",
      metrics: [
        { label: "Confidenza", value: "0.94" },
        { label: "Dry-run", value: "3/3 OK" },
        { label: "Soglia policy", value: "≥ 0.80" },
        { label: "Esito", value: "Applicata" },
      ],
      noteLabel: "Nota di riparazione salvata",
      noteText:
        "«Il portale ha rinominato \"Fatture / Note di credito\" in \"Documenti contabili\". Nuovo percorso individuato e verificato su 3 documenti senza errori.»",
      noteEn:
        "EN: «The portal renamed 'Note di credito' to 'Documenti contabili'. New path found and verified on 3 documents.»",
    },
    security: {
      eyebrow: "Sicurezza & conformità UE",
      title: "Costruito per guadagnarsi la fiducia di PMI e commercialisti.",
      subtitle:
        "La parte più delicata dell'automazione non è cliccare un pulsante: è rispettare dati, credenziali e perimetro normativo europeo.",
      cards: [
        {
          title: "Login diretto del cliente & 2FA",
          desc: "Accedi tu stesso al portale in una sessione remota protetta. Se serve l'autenticazione a due fattori, il robot si mette in pausa e ti chiede di completarla.",
        },
        {
          title: "Sessioni cifrate AES-256",
          desc: "Cookie e stato di sessione sono cifrati a riposo con chiave dedicata. Le password vengono memorizzate solo se il cliente lo richiede esplicitamente.",
        },
        {
          title: "Mandato scritto obbligatorio",
          desc: "Ogni connessione portale richiede un flag di autorizzazione esplicita del cliente. Senza mandato attivo, nessun robot può essere avviato.",
        },
        {
          title: "Privacy-first & Hosting UE",
          desc: "Prima di inviare una pagina all'IA, campi input e dati personali evidenti vengono mascherati. Infrastruttura pensata per hosting in UE. Nessuna integrazione bancaria (PSD2) né fatture SdI.",
        },
      ],
    },
    compare: {
      eyebrow: "Confronto",
      title: "Perché i team passano dall'export manuale a Tiflow.",
      headers: ["Criterio", "Export manuale", "RPA tradizionale", "Tiflow"],
      rows: [
        ["Tempo dedicato a settimana", "3–8 ore / operatore", "Basso finché regge", "Minuti (solo supervisione)"],
        ["Quando il portale cambia layout", "Si fa ancora a mano", "Si blocca, serve uno sviluppatore", "Si auto-ripara e verifica"],
        ["Rischio di dati mancanti silenziosi", "Alto (dimenticanze)", "Alto (selettori rotti)", "Protetto da output check"],
        ["Controllo su bassa confidenza", "N/A", "Errore o dati sporchi", "Pausa sicura + notifica"],
        ["Cronologia & rollback versioni", "Nessuna", "Raramente integrata", "Versioni JSON + 1 clic"],
      ],
    },
    pricing: {
      eyebrow: "Prezzi trasparenti",
      title: "Costa meno di mezza giornata di lavoro amministrativo.",
      subtitle: "Nessun costo di licenza enterprise nascosto. Attiva e disdici quando vuoi.",
      monthly: "Mensile",
      annual: "Annuale",
      annualBadge: "-20%",
      perMonth: "/mese",
      plans: [
        {
          name: "PMI",
          desc: "Per produttori e fornitori con pochi portali GDO chiave.",
          priceMonthly: 99,
          priceAnnual: 79,
          highlight: false,
          cta: "Inizia con un pilota",
          features: [
            "Fino a 3 portali collegati",
            "Esecuzioni giornaliere o settimanali",
            "Auto-riparazione AI con dry-run",
            "Consegna su cartella o email",
            "Storico versioni e note in italiano",
          ],
        },
        {
          name: "Crescita",
          desc: "Per aziende alimentari con più insegne e report frequenti.",
          priceMonthly: 189,
          priceAnnual: 149,
          highlight: true,
          badge: "Più scelto",
          cta: "Prenota una demo",
          features: [
            "Fino a 8 portali collegati",
            "Esecuzioni orarie o personalizzate",
            "Auto-riparazione + output check avanzati",
            "Consegna cartella, email e webhook",
            "Gestione 2FA guidata e audit log completo",
            "Supporto prioritario da TiTech Digital",
          ],
        },
        {
          name: "Studio Commercialisti",
          desc: "Multi-cliente per studi che seguono fornitori GDO.",
          priceMonthly: 390,
          priceAnnual: 310,
          highlight: false,
          cta: "Parla con noi",
          features: [
            "Clienti e portali su misura",
            "Dashboard centralizzata multi-azienda",
            "Webhook verso software gestionali",
            "Mandati scritti separati per cliente",
            "Setup iniziale assistito dei primi portali",
          ],
        },
      ],
    },
    about: {
      eyebrow: "Chi siamo",
      title: "Creato da TiTech Digital, web agency e partner tecnologico a Novara.",
      body:
        "Attiva dal 2020 in Corso Risorgimento 8 a Novara e guidata dal CEO Enea Muja, TiTech Digital sviluppa siti web, e-commerce, app mobile, automazioni IA e software su misura per PMI italiane — tra cui prodotti proprietari come Stokka WMS per la logistica di magazzino. Tiflow nasce dall'ascolto quotidiano delle imprese del territorio stanche di scaricare PDF e CSV a mano ogni settimana.",
      facts: [
        { label: "Sede", value: "Corso Risorgimento, 8 · 28100 Novara (NO)" },
        { label: "Dal", value: "2020 · Partner tecnologico per PMI" },
        { label: "Prodotti", value: "Stokka WMS & Tiflow" },
        { label: "Contatto", value: "info@titechdigital.it" },
      ],
      ctaSite: "Visita titechdigital.it",
      ctaCall: "Chiama +39 350 9205365",
    },
    faq: {
      eyebrow: "Domande frequenti",
      title: "Domande frequenti",
      items: [
        {
          q: "Tiflow gestisce conti bancari o fatture elettroniche SdI?",
          a: "No. In UE l'accesso ai conti bancari richiede licenza PSD2, e le fatture transitano già via SdI. Tiflow si concentra esclusivamente sui documenti che esistono solo nei portali fornitori (note di credito GDO, premi, addebiti, report CSV/PDF).",
        },
        {
          q: "Cosa succede se il portale richiede l'autenticazione a due fattori (2FA)?",
          a: "Tiflow non aggira la 2FA. Quando il portale la richiede o la sessione scade, il robot si mette in pausa e ti invia una notifica per completare l'accesso in sicurezza.",
        },
        {
          q: "Cosa succede se l'IA non è sicura della riparazione?",
          a: "Vale la regola di sicurezza: se la confidenza è inferiore a 0.8 o la prova in sandbox (dry-run) non supera il controllo output, il robot non modifica nulla, si mette in pausa e crea un avviso «Richiede attenzione».",
        },
        {
          q: "Le mie password o i dati dei clienti vengono inviati all'IA?",
          a: "Mai. Prima di qualsiasi chiamata al modello IA, Tiflow maschera i campi password, i campi di input e i dati personali evidenti sia nel DOM semplificato sia negli screenshot.",
        },
        {
          q: "Possiamo vedere una demo dal vivo con un portale che cambia?",
          a: "Sì. Abbiamo preparato il «Portale Fornitori SuperMercati Demo» con pulsante v1 ↔ v2: puoi vedere in tempo reale un robot tradizionale fallire e Tiflow ripararsi da solo.",
        },
      ],
    },
    finalCta: {
      title: "Smetti di rincorrere portali rotti ogni lunedì mattina.",
      subtitle:
        "Mostraci 2–3 portali fornitori da cui scarichi file a mano oggi: ti facciamo vedere Tiflow dal vivo sul caso v1 → v2 e costruiamo insieme il pilota.",
      primary: "Richiedi una demo dal vivo",
      secondary: "Scrivi a info@titechdigital.it",
    },
    modal: {
      title: "Prenota una demo di Tiflow",
      subtitle: "Apri la bozza e inviala dalla tua app di posta a info@titechdigital.it.",
      emailLabel: "Email aziendale",
      emailPlaceholder: "nome@azienda.it",
      companyLabel: "Azienda o Studio",
      companyPlaceholder: "Es. Caseificio Rossi Srl",
      portalsLabel: "Quanti portali GDO usi oggi?",
      portalsOptions: ["1–2 portali", "3–5 portali", "6–15 portali", "Oltre 15 (Studio / Gruppo)"],
      noteLabel: "Note (opzionale)",
      notePlaceholder: "Es. Note di credito Esselunga, Coop...",
      submit: "Apri bozza email",
      close: "Chiudi",
    },
    footer: {
      tagline: "Automazione web auto-riparante per portali fornitori GDO e studi commercialisti.",
      product: "Prodotto",
      company: "TiTech Digital",
      legal: "Conformità",
      links: {
        privacy: "Privacy & GDPR (UE)",
        mandate: "Modello mandato clienti",
        security: "Crittografia AES-256",
      },
      rights: "TiTech Digital · Corso Risorgimento, 8 · 28100 Novara (NO), Italia",
    },
  },
  en: {
    nav: {
      how: "How it works",
      repair: "Self-repair",
      security: "Security",
      pricing: "Pricing",
      about: "About",
      login: "Demo",
      cta: "Book demo",
    },
    hero: {
      badge: "New · API-free GDO portal automation",
      title: "Your robots don't break when portals change.",
      subtitle:
        "Tiflow logs into retail supplier portals that have no API, collects credit notes, rebates, and PDF/CSV reports, and delivers them to your folder or accounting webhook. When a portal changes layout, AI finds the new path, tests it in a sandbox, and repairs itself.",
      primaryCta: "Book a live demo",
      secondaryCta: "Try the v1 → v2 simulation",
      trustLine: "EU hosting · AES-256 encrypted sessions · No banks (PSD2) or SdI invoices",
    },
    simulator: {
      windowTitle: "Tiflow Console · SuperMercati Demo",
      layoutLabel: "Portal layout:",
      v1Btn: "Portal v1",
      v2Btn: "Portal v2 (changed)",
      runBtn: "Run simulation",
      runningBtn: "Running...",
      replayBtn: "Replay simulation",
      statusHealthy: "Healthy",
      statusRepairing: "Repairing...",
      statusRepaired: "Auto-repaired",
      statusIdle: "Ready",
      docsCollected: "Docs collected",
      aiCalls: "AI calls",
      duration: "Duration",
      confidence: "AI confidence",
      stepsTitle: "Robot steps",
      portalBannerTitle: "What changed in v2:",
      portalChanges: [
        "Menu renamed: “Credit notes” → “Accounting documents”",
        "Download button moved inside row menu (⋮)",
        "Table column renamed + cookie banner added",
      ],
      v1Steps: [
        { label: "Open authenticated session", detail: "Valid AES-256 encrypted cookies" },
        { label: "Click “Credit notes”", detail: "nav a[href='/note-credito']" },
        { label: "Download PDFs & CSV", detail: "14 documents · 4 columns verified" },
        { label: "Deliver destination", detail: "Shared folder + accounting webhook" },
      ],
      v2Steps: [
        { label: "Open authenticated session", detail: "Cookie banner detected & handled" },
        { label: "Page check alarm · “Credit notes” missing", detail: "Personal data masked → AI analysis" },
        { label: "Sandbox dry-run passed", detail: "nav a[data-nav='doc-contabili'] · confidence 0.94" },
        { label: "Save v2, collect & deliver", detail: "14 documents verified · Note logged" },
      ],
      repairNoteTitle: "Repair note · v1 → v2",
      repairNoteBody:
        "The portal renamed “Credit notes” to “Accounting documents” and moved download into the row menu. New path found, verified on 3 documents in sandbox (0.94 confidence), and applied automatically.",
      v1NoteBody:
        "Deterministic run completed with zero AI calls. Both page checks and output checks (14 expected documents) passed.",
    },
    strip: {
      label: "Built for Italian food producers and accounting firms",
      items: [
        "Credit notes",
        "Year-end rebates",
        "Deductions & fees",
        "Sell-out reports",
        "CSV / Excel exports",
        "PDF archives",
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "Script speed on normal days. Intelligence only when needed.",
      subtitle:
        "No slow prompts or unpredictable token bills on every run. AI is only called when a real alarm detects a change on the portal.",
      steps: [
        {
          num: "01",
          title: "Scheduled access",
          desc: "At the scheduled time, the robot opens the portal and follows your saved steps.",
          tag: "Deterministic · 0 tokens",
        },
        {
          num: "02",
          title: "Document checks",
          desc: "If a column is missing or the portal returns no documents instead of the usual 14, Tiflow holds delivery.",
          tag: "Page check + Output check",
        },
        {
          num: "03",
          title: "Testing changes",
          desc: "When a portal changes, Tiflow tests the new path in isolation. If the test fails, you get a notification.",
          tag: "Confidence ≥ 0.8 · Never guesses",
        },
      ],
    },
    diff: {
      eyebrow: "Transparent self-repair",
      title: "Every change is tested, versioned, and explained in plain language.",
      subtitle:
        "No black boxes: inspect the old selector, masked DOM snippet sent to AI, confidence score, and roll back any version in one click.",
      oldLabel: "Previous selector · v1 (failed)",
      newLabel: "New selector · v2 (verified in sandbox)",
      maskedBadge: "PII & passwords masked",
      metrics: [
        { label: "Confidence", value: "0.94" },
        { label: "Dry-run", value: "3/3 OK" },
        { label: "Policy threshold", value: "≥ 0.80" },
        { label: "Outcome", value: "Applied" },
      ],
      noteLabel: "Saved repair note",
      noteText:
        "“The portal renamed ‘Credit notes’ to ‘Accounting documents’. New path found and verified on 3 documents.”",
      noteEn:
        "IT: “Il portale ha rinominato «Credit notes» in «Accounting documents». Nuovo percorso trovato e verificato su 3 documenti.”",
    },
    security: {
      eyebrow: "Security & EU compliance",
      title: "Built to earn the trust of SMEs and accounting firms.",
      subtitle:
        "The hardest part of automation isn't clicking a button — it's respecting credentials, personal data, and European regulatory boundaries.",
      cards: [
        {
          title: "Client-initiated login & 2FA",
          desc: "Clients sign in themselves in a secure remote browser session. When 2FA is required, the robot pauses and asks you to complete it.",
        },
        {
          title: "AES-256 encrypted sessions",
          desc: "Cookies and session state are encrypted at rest with a dedicated key. Usernames/passwords are only stored if the client explicitly opts in.",
        },
        {
          title: "Written mandate required",
          desc: "Each portal connection carries an explicit client authorisation flag. No robot is allowed to run without it.",
        },
        {
          title: "Privacy-first & EU hosting",
          desc: "Before sending a page to AI, input fields and obvious personal data are masked. Designed for EU hosting. Zero bank integrations (PSD2) and zero SdI invoices.",
        },
      ],
    },
    compare: {
      eyebrow: "Comparison",
      title: "Why teams move from manual downloads to Tiflow.",
      headers: ["Criteria", "Manual export", "Traditional RPA", "Tiflow"],
      rows: [
        ["Time spent per week", "3–8 hrs / person", "Low until it breaks", "Minutes (oversight only)"],
        ["When portal changes layout", "Still done by hand", "Crashes, needs developer", "Self-repairs & verifies"],
        ["Silent missing-data risk", "High (human miss)", "High (broken selectors)", "Guarded by output check"],
        ["Low-confidence handling", "N/A", "Errors or bad data", "Safe pause + alert"],
        ["Version history & rollback", "None", "Rarely built in", "JSON versions + 1 click"],
      ],
    },
    pricing: {
      eyebrow: "Transparent pricing",
      title: "Costs less than half a day of manual admin work.",
      subtitle: "No hidden enterprise license fees. Start small and scale as you add portals.",
      monthly: "Monthly",
      annual: "Annual",
      annualBadge: "-20%",
      perMonth: "/mo",
      plans: [
        {
          name: "SME",
          desc: "For producers and suppliers with a few key GDO portals.",
          priceMonthly: 99,
          priceAnnual: 79,
          highlight: false,
          cta: "Start a pilot",
          features: [
            "Up to 3 connected portals",
            "Daily or weekly schedules",
            "AI self-repair with dry-run",
            "Folder or email delivery",
            "Version history & IT/EN repair notes",
          ],
        },
        {
          name: "Growth",
          desc: "For food producers managing multiple retail chains.",
          priceMonthly: 189,
          priceAnnual: 149,
          highlight: true,
          badge: "Most popular",
          cta: "Book a demo",
          features: [
            "Up to 8 connected portals",
            "Hourly or custom schedules",
            "Self-repair + advanced output checks",
            "Folder, email & webhook delivery",
            "Guided 2FA flow & full audit log",
            "Priority support from TiTech Digital",
          ],
        },
        {
          name: "Accounting Firm",
          desc: "Multi-client setup for firms serving GDO suppliers.",
          priceMonthly: 390,
          priceAnnual: 310,
          highlight: false,
          cta: "Talk to us",
          features: [
            "Custom clients & portal counts",
            "Central multi-company dashboard",
            "Webhooks into accounting software",
            "Separate written mandate per client",
            "Assisted onboarding for first portals",
          ],
        },
      ],
    },
    about: {
      eyebrow: "Who we are",
      title: "Built by TiTech Digital, a web agency and tech partner in Novara, Italy.",
      body:
        "Founded in 2020 at Corso Risorgimento 8 in Novara and led by CEO Enea Muja, TiTech Digital builds websites, e-commerce, mobile apps, AI automations, and custom software for Italian SMEs — including proprietary products like Stokka WMS for warehouse logistics. Tiflow was born from working alongside local businesses tired of downloading portal PDFs and CSVs by hand every week.",
      facts: [
        { label: "HQ", value: "Corso Risorgimento, 8 · 28100 Novara (NO)" },
        { label: "Since", value: "2020 · Tech partner for SMEs" },
        { label: "Products", value: "Stokka WMS & Tiflow" },
        { label: "Contact", value: "info@titechdigital.it" },
      ],
      ctaSite: "Visit titechdigital.it",
      ctaCall: "Call +39 350 9205365",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "Does Tiflow connect to bank accounts or SdI e-invoices?",
          a: "No. In the EU, bank integrations require a PSD2 licence, and e-invoices already arrive via Italy's SdI. Tiflow focuses strictly on documents that live exclusively inside supplier portals (credit notes, rebates, deductions, CSV/PDF reports).",
        },
        {
          q: "What happens when a portal asks for 2FA?",
          a: "Tiflow never bypasses 2FA. When a portal prompts for it or a session expires, the robot pauses and notifies you to reconnect safely.",
        },
        {
          q: "What if the AI isn't confident in its proposed fix?",
          a: "Policy is strict: if confidence is below 0.8 or the sandbox dry run fails output checks, the robot never guesses with real data. It pauses and raises a “Needs attention” alert.",
        },
        {
          q: "Are passwords or personal data sent to the AI?",
          a: "Never. Before any AI call, Tiflow masks input fields, passwords, and obvious personal data in both the simplified DOM and screenshots.",
        },
        {
          q: "Can we see a live demo where a portal breaks?",
          a: "Yes. We built “Portale Fornitori SuperMercati Demo” with a v1 ↔ v2 toggle so you can watch a classic fixed-selector robot fail while Tiflow repairs itself live.",
        },
      ],
    },
    finalCta: {
      title: "Stop chasing broken portals every Monday morning.",
      subtitle:
        "Show us 2–3 supplier portals you download files from manually today. We'll walk you through the live v1 → v2 demo and scope your pilot.",
      primary: "Request a live demo",
      secondary: "Email info@titechdigital.it",
    },
    modal: {
      title: "Book a Tiflow demo",
      subtitle: "Review and send the draft to info@titechdigital.it in your email app.",
      emailLabel: "Work email",
      emailPlaceholder: "name@company.com",
      companyLabel: "Company or Firm",
      companyPlaceholder: "e.g. Rossi Food Srl",
      portalsLabel: "How many GDO portals do you use today?",
      portalsOptions: ["1–2 portals", "3–5 portals", "6–15 portals", "15+ (Firm / Group)"],
      noteLabel: "Notes (optional)",
      notePlaceholder: "e.g. Credit notes from retail portals...",
      submit: "Open email draft",
      close: "Close",
    },
    footer: {
      tagline: "Self-healing web automation for GDO supplier portals and accounting firms.",
      product: "Product",
      company: "TiTech Digital",
      legal: "Compliance",
      links: {
        privacy: "Privacy & GDPR (EU)",
        mandate: "Client mandate model",
        security: "AES-256 encryption",
      },
      rights: "TiTech Digital · Corso Risorgimento, 8 · 28100 Novara (NO), Italy",
    },
  },
} as const;
