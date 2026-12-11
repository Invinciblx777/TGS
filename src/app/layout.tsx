import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { AnalyticsConsent } from "@/features/analytics/AnalyticsConsent";
import { analyticsProvider } from "@/features/analytics/provider";
import { SiteFooter } from "@/features/navigation/SiteFooter";
import { SiteHeader } from "@/features/navigation/SiteHeader";
import { TestBuildNotice, isTestBuild } from "@/features/navigation/TestBuildNotice";
import { SITE_DESCRIPTION, SITE_NAME } from "@/features/seo/origin";
import { archivo } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // The fixture-backed test build must never be indexed.
  robots: isTestBuild ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <noscript>
          <style>{`[data-intro]{opacity:1!important;transform:none!important;clip-path:none!important}[data-intro-loader],[data-featured-tabs],[data-needs-js]{display:none!important}[data-featured-panel][hidden]{display:block!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <TestBuildNotice />
        {analyticsProvider && <AnalyticsConsent />}
        <MotionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
