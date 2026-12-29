export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  title: string;
  effectiveDate: string;
  disclaimer: string;
  contactEmail: string;
  sections: LegalSection[];
};

export const legalContent: {
  terms: LegalDoc;
  privacy: LegalDoc;
} = {
  terms: {
    title: "Terms & Conditions",
    effectiveDate: "December 29, 2026",
    disclaimer:
      "NORTH is a frontend portfolio showcase. Agency metrics, client names, and case studies are illustrative sample data.",
    contactEmail: "hello@north-showcase.example",
    sections: [
      {
        heading: "Scope of This Showcase",
        paragraphs: [
          "This site demonstrates landing-page structure, typography, and motion engineering. Nothing on this page constitutes a binding agency contract or guaranteed marketing return.",
        ],
      },
      {
        heading: "Intellectual Property",
        paragraphs: [
          "The NORTH wordmark, layout code, and component structure belong to the project author unless noted otherwise. Third-party photography remains subject to its respective license.",
        ],
      },
      {
        heading: "Acceptable Use",
        bullets: [
          "Do not scrape, mirror, or resell the site as a commercial template without permission.",
          "Do not submit sensitive personal data through demo contact drawers or placeholders.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    effectiveDate: "December 29, 2026",
    disclaimer:
      "NORTH is a frontend portfolio showcase and does not run backend databases, ad trackers, or server-side form storage by default.",
    contactEmail: "hello@north-showcase.example",
    sections: [
      {
        heading: "Data Collection",
        paragraphs: [
          "No account registration or behavioral profiling occurs on this static build. If you click an email or social link, your mail client or that platform handles the interaction under its own policy.",
        ],
      },
      {
        heading: "Local Storage & Preferences",
        paragraphs: [
          "Browser storage may only be used for non-essential UI state (such as reduced-motion or drawer toggles) if explicitly implemented.",
        ],
      },
    ],
  },
};
