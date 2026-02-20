import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goede Acupunctuur | Acupunctuur en Chinese Geneeskunde Haarlem",
  description: "Acupunctuur en Traditionele Chinese Geneeskunde in Haarlem. Behandeling voor pijn, stress en meer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased font-sans">
        <div className="pt-[130px]">
          {children}
        </div>
      </body>
    </html>
  );
}
