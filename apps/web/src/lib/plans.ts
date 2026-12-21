export type PlanLocale = "it" | "en";

export interface PlanText {
  it: string;
  en: string;
}

export interface CorePlan {
  id: "start" | "pro" | "business";
  name: string;
  priceMonthly: number;
  highlight: boolean;
  desc: PlanText;
  cta: PlanText;
  features: PlanText[];
  limits: {
    robots: PlanText;
    portals: PlanText;
    users: PlanText;
    frequency: PlanText;
    repairs: PlanText;
    delivery: PlanText;
    retention: PlanText;
    support: PlanText;
  };
}

export const PRICING_META = {
  currency: "EUR",
  note: {
    it: "Prezzi in euro al mese, IVA esclusa (prezzi di lavoro, da verificare con clienti).",
    en: "Prices in euros per month, VAT excluded (working prices, to be validated with customers).",
  },
  perMonth: {
    it: "/mese",
    en: "/month",
  },
  title: {
    it: "Piani e prezzi",
    en: "Plans and pricing",
  },
  subtitle: {
    it: "Prezzi chiari per aziende e studi commercialisti. Nessun dato inventato, solo quello che serve.",
    en: "Clear pricing for companies and accounting firms.",
  },
  compareTitle: {
    it: "Confronto piani",
    en: "Compare plans",
  },
  allIncludedTitle: {
    it: "Vale per tutti i piani",
    en: "Included in every plan",
  },
} as const;

export const CORE_PLANS: CorePlan[] = [
  {
    id: "start",
    name: "START",
    priceMonthly: 59,
    highlight: false,
    desc: {
      it: "Per piccole aziende.",
      en: "For small businesses.",
    },
    cta: {
      it: "Richiedi demo",
      en: "Request demo",
    },
    features: [
      {
        it: "3 robot, 2 portali collegati, 1 utente",
        en: "3 robots, 2 connected portals, 1 user",
      },
      {
        it: "Esecuzione fino a 1 volta al giorno per robot",
        en: "Runs up to once a day per robot",
      },
      {
        it: "Autoriparazione inclusa, fino a 10 riparazioni al mese",
        en: "Self-repair included, up to 10 repairs per month",
      },
      {
        it: "Consegna in cartella o per email",
        en: "Delivery to folder or email",
      },
      {
        it: "Conservazione dei file 90 giorni",
        en: "90-day file retention",
      },
      {
        it: "Assistenza per email",
        en: "Email support",
      },
    ],
    limits: {
      robots: { it: "3", en: "3" },
      portals: { it: "2", en: "2" },
      users: { it: "1", en: "1" },
      frequency: { it: "Fino a 1 volta al giorno", en: "Up to once a day" },
      repairs: { it: "Fino a 10/mese", en: "Up to 10/month" },
      delivery: { it: "Cartella o email", en: "Folder or email" },
      retention: { it: "90 giorni", en: "90 days" },
      support: { it: "Email", en: "Email" },
    },
  },
  {
    id: "pro",
    name: "PRO",
    priceMonthly: 199,
    highlight: true,
    desc: {
      it: "Per aziende con più portali.",
      en: "For companies with multiple portals.",
    },
    cta: {
      it: "Richiedi demo",
      en: "Request demo",
    },
    features: [
      {
        it: "15 robot, 10 portali collegati, 5 utenti",
        en: "15 robots, 10 connected portals, 5 users",
      },
      {
        it: "Esecuzione fino a 1 volta all'ora",
        en: "Runs up to once per hour",
      },
      {
        it: "Autoriparazione inclusa, fino a 50 riparazioni al mese",
        en: "Self-repair included, up to 50 repairs per month",
      },
      {
        it: "Consegna in cartella, email o webhook verso il gestionale",
        en: "Delivery to folder, email, or ERP webhook",
      },
      {
        it: "Conservazione dei file 12 mesi",
        en: "12-month file retention",
      },
      {
        it: "Registro delle attività e note di riparazione esportabili",
        en: "Exportable activity log and repair notes",
      },
      {
        it: "Assistenza prioritaria (risposta entro 1 giorno lavorativo)",
        en: "Priority support (reply within 1 business day)",
      },
    ],
    limits: {
      robots: { it: "15", en: "15" },
      portals: { it: "10", en: "10" },
      users: { it: "5", en: "5" },
      frequency: { it: "Fino a 1 volta all'ora", en: "Up to once an hour" },
      repairs: { it: "Fino a 50/mese", en: "Up to 50/month" },
      delivery: { it: "Cartella, email o webhook", en: "Folder, email, or webhook" },
      retention: { it: "12 mesi", en: "12 months" },
      support: { it: "Entro 1 giorno lavorativo", en: "Within 1 business day" },
    },
  },
  {
    id: "business",
    name: "BUSINESS",
    priceMonthly: 349,
    highlight: false,
    desc: {
      it: "Per aziende strutturate.",
      en: "For larger organizations.",
    },
    cta: {
      it: "Richiedi demo",
      en: "Request demo",
    },
    features: [
      {
        it: "Fino a 50 robot, 30 portali collegati, 15 utenti con ruoli",
        en: "Up to 50 robots, 30 connected portals, 15 users with roles",
      },
      {
        it: "Esecuzione fino a ogni 15 minuti",
        en: "Runs up to every 15 minutes",
      },
      {
        it: "Autoriparazione inclusa, riparazioni illimitate con uso corretto",
        en: "Self-repair included, unlimited repairs under fair use",
      },
      {
        it: "Tutte le consegne, più registro di audit esportabile",
        en: "All deliveries, plus exportable audit log",
      },
      {
        it: "Conservazione dei file 36 mesi",
        en: "36-month file retention",
      },
      {
        it: "Incontro iniziale di configurazione e un referente",
        en: "Initial setup call and dedicated contact",
      },
      {
        it: "Assistenza con risposta entro 4 ore lavorative",
        en: "Support reply within 4 business hours",
      },
    ],
    limits: {
      robots: { it: "Fino a 50", en: "Up to 50" },
      portals: { it: "30", en: "30" },
      users: { it: "15 con ruoli", en: "15 with roles" },
      frequency: { it: "Fino a ogni 15 minuti", en: "Up to every 15 minutes" },
      repairs: { it: "Illimitate (uso corretto)", en: "Unlimited (fair use)" },
      delivery: { it: "Tutte + audit esportabile", en: "All + exportable audit log" },
      retention: { it: "36 mesi", en: "36 months" },
      support: { it: "Entro 4 ore lavorative", en: "Within 4 business hours" },
    },
  },
];

