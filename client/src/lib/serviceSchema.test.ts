import { describe, expect, it } from "vitest";
import { AUSTIN_ADDRESS } from "@shared/siteSeo";
import {
  AUSTIN_LOCAL_BODY,
  AUSTIN_LOCAL_ID,
  INDUSTRY_SERVICE_PAGES,
  STARTUP_BRANDING_GRAPH,
  CPG_BRANDING_GRAPH,
  RESTAURANT_BRANDING_GRAPH,
  buildServiceSchema,
  industryServiceSchemaForPath,
} from "./serviceSchema";

describe("Austin local schema", () => {
  const page = INDUSTRY_SERVICE_PAGES.brandingAgencyAustin;
  const schema = buildServiceSchema(page);
  const byType = (type: string) => schema.find((node) => node["@type"] === type);

  it("keeps the existing Service and points its provider at the local ProfessionalService", () => {
    const service = byType("Service");
    expect(service).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "A branding agency working from Austin",
      description:
        "A branding studio working from Austin. Brand strategy and identity for companies in the US and abroad. See work for Anything AI and Angeles Wellness.",
      url: "https://www.atla.design/branding-agency-austin",
      areaServed: ["United States", "Latin America"],
      provider: { "@id": AUSTIN_LOCAL_ID },
    });
    expect(AUSTIN_LOCAL_ID).toBe("https://www.atla.design/#local");
  });

  it("adds a ProfessionalService with the one PostalAddress and no telephone", () => {
    const local = byType("ProfessionalService");
    expect(local).toEqual({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://www.atla.design/#local",
      name: "Atla",
      url: "https://www.atla.design/",
      logo: "https://www.atla.design/figmaAssets/logo.svg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "600 Congress Ave, Fl 14",
        addressLocality: "Austin",
        addressRegion: "TX",
        postalCode: "78701",
        addressCountry: "US",
      },
      areaServed: ["United States", "Latin America"],
      sameAs: [
        "https://www.instagram.com/atla.design",
        "https://www.behance.net/atla",
        "https://www.linkedin.com/company/atlabrandingagency",
      ],
    });
    expect(JSON.stringify(schema)).not.toContain("telephone");
    expect(JSON.stringify(schema)).not.toMatch(/Suite 1400|Floor 14/);
    expect(() => JSON.parse(JSON.stringify(schema))).not.toThrow();
  });

  it("adds the four Austin FAQ answers, the same words as the page", () => {
    const faq = byType("FAQPage") as { url?: string; mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };
    expect(faq.url).toBe("https://www.atla.design/branding-agency-austin");
    expect(faq.mainEntity.map((item) => item.name)).toEqual([
      "Where is Atla based?",
      "Do you work with companies outside Austin?",
      "What does an Austin branding project with Atla include?",
      "How does a project start?",
    ]);
    expect(faq.mainEntity.map((item) => item.acceptedAnswer.text)).toEqual([
      `Atla is based in Austin, Texas, at ${AUSTIN_ADDRESS}. The team also works from Mexico City, Barcelona, Lima and Caracas.`,
      "Yes. We build brand strategy and identity for companies in the United States and abroad.",
      "A brand system at Atla is strategy, identity and guidelines, built by one team. When the job calls for it, the same team takes the system through a full build: website, decks, social and packaging.",
      "Every project follows the same steps, scaled to scope: read the market, talk to your people, pick the position, design the system, and hand it over.",
    ]);
    expect(AUSTIN_LOCAL_BODY).toBe(
      "Atla is based in Austin, Texas, at 600 Congress Ave, Fl 14, Austin, TX 78701. The team also works from Mexico City, Barcelona, Lima and Caracas. We build brand strategy and identity for companies in the United States and abroad.",
    );
  });

  it("leaves the other industry pages on their Organization provider", () => {
    const hospitality = buildServiceSchema(INDUSTRY_SERVICE_PAGES.hospitality);
    expect(hospitality.some((node) => node["@type"] === "ProfessionalService")).toBe(false);
    expect(hospitality.find((node) => node["@type"] === "Service")?.provider).toEqual({
      "@type": "Organization",
      name: "Atla",
      url: "https://www.atla.design",
    });
  });
});

describe("Startup branding @graph", () => {
  it("emits Organization, Service, eight FAQs and BreadcrumbList", () => {
    expect(industryServiceSchemaForPath("/startup-branding")).toBe(STARTUP_BRANDING_GRAPH);
    expect(STARTUP_BRANDING_GRAPH["@graph"].map((node) => node["@type"])).toEqual([
      "Organization",
      "Service",
      "FAQPage",
      "BreadcrumbList",
    ]);
    const faq = STARTUP_BRANDING_GRAPH["@graph"].find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string }>;
    };
    expect(faq.mainEntity).toHaveLength(8);
    expect(faq.mainEntity.map((item) => item.name)).toEqual(
      INDUSTRY_SERVICE_PAGES.startup.faqItems.map((item) => item.question),
    );
    expect(JSON.stringify(STARTUP_BRANDING_GRAPH)).not.toMatch(/—|–/);
  });
});

describe("CPG and restaurant @graph", () => {
  it("emits Organization, Service, FAQPage and BreadcrumbList for CPG", () => {
    expect(industryServiceSchemaForPath("/cpg-branding")).toBe(CPG_BRANDING_GRAPH);
    expect(CPG_BRANDING_GRAPH["@graph"].map((node) => node["@type"])).toEqual([
      "Organization",
      "Service",
      "FAQPage",
      "BreadcrumbList",
    ]);
    const faq = CPG_BRANDING_GRAPH["@graph"].find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string }>;
    };
    expect(faq.mainEntity.map((item) => item.name)).toEqual(
      INDUSTRY_SERVICE_PAGES.cpg.faqItems.map((item) => item.question),
    );
  });

  it("emits eight restaurant FAQs that match the page copy", () => {
    expect(industryServiceSchemaForPath("/restaurant-branding-austin")).toBe(RESTAURANT_BRANDING_GRAPH);
    const faq = RESTAURANT_BRANDING_GRAPH["@graph"].find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity).toHaveLength(8);
    expect(faq.mainEntity.map((item) => item.name)).toEqual(
      INDUSTRY_SERVICE_PAGES.restaurant.faqItems.map((item) => item.question),
    );
    expect(JSON.stringify(RESTAURANT_BRANDING_GRAPH)).not.toMatch(/—|–/);
  });
});
