import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { PrivacyNotice } from "@/features/contact/PrivacyNotice";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How the TGS Construction website handles information about you.",
  path: "/privacy",
});

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <PrivacyNotice />
    </main>
  );
}
