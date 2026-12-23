// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { formatMetaTitle } from "@shared/siteSeo";
import { LOTE2_PATHS, loteHrefAllowed } from "@/content/lote1Links";
import { LOTE_PAGES } from "@/content/lote1Pages";
import Home from "./Home";
import AtlaStartupBranding from "./AtlaStartupBranding";
import AtlaSaasBranding from "./AtlaSaasBranding";
import AtlaSaasRebranding from "./AtlaSaasRebranding";
import AtlaB2bSaasBranding from "./AtlaB2bSaasBranding";
import AtlaAiStartupBranding from "./AtlaAiStartupBranding";
import AtlaDevtoolsBranding from "./AtlaDevtoolsBranding";
import AtlaFintechBranding from "./AtlaFintechBranding";
import AtlaCybersecurityBranding from "./AtlaCybersecurityBranding";
import AtlaHealthtechBranding from "./AtlaHealthtechBranding";
import AtlaClimateTechBranding from "./AtlaClimateTechBranding";
import AtlaPitchDeckDesign from "./AtlaPitchDeckDesign";
import AtlaMotionDesign from "./AtlaMotionDesign";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const PAGES: Array<[string, ComponentType]> = [
  ["/saas-branding", AtlaSaasBranding],
  ["/startup-branding", AtlaStartupBranding],
  ["/saas-rebranding", AtlaSaasRebranding],
  ["/b2b-saas-branding", AtlaB2bSaasBranding],
  ["/ai-startup-branding", AtlaAiStartupBranding],
  ["/devtools-branding", AtlaDevtoolsBranding],
  ["/fintech-branding", AtlaFintechBranding],
  ["/cybersecurity-branding", AtlaCybersecurityBranding],
  ["/healthtech-branding", AtlaHealthtechBranding],
  ["/climate-tech-branding", AtlaClimateTechBranding],
  ["/pitch-deck-design", AtlaPitchDeckDesign],
  ["/motion-design", AtlaMotionDesign],
];

/** Links section 4 of the publication requires on each page. */
const REQUIRED_LINKS: Record<string, string[]> = {
  "/saas-branding": ["/saas-rebranding", "/b2b-saas-branding", "/brief", "/journal/how-to-select-a-branding-agency", "/journal/how-much-does-branding-cost"],
  "/startup-branding": ["/saas-branding", "/brief", "/ai-startup-branding", "/fintech-branding", "/healthtech-branding", "/climate-tech-branding", "/cybersecurity-branding", "/devtools-branding"],
  "/saas-rebranding": ["/saas-branding", "/brief"],
  "/b2b-saas-branding": ["/saas-branding", "/brief", "/ai-startup-branding", "/climate-tech-branding", "/cybersecurity-branding", "/devtools-branding", "/startup-branding", "/fintech-branding"],
  "/ai-startup-branding": ["/startup-branding", "/brief"],
  "/devtools-branding": ["/saas-branding", "/brief"],
  "/fintech-branding": ["/saas-branding", "/startup-branding", "/brief"],
  "/cybersecurity-branding": ["/b2b-saas-branding", "/saas-branding", "/brief"],
  "/healthtech-branding": ["/startup-branding", "/brief", "/fintech-branding"],
  "/climate-tech-branding": ["/startup-branding", "/brief"],
  "/pitch-deck-design": ["/startup-branding", "/brief"],
  "/motion-design": ["/saas-branding", "/brief"],
};

const STARTUP_DESCRIPTION =
  "Atla builds brand strategy and identity for startups before and after a raise. See the work for Anything AI and Pathize Health.";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
  })) as unknown as typeof window.matchMedia;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render(Page: ComponentType, pathname: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData(["/api/projects"], []);
  const memory = memoryLocation({ path: pathname });
  act(() => {
    root.render(
      createElement(QueryClientProvider, { client }, createElement(Router, { hook: memory.hook }, createElement(Page))),
    );
  });
}

function hrefs() {
  // Header and footer already link to /services. This checks links the page body adds.
  return Array.from(container.querySelectorAll("main a[href]")).map((anchor) => anchor.getAttribute("href") ?? "");
}

