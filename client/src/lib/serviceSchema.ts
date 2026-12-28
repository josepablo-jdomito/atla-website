import {
  AUSTIN_ADDRESS,
  AUSTIN_ADDRESS_COUNTRY,
  AUSTIN_ADDRESS_LOCALITY,
  AUSTIN_ADDRESS_REGION,
  AUSTIN_POSTAL_CODE,
  AUSTIN_STREET_ADDRESS,
  ORGANIZATION_LOGO_URL,
  ORGANIZATION_NAME,
  SITE_ORIGIN,
  SOCIAL_PROFILES,
} from "../../../shared/siteSeo.ts";

/** ProfessionalService @id for /branding-agency-austin. The Service on that page points here. */
export const AUSTIN_LOCAL_ID = `${SITE_ORIGIN}/#local`;

const AUSTIN_BASED = `Atla is based in Austin, Texas, at ${AUSTIN_ADDRESS}. The team also works from Mexico City, Barcelona, Lima and Caracas.`;
const AUSTIN_ABROAD = "We build brand strategy and identity for companies in the United States and abroad.";

/** Visible paragraph under "Based in Austin, Texas". The FAQ reuses the same sentences. */
export const AUSTIN_LOCAL_BODY = `${AUSTIN_BASED} ${AUSTIN_ABROAD}`;

/**
 * Service + FAQPage JSON-LD for the industry landing pages. Shared by the pages
 * (runtime SeoHead) and script/build.ts (prerendered head), so both emit the same schema.
 */

export type ServiceFaqItem = {
  question: string;
  answer: string;
};

export type ServiceSchemaInput = {
  path: string;
  name: string;
  description: string;
  faqItems?: ReadonlyArray<{ question: string; answer: unknown }>;
};

