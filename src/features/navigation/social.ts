/**
 * Verified TGS social profiles for the footer (K5, G4).
 *
 * Empty until TGS confirms each profile URL. With no profiles the footer
 * shows no social row and no heading. Add one entry per network, in the
 * order they should appear, using the full https URL of the official TGS
 * profile.
 *
 * In the test build this module is replaced by test/fixtures/social.ts.
 */
export type SocialNetwork = "LinkedIn" | "Instagram" | "Facebook" | "X" | "YouTube";

export type SocialProfile = {
  network: SocialNetwork;
  /** Full https URL of the official profile. */
  href: string;
};

export type SocialProfiles = {
  source: "production" | "fixtures";
  profiles: readonly SocialProfile[];
};

export const socialProfiles: SocialProfiles = {
  source: "production",
  profiles: [],
};
