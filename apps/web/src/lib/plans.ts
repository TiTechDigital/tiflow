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
  limits: {
    robots: PlanText;
    portals: PlanText;
    users: PlanText;
    frequency: PlanText;
    repairs: PlanText;
    delivery: PlanText;
    retention: PlanText;
    exports: PlanText;
    setup: PlanText;
    support: PlanText;
  };
}

export const PRICING_META = {
  currency: "EUR",
  note: {
    it: "Prezzi indicativi in euro al mese, IVA esclusa.",
    en: "Indicative prices in euros per month, VAT excluded.",
  },
  perMonth: {
    it: "/mese",
    en: "/month",
  },
  title: {
    it: "Piani e prezzi",
    en: "Plans and pricing",
  },
  allIncludedTitle: {
    it: "In tutti i piani",
    en: "In every plan",
  },
  notIncludedTitle: {
    it: "Non incluso",
    en: "Not included",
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
    limits: {
      robots: { it: "3", en: "3" },
      portals: { it: "2", en: "2" },
      users: { it: "1", en: "1" },
      frequency: { it: "Fino a 1 volta al giorno", en: "Up to once a day" },
      repairs: { it: "Fino a 10/mese", en: "Up to 10/month" },
      delivery: { it: "Cartella o email", en: "Folder or email" },
      retention: { it: "90 giorni", en: "90 days" },
      exports: { it: "—", en: "—" },
      setup: { it: "—", en: "—" },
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
    limits: {
      robots: { it: "15", en: "15" },
      portals: { it: "10", en: "10" },
      users: { it: "5", en: "5" },
      frequency: { it: "Fino a 1 volta all'ora", en: "Up to once an hour" },
      repairs: { it: "Fino a 50/mese", en: "Up to 50/month" },
      delivery: { it: "Cartella, email o webhook", en: "Folder, email, or webhook" },
      retention: { it: "12 mesi", en: "12 months" },
      exports: { it: "Attività e riparazioni", en: "Activity and repairs" },
      setup: { it: "—", en: "—" },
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
    limits: {
      robots: { it: "Fino a 50", en: "Up to 50" },
      portals: { it: "30", en: "30" },
      users: { it: "15 con ruoli", en: "15 with roles" },
      frequency: { it: "Fino a ogni 15 minuti", en: "Up to every 15 minutes" },
      repairs: { it: "Illimitate (uso corretto)", en: "Unlimited (fair use)" },
      delivery: { it: "Cartella, email o webhook", en: "Folder, email, or webhook" },
      retention: { it: "36 mesi", en: "36 months" },
      exports: { it: "Registro di audit completo", en: "Full audit log" },
      setup: { it: "Incontro iniziale e un referente", en: "Setup call and one contact" },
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
    it: "/mese per azienda cliente, minimo 5",
    en: "/month per client company, minimum 5",
  },
  desc: {
    it: "Per commercialisti.",
    en: "For accounting firms.",
  },
  cta: {
    it: "Parla con noi",
    en: "Talk to us",
  },
  summary: {
    it: "2 robot, 2 portali e 5 riparazioni al mese per ogni azienda. Un solo pannello per tutti i clienti, utenti dello studio illimitati. Consegna in cartella, per email o via webhook al gestionale, file conservati 12 mesi.",
    en: "2 robots, 2 portals and 5 repairs per month for each company. One dashboard for every client, unlimited firm users. Delivery to a folder, by email or by webhook to your accounting software, files kept for 12 months.",
  } as PlanText,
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
  summary: {
    it: "Configuriamo e collaudiamo un portale non coperto dai modelli pronti. Il prezzo dipende da accessi, 2FA e numero di passaggi. Si affianca a uno dei piani.",
    en: "We set up and test a portal the ready-made templates don't cover. The price depends on logins, 2FA and number of steps. Added to any plan.",
  } as PlanText,
};

export const ALL_PLANS_INCLUDED: PlanText = {
  it: "Accesso e mandato scritto confermati dal cliente: senza mandato nessun robot parte. Sessioni cifrate, dati in Europa, registro di ogni azione. Password e dati personali evidenti vengono mascherati prima di usare l'IA.",
  en: "Access and written mandate confirmed by the client: no robot runs without a mandate. Encrypted sessions, data in Europe, a log of every action. Passwords and obvious personal data are masked before AI is used.",
};

export const NOT_INCLUDED: PlanText = {
  it: "Portali di banche e fatture che passano già dal SdI.",
  en: "Bank portals and invoices already routed through Italy's SdI.",
};

export const PLAN_COMPARISON_ROWS: {
  label: PlanText;
  key: keyof CorePlan["limits"];
}[] = [
  { label: { it: "Robot", en: "Robots" }, key: "robots" },
  { label: { it: "Portali collegati", en: "Connected portals" }, key: "portals" },
  { label: { it: "Utenti", en: "Users" }, key: "users" },
  { label: { it: "Frequenza", en: "Frequency" }, key: "frequency" },
  { label: { it: "Riparazioni", en: "Repairs" }, key: "repairs" },
  { label: { it: "Consegna", en: "Delivery" }, key: "delivery" },
  { label: { it: "Conservazione file", en: "File retention" }, key: "retention" },
  { label: { it: "Esportazione", en: "Export" }, key: "exports" },
  { label: { it: "Configurazione", en: "Setup" }, key: "setup" },
  { label: { it: "Assistenza", en: "Support" }, key: "support" },
];

export function formatEuro(amount: number, locale: PlanLocale) {
  return amount.toLocaleString(locale === "it" ? "it-IT" : "en-GB", {
    style: "currency",
    currency: PRICING_META.currency,
    maximumFractionDigits: 0,
    useGrouping: "always",
  });
}
