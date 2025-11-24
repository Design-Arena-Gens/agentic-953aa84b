import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avery Parker · Frontend Developer",
  description:
    "Three years of crafting resilient, user-focused interfaces with React and Angular.",
  openGraph: {
    title: "Avery Parker · Frontend Developer",
    description:
      "Three years of crafting resilient, user-focused interfaces with React and Angular.",
    url: "https://agentic-953aa84b.vercel.app",
    siteName: "Avery Parker Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Parker · Frontend Developer",
    description:
      "Three years of crafting resilient, user-focused interfaces with React and Angular.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-100 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/zone.js@0.14.7/dist/zone.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@angular/core@17.3.8/bundles/core.umd.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@angular/common@17.3.8/bundles/common.umd.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@angular/platform-browser@17.3.8/bundles/platform-browser.umd.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@angular/elements@17.3.8/bundles/elements.umd.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/angular-widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
