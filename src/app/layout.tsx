import type { Metadata } from "next";
import "./globals.css";
import Salena from "@/fonts/Salena";
import Navbar from "@/components/ui/Navbar";
import Script from 'next/script';

export const metadata: Metadata = {
  title: "Pakistan Artificial Intelligence Lab — AI Education & Innovation",
  description: "Pakistan AI Lab offers world-class AI, Machine Learning, and IoT training, corporate upskilling, youth programs, and R&D services. NAVTTC certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=optional" rel="stylesheet" />
      </head>
      <body
        className={`${Salena.className} antialiased overflow-x-hidden select-none bg-black text-white`}
      >
        <header className="p-4 md:p-6">
          <Navbar />
        </header>
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JR84VW7E4F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JR84VW7E4F', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </body>
    </html>
  );
}
