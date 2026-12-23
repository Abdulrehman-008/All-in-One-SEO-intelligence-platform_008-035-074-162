import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const font = Manrope({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Rankwise — SEO Intelligence",
  description: "Research keywords, audit pages, plan content, and organize your SEO workflow in one workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
