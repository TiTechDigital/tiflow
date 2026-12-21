"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-store";
import { TiflowLogo } from "./TiflowLogo";

export function Recovery({ retry }: { retry?: () => void }) {
  const { state } = useApp();
  const it = state.locale === "it";
  return (
    <main className="mx-auto max-w-xl px-6 pt-[18vh]">
      <Link href="/" className="inline-flex items-center gap-2 font-semibold">
        <TiflowLogo /> Tiflow
      </Link>
      <h1 className="page-title mt-10">
        {retry
          ? it ? "Impossibile caricare la pagina" : "This page couldn’t load"
          : it ? "Pagina non trovata" : "Page not found"}
      </h1>
      <p className="mt-3 text-[#615D59]">
        {retry
          ? it ? "Riprova oppure torna all’elenco dei robot." : "Try again or return to your robots."
          : it ? "Controlla l’indirizzo o scegli un ambiente demo." : "Check the address or choose a demo workspace."}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        {retry ? (
          <button type="button" className="rounded-md bg-[#0066C4] px-4 py-2.5 font-semibold text-white" onClick={retry}>
            {it ? "Riprova" : "Try again"}
          </button>
        ) : (
          <Link className="rounded-md bg-[#0066C4] px-4 py-2.5 font-semibold text-white" href="/login">
            {it ? "Apri la demo" : "Open demo"}
          </Link>
        )}
        <Link className="font-semibold text-[#0066C4] hover:underline" href="/dashboard">
          {it ? "Tutti i robot" : "All robots"}
        </Link>
      </div>
    </main>
  );
}
