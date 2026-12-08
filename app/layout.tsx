import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Apex Lubricants | Engineered to Move",
    template: "%s | Apex Lubricants",
  },
  description:
    "Explore automotive and industrial lubricants from Apex Lubricants Factory LLC in the UAE. Discover product ranges, applications, and ways to contact the team.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
