/**
 * Verified TGS contact details: the single source for the menu, footer,
 * contact page and privacy notice. Leave a value as null until TGS confirms
 * it. Components hide anything that is null rather than inventing a value.
 *
 * In the test build this module is replaced by test/fixtures/contact-details.ts.
 */
export type ContactDetails = {
  source: "production" | "fixtures";
  /** Public enquiries address, e.g. "hello@example.com". */
  email: string | null;
  /** As it should be displayed, with country code, e.g. "+61 3 9000 0000". */
  phone: string | null;
  /** Office address as it should be displayed, one line per array item. */
  address: readonly string[] | null;
  /** Click-to-load map. Only shown together with an address. */
  map: {
    /** Embeddable map URL (iframe src) from the map provider. */
    embedUrl: string;
    /** Normal map page URL, used for "Open in maps" and without JavaScript. */
    linkUrl: string;
    provider: string;
  } | null;
};

export const contactDetails: ContactDetails = {
  source: "production",
  email: null,
  phone: null,
  address: null,
  map: null,
};
