import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { Project } from "@shared/schema";
import { siteCopy } from "@/content/siteCopy";
import { AUSTIN_ADDRESS } from "@shared/siteSeo";
import { buildSelectedWorkSection, withSelectedWork } from "./llmsTxt";

const LLMS = readFileSync(path.resolve(import.meta.dirname, "../../public/llms.txt"), "utf8");

function project(overrides: Partial<Project>): Project {
  return {
    id: "1",
    slug: "rustico",
    title: "Rústico",
    client: "Acre Resort",
    year: 2026,
    category: "Hospitality",
    region: "America",
    tags: ["Branding"],
    description: "A resort brand in the desert.",
    body: "",
    coverImage: "",
    images: [],
    videos: [],
    featured: true,
    status: "published",
    createdAt: new Date(0),
    ...overrides,
  };
}

describe("llms.txt source", () => {
  it("lists every services discipline with its one line and section anchor", () => {
    for (const discipline of siteCopy.services.disciplines) {
      expect(LLMS).toContain(`- [${discipline.title}](https://www.atla.design/services#${discipline.id}): ${discipline.line}`);
    }
  });

  it("lists the four moments as their own routes, the brief, the brand check, and the ventures by name", () => {
    for (const moment of siteCopy.services.moments) {
      expect(LLMS).toContain(`- [${moment.title}](https://www.atla.design/services?moment=${moment.id})`);
    }
    expect(LLMS).toContain("## Start a project");
    expect(LLMS).toContain("(https://www.atla.design/brief)");
    expect(LLMS).toContain("- [Brand check](https://www.atla.design/brand-check)");
    for (const venture of siteCopy.ventures.items) expect(LLMS).toContain(venture.name);
  });

  it("links no pricing article and no application or count wording", () => {
    expect(LLMS).not.toContain("how-much-does-branding-cost");
    expect(LLMS).not.toMatch(/five questions|every application/);
  });

  it("keeps the existing sections", () => {
    for (const heading of ["## Studio", "## Work by industry", "## Work and writing", "## Contact"]) {
      expect(LLMS).toContain(heading);
    }
    expect(LLMS).toContain("filterable by sector, discipline, place and year");
  });

  it("lists the four software verticals that were missing from Work by industry", () => {
    const industry = LLMS.slice(LLMS.indexOf("## Work by industry"), LLMS.indexOf("## Work and writing"));
    expect(industry).toContain("- [SaaS branding](https://www.atla.design/saas-branding)");
    expect(industry).toContain(
      "- [AI startup branding](https://www.atla.design/ai-startup-branding): branding for AI startups that need to be told apart from their category",
    );
    expect(industry).toContain(
      "- [Climate tech branding](https://www.atla.design/climate-tech-branding): branding for climate companies that have to be believed",
    );
    expect(industry).toContain(
      "- [Cybersecurity branding](https://www.atla.design/cybersecurity-branding): branding for security companies buyers have to believe",
    );
    expect(industry).toContain(
      "- [Developer tools branding](https://www.atla.design/devtools-branding): branding for developer tools that engineers and buyers both trust",
    );
  });

  it("names the Austin studio once, in Studio, with the one address", () => {
    const studio = LLMS.slice(LLMS.indexOf("## Studio"), LLMS.indexOf("## Services"));
    const line = `- [Austin branding agency](https://www.atla.design/branding-agency-austin): Atla is based in Austin, Texas, at ${AUSTIN_ADDRESS}`;
    expect(studio).toContain(line);
    expect(LLMS.split(line)).toHaveLength(2);
    expect(AUSTIN_ADDRESS).toBe("600 Congress Ave, Fl 14, Austin, TX 78701");
  });
});

describe("Selected work", () => {
  it("lists featured projects only, in home order, one line each", () => {
    const section = buildSelectedWorkSection([
      project({ slug: "b", title: "Bravo", homeOrder: 2 }),
      project({ slug: "a", title: "Alpha", homeOrder: 1 }),
      project({ slug: "c", title: "Charlie", featured: false }),
    ]);
    const lines = section.split("\n").filter((line) => line.startsWith("- "));
    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatch(/^- \[Alpha\]\(https:\/\/www\.atla\.design\/projects\/a\): \S/);
    expect(lines[0]).toMatch(/^- \[Alpha\]\(https:\/\/www\.atla\.design\/projects\/a\): \S/);
    expect(lines[1]).toMatch(/^- \[Bravo\]\(https:\/\/www\.atla\.design\/projects\/b\): \S/);
  });

  it("carries the sector, disciplines, place and year before the description", () => {
    const section = buildSelectedWorkSection([project({ slug: "rustico", country: "Mexico" })]);
    expect(section).toContain("- [Rústico](https://www.atla.design/projects/rustico): Hospitality & Travel · Brand Identity, Website · Mexico · 2026. A resort brand in the desert.");
  });

  it("goes in before Start a project, once, and leaves the file alone without featured work", () => {
    const withWork = withSelectedWork(LLMS, [project({})]);
    expect(withWork.indexOf("## Selected work")).toBeGreaterThan(0);
    expect(withWork.indexOf("## Selected work")).toBeLessThan(withWork.indexOf("## Start a project"));
    expect(withSelectedWork(withWork, [project({})])).toBe(withWork);
    expect(withSelectedWork(LLMS, [project({ featured: false })])).toBe(LLMS);
  });
});
