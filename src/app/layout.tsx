import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Whenevr® — World-class design whenevr you need it.",
  description:
    "A monthly design subscription for startups, creators, and teams who need work done without the wait.",
  openGraph: {
    title: "Whenevr®",
    description:
      "A monthly design subscription for startups, creators, and teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-page font-sans text-text antialiased">
        {children}
      </body>
    </html>
  );
}
