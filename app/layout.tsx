import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { Footer } from "./components/Footer";
import { PageTransition } from "./components/motion/Motion";

export const metadata: Metadata = {
  title: {
    default: "Apex Lubricants | Engineered to Move",
    template: "%s | Apex Lubricants",
  },
  description:
    "Explore automotive and industrial lubricants from Apex Lubricants Factory LLC in the UAE. Discover product ranges, applications, and ways to contact the team.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top" className="overflow-x-clip antialiased">
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
