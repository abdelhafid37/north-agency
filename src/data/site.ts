export const content = {
  HEADER: {
    logoKey: "north-mark",
    navItems: [
      { label: "Home", href: "#home" },
      { label: "Our Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "About us", href: "#about" },
      { label: "Contact us", href: "#contact" },
    ],
    cta: { label: "Get in Touch", href: "#contact" },
  },

  HERO: {
    tagline: "NORTH",
    display: "DIGITAL MARKETING AGENCY",
    description:
      "We help B2B and consumer brands fix leaky funnels, rank for high-intent search, and turn ad spend into predictable revenue.",
    getInTouch: { label: "Get in Touch", href: "#contact" },
    learnMore: { label: "Learn More", href: "#about" },
    image: {
      src: "/images/hero-studio.jpg",
      alt: "NORTH strategy team reviewing campaign metrics in a sunlit studio",
    },
  },

  ABOUT: {
    title: "About us",
    descriptions: [
      "Most agencies sell impressions and vanity reports. We work directly with founders and marketing leads to build fast landing pages, clean attribution, and acquisition channels that pay for themselves.",
      "Every sprint is tied to pipeline velocity, acquisition efficiency, and compounding organic growth.",
    ],
    matrices: [
      { name: "Client Retention", percentage: 96 },
      { name: "Account Expansion", percentage: 88 },
      { name: "Lower CAC", percentage: 62 },
      { name: "Organic Pipeline", percentage: 79 },
      { name: "On-Time Launches", percentage: 85 },
    ],
  },

  SERVICES: {
    title: "Our Service",
    description:
      "Full-funnel execution tailored to your revenue goals—from high-speed landing systems to paid search.",
    cta: { label: "Schedule Discussion", href: "#contact" },
    list: [
      {
        iconKey: "globe",
        title: "Web & App Development",
        description:
          "Fast marketing sites and landing pages engineered to load under a second and convert paid traffic.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
      {
        iconKey: "share",
        title: "Social Media Marketing",
        description:
          "Short-form creative testing and organic distribution built around real customer objections.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
      {
        iconKey: "mail",
        title: "Email Marketing",
        description:
          "Lifecycle flows, onboarding sequences, and segmented campaigns that bring buyers back.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
      {
        iconKey: "search",
        title: "Search Engine Marketing",
        description:
          "Technical site fixes, comparison pages, and content built to capture buyers ready to switch.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
      {
        iconKey: "layers",
        title: "Creative & Content",
        description:
          "Ad variations, editorial guides, and modular landing assets shipped in weekly testing sprints.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
      {
        iconKey: "bar-chart",
        title: "Digital Marketing & PPC",
        description:
          "Google and paid social accounts managed strictly around contribution margin, not cheap clicks.",
        questionCta: { label: "Ask about scope", href: "#contact" },
        cta: { label: "Get in Touch", href: "#contact" },
      },
    ],
  },

  WORK: {
    title: "Our Work",
    description:
      "Selected client engagements with measurable pipeline or conversion lift.",
    cta: { label: "View All", href: "#contact" },
    list: [
      {
        pill: "SEO Optimization",
        title: "How Northstar Doubled Organic Demo Requests in Six Months",
        description:
          "Cleaned up crawl errors, consolidated thin pages, and built 35 comparison hubs targeting buyers evaluating vendors.",
        state: { percentage: "+90%", label: "Qualified demos" },
        image: {
          src: "/images/work-seo.jpg",
          alt: "Analytics workspace showing organic search growth for Northstar",
        },
      },
      {
        pill: "Social Media Management",
        title: "Cutting Paid Social CPA for Veloce’s Seasonal Drops",
        description:
          "Replaced polished studio ads with founder-led hooks and tighter landing page matching across paid social.",
        state: { percentage: "+75%", label: "Engagement lift" },
        image: {
          src: "/images/work-social.jpg",
          alt: "Creative director reviewing short-form video hooks for Veloce",
        },
      },
      {
        pill: "Brand Strategy",
        title: "Repositioning Kova Home Ahead of a Three-City Expansion",
        description:
          "Rebuilt core web presence, clarified pricing tiers, and launched localized search campaigns across three metros.",
        state: { percentage: "+50%", label: "Brand recall" },
        image: {
          src: "/images/work-brand.jpg",
          alt: "Editorial packaging and print samples for Kova Home",
        },
      },
    ],
  },

  TEAM: {
    title: "Meet Our Team",
    description:
      "Senior operators who stay on your account from kickoff to launch.",
    list: [
      {
        name: "Elena Vance",
        role: "Managing Partner",
        imageSrc: "/images/team-1.jpg",
      },
      {
        name: "Marcus Reid",
        role: "VP of Growth",
        imageSrc: "/images/team-2.jpg",
      },
      {
        name: "Hannah Park",
        role: "Creative Director",
        imageSrc: "/images/team-3.jpg",
      },
      {
        name: "Rachel Bennett",
        role: "Head of SEO",
        imageSrc: "/images/team-4.jpg",
      },
      {
        name: "Devon Brooks",
        role: "Paid Media Lead",
        imageSrc: "/images/team-5.jpg",
      },
    ],
  },

  TESTIMONIALS: {
    title: "What Client Says",
    description:
      "Direct notes from marketing leaders after working with NORTH.",
    list: [
      {
        client: {
          name: "Karen Fox",
          role: "VP Marketing, Northstar",
          imageSrc: "/images/client-1.jpg",
        },
        feedback:
          "No fluff or 60-slide decks. They fixed our technical SEO debt in month one and our inbound demo pipeline doubled by quarter two.",
      },
      {
        client: {
          name: "Leslie Alexander",
          role: "CMO, Veloce",
          imageSrc: "/images/client-2.jpg",
        },
        feedback:
          "Finally a team that looks at actual margin instead of ROAS screenshots. Our landing page conversion rate jumped within three weeks.",
      },
    ],
  },

  CTA: {
    title: "Ready To Launch Your Digital Marketing Project?",
    description:
      "Book a 30-minute strategy audit with our senior growth leads.",
    cta: { label: "Get in Touch", href: "#contact" },
  },

  FOOTER: {
    logoKey: "north-mark",
    description:
      "Performance marketing and conversion-focused web builds for teams that care about unit economics.",
    navItems: [
      {
        title: "Menu",
        list: [
          { label: "Home", href: "#home" },
          { label: "Our Work", href: "#work" },
          { label: "Services", href: "#services" },
          { label: "About us", href: "#about" },
          { label: "Contact us", href: "#contact" },
        ],
      },
      {
        title: "Services",
        list: [
          { label: "Web & App Dev", href: "#services" },
          { label: "SEO", href: "#services" },
          { label: "Paid Media", href: "#services" },
          { label: "Email Flows", href: "#services" },
          { label: "Creative", href: "#services" },
        ],
      },
      {
        title: "Social Media",
        list: [
          { label: "LinkedIn", href: "https://linkedin.com" },
          { label: "X / Twitter", href: "https://x.com" },
          { label: "Instagram", href: "https://instagram.com" },
          { label: "YouTube", href: "https://youtube.com" },
        ],
      },
    ],
    copyright: (year: number | string) =>
      `© ${year} NORTH. All rights reserved.`,
    termsAndConditions: { label: "Terms & Conditions", href: "/terms" },
    privacyPolicy: { label: "Privacy Policy", href: "/privacy" },
  },
};