describe("lote 1 pages", () => {
  it("publishes exactly these twelve paths", () => {
    expect(PAGES.map(([pathname]) => pathname)).toEqual([
      "/saas-branding",
      "/startup-branding",
      "/saas-rebranding",
      "/b2b-saas-branding",
      "/ai-startup-branding",
      "/devtools-branding",
      "/fintech-branding",
      "/cybersecurity-branding",
      "/healthtech-branding",
      "/climate-tech-branding",
      "/pitch-deck-design",
      "/motion-design",
    ]);
  });

  it("keeps titles and descriptions inside the meta limits", () => {
    for (const page of LOTE_PAGES) {
      const title = formatMetaTitle(page.title, "Atla");
      expect(title, page.path).toBe(`${page.title} | Atla`);
      expect(title.length, page.path).toBeLessThanOrEqual(60);
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
    }
    const startupTitle = formatMetaTitle("Startup Branding Agency for Funded Startups", "Atla");
    expect(startupTitle).toBe("Startup Branding Agency for Funded Startups | Atla");
    expect(startupTitle.length).toBeLessThanOrEqual(60);
    expect(STARTUP_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("renders each page with one h1, the publication title, a self path, and no noindex", () => {
    for (const [pathname, Page] of PAGES) {
      act(() => root.unmount());
      root = createRoot(container);
      render(Page, pathname);

      const h1s = container.querySelectorAll("h1");
      expect(h1s, pathname).toHaveLength(1);
      const lote = LOTE_PAGES.find((page) => page.path === pathname);
      const title = lote?.title ?? "Startup Branding Agency for Funded Startups";
      const description = lote?.description ?? STARTUP_DESCRIPTION;
      if (lote) {
        expect(h1s[0].textContent, pathname).toBe(lote.h1);
        for (const heading of lote.copy.match(/^## .+$/gm) ?? []) {
          expect(container.textContent, `${pathname} ${heading}`).toContain(heading.slice(3).trim());
        }
      }
      else expect(h1s[0].textContent).toBe("Startup branding for companies about to raise, or just done");

      expect(document.title, pathname).toBe(`${title} | Atla`);
      expect(document.querySelector('meta[name="description"]')?.getAttribute("content"), pathname).toBe(description);
      expect(document.querySelector('meta[name="robots"]')?.getAttribute("content"), pathname).not.toMatch(/noindex/i);
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
      expect(canonical, pathname).toMatch(new RegExp(`${pathname}$`));

      const links = hrefs();
      for (const href of REQUIRED_LINKS[pathname]) {
        expect(links, `${pathname} -> ${href}`).toContain(href);
      }
      for (const href of links) {
        const bare = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
        if ((LOTE2_PATHS as readonly string[]).includes(bare)) {
          expect(loteHrefAllowed(pathname, bare), `${pathname} should not add ${bare}`).toBe(true);
        }
      }

      if (lote) {
        const graph = lote.schema["@graph"] as Array<{
          "@type"?: string;
          mainEntity?: Array<{ name: string; acceptedAnswer: { text: string } }>;
        }>;
        const faq = graph.find((node) => node["@type"] === "FAQPage");
        const questions = Array.from(container.querySelectorAll(".longform-faq"));
        expect(questions, pathname).toHaveLength(faq?.mainEntity?.length ?? 0);
        faq?.mainEntity?.forEach((item, index) => {
          const node = questions[index];
          expect(node.querySelector("h3")?.textContent, `${pathname} ${item.name}`).toBe(item.name);
          const answer = Array.from(node.querySelectorAll("p"))
            .map((paragraph) => paragraph.textContent ?? "")
            .join(" ")
            .replace(/\s+/g, " ")
            .trim();
          expect(answer, `${pathname} ${item.name}`).toBe(item.acceptedAnswer.text.replace(/\s+/g, " ").trim());
        });
      }
    }
  });

  it("corrects Anything and Pathize on startup branding and lists the verticals", () => {
    render(AtlaStartupBranding, "/startup-branding");
    const text = container.textContent ?? "";
    expect(text).not.toContain("sky-inspired");
    expect(text).not.toContain("clinical communication");
    expect(text).toContain("free of the glow");
    expect(text).toContain("Long COVID");
    expect(hrefs()).toEqual(expect.arrayContaining(["/projects/anything-ai", "/projects/pathize-health"]));
    expect(hrefs()).toEqual(expect.arrayContaining(["/cybersecurity-branding", "/devtools-branding"]));
    expect(text).toContain("If you are a funded security startup, see our cybersecurity branding.");
    expect(text).toContain("If you build developer tools, APIs or infrastructure, see our developer tools branding.");
  });

  it("lists eight startup FAQs that match the @graph FAQPage", () => {
    render(AtlaStartupBranding, "/startup-branding");
    const graph = (
      document.querySelector('script[type="application/ld+json"]')?.textContent
        ? JSON.parse(document.querySelector('script[type="application/ld+json"]')!.textContent!)
        : null
    ) as { "@graph"?: Array<{ "@type"?: string; mainEntity?: Array<{ name: string; acceptedAnswer: { text: string } }> }> } | null;
    const faq = graph?.["@graph"]?.find((node) => node["@type"] === "FAQPage");
    const questions = Array.from(container.querySelectorAll(".longform-faq"));
    expect(questions).toHaveLength(8);
    expect(faq?.mainEntity).toHaveLength(8);
    faq?.mainEntity?.forEach((item, index) => {
      const node = questions[index];
      expect(node.querySelector("h3")?.textContent).toBe(item.name);
      const answer = Array.from(node.querySelectorAll("p"))
        .map((paragraph) => paragraph.textContent ?? "")
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      expect(answer).toBe(item.acceptedAnswer.text.replace(/\s+/g, " ").trim());
    });
  });

  it("leaves the home h1 unchanged", () => {
    const source = readFileSync(path.resolve(import.meta.dirname, "Home.tsx"), "utf8");
    expect(source).toContain("Atla, a strategy-led branding studio. Selected work.");
    render(Home, "/");
    expect(container.querySelector("h1")?.textContent).toBe("Atla, a strategy-led branding studio. Selected work.");
  });
});
