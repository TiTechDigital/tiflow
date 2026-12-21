export type DocumentKind = "credit_note" | "rebate" | "deduction" | "report";

export interface CollectedDocument {
  id: string;
  accountId: "pmi" | "studio";
  number: string;
  kind: DocumentKind;
  portalName: string;
  robotId: string;
  robotName: string;
  clientName?: string;
  issuedAt: string;
  amountEur: number | null;
  format: "PDF" | "CSV" | "XLSX";
  fileSizeKb: number;
  deliveryStatus: "delivered" | "pending" | "failed";
  destination: string;
}

export const COLLECTED_DOCUMENTS: CollectedDocument[] = [
  {
    id: "doc-1",
    accountId: "pmi",
    number: "NC-2026/0418",
    kind: "credit_note",
    portalName: "Esselunga Fornitori",
    robotId: "rob-esselunga-nc",
    robotName: "Note di credito Esselunga",
    issuedAt: "2026-12-21T07:00:04Z",
    amountEur: 2410.0,
    format: "PDF",
    fileSizeKb: 142,
    deliveryStatus: "delivered",
    destination: "s3://tiflow-eu-prod/caseificio-piemonte/documenti",
  },
  {
    id: "doc-2",
    accountId: "pmi",
    number: "NC-2026/0419",
    kind: "credit_note",
    portalName: "Esselunga Fornitori",
    robotId: "rob-esselunga-nc",
    robotName: "Note di credito Esselunga",
    issuedAt: "2026-12-20T07:00:05Z",
    amountEur: 890.5,
    format: "PDF",
    fileSizeKb: 118,
    deliveryStatus: "delivered",
    destination: "s3://tiflow-eu-prod/caseificio-piemonte/documenti",
  },
  {
    id: "doc-3",
    accountId: "pmi",
    number: "PR-2026/Q4-01",
    kind: "rebate",
    portalName: "Coop Extranet",
    robotId: "rob-coop-premi",
    robotName: "Premi fine anno Coop",
    issuedAt: "2026-12-21T08:00:05Z",
    amountEur: 12480.0,
    format: "CSV",
    fileSizeKb: 38,
    deliveryStatus: "delivered",
    destination: "s3://tiflow-eu-prod/caseificio-piemonte/documenti",
  },
  {
    id: "doc-4",
    accountId: "pmi",
    number: "AD-2026/0114",
    kind: "deduction",
    portalName: "Conad Fornitori",
    robotId: "rob-conad-addebiti",
    robotName: "Addebiti & penali Conad",
    issuedAt: "2026-12-19T07:00:12Z",
    amountEur: 420.0,
    format: "XLSX",
    fileSizeKb: 64,
    deliveryStatus: "failed",
    destination: "s3://tiflow-eu-prod/caseificio-piemonte/documenti",
  },
  {
    id: "doc-5",
    accountId: "pmi",
    number: "SO-2026/W51",
    kind: "report",
    portalName: "Carrefour Supplier Hub",
    robotId: "rob-carrefour-sellout",
    robotName: "Report sell-out Carrefour",
    issuedAt: "2026-12-21T06:00:08Z",
    amountEur: null,
    format: "CSV",
    fileSizeKb: 215,
    deliveryStatus: "delivered",
    destination: "s3://tiflow-eu-prod/caseificio-piemonte/documenti",
  },
  {
    id: "s-doc-1",
    accountId: "studio",
    number: "NC-2026/0881",
    kind: "credit_note",
    portalName: "Esselunga · Salumificio Valsesia",
    robotId: "s-rob-1",
    robotName: "Valsesia · Note di credito Esselunga",
    clientName: "Salumificio Valsesia",
    issuedAt: "2026-12-21T07:02:14Z",
    amountEur: 5640.0,
    format: "PDF",
    fileSizeKb: 186,
    deliveryStatus: "delivered",
    destination: "https://gestionale.studiobianchi-no.it/api/tiflow/ingest",
  },
  {
    id: "s-doc-2",
    accountId: "studio",
    number: "PR-2026/Q4-09",
    kind: "rebate",
    portalName: "Coop · Riso del Vercellese",
    robotId: "s-rob-2",
    robotName: "Vercellese · Premi & bonus Coop",
    clientName: "Riso del Vercellese",
    issuedAt: "2026-12-21T08:01:02Z",
    amountEur: 9320.0,
    format: "CSV",
    fileSizeKb: 44,
    deliveryStatus: "delivered",
    destination: "https://gestionale.studiobianchi-no.it/api/tiflow/ingest",
  },
  {
    id: "s-doc-3",
    accountId: "studio",
    number: "AD-2026/0207",
    kind: "deduction",
    portalName: "Conad · Pastificio Novarese",
    robotId: "s-rob-3",
    robotName: "Novarese · Addebiti Conad",
    clientName: "Pastificio Novarese",
    issuedAt: "2026-12-21T06:55:19Z",
    amountEur: 315.4,
    format: "XLSX",
    fileSizeKb: 52,
    deliveryStatus: "pending",
    destination: "https://gestionale.studiobianchi-no.it/api/tiflow/ingest",
  },
];
