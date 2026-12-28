import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import Script from "next/script";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import { JsonLd } from "@/components/JsonLd";
import { TopBar } from "@/components/TopBar";
import { site } from "@/data/site";
import { organizationSchema } from "@/lib/schema";
import "./globals.css";

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#141d26" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={rubik.variable}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <header data-testid="site-header">
          <TopBar />
          <HeaderBar />
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Effects />
        <JsonLd data={organizationSchema} />

        {/* Google Analytics, loaded last so it never slows the page */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${site.googleAnalyticsId}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.googleAnalyticsId}');`}
        </Script>
      </body>
    </html>
  );
}
