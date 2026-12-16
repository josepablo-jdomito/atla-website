// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AtlaCoffeeShopBranding from "./AtlaCoffeeShopBranding";
import Services from "./Services";
import { INDUSTRY_SERVICE_PAGES, buildServiceSchema } from "@/lib/serviceSchema";
import { formatMetaTitle, MAX_META_TITLE_LENGTH } from "@shared/siteSeo";

vi.mock("@/hooks/use-analytics", () => ({ trackEvent: vi.fn() }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const PAGE = INDUSTRY_SERVICE_PAGES.coffee;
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

describe("/coffee-shop-branding", () => {
  it("publishes a unique title, description, H1, canonical and indexable robots", () => {
    render(AtlaCoffeeShopBranding, PAGE.path);
    const main = container.querySelector("main") ?? container;
    const h1s = main.querySelectorAll("h1");
    expect(h1s).toHaveLength(1);
    expect(h1s[0]?.textContent).toBe("Coffee shop branding for the café and the bag");
    expect(h1s[0]?.classList.contains("sr-only")).toBe(false);

    const title = formatMetaTitle(PAGE.metaTitle ?? "", "Atla");
    expect(title).toBe("Coffee Shop Branding Agency | Atla");
    expect(title.length).toBeLessThanOrEqual(MAX_META_TITLE_LENGTH);
    expect(document.title).toBe(title);
    expect(PAGE.description.length).toBeLessThanOrEqual(160);
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(PAGE.description);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index,follow");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toMatch(/\/coffee-shop-branding$/);

    const headings = Array.from(main.querySelectorAll("h2")).map((node) => node.textContent);
    expect(headings).toEqual([
      "Pax & Beneficia already had the cafés",
      "Baristio had to feel like more than a café",
      "One brand, two directions",
      "Questions about coffee shop branding",
      "When the brief is the room as well as the coffee",
      "Tell us about the coffee company",
    ]);
    expect(headings.join(" ")).not.toMatch(/usually ask us for|Selected coffee|Why coffee|at a glance|Related reads/);

    expect(main.querySelector('a[href="/projects/pax-and-beneficia"]')).not.toBeNull();
    expect(main.querySelector('a[href="/projects/baristio"]')).not.toBeNull();
    expect(main.querySelector('a[href="/hospitality-branding"]')).not.toBeNull();
    expect(main.querySelector('a[href="/brief"]')).not.toBeNull();

    const text = main.textContent ?? "";
    expect(text).toContain("Coffee branding here is the bag and the café.");
    expect(text.toLowerCase()).not.toContain("best branding agency");
    expect(PAGE.description).toContain("Coffee branding for the bag and the café.");
    expect(PAGE.description.toLowerCase()).not.toContain("best");
    expect(text).toContain("Las Colinas");
    expect(text).toContain("Apercu Mono");
    expect(text).toContain("Prosper & Bond");
    expect(text).toContain("linocut");
    expect(text).toContain("Hospitality & Travel");
    expect(text).not.toMatch(/Emilio|Good News|Denver|Chicago|award|%\s|increased|TigreTigre/);

    const questions = Array.from(main.querySelectorAll(".longform-faq h3")).map((node) => node.textContent);
    expect(questions).toEqual(PAGE.faqItems.map((item) => item.question));
    const service = buildServiceSchema(PAGE).find((node) => node["@type"] === "Service");
    expect(service).toMatchObject({
      name: PAGE.name,
      description: PAGE.description,
      url: "https://www.atla.design/coffee-shop-branding",
    });
  });

  it("is prerendered into the sitemap the same way as the other industry pages", () => {
    const build = readFileSync(repo("script/build.ts"), "utf8");
    expect(build).toContain('"/coffee-shop-branding": "AtlaCoffeeShopBranding"');
    expect(build).toMatch(
      /pathname:\s*"\/coffee-shop-branding"[\s\S]*?includeInSitemap:\s*true[\s\S]*?industryServiceSchemaForPath\("\/coffee-shop-branding"\)/,
    );
    for (const file of ["client/src/App.tsx", "client/src/AppRouter.tsx", "client/src/PrerenderApp.tsx"]) {
      expect(readFileSync(repo(file), "utf8"), file).toContain("AtlaCoffeeShopBranding");
    }
    const router = readFileSync(repo("client/src/AppRouter.tsx"), "utf8");
    expect(router).toContain('path="/coffee-shop-branding"');
    expect(router).not.toContain('path="/coffee-branding"');
  });
});

describe("/services coffee link", () => {
  it("adds coffee shop branding without dropping the industry links already there", () => {
    render(Services, "/services");
    const hrefs = Array.from(container.querySelectorAll(".services-industries__list a")).map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/coffee-shop-branding");
    for (const href of ["/hospitality-branding", "/cpg-branding", "/wellness-branding", "/saas-branding", "/startup-branding"]) {
      expect(hrefs).toContain(href);
    }
    const link = container.querySelector('.services-industries__list a[href="/coffee-shop-branding"]');
    expect(link?.textContent).toBe("Coffee shop branding");
    expect(link?.classList.contains("longform-link")).toBe(true);
  });
});
