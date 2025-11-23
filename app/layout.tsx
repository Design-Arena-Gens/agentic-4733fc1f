import type { Metadata } from "next";
import "./globals.css";
import { Cinzel, Inter } from "next/font/google";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "700"] });
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "G?bekli Tepe ? The Vault Opens",
  description:
    "A cinematic, interactive narrative exploring G?bekli Tepe ? the site that challenges history.",
  metadataBase: new URL("https://agentic-4733fc1f.vercel.app"),
  openGraph: {
    title: "G?bekli Tepe ? The Vault Opens",
    description:
      "A cinematic, interactive narrative exploring G?bekli Tepe ? the site that challenges history.",
    url: "https://agentic-4733fc1f.vercel.app",
    siteName: "G?bekli Tepe ? The Vault Opens",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "G?bekli Tepe ? The Vault Opens",
    description:
      "A cinematic, interactive narrative exploring G?bekli Tepe ? the site that challenges history."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body>
        <div className="app-bg" />
        {children}
      </body>
    </html>
  );
}
