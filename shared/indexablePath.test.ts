import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pathnameRedirects, type RedirectRule } from "./indexablePath.ts";

type PermanentRedirect = RedirectRule & { destination?: string; permanent?: boolean };

const rules = (JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8")) as { redirects: PermanentRedirect[] }).redirects;

/** Legacy URLs recovered onto a live page. Portfolio rules must precede the /portfolio/:path* catch-all. */
const RECOVERED: Array<[string, string]> = [
  ["/josepablo", "/about"],
  ["/thebrandingacademy", "/projects/the-brand-academy"],
  ["/privacy-policy", "/privacy"],
  ["/terms-and-conditions", "/terms"],
  ["/are-we-sleepwalking-into-success-addiction", "/journal/success-addiction"],
  ["/7-proven-rebranding-strategies-that-transformed-major-brands", "/journal/why-most-startups-rebrand-too-late"],
  ["/why-rebranding-matters-the-business-impact-of-brand-evolution", "/journal/why-most-startups-rebrand-too-late"],
  ["/brand-director-vs-marketing-director", "/journal/art-direction-vs-graphic-design"],
  ["/how-to-copy-a-website-design", "/journal"],
  ["/best-startup-branding-agencies", "/startup-branding"],
  ["/top-branding-agencies-for-startups", "/startup-branding"],
  ["/portfolio/torre-avancer", "/projects/torre-avancer"],
  ["/portfolio/alma-brava", "/projects/alma-brava"],
  ["/portfolio/castro-capital", "/projects/castro-capital"],
  ["/portfolio/shoplatinx", "/projects/shop-latinx"],
  ["/portfolio/pathize-health", "/projects/pathize-health"],
  ["/portfolio/munda", "/projects/munda"],
  ["/portfolio/sexto-abismo", "/projects/sexto-abismo"],
  ["/portfolio/puppypy", "/projects/puppypy"],
  ["/portfolio/ando", "/projects/ando"],
  ["/portfolio/oxylife", "/projects/oxylife"],
  ["/portfolio/tigre-tigre", "/projects/tigretigre"],
];

describe("pathnameRedirects", () => {
  it("treats the legacy paths as redirects and the live pages as not", () => {
    for (const path of [
      "/contact",
      "/work",
      "/blog",
      "/blog/branding-questionnaire-guide",
      "/portfolio",
      "/portfolio/old",
      "/studio",
      "/top-branding-agencies-for-startups",
      "/best-startup-branding-agencies",
      "/josepablo",
      "/thebrandingacademy",
      "/privacy-policy",
      "/terms-and-conditions",
      "/are-we-sleepwalking-into-success-addiction",
      "/how-to-copy-a-website-design",
      "/portfolio/torre-avancer",
      "/portfolio/shoplatinx",
      "/portfolio/tigre-tigre",
      "/how-to-edit-a-website-page",
      "/10-successful-rebranding-examples-that-changed-the-game",
      "/projects/welove",
      "/projects/atla",
      "/projects/the-bridge",
      "/projects/conscious-care-co",
    ]) {
      expect(pathnameRedirects(path, rules), path).toBe(true);
    }

    for (const path of [
      "/",
      "/about",
      "/audit",
      "/brief",
      "/ventures",
      "/saas-rebranding",
      "/startup-branding",
      "/projects/the-brand-academy",
      "/projects/tigretigre",
      "/privacy",
      "/terms",
      "/branding-agency-austin",
      "/journal",
      "/journal/why-most-startups-rebrand-too-late",
      "/journal/category/strategy",
      "/projects/ando",
      "/sitemap.xml",
    ]) {
      expect(pathnameRedirects(path, rules), path).toBe(false);
    }
  });

  it("sends the recovered legacy URLs to the live page, ahead of the portfolio catch-all", () => {
    const catchAll = rules.findIndex((rule) => rule.source === "/portfolio/:path*");
    expect(catchAll).toBeGreaterThan(-1);

    const express = readFileSync(new URL("../server/routes.ts", import.meta.url), "utf8");
    for (const [source, destination] of RECOVERED) {
      const rule = rules.find((item) => item.source === source);
      expect(rule, source).toMatchObject({ destination, permanent: true });
      if (source.startsWith("/portfolio/")) {
        expect(rules.indexOf(rule!), source).toBeLessThan(catchAll);
      }
      expect(express, source).toContain(`{ from: "${source}", to: "${destination}" }`);
    }
  });
});
