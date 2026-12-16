// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AtlaBeverageBranding from "./AtlaBeverageBranding";
import Services from "./Services";
import { INDUSTRY_SERVICE_PAGES, buildServiceSchema } from "@/lib/serviceSchema";
import { formatMetaTitle, MAX_META_TITLE_LENGTH } from "@shared/siteSeo";

vi.mock("@/hooks/use-analytics", () => ({ trackEvent: vi.fn() }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const PAGE = INDUSTRY_SERVICE_PAGES.beverage;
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

describe("/beverage-branding", () => {
  it("publishes a unique title, description, H1, canonical and indexable robots", () => {
    render(AtlaBeverageBranding, PAGE.path);
    const main = container.querySelector("main") ?? container;
    const h1s = main.querySelectorAll("h1");
    expect(h1s).toHaveLength(1);
    expect(h1s[0]?.textContent).toBe("Beverage branding for a bottle that arrived in a costume");
    expect(h1s[0]?.classList.contains("sr-only")).toBe(false);

    const title = formatMetaTitle(PAGE.metaTitle ?? "", "Atla");
    expect(title).toBe("Beverage Branding Agency | Atla");
    expect(title.length).toBeLessThanOrEqual(MAX_META_TITLE_LENGTH);
    expect(document.title).toBe(title);
    expect(PAGE.description.length).toBeLessThanOrEqual(160);
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(PAGE.description);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index,follow");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toMatch(/\/beverage-branding$/);

    for (const key of ["hospitality", "cpg", "wellness", "coffee", "restaurant"] as const) {
      expect(PAGE.name).not.toBe(INDUSTRY_SERVICE_PAGES[key].name);
      expect(PAGE.description).not.toBe(INDUSTRY_SERVICE_PAGES[key].description);
    }

    const headings = Array.from(main.querySelectorAll("h2")).map((node) => node.textContent);
    expect(headings).toEqual([
      "Alma Brava had to leave the holiday",
      "Tequila Unido had to leave the blue",
      "Questions about these two spirits",
      "The dinner, the café, and the wider shelf",
      "Tell us about the bottle",
    ]);
    expect(headings.join(" ")).not.toMatch(/usually ask us for|Selected |Why .* hire|at a glance|Related reads|One brand, two directions/);

    expect(main.querySelector('a[href="/projects/alma-brava"]')).not.toBeNull();
    expect(main.querySelector('a[href="/projects/tequila-unido"]')).not.toBeNull();
    expect(main.querySelector('a[href="/restaurant-branding-austin"]')).not.toBeNull();
    expect(main.querySelector('a[href="/cpg-branding"]')).not.toBeNull();
    expect(main.querySelector('a[href="/coffee-shop-branding"]')).not.toBeNull();
    expect(main.querySelector('a[href="/brief"]')).not.toBeNull();

    const text = main.textContent ?? "";
    expect(text).toContain("Xantolo");
    expect(text).toContain("San Luis Potosí");
    expect(text).toContain("Arandas");
    expect(text).toContain("Dallas");
    expect(text).toContain("sombrero");
    expect(text).toContain("brave soul");
    expect(text).toContain("Packaging of the World");
    expect(text).toContain("2020 and 2021");
    expect(text).not.toMatch(/project page|dates the case|Austin, TX|increased|%/);

    const questions = Array.from(main.querySelectorAll(".longform-faq h3")).map((node) => node.textContent);
    expect(questions).toEqual(PAGE.faqItems.map((item) => item.question));
    const service = buildServiceSchema(PAGE).find((node) => node["@type"] === "Service");
    expect(service).toMatchObject({
      name: PAGE.name,
      description: PAGE.description,
      url: "https://www.atla.design/beverage-branding",
    });
  });

  it("is prerendered into the sitemap the same way as the other industry pages", () => {
    const build = readFileSync(repo("script/build.ts"), "utf8");
    expect(build).toContain('"/beverage-branding": "AtlaBeverageBranding"');
    expect(build).toMatch(
      /pathname:\s*"\/beverage-branding"[\s\S]*?includeInSitemap:\s*true[\s\S]*?industryServiceSchemaForPath\("\/beverage-branding"\)/,
    );
    for (const file of ["client/src/App.tsx", "client/src/AppRouter.tsx", "client/src/PrerenderApp.tsx"]) {
      expect(readFileSync(repo(file), "utf8"), file).toContain("AtlaBeverageBranding");
    }
    expect(readFileSync(repo("client/src/AppRouter.tsx"), "utf8")).toContain('path="/beverage-branding"');
    const llms = readFileSync(repo("client/public/llms.txt"), "utf8");
    expect(llms).toContain("- [Beverage branding](https://www.atla.design/beverage-branding)");
    expect(llms).toContain("- [CPG branding and packaging](https://www.atla.design/cpg-branding)");
  });
});

describe("/services beverage link", () => {
  it("adds beverage branding without dropping the industry links already there", () => {
    render(Services, "/services");
    const hrefs = Array.from(container.querySelectorAll(".services-industries__list a")).map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/beverage-branding");
    for (const href of ["/hospitality-branding", "/coffee-shop-branding", "/cpg-branding", "/wellness-branding", "/restaurant-branding-austin"]) {
      expect(hrefs).toContain(href);
    }
    const link = container.querySelector('.services-industries__list a[href="/beverage-branding"]');
    expect(link?.textContent).toBe("Beverage branding");
    expect(link?.classList.contains("longform-link")).toBe(true);
  });
});
