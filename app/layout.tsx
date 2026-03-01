import type { Metadata } from "next";
import { Geist_Mono, Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Angel's World International Academy | Excellence in Education",
  description:
    "Angel's World International Academy offers world-class education from Nursery to Grade 10. Admissions open for 2026-27. Located in Kathmandu, Nepal.",
  keywords: [
    "international school",
    "academy",
    "education",
    "admissions",
    "Kathmandu",
    "Nepal",
    "nursery",
    "primary",
    "secondary",
  ],
  openGraph: {
    title: "Angel's World International Academy",
    description: "Excellence in education from Nursery to Grade 10.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${lato.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
