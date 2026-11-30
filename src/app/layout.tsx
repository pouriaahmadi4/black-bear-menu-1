import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { brand } from "@/data/menu";

const vazir = Vazirmatn({
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.nameFa} | ${brand.name}`,
  description: brand.tagline,
  openGraph: {
    title: `${brand.nameFa} — ${brand.name}`,
    description: brand.tagline,
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans antialiased " suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
