export type PortalLayoutVersion = "v1" | "v2";

export interface DemoDocument {
  id: string;
  number: string;
  date: string;
  type: "Nota di credito" | "Addebito promozionale" | "Premio fine anno";
  amountEur: number;
  status: "Emessa" | "In liquidazione";
}

export interface PortalState {
  layoutVersion: PortalLayoutVersion;
  require2fa: boolean;
  documents: DemoDocument[];
}

export const DEMO_DOCUMENTS: DemoDocument[] = [
  { id: "nc-0418", number: "NC-2026/0418", date: "2026-12-18", type: "Nota di credito", amountEur: 2410.0, status: "Emessa" },
  { id: "nc-0419", number: "NC-2026/0419", date: "2026-12-19", type: "Addebito promozionale", amountEur: 890.5, status: "Emessa" },
  { id: "nc-0420", number: "NC-2026/0420", date: "2026-12-20", type: "Nota di credito", amountEur: 1145.0, status: "In liquidazione" },
  { id: "nc-0421", number: "PR-2026/0112", date: "2026-12-20", type: "Premio fine anno", amountEur: 4820.0, status: "Emessa" },
  { id: "nc-0422", number: "NC-2026/0422", date: "2026-12-21", type: "Nota di credito", amountEur: 630.25, status: "Emessa" },
];

export function createMinimalPdf(title: string, lines: string[]): Buffer {
  // Valid, dependency-free single-page PDF 1.4 generator for offline demo downloads.
  const escapePdf = (text: string) =>
    text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const streamLines = [
    "BT",
    "/F1 16 Tf",
    "50 760 Td",
    `(${escapePdf(title)}) Tj`,
    "/F1 11 Tf",
    "0 -28 Td",
    ...lines.flatMap((line) => [`(${escapePdf(line)}) Tj`, "0 -18 Td"]),
    "ET",
  ].join("\n");

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamLines, "utf8")} >> stream\n${streamLines}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let body = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, "utf8"));
    body += `${obj}\n`;
  }
  const xrefStart = Buffer.byteLength(body, "utf8");
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    const off = offsets[i] ?? 0;
    body += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(body, "utf8");
}
