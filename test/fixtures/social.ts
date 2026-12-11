/**
 * TEST FIXTURES: synthetic social profiles for the test build only.
 *
 * Aliased over src/features/navigation/social.ts when TGS_TEST_BUILD=1.
 * The reserved .example domain cannot reach a real account.
 */
import type { SocialProfiles } from "@/features/navigation/social";

export const socialProfiles: SocialProfiles = {
  source: "fixtures",
  profiles: [
    { network: "LinkedIn", href: "https://linkedin.example/tgs-fixture" },
    { network: "Instagram", href: "https://instagram.example/tgs-fixture" },
  ],
};
