import React from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { AuthProvider } from "@/components/auth-context";
import { RoleBasedSidebar } from "@/components/layout/sidebar";
import "./globals.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { ConditionalMainWrapper } from "@/components/conditional-main-wrapper";

export const metadata: Metadata = {
  title: "LoanHub - Loan Management System",
  description: "Professional loan management platform for borrowers, lenders, and loan officers",
  generator: "v0.app",
  manifest: "/manifest.json",
  keywords: ["loan management", "finance", "lending", "loan tracking"],
  authors: [{ name: "LoanHub" }],
  creator: "LoanHub",
  applicationName: "LoanHub",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LoanHub",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "LoanHub",
    title: "LoanHub - Loan Management System",
    description: "Professional loan management platform for borrowers, lenders, and loan officers",
  },
  twitter: {
    card: "summary",
    title: "LoanHub - Loan Management System",
    description: "Professional loan management platform for borrowers, lenders, and loan officers",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="LoanHub" />
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>
          <Toaster richColors position="top-right" />
          <div className="min-h-screen bg-background">
            <RoleBasedSidebar />
            <ConditionalMainWrapper>
              <Navbar />
              {children}
            </ConditionalMainWrapper>
          </div>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}