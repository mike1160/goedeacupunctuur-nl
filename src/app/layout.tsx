import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goede Acupunctuur | Acupunctuur en Chinese Geneeskunde Haarlem",
  description: "Acupunctuur en Traditionele Chinese Geneeskunde in Haarlem. Behandeling voor pijn, stress en meer.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://goedeacupunctuur.nl"),
  openGraph: {
    title: "Goede Acupunctuur | Acupunctuur Haarlem",
    description: "Acupunctuur, tuina, cupping en kruidengeneeskunde in Haarlem.",
    url: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" dir="ltr">
      <body className="antialiased font-sans">
        <div className="pt-[130px]">
          {children}
        </div>
      </body>
    </html>
  );
}
