"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Search, X } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { Dialog } from "@/components/app/Dialog";
import { FilterOptions } from "@/components/app/FilterOptions";
import { useApp } from "@/lib/app-store";
import {
  COLLECTED_DOCUMENTS,
  type CollectedDocument,
  type DocumentKind,
} from "@/lib/documents-data";

function formatEur(value: number | null, isIt: boolean) {
  if (value === null) return "—";
  return new Intl.NumberFormat(isIt ? "it-IT" : "en-GB", {
    style: "currency",
    currency: "EUR",
    useGrouping: "always",
  }).format(value);
}

function formatDate(iso: string, isIt: boolean) {
  return new Date(iso).toLocaleDateString(isIt ? "it-IT" : "en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function DocumentsPage() {
  const { state, markDocResent, notify } = useApp();
  const isIt = state.locale === "it";

  const [kind, setKind] = useState<DocumentKind | "all">("all");
  const [query, setQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<CollectedDocument | null>(null);
  const resentIds = useMemo(() => new Set(state.resentDocIds ?? []), [state.resentDocIds]);

  const docs = useMemo(() => {
    return COLLECTED_DOCUMENTS.filter((doc) => {
      if (doc.accountId !== state.activeAccountId) return false;
      if (kind !== "all" && doc.kind !== kind) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          doc.number.toLowerCase().includes(q) ||
          doc.portalName.toLowerCase().includes(q) ||
          doc.robotName.toLowerCase().includes(q) ||
          (doc.clientName ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.activeAccountId, kind, query]);

  const kindLabel = (k: DocumentKind) => {
    switch (k) {
      case "credit_note":
        return isIt ? "Nota di credito" : "Credit note";
      case "rebate":
        return isIt ? "Premio" : "Rebate";
      case "deduction":
        return isIt ? "Addebito" : "Deduction";
      case "report":
        return isIt ? "Report" : "Report";
    }
  };

  const statusBadge = (status: CollectedDocument["deliveryStatus"]) => {
    if (status === "delivered") {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E6F4F1] px-2 py-0.5 text-caption font-semibold text-[#086759]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0F7B6C]" />
          {isIt ? "Consegnato" : "Delivered"}
        </span>
      );
    }
    if (status === "pending") {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FEF3C7] px-2 py-0.5 text-caption font-semibold text-[#92400E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
          {isIt ? "In attesa" : "Pending"}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FDF2F0] px-2 py-0.5 text-caption font-semibold text-[#A83930]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C4554D]" />
        {isIt ? "Non consegnato" : "Not delivered"}
      </span>
    );
  };

  const handleExportCsv = () => {
    const header = "Numero,Tipo,Portale,Data,ImportoEUR,Formato,StatoConsegna\n";
    const rows = docs
      .map(
        (d) =>
          `"${d.number}","${kindLabel(d.kind)}","${d.portalName}","${d.issuedAt}",${d.amountEur ?? ""},${d.format},${d.deliveryStatus}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tiflow-documenti-${state.activeAccountId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(
      isIt ? "Archivio documenti esportato in CSV" : "Document archive exported to CSV",
      "success"
    );
  };

  const handleResend = (doc: CollectedDocument) => {
    markDocResent(doc.id, doc.number);
  };

  return (
    <AppShell>
      <div className="flex items-start sm:items-end justify-between gap-3">
        <div>
          <h1 className="page-title">
            {isIt ? "Documenti" : "Documents"}
          </h1>
          <p className="mt-0.5 text-sm text-[#615D59]">
            {isIt
              ? "Gli ultimi file raccolti dai portali e dove sono stati consegnati."
              : "The latest files collected from the portals and where they were delivered."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-[6px] border border-[#EAE9E6] bg-white px-3.5 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">{isIt ? "Esporta CSV" : "Export CSV"}</span>
          <span className="sm:hidden">CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <FilterOptions
          label={isIt ? "Filtra per tipo" : "Filter by type"}
          value={kind}
          onChange={setKind}
          options={[
            { id: "all", label: isIt ? "Tutti" : "All" },
            { id: "credit_note", label: isIt ? "Note di credito" : "Credit notes" },
            { id: "rebate", label: isIt ? "Premi" : "Rebates" },
            { id: "deduction", label: isIt ? "Addebiti" : "Deductions" },
            { id: "report", label: "Report" },
          ]}
        />

        <div className="relative flex-1 min-w-[180px] sm:flex-none sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-subtle)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isIt ? "Cerca numero o portale…" : "Search number or portal…"}
            className="h-11 lg:h-9 w-full rounded-[6px] border border-[#D4D3D0] bg-white pl-9 pr-3 text-sm text-[#191918] outline-none focus:border-[#0066C4]"
          />
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="mt-4 space-y-3 md:hidden">
        {docs.length === 0 ? (
          <div className="rounded-xl border border-[#EAE9E6] bg-white p-8 text-center text-sm text-[var(--ink-subtle)]">
            {isIt ? "Nessun documento trovato." : "No documents found."}
          </div>
        ) : (
          docs.map((doc) => {
            const effectiveStatus = resentIds.has(doc.id) ? "delivered" : doc.deliveryStatus;
            return (
              <div
                key={doc.id}
                className="rounded-xl border border-[#EAE9E6] bg-white p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-semibold text-[#191918]">
                      {doc.number}
                    </p>
                    <p className="text-caption text-[#615D59] truncate">
                      {doc.portalName}
                    </p>
                  </div>
                  {statusBadge(effectiveStatus)}
                </div>

                <div className="flex items-center justify-between text-caption text-[#615D59]">
                  <span>{kindLabel(doc.kind)} · {doc.format}</span>
                  <span className="font-semibold text-[#191918] tabular-nums">
                    {formatEur(doc.amountEur, isIt)}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[#F1F0EE] pt-2.5">
                  <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                    {formatDate(doc.issuedAt, isIt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-[#EAE9E6] px-2.5 py-1 text-caption font-semibold text-[#191918]"
                  >
                    {isIt ? "Apri" : "Open"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Desktop Table */}
      <div className="mt-4 hidden md:block overflow-x-auto rounded-xl border border-[#EAE9E6] bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#EAE9E6] bg-[#FAF9F7] text-caption font-semibold text-[#615D59]">
              <th className="px-5 py-3">{isIt ? "Documento" : "Document"}</th>
              <th className="px-4 py-3">{isIt ? "Tipo" : "Type"}</th>
              <th className="px-4 py-3">{isIt ? "Portale" : "Portal"}</th>
              <th className="px-4 py-3">{isIt ? "Data" : "Date"}</th>
              <th className="px-4 py-3 text-right">{isIt ? "Importo" : "Amount"}</th>
              <th className="px-4 py-3">{isIt ? "Consegna" : "Delivery"}</th>
              <th className="px-5 py-3 text-right">{isIt ? "Azioni" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F0EE]">
            {docs.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-[var(--ink-subtle)]">
                  {isIt ? "Nessun documento trovato." : "No documents found."}
                </td>
              </tr>
            ) : (
              docs.map((doc) => {
                const effectiveStatus = resentIds.has(doc.id) ? "delivered" : doc.deliveryStatus;
                return (
                  <tr key={doc.id} className="hover:bg-[#FAF9F7] transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="font-mono font-semibold text-[#191918] whitespace-nowrap">
                        {doc.number}
                      </span>
                      <p className="text-caption text-[var(--ink-subtle)]">
                        {doc.format} · {doc.fileSizeKb} KB
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[#615D59] whitespace-nowrap">
                      {kindLabel(doc.kind)}
                    </td>
                    <td className="px-4 py-3.5 text-[#615D59] whitespace-nowrap">
                      <Link
                        href={`/robots/${doc.robotId}`}
                        className="hover:text-[#0066C4] transition-colors"
                      >
                        {doc.portalName}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-[#615D59] tabular-nums whitespace-nowrap">
                      {formatDate(doc.issuedAt, isIt)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-[#191918] tabular-nums whitespace-nowrap">
                      {formatEur(doc.amountEur, isIt)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {statusBadge(effectiveStatus)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          className="inline-flex items-center gap-1 rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-caption font-medium text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                        >
                          {isIt ? "Apri" : "Open"}
                        </button>
                        {effectiveStatus !== "delivered" && (
                          <button
                            type="button"
                            onClick={() => handleResend(doc)}
                            className="order-first inline-flex items-center rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-caption font-medium text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                          >
                            {isIt ? "Reinvia" : "Resend"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Native Accessible Preview Dialog */}
      {previewDoc && (
        <Dialog
          label={previewDoc.number}
          onDismiss={() => setPreviewDoc(null)}
        >
          <div className="rounded-lg border border-[#EAE9E6] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-lg font-semibold text-[#191918]">
                  {previewDoc.number}
                </p>
                <p className="text-sm text-[#615D59]">
                  {kindLabel(previewDoc.kind)} · {previewDoc.portalName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-md p-1 text-[#615D59] hover:bg-[#F6F5F4]"
                aria-label={isIt ? "Chiudi" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-lg bg-[#F6F5F4] p-4 text-sm">
              <div>
                <dt className="text-caption text-[#615D59]">{isIt ? "Importo" : "Amount"}</dt>
                <dd className="font-semibold text-[#191918] tabular-nums">
                  {formatEur(previewDoc.amountEur, isIt)}
                </dd>
              </div>
              <div>
                <dt className="text-caption text-[#615D59]">{isIt ? "Formato" : "Format"}</dt>
                <dd className="font-semibold text-[#191918]">
                  {previewDoc.format} ({previewDoc.fileSizeKb} KB)
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-caption text-[#615D59]">{isIt ? "Destinazione" : "Destination"}</dt>
                <dd className="font-mono text-xs text-[#191918] break-all mt-0.5">
                  {previewDoc.destination}
                </dd>
              </div>
            </dl>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-[6px] border border-[#EAE9E6] bg-white px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
              >
                {isIt ? "Chiudi" : "Close"}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleResend(previewDoc);
                  setPreviewDoc(null);
                }}
                className="rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
              >
                {isIt ? "Reinvia ora" : "Resend now"}
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </AppShell>
  );
}