export function buildServiceSchema({ path, name, description, faqItems }: ServiceSchemaInput) {
  const austinLocal = path === "/branding-agency-austin";
  const schema: Array<Record<string, unknown>> = [];

  if (austinLocal) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": AUSTIN_LOCAL_ID,
      name: ORGANIZATION_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: ORGANIZATION_LOGO_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: AUSTIN_STREET_ADDRESS,
        addressLocality: AUSTIN_ADDRESS_LOCALITY,
        addressRegion: AUSTIN_ADDRESS_REGION,
        postalCode: AUSTIN_POSTAL_CODE,
        addressCountry: AUSTIN_ADDRESS_COUNTRY,
      },
      areaServed: ["United States", "Latin America"],
      sameAs: SOCIAL_PROFILES.map((profile) => profile.href),
    });
  }

  schema.push({
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_ORIGIN}${path}`,
    areaServed: ["United States", "Latin America"],
    provider: austinLocal
      ? { "@id": AUSTIN_LOCAL_ID }
      : {
          "@type": "Organization",
          name: ORGANIZATION_NAME,
          url: SITE_ORIGIN,
        },
  });

  if (faqItems && faqItems.length > 0) {
    const faq: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: typeof item.answer === "string" ? item.answer : "",
        },
      })),
    };
    if (austinLocal) faq.url = `${SITE_ORIGIN}${path}`;
    schema.push(faq);
  }

  return schema;
}

export const INDUSTRY_SERVICE_PAGES = {
  hospitality: {
    path: "/hospitality-branding",
    name: "Hospitality branding that holds from the booking page to the room",
    description:
      "Brand strategy, identity, digital design and environmental guidelines for hotels, restaurants and travel brands.",
    faqItems: [
      {
        question: "How long does a full hospitality branding project take?",
        answer:
          "It depends on how many touchpoints, locations and approval layers there are. We set the timeline with you during scoping, before work starts.",
      },
      {
        question: "Do you work with properties that are already open?",
        answer:
          "Yes. Repositioning an open property is a different job from launching a new one. We keep what returning guests recognize and change the rest without confusing them.",
      },
      {
        question: "Can you handle environmental and signage design?",
        answer:
          "We design the system and give your signage vendors production-ready files and specs. We do not fabricate or install. We direct the people who do.",
      },
      {
        question: "What if we already have a logo but need everything else?",
        answer:
          "That is common. We check whether the mark can carry a full system or needs refinement, then build from there.",
      },
    ],
  },
  cpg: {
    path: "/cpg-branding",
    name: "CPG branding agency for products that get picked off the shelf",
    description:
      "Atla is a CPG branding agency for product brands: strategy, identity and packaging for Ando, Bovi Health, Oxylife and Tequila Unido.",
    faqItems: [
      {
        question: "What does a CPG branding agency do?",
        answer:
          "It decides how a product brand is positioned and then designs the identity, the packaging and the launch assets so the product is recognized on the shelf and on screen.",
      },
      {
        question: "Which CPG brands has Atla worked with?",
        answer: "Ando, Bovi Health, Oxylife and Tequila Unido, among others.",
      },
      {
        question: "Do you handle structural packaging design?",
        answer:
          "We design the graphics and the visual system. For structure and dielines, we work with your packaging supplier or a specialist we recommend.",
      },
      {
        question: "Can you work with existing manufacturer specs?",
        answer: "Yes. We design inside the substrate, print method and dieline your manufacturer gives us.",
      },
      {
        question: "How do you handle line extensions?",
        answer: "We build the first system to stretch. A new variant extends it instead of reopening it.",
      },
      {
        question: "What makes packaging shelf ready?",
        answer:
          "It is recognized from a distance, understood up close and consistent across the range. On Ando, the pouch explains the product in plain steps. On Tequila Unido, the work went past the front label to the case box and shipper artwork ready for the distributor.",
      },
      {
        question: "Can you design packaging for products sold both in stores and online?",
        answer:
          "Yes. We build one system so the product reads the same on the shelf, on a marketplace thumbnail and on its own product page. The launch assets for the website, ads and social come from the same identity as the pack.",
      },
    ],
  },
  wellness: {
    path: "/wellness-branding",
    name: "Wellness branding people can trust",
    description:
      "Brand strategy, identity, packaging and digital design for wellness and health companies that need to feel credible and warm at once.",
    faqItems: [
      {
        question: "Do you work with health tech and digital health platforms?",
        answer:
          "Yes. We have built brand systems for health-tech teams where the identity has to hold across the app, the marketing site and investor materials. For startups in other categories, see our startup branding.",
      },
      {
        question: "Can you help with supplement packaging specifically?",
        answer:
          "Yes. We do wellness packaging systems and launch assets, including SKU logic, hierarchy and DTC-ready visual standards.",
      },
      {
        question: "How do you handle messaging in regulated categories?",
        answer:
          "We write the messaging framework and flag claims that may need legal review. Final regulatory approval stays with your legal team.",
      },
      {
        question: "What is different about wellness branding?",
        answer:
          "The bar for trust is higher. Buyers are skeptical and do their research, so every visual and verbal signal has to be precise and still feel human.",
      },
    ],
  },
  coffee: {
    path: "/coffee-shop-branding",
    metaTitle: "Coffee Shop Branding Agency",
    name: "Coffee shop branding for the café and the bag",
    description:
      "Atla is a coffee shop branding agency for cafés and roasters. Coffee branding for the bag and the café. See the work for Pax & Beneficia and Baristio.",
    faqItems: [
      {
        question: "What does coffee shop branding cover?",
        answer:
          "On the coffee projects published here, it is the identity and the places that identity has to go. For Pax & Beneficia that is the logo and its animation, an icon, iconography, a pattern, the type system, the coffee bag, a box, labels, labels for the syrup bottles, and linocut illustrations on cups, totes, cans and shop windows. For Baristio it is brand identity, packaging and motion: a wordmark and a system that moves between packaging, space and experience.",
      },
      {
        question: "Do you brand roasters, or only cafés?",
        answer:
          "Both, when the roaster and the café are one company. Pax & Beneficia is a coffee roaster and café group, and it sells roasted coffee and handcrafted syrups online and over the counter. Baristio was designed to feel more than a café, and the identity covers packaging as well as the space.",
      },
      {
        question: "Can you rebrand a coffee company that already has shops?",
        answer:
          "Yes. Pax & Beneficia opened in Las Colinas in 2019. It is a coffee roaster and café group from Dallas-Fort Worth, and it came to Atla to bring the brand up to the mission. The identity had to work as a system because new locations kept opening. The case study is a rebrand.",
      },
      {
        question: "Is coffee shop branding the same as hospitality branding?",
        answer:
          "A café shares the guest and the room with hospitality, and Baristio is listed with that work. Coffee also has a product that leaves the shop. On Pax & Beneficia that product is the bag, the syrup labels, the cups and the shop windows. Hotels, restaurants and travel brands are on the hospitality branding page.",
      },
    ],
  },
  restaurant: {
    path: "/restaurant-branding-austin",
    metaTitle: "Restaurant Branding Agency Austin",
    name: "Restaurant branding for a dinner that has to live under a bigger name",
    description:
      "Atla is a restaurant branding agency working from Austin. See Rústico in San José del Cabo and TigreTigre in San Luis Potosí.",
    faqItems: [
      {
        question: "Where are the restaurants?",
        answer: `Rústico is an open-fire dinner at Acre, a resort and farm in San José del Cabo. TigreTigre is a sushi and sake restaurant on Avenida Chapultepec in San Luis Potosí. ${AUSTIN_BASED}`,
      },
      {
        question: "What did Rústico have to do beside Acre's restaurant?",
        answer:
          "Acre already had a brand and a family under it: a bar, the restaurant, weddings, treehouses. Rústico had to read as Acre's, the baby brother of a bigger restaurant to come, without competing with the reputation next door. A place like that cannot out-shout its setting. It has to disappear into it. Acre's restaurant holds a Michelin Green Star. We wrote Acre's brand architecture and brand book.",
      },
      {
        question: "What did the Rústico identity include?",
        answer:
          'Brand strategy and essence, the identity system and a brand book: primary and secondary logotypes, the "by Acre" lockup, color, Maison Neue with Caslon Ionic, a set of stamps, headline frames cut like flame, photography rules and social templates. Logo files and graphic elements were ready for the sign Cam Watt needed right away. Paolo Vincenti, co-owner, wrote: "We consider this approved."',
      },
      {
        question: "Where are Alma Brava and Tequila Unido?",
        answer:
          "Alma Brava is a mezcal from San Luis Potosí that began life as Xantolo. Tequila Unido is a tequila built alone by Carlos Alvarado, a Texan with roots in Jalisco. Both are on the beverage branding page.",
      },
      {
        question: "What does a restaurant branding agency do?",
        answer:
          "It decides how a restaurant should be understood and designs the identity that carries that decision, from the logo and type to menus, signage, packaging and the website.",
      },
      {
        question: "Do you only work with restaurants in Austin?",
        answer:
          "No. We are based in Austin, Texas, and the restaurant projects shown on this page are in San José del Cabo and San Luis Potosí.",
      },
      {
        question: "How is restaurant branding different from hospitality branding?",
        answer:
          "Restaurant branding focuses on a dining concept: its name, menu, signage and the way guests meet it. Hospitality branding covers hotels, resorts and the wider guest journey across a property.",
      },
      {
        question: "Can you brand a restaurant that opens inside a hotel or resort?",
        answer:
          "Yes. The new concept needs its own identity while staying clearly part of the property, which is the problem Rústico had to solve beside the restaurant Acre already ran.",
      },
    ],
  },
  beverage: {
    path: "/beverage-branding",
    metaTitle: "Beverage Branding Agency",
    name: "Beverage branding for a bottle that arrived in a costume",
    description:
      "Atla is a beverage branding agency for spirits. See the work for Tequila Unido and Alma Brava.",
    faqItems: [
      {
        question: "Which drinks does this page cover?",
        answer:
          "Alma Brava, a mezcal from San Luis Potosí that began life as Xantolo, and Tequila Unido, a tequila built alone by Carlos Alvarado, a Texan with roots in Jalisco.",
      },
      {
        question: "Why did Alma Brava change its name?",
        answer:
          "The old brand dressed the mezcal in the Day of the Dead the way a movie would. Anything tied to the Day of the Dead or a national holiday would keep the brand inside the costume. The name became Alma Brava, brave soul. The producer had asked for a complete renewal: a name, an identity and a seal. The work was made between 2020 and 2021. The Dieline and Packaging of the World both selected it in 2021, and the name was registered as a trademark the following year.",
      },
      {
        question: "Did Tequila Unido keep its name?",
        answer:
          'Yes. Carlos Alvarado came with a symbol, a bottle and a blue label, and the brand had to be clarified and kept. He registered the name, partnered with a family distillery in Arandas founded in 1915, and carried samples by bus to Dallas distributors. His brief said: "unido is how you order it."',
      },
      {
        question: "Where is the restaurant work?",
        answer:
          "Rústico, an open-fire dinner at Acre in San José del Cabo, and TigreTigre, a sushi and sake restaurant on Avenida Chapultepec in San Luis Potosí, are on the restaurant branding page. Coffee shops and roasters are on the coffee shop branding page. Packaging for Ando, Bovi Health, Oxylife and Tequila Unido is also on the CPG branding page.",
      },
    ],
  },
  saas: {
    path: "/saas-branding",
    name: "SaaS branding that does not look like everyone else's",
    description: "Positioning, identity systems, website design and sales materials for SaaS teams.",
    faqItems: [
      {
        question: "Can you work with our existing product design system?",
        answer:
          "Yes. We can fit the new brand to your existing product tokens, or carry the brand further into the product where it needs it.",
      },
      {
        question: "Do you design actual product UI?",
        answer:
          "We design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product design team.",
      },
      {
        question: "What about pitch decks?",
        answer:
          "Included in most SaaS scopes. We build a master template and the key slides, so your team can update the deck and keep it consistent.",
      },
      {
        question: "How fast can you move?",
        answer: "We scope the work around your launch or your raise, and run focused sprints when timing is tight.",
      },
    ],
  },
  saasRebranding: {
    path: "/saas-rebranding",
    name: "SaaS rebranding for software that has outgrown its launch brand",
    description:
      "Atla rebuilds brand strategy and identity for SaaS companies that have outgrown the launch brand. See the rebrand work for Anything AI.",
    faqItems: [],
  },
  startup: {
    path: "/startup-branding",
    name: "Startup branding for companies about to raise, or just done",
    description:
      "Atla builds brand strategy and identity for startups before and after a raise. See the work for Anything AI and Pathize Health.",
    faqItems: [
      {
        question: "Should we rebrand before or after we raise?",
        answer:
          "If the round is close, fix what investors will see first: the story, the deck and the site. If the round just closed, rebrand before the money turns into hires and campaigns, so growth amplifies the right brand.",
      },
      {
        question: "Do we need a full rebrand or just a new logo?",
        answer: "Often neither on its own. We diagnose first. If the logo works and the messaging does not, we fix the messaging.",
      },
      {
        question: "Can you work with our existing product design system?",
        answer:
          "Yes. We can align a new brand system to existing product tokens, or extend the brand into a broader product expression where it is needed.",
      },
      {
        question: "Do you design pitch decks?",
        answer:
          "Yes. We build master templates and key slides so the team can keep the deck consistent after we hand it over.",
      },
      {
        question: "We are pre-seed. Is it too early?",
        answer:
          "Usually, for a full rebrand. At that stage you need a clean, credible identity that does not work against you in a pitch meeting. The full system comes after product-market fit.",
      },
      {
        question:
          "Our website, pitch deck, and product look like three different companies. Who can unify everything before we launch?",
        answer:
          "Atla does that work before launch. We settle one positioning first, then design the identity, the website and the deck from it, so the site, the deck and the product tell the same story. Anything AI, an AI app builder, came to Atla with a launch date on the calendar and a brand to rebuild before it. We diagnose what is broken first.",
      },
      {
        question: "Should a seed-stage startup hire a branding agency or a freelancer before launching?",
        answer:
          "It depends on how many pieces have to match. A freelancer can be a good fit for one piece, such as a logo. If your positioning, website and deck need to tell the same story before launch, one team that owns all of them avoids drift between pieces. At Atla, strategy comes before design, and the people in the kickoff do the work.",
      },
      {
        question:
          "We have a launch date on the calendar and need to rebuild our brand before it. Can you rebrand us before we launch?",
        answer:
          "Yes. A launch is a good moment to settle the brand, because customers, investors and buyers meet the company at once. Anything AI, an AI app builder, came to Atla with a launch date on the calendar and a brand to rebuild before it, and chose a new name in the middle of the project. We scope the work around your date and tell you honestly what fits before it.",
      },
    ],
  },
  brandingAgencyAustin: {
    path: "/branding-agency-austin",
    name: "A branding agency working from Austin",
    description:
      "A branding studio working from Austin. Brand strategy and identity for companies in the US and abroad. See work for Anything AI and Angeles Wellness.",
    faqItems: [
      {
        question: "Where is Atla based?",
        answer: AUSTIN_BASED,
      },
      {
        question: "Do you work with companies outside Austin?",
        answer: `Yes. ${AUSTIN_ABROAD}`,
      },
      {
        question: "What does an Austin branding project with Atla include?",
        answer:
          "A brand system at Atla is strategy, identity and guidelines, built by one team. When the job calls for it, the same team takes the system through a full build: website, decks, social and packaging.",
      },
      {
        question: "How does a project start?",
        answer:
          "Every project follows the same steps, scaled to scope: read the market, talk to your people, pick the position, design the system, and hand it over.",
      },
    ],
  },
} satisfies Record<string, ServiceSchemaInput & { faqItems: ServiceFaqItem[]; metaTitle?: string }>;

/** Exact @graph JSON-LD for /startup-branding, shared by the page and the prerender. */
export const STARTUP_BRANDING_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.atla.design/#organization",
      name: "Atla",
      url: "https://www.atla.design/",
      logo: "https://www.atla.design/figmaAssets/logo.svg",
      sameAs: [
        "https://www.instagram.com/atla.design",
        "https://www.behance.net/atla",
        "https://www.linkedin.com/company/atlabrandingagency",
      ],
      knowsAbout: [
        "Startup branding",
        "Fintech branding",
        "SaaS branding",
        "Brand strategy",
        "Brand identity",
        "Website design",
        "Pitch deck design",
      ],
      areaServed: ["United States", "Latin America"],
    },
    {
      "@type": "Service",
      "@id": "https://www.atla.design/startup-branding#service",
      name: "Startup branding",
      serviceType: "Brand strategy and identity for startups before launch",
      url: "https://www.atla.design/startup-branding",
      description:
        "Atla is a startup branding agency. Before launch, we make your positioning, website and deck tell the same story. See the Anything AI case.",
      provider: { "@id": "https://www.atla.design/#organization" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Founders and leaders of startups preparing to launch",
      },
      areaServed: ["United States", "Latin America"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.atla.design/startup-branding#faq",
      mainEntity: INDUSTRY_SERVICE_PAGES.startup.faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.atla.design/startup-branding#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.atla.design/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.atla.design/services" },
        { "@type": "ListItem", position: 3, name: "Startup branding", item: "https://www.atla.design/startup-branding" },
      ],
    },
  ],
};

function faqGraphEntity(faqItems: ReadonlyArray<ServiceFaqItem>) {
  return faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));
}

/** Exact @graph JSON-LD for /cpg-branding, shared by the page and the prerender. */
export const CPG_BRANDING_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.atla.design/#organization",
      name: "Atla",
      url: "https://www.atla.design/",
      logo: "https://www.atla.design/figmaAssets/logo.svg",
      sameAs: [
        "https://www.instagram.com/atla.design",
        "https://www.behance.net/atla",
        "https://www.linkedin.com/company/atlabrandingagency",
      ],
      knowsAbout: ["CPG branding", "Packaging design", "Brand strategy", "Brand identity", "Retail brand systems"],
      areaServed: ["United States", "Latin America"],
    },
    {
      "@type": "Service",
      "@id": "https://www.atla.design/cpg-branding#service",
      name: "CPG branding agency for products that get picked off the shelf",
      serviceType: "Brand strategy, identity and packaging for CPG companies",
      url: "https://www.atla.design/cpg-branding",
      description:
        "Atla is a CPG branding agency for product brands: strategy, identity and packaging for Ando, Bovi Health, Oxylife and Tequila Unido.",
      areaServed: ["United States", "Latin America"],
      provider: {
        "@type": "Organization",
        "@id": "https://www.atla.design/#organization",
        name: "Atla",
        url: "https://www.atla.design/",
      },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Founders and brand leaders of consumer packaged goods companies",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.atla.design/cpg-branding#faq",
      mainEntity: faqGraphEntity(INDUSTRY_SERVICE_PAGES.cpg.faqItems),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.atla.design/cpg-branding#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.atla.design/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.atla.design/services" },
        { "@type": "ListItem", position: 3, name: "CPG branding", item: "https://www.atla.design/cpg-branding" },
      ],
    },
  ],
};

/** Exact @graph JSON-LD for /restaurant-branding-austin, shared by the page and the prerender. */
export const RESTAURANT_BRANDING_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.atla.design/#organization",
      name: "Atla",
      url: "https://www.atla.design/",
      logo: "https://www.atla.design/figmaAssets/logo.svg",
      sameAs: [
        "https://www.instagram.com/atla.design",
        "https://www.behance.net/atla",
        "https://www.linkedin.com/company/atlabrandingagency",
      ],
      knowsAbout: ["Restaurant branding", "Hospitality branding", "Brand strategy", "Brand identity", "Website design"],
      areaServed: ["United States", "Latin America"],
    },
    {
      "@type": "Service",
      "@id": "https://www.atla.design/restaurant-branding-austin#service",
      name: "Restaurant branding",
      serviceType: "Brand strategy and identity for restaurants",
      url: "https://www.atla.design/restaurant-branding-austin",
      description:
        "Atla is a restaurant branding agency working from Austin. See Rústico in San José del Cabo and TigreTigre in San Luis Potosí.",
      areaServed: ["United States", "Latin America"],
      provider: {
        "@type": "Organization",
        "@id": "https://www.atla.design/#organization",
        name: "Atla",
        url: "https://www.atla.design/",
      },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Restaurant owners and hospitality groups opening or repositioning a dining concept",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.atla.design/restaurant-branding-austin#faq",
      mainEntity: faqGraphEntity(INDUSTRY_SERVICE_PAGES.restaurant.faqItems),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.atla.design/restaurant-branding-austin#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.atla.design/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.atla.design/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Restaurant branding",
          item: "https://www.atla.design/restaurant-branding-austin",
        },
      ],
    },
  ],
};

/** Prerendered JSON-LD by route, for script/build.ts. */
export function industryServiceSchemaForPath(pathname: string) {
  if (pathname === "/startup-branding") return STARTUP_BRANDING_GRAPH;
  if (pathname === "/cpg-branding") return CPG_BRANDING_GRAPH;
  if (pathname === "/restaurant-branding-austin") return RESTAURANT_BRANDING_GRAPH;
  const page = Object.values(INDUSTRY_SERVICE_PAGES).find((entry) => entry.path === pathname);
  return page ? buildServiceSchema(page) : undefined;
}
