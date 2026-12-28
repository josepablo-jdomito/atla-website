// @vitest-environment jsdom
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AtlaCpgBranding from "./AtlaCpgBranding";
import Services from "./Services";
import { CPG_BRANDING_GRAPH, INDUSTRY_SERVICE_PAGES } from "@/lib/serviceSchema";

vi.mock("@/hooks/use-analytics", () => ({ trackEvent: vi.fn() }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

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

const VERTICALS = [
  ["/b2b-saas-branding", "B2B SaaS branding"],
  ["/ai-startup-branding", "AI startup branding"],
  ["/fintech-branding", "Fintech branding"],
  ["/healthtech-branding", "Healthtech branding"],
  ["/devtools-branding", "Developer tools branding"],
  ["/climate-tech-branding", "Climate tech branding"],
  ["/cybersecurity-branding", "Cybersecurity branding"],
] as const;

describe("/cpg-branding refresh", () => {
  it("uses the approved title, H1 and case copy, and drops the unconfirmed claims", () => {
    render(AtlaCpgBranding, "/cpg-branding");
    const main = container.querySelector("main") ?? container;
    expect(main.querySelector("h1")?.textContent).toBe(
      "CPG branding agency for products that get picked off the shelf",
    );
    expect(main.textContent).toContain("Updated December 2026");
    expect(main.textContent).toContain("For Ando, we designed the artwork on the supplier's dieline.");
    expect(main.textContent).not.toMatch(/TigreTigre|Reggie|Amazon|A\+/);
    for (const href of ["/projects/ando", "/projects/bovi-health", "/projects/oxylife", "/projects/tequila-unido"]) {
      expect(main.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    }
    expect(main.querySelector('a[href="/projects/tigretigre"]')).toBeNull();
    expect(main.querySelector('a[href="/projects/reggie"]')).toBeNull();
    expect(main.textContent).toContain("Shelf readiness: what the pack has to do in a few seconds");
    expect(main.textContent).toContain("Recognized from a distance.");
    expect(main.textContent).toContain("What to send a CPG branding agency before the first conversation");
    expect(main.querySelector('a[href="/restaurant-branding-austin"]')).not.toBeNull();
    expect(main.querySelector('a[href="/projects/pax-and-beneficia"]')).not.toBeNull();
    const questions = Array.from(main.querySelectorAll(".longform-faq h3")).map((node) => node.textContent);
    expect(questions).toEqual(INDUSTRY_SERVICE_PAGES.cpg.faqItems.map((item) => item.question));
    expect(questions).toContain("What makes packaging shelf ready?");
    expect(questions).toContain("Can you design packaging for products sold both in stores and online?");
    expect(questions.join(" ")).not.toMatch(/Amazon/);
    const schema = CPG_BRANDING_GRAPH["@graph"];
    expect(schema.map((node) => node["@type"])).toEqual(["Organization", "Service", "FAQPage", "BreadcrumbList"]);
    const faq = schema.find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity.map((item) => item.name)).toEqual(questions);
    faq.mainEntity.forEach((item, index) => {
      const answer = main.querySelectorAll(".longform-faq")[index]?.querySelector("p")?.textContent ?? "";
      expect(answer).toBe(item.acceptedAnswer.text);
    });
  });
});

describe("/services by industry", () => {
  it("links the seven verticals after Startup branding, with the same class as the neighboring links", () => {
    render(Services, "/services");
    const links = Array.from(container.querySelectorAll(".services-industries__list a"));
    const hrefs = links.map((link) => link.getAttribute("href"));
    const startup = hrefs.indexOf("/startup-branding");
    expect(startup).toBeGreaterThanOrEqual(0);
    expect(hrefs.slice(startup + 1, startup + 1 + VERTICALS.length)).toEqual(VERTICALS.map(([href]) => href));
    for (const [href, label] of VERTICALS) {
      const link = links.find((node) => node.getAttribute("href") === href);
      expect(link?.textContent).toBe(label);
      expect(link?.classList.contains("longform-link")).toBe(true);
    }
  });
});
