import type { Metadata } from "next";
import { AppProvider } from "@/lib/app-store";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiflow — Robot auto-riparanti per portali GDO | TiTech Digital",
  description:
    "Tiflow scarica note di credito, premi e report dai portali fornitori senza API. Quando il sito cambia, si ripara e verifica tutto prima di consegnare.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-[#191918] selection:bg-[#0075DE]/15 selection:text-[#0075DE]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