export const STUDIO_PLAN = {
  id: "studi" as const,
  name: "STUDI",
  pricePerClientMonthly: 24,
  minClients: 5,
  priceUnit: {
    it: "/mese per ogni azienda cliente (minimo 5 aziende)",
    en: "/month per client company (minimum 5 clients)",
  },
  desc: {
    it: "Per commercialisti.",
    en: "For accounting firms.",
  },
  cta: {
    it: "Parla con noi",
    en: "Talk to us",
  },
  features: [
    {
      it: "Per ogni azienda cliente: 2 robot, 2 portali, 5 riparazioni al mese incluse",
      en: "Per client company: 2 robots, 2 portals, 5 repairs per month included",
    },
    {
      it: "Pannello unico con tutti i clienti, utenti dello studio illimitati",
      en: "Single dashboard for all clients, unlimited firm users",
    },
    {
      it: "Consegna nella cartella dello studio o per email",
      en: "Delivery to the firm's folder or email",
    },
    {
      it: "Conservazione dei file 12 mesi",
      en: "12-month file retention",
    },
  ] as PlanText[],
};

export const ONBOARDING_ADDON = {
  id: "avvio" as const,
  name: "AVVIO",
  minPrice: 500,
  maxPrice: 1500,
  priceLabel: {
    it: "una tantum da 500 a 1.500 €",
    en: "one-time €500 to €1,500",
  },
  desc: {
    it: "Per portali su misura.",
    en: "For custom portals.",
  },
  cta: {
    it: "Richiedi preventivo",
    en: "Request quote",
  },
  features: [
    {
      it: "Configurazione e collaudo di un portale non coperto dai modelli pronti",
      en: "Setup and testing for a portal not covered by ready-made templates",
    },
    {
      it: "Prezzo in base alla complessità (accessi, 2FA, numero di passaggi)",
      en: "Priced by complexity (login flow, 2FA, number of steps)",
    },
    {
      it: "Non è un abbonamento: si affianca a uno dei piani",
      en: "Not a subscription: paired with any plan",
    },
  ] as PlanText[],
};

export const ALL_PLANS_INCLUDED: PlanText[] = [
  {
    it: "Il cliente accede al portale da solo e firma un mandato scritto: senza mandato nessun robot parte",
    en: "Clients sign in themselves and confirm a written mandate: no robot runs without it",
  },
  {
    it: "Sessioni e credenziali cifrate, dati in Europa, registro di ogni azione dei robot",
    en: "Encrypted sessions and credentials, EU data residency, full log of every robot action",
  },
  {
    it: "Nessun dato personale o password viene inviato al modello AI",
    en: "No personal data or passwords are ever sent to the AI model",
  },
  {
    it: "Non incluso: portali di banche e fatture che passano già dal SdI",
    en: "Not included: bank portals and invoices already routed through Italy's SdI",
  },
];

export const PLAN_COMPARISON_ROWS: {
  label: PlanText;
  key: keyof CorePlan["limits"];
}[] = [
  { label: { it: "Robot", en: "Robots" }, key: "robots" },
  { label: { it: "Portali collegati", en: "Connected portals" }, key: "portals" },
  { label: { it: "Utenti", en: "Users" }, key: "users" },
  { label: { it: "Frequenza", en: "Frequency" }, key: "frequency" },
  { label: { it: "Autoriparazioni", en: "Self-repairs" }, key: "repairs" },
  { label: { it: "Consegna", en: "Delivery" }, key: "delivery" },
  { label: { it: "Conservazione file", en: "File retention" }, key: "retention" },
  { label: { it: "Assistenza", en: "Support" }, key: "support" },
];

export function formatEuro(amount: number, locale: PlanLocale) {
  return amount.toLocaleString(locale === "it" ? "it-IT" : "en-GB", {
    style: "currency",
    currency: PRICING_META.currency,
    maximumFractionDigits: 0,
  });
}
