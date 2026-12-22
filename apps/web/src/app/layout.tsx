import type { Metadata } from "next";
import { AppProvider } from "@/lib/app-store";
import { PageTitle } from "@/components/PageTitle";
import "@fontsource-variable/source-sans-3";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tiflow.vercel.app"),
  // The tab title comes from PageTitle, which knows the language.
  description:
    "Tiflow scarica note di credito, premi e report dai portali fornitori senza API. Quando il sito cambia, si ripara e verifica tutto prima di consegnare.",
  openGraph: { title: "Robot che si riparano per i portali GDO", type: "website", locale: "it_IT", siteName: "Tiflow" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className="font-sans antialiased bg-white text-[#191918] selection:bg-[#0066C4]/15 selection:text-[#0066C4]">
        <AppProvider>
          <PageTitle />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
