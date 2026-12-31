// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AtlaRestaurantBrandingAustin from "./AtlaRestaurantBrandingAustin";
import Services from "./Services";
import { INDUSTRY_SERVICE_PAGES, RESTAURANT_BRANDING_GRAPH } from "@/lib/serviceSchema";
import { AUSTIN_ADDRESS, formatMetaTitle, MAX_META_TITLE_LENGTH } from "@shared/siteSeo";

vi.mock("@/hooks/use-analytics", () => ({ trackEvent: vi.fn() }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const PAGE = INDUSTRY_SERVICE_PAGES.restaurant;
const repo = (...parts: string[]) => path.resolve(import.meta.dirname, "../../..", ...parts);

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

function render(Page: ComponentType, location = "/") {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, enabled: false } } });
  const memory = memoryLocation({ path: location });
  act(() =>
    root.render(createElement(QueryClientProvider, { client }, createElement(Router, { hook: memory.hook }, createElement(Page)))),
  );
}

describe("/restaurant-branding-austin", () => {
  it("publishes a unique title, description, H1, canonical and indexable robots", () => {
    render(AtlaRestaurantBrandingAustin, PAGE.path);
    const main = container.querySelector("main") ?? container;
    const h1s = main.querySelectorAll("h1");
    expect(h1s).toHaveLength(1);
    expect(h1s[0]?.textContent).toBe("Restaurant branding for a dinner that has to live under a bigger name");
    expect(h1s[0]?.classList.contains("sr-only")).toBe(false);

    const title = formatMetaTitle(PAGE.metaTitle ?? "", "Atla");
    expect(title).toBe("Restaurant Branding Agency Austin | Atla");
    expect(title.length).toBeLessThanOrEqual(MAX_META_TITLE_LENGTH);
    expect(document.title).toBe(title);
    expect(PAGE.description.length).toBeLessThanOrEqual(160);
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(PAGE.description);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index,follow");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toMatch(/\/restaurant-branding-austin$/);

    for (const key of ["hospitality", "cpg", "wellness", "coffee", "beverage"] as const) {
      expect(PAGE.name).not.toBe(INDUSTRY_SERVICE_PAGES[key].name);
      expect(title).not.toBe(formatMetaTitle(INDUSTRY_SERVICE_PAGES[key].metaTitle ?? INDUSTRY_SERVICE_PAGES[key].name, "Atla"));
    }

    const headings = Array.from(main.querySelectorAll("h2")).map((node) => node.textContent);
    expect(headings).toEqual([
      "The brief came with the season",
      "Read as Acre's, and disappear into the field",
      "What was ready for the sign",
      "Casual on Tuesday, formal on Saturday",
      "Hiring a restaurant branding agency: what the work covers",
      "Comparing restaurant branding agencies",
      "Questions about the restaurants",
      "Working from Austin",
      "Tell us about the restaurant",
    ]);
    expect(headings.join(" ")).not.toMatch(/usually ask us for|Selected |Why .* hire|at a glance|Related reads/);

    expect(main.querySelector('a[href="/projects/rustico"]')).not.toBeNull();
    expect(main.querySelector('a[href="/projects/tigretigre"]')).not.toBeNull();
    expect(main.querySelector('a[href="/beverage-branding"]')).not.toBeNull();
    expect(main.querySelector('a[href="/branding-agency-austin"]')).not.toBeNull();
    expect(main.querySelector('a[href="/brief"]')).not.toBeNull();

    const text = main.textContent ?? "";
    expect(text).toContain("San José del Cabo");
    expect(text).toContain("Avenida Chapultepec");
    expect(text).toContain("Cam Watt");
    expect(text).toContain("Forevs");
    expect(text).toContain("Paolo Vincenti");
    expect(text).toContain("Michelin Green Star");
    expect(text).toContain("double-headed tiger");
    expect(text).toContain(AUSTIN_ADDRESS);
    expect(text).toContain("Alma Brava");
    expect(text).not.toMatch(/project page|listed under|The page says|Austin restaurant|increased|award|%/);

    const questions = Array.from(main.querySelectorAll(".longform-faq h3")).map((node) => node.textContent);
    expect(questions).toEqual(PAGE.faqItems.map((item) => item.question));
    const graph = RESTAURANT_BRANDING_GRAPH["@graph"];
    expect(graph.map((node) => node["@type"])).toEqual(["Organization", "Service", "FAQPage", "BreadcrumbList"]);
    const service = graph.find((node) => node["@type"] === "Service");
    expect(service).toMatchObject({
      name: "Restaurant branding",
      description: PAGE.description,
      url: "https://www.atla.design/restaurant-branding-austin",
    });
    const faq = graph.find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity).toHaveLength(8);
    faq.mainEntity.forEach((item, index) => {
      const node = main.querySelectorAll(".longform-faq")[index];
      expect(node?.querySelector("h3")?.textContent).toBe(item.name);
      expect(node?.querySelector("p")?.textContent).toBe(item.acceptedAnswer.text);
    });

    const home = readFileSync(repo("client/src/pages/Home.tsx"), "utf8");
    expect(home).toContain('<h1 className="sr-only">Atla, a strategy-led branding studio. Selected work.</h1>');
  });

  it("is prerendered into the sitemap the same way as the other industry pages", () => {
    const build = readFileSync(repo("script/build.ts"), "utf8");
    expect(build).toContain('"/restaurant-branding-austin": "AtlaRestaurantBrandingAustin"');
    expect(build).toMatch(
      /pathname:\s*"\/restaurant-branding-austin"[\s\S]*?includeInSitemap:\s*true[\s\S]*?industryServiceSchemaForPath\("\/restaurant-branding-austin"\)/,
    );
    for (const file of ["client/src/App.tsx", "client/src/AppRouter.tsx", "client/src/PrerenderApp.tsx"]) {
      expect(readFileSync(repo(file), "utf8"), file).toContain("AtlaRestaurantBrandingAustin");
    }
    expect(readFileSync(repo("client/src/AppRouter.tsx"), "utf8")).toContain('path="/restaurant-branding-austin"');
    expect(readFileSync(repo("client/public/llms.txt"), "utf8")).toContain(
      "- [Restaurant branding in Austin](https://www.atla.design/restaurant-branding-austin)",
    );
    expect(readFileSync(repo("client/public/llms.txt"), "utf8")).toContain(
      "- [Coffee shop branding](https://www.atla.design/coffee-shop-branding)",
    );
  });
});

describe("/services restaurant link", () => {
  it("adds restaurant branding without dropping the industry links already there", () => {
    render(Services, "/services");
    const hrefs = Array.from(container.querySelectorAll(".services-industries__list a")).map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/restaurant-branding-austin");
    for (const href of [
      "/hospitality-branding",
      "/coffee-shop-branding",
      "/cpg-branding",
      "/wellness-branding",
      "/saas-branding",
      "/startup-branding",
      "/beverage-branding",
    ]) {
      expect(hrefs).toContain(href);
    }
    const link = container.querySelector('.services-industries__list a[href="/restaurant-branding-austin"]');
    expect(link?.textContent).toBe("Restaurant branding in Austin");
    expect(link?.classList.contains("longform-link")).toBe(true);
  });
});
