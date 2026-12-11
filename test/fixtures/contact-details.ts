/**
 * TEST FIXTURES: synthetic contact details for the test build only.
 * The email domain is reserved (.test) and the phone number is in Ofcom's
 * range reserved for drama, so neither can reach a real person. The map
 * points at 0°, 0° in the Gulf of Guinea, not at any office.
 */
import type { ContactDetails } from "@/features/navigation/contact-details";

export const contactDetails: ContactDetails = {
  source: "fixtures",
  email: "enquiries@tgs-fixture.test",
  phone: "+44 20 7946 0000",
  address: ["Fixture address — not a TGS office", "0 Test Street"],
  map: {
    embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-0.05%2C-0.05%2C0.05%2C0.05&layer=mapnik",
    linkUrl: "https://www.openstreetmap.org/#map=12/0/0",
    provider: "OpenStreetMap",
  },
};
