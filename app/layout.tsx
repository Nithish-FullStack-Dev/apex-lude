import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Apex Lube | Automotive & Industrial Lubricants",
    template: "%s | Apex Lube",
  },
  description:
    "Explore Apex Lube automotive oils, industrial lubricants, greases and specialty products.",
};
const themeScript = String.raw`try{const saved=localStorage.getItem("apex-theme");const dark=saved?saved==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark)}catch(e){}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" className="font-sans antialiased">
        <div className="apex-ambient-background" aria-hidden="true" />
        <div className="relative">
          <SiteHeader />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
