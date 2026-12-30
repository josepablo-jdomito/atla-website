import { afterEach, describe, expect, it, vi } from "vitest";
import { auditSchema } from "../../shared/audit.ts";
import { deliverAuditToNotion } from "./notion.ts";

const NOW = new Date("2026-12-31T03:00:00Z"); // Still the 30th in Austin.
const request = (extra: Record<string, unknown> = {}) => auditSchema.parse({ name: "Ana Ruiz", email: "Ana@casamar.example", site: "https://www.casamar.example/menu", ...extra });
const ASKED = { project: "A second restaurant", neededBy: "1 to 3 months" };
const ANSWERS = {
  Project: { rich_text: [{ type: "text", text: { content: "A second restaurant" } }] },
  "Needed by": { select: { name: "1 to 3 months" } },
};

/** Notion, faked: the query answers with `rows`, everything else with an empty object. */
function notion(rows: { id: string }[], status = 200) {
  const fetchMock = vi.fn(async (url: string, _init: RequestInit) => new Response(JSON.stringify(url.endsWith("/query") ? { results: rows } : {}), { status }));
  vi.stubGlobal("fetch", fetchMock);
  const calls = () => fetchMock.mock.calls.map(([url, init]) => ({ url, method: init.method, headers: init.headers as Record<string, string>, body: JSON.parse(String(init.body)) }));
  return { fetchMock, calls };
}
const configure = () => {
  vi.stubEnv("NOTION_TOKEN", "test-token");
  vi.stubEnv("NOTION_FREE_AUDITS_DATA_SOURCE_ID", "ds-1");
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("the project and its date in Notion", () => {
  it("sends nothing until it is configured, nor for a request without either answer", async () => {
    vi.stubEnv("NOTION_TOKEN", "");
    vi.stubEnv("NOTION_FREE_AUDITS_DATA_SOURCE_ID", "");
    const { fetchMock } = notion([]);
    await deliverAuditToNotion(request(ASKED), NOW);
    configure();
    await deliverAuditToNotion(request(), NOW);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("creates the row when the brand and email have none", async () => {
    configure();
    const { calls } = notion([]);
    await deliverAuditToNotion(request(ASKED), NOW);
    const [query, create] = calls();
    expect(query).toMatchObject({ url: "https://api.notion.com/v1/data_sources/ds-1/query", method: "POST" });
    expect(query.headers).toMatchObject({ Authorization: "Bearer test-token", "Notion-Version": "2025-09-03" });
    expect(query.body.filter).toEqual({
      and: [
        { property: "Brand", title: { equals: "casamar.example" } },
        { property: "Email", email: { equals: "ana@casamar.example" } },
      ],
    });
    expect(create).toMatchObject({ url: "https://api.notion.com/v1/pages", method: "POST" });
    expect(create.body).toEqual({
      parent: { type: "data_source_id", data_source_id: "ds-1" },
      properties: {
        Brand: { title: [{ type: "text", text: { content: "casamar.example" } }] },
        Email: { email: "ana@casamar.example" },
        "Contact name": { rich_text: [{ type: "text", text: { content: "Ana Ruiz" } }] },
        Link: { url: "https://casamar.example" },
        Requested: { date: { start: "2026-12-30" } },
        "Audit sent": { select: { name: "none" } },
        ...ANSWERS,
      },
    });
  });

  it("changes only the given answers on a row that is already there", async () => {
    configure();
    const { calls } = notion([{ id: "row-1" }]);
    await deliverAuditToNotion(request(ASKED), NOW);
    expect(calls()[1]).toMatchObject({ url: "https://api.notion.com/v1/pages/row-1", method: "PATCH", body: { properties: ANSWERS } });
    await deliverAuditToNotion(request({ neededBy: "Later" }), NOW);
    expect(calls()[3].body).toEqual({ properties: { "Needed by": { select: { name: "Later" } } } });
  });

  it("links an Instagram brand to its profile", async () => {
    configure();
    const { calls } = notion([]);
    await deliverAuditToNotion(request({ ...ASKED, site: "@casamar" }), NOW);
    expect(calls()[1].body.properties.Link).toEqual({ url: "https://www.instagram.com/casamar/" });
  });

  it("fails with the status only, never what the visitor wrote", async () => {
    configure();
    notion([], 400);
    await expect(deliverAuditToNotion(request(ASKED), NOW)).rejects.toThrow(/^query answered 400$/);
  });
});
