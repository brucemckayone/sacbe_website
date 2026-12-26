import type { Metadata, Viewport } from "next";
import { Libre_Baskerville } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Footer, Header } from "@/components/Chrome";
import "./site.css";

const serif = Libre_Baskerville({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], display: "swap" });
const description = "Heirloom ceremonial cacao, grown by Kichwa families in the forest gardens of the Ecuadorian Amazon. Jungle Gold arrives in small drops. Join the list to hear first.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sacbe-ceremonial-cacao.com"),
  title: { default: "Sacbe Cacao: Jungle Gold ceremonial cacao", template: "%s | Sacbe Cacao" },
  description,
  openGraph: { type: "website", siteName: "Sacbe Cacao", description },
};
export const viewport: Viewport = { themeColor: "#f6ead2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body style={{ ["--serif" as any]: `${serif.style.fontFamily}, Georgia, serif` }}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
