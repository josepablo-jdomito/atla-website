// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import NotFound from "./not-found";
import AtlaPrivacy from "./AtlaPrivacy";
import AtlaTerms from "./AtlaTerms";
import About from "./About";
import { SiteFooter, SITE_CITIES } from "@/components/site/SiteFooter";
import { siteCopy } from "@/content/siteCopy";
import { AUSTIN_ADDRESS, CONTACT_EMAIL } from "@shared/siteSeo";

vi.mock("@/hooks/use-analytics", () => ({ trackEvent: vi.fn() }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const CSS = readFileSync(path.resolve(import.meta.dirname, "../styles/site.css"), "utf8");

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

describe("The footer: JP's Figma on paper (2026-11-06)", () => {
  it("has four columns (Atla, Industries, Socials, Global Team), a line, the symbol, then the base line", () => {
    render(SiteFooter);
    const footer = container.querySelector(".site-footer")!;
    expect(Array.from(footer.querySelectorAll(".site-footer__head")).map((h) => h.textContent)).toEqual(["Atla", "Industries", "Socials", "Global Team"]);
    expect(Array.from(footer.querySelectorAll('nav[aria-label="Footer"] a')).map((a) => a.textContent)).toEqual(siteCopy.footer.links.map((l) => l.label));
    expect(Array.from(footer.querySelectorAll('nav[aria-label="Industries"] a')).map((a) => a.getAttribute("href"))).toEqual([
      "/saas-branding",
      "/startup-branding",
      "/b2b-saas-branding",
      "/ai-startup-branding",
      "/fintech-branding",
      "/healthtech-branding",
      "/devtools-branding",
      "/climate-tech-branding",
      "/cybersecurity-branding",
      "/saas-rebranding",
      "/branding-agency-austin",
      "/hospitality-branding",
      "/coffee-shop-branding",
      "/restaurant-branding-austin",
      "/beverage-branding",
      "/wellness-branding",
      "/cpg-branding",
    ]);
    expect(siteCopy.footer.links.map((l) => l.label)).toContain("Journal"); // kept: indexed, linked, would be orphaned
    expect(Array.from(footer.querySelectorAll(".site-footer__cities li")).map((li) => li.textContent)).toEqual(SITE_CITIES.map((c) => c.label));
    expect(footer.querySelector(`a[href="mailto:${CONTACT_EMAIL}"]`)).not.toBeNull();
    expect(footer.querySelector(".site-footer__line")?.textContent).toBe(siteCopy.footer.line);
    expect(footer.querySelector(".site-footer__symbol")?.getAttribute("role")).toBe("img");
    expect(footer.querySelector(".site-footer__top")?.textContent).toContain("Back to top");
    expect(Array.from(footer.querySelectorAll(".site-footer__legal a")).map((a) => a.textContent)).toEqual(["Privacy", "Terms"]);
    // Privacy promises this control in the footer.
    expect(footer.querySelector(".site-footer__button")?.textContent).toBe("Analytics cookies");
    // No clocks beside the cities: no numbers on the site.
    expect(footer.querySelector(".site-footer__cities")?.textContent).not.toMatch(/\d/);
    const address = footer.querySelector(".site-footer__column address");
    expect(address?.textContent).toBe(AUSTIN_ADDRESS);
    expect(address?.textContent).toBe("600 Congress Ave, Fl 14, Austin, TX 78701");
    expect(footer.textContent).not.toMatch(/Suite 1400|Floor 14/);
  });

  it("leaves the address off the slim footer", () => {
    render(() => createElement(SiteFooter, { slim: true }));
    expect(container.querySelector("address")).toBeNull();
    expect(container.querySelector(".site-footer__cities")).toBeNull();
  });
});

describe("The client marks", () => {
  it("are inverted to light on the dark page, or they vanish", () => {
    expect(CSS).toMatch(/@media \(prefers-color-scheme: dark\) \{\s*\.client-logos__mark \{ opacity: 0\.7; \}\s*\.client-logos__mark img \{ filter: invert\(1\) grayscale\(1\); \}/);
  });

  it("stay off the legal pages and the 404, and stay on the pages that sell", () => {
    for (const [Page, path] of [[NotFound, "/nope"], [AtlaPrivacy, "/privacy"], [AtlaTerms, "/terms"]] as const) {
      render(Page, path);
      expect(container.querySelector(".client-logos"), path).toBeNull();
      expect(container.querySelector(".site-footer"), path).not.toBeNull();
    }
    render(About, "/about");
    expect(container.querySelector(".client-logos")).not.toBeNull();
  });

  it("the 404 link points nowhere but home", () => {
    render(NotFound, "/nope");
    expect(container.querySelector(".not-found__home")?.textContent).toBe("See the work");
  });
});

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

const read = (...parts: string[]) => readFileSync(path.resolve(import.meta.dirname, "../..", ...parts), "utf8");

describe("Chrome copy (fix wave 3, group C)", () => {
  it("has no em dash and none of the banned words in any site string", () => {
    for (const text of strings(siteCopy)) {
      expect(text).not.toMatch(/—/);
      expect(text).not.toMatch(/\b(elevate\w*|authentic\w*|game-changer|next level|synergy|leverage\w*|robust|seamless\w*|journey|vibrant|delve|landscape\w*|tapestry|testament|unlock\w*)\b/i);
    }
  });

  it("the document title and the seed journal titles carry no em dash", () => {
    expect(read("index.html")).not.toMatch(/—/);
    expect(read("index.html")).toContain("<title>Atla | Branding Studio</title>");
    expect(read("src/data/atlaContent.ts")).not.toMatch(/—/);
    expect(read("src/components/seo/SeoHead.tsx")).not.toMatch(/—/);
  });

  it("says one thing about what happens to a message: we reply by email and manage the inquiry, no durations", () => {
    const { contact } = siteCopy.brief;
    expect(contact.privacyNotice).toBe("We use this to reply and to manage your inquiry.");
    for (const text of [contact.privacyNotice, siteCopy.brief.done]) {
      expect(text).not.toMatch(/\d|\bhours?\b|\bdays?\b|\bweeks?\b|\byears?\b/i);
    }
    expect(siteCopy.brief.done).toContain("replies by email");
    // The policy says the same sentence, and no longer says "for nothing else" next to a longer list of uses.
    const privacy = read("src/pages/AtlaPrivacy.tsx");
    expect(privacy).toContain("We use it to reply to you and to manage your inquiry.");
    expect(privacy).not.toContain("for nothing else");
  });

  it("brief options are rows with a hairline, a 44px hit area, a mark on hover and focus, and a clear selected state", () => {
    expect(CSS).toMatch(/\.brief-option \{[^}]*min-height: 56px;[^}]*border-top: 1px solid var\(--site-line\);/);
    expect(CSS).toMatch(/\.brief-option::after \{[^}]*width: 16px;/);
    expect(CSS).toMatch(/\.brief-option:hover:not\(:disabled\):not\(\[aria-pressed="true"\]\)::after \{ border-color: var\(--site-muted\); \}/);
    expect(CSS).toContain(".brief-option:focus-visible::after");
    expect(CSS).toMatch(/\.brief-option\[aria-pressed="true"\]::after \{[^}]*background: var\(--site-ink\);/);
    expect(CSS).toMatch(/\.brief-prompt,[^{]*\.page-intro__title,[^{]*\{[^}]*font-family: var\(--site-display\);[^}]*font-size: var\(--t-h1\);/);
    // Still no boxes: no background or full border on a row.
    expect(CSS).not.toMatch(/\.brief-option \{[^}]*border: 1px solid/);
  });
});
