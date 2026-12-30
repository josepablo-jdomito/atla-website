import { AUDIT_TIME_ZONE, brandFromSite, type AuditRequest } from "../../shared/audit.ts";
import { singleLine } from "../contact.ts";

/**
 * The project and its date, from the free audit form to the Free Audits base in Notion (KB-969).
 *
 * Off until NOTION_TOKEN and NOTION_FREE_AUDITS_DATA_SOURCE_ID are both set, and silent when the visitor
 * gave neither answer: those requests reach the base as they did before, from Attio. When there is
 * something to write, the row with the same brand and email gets the two fields and nothing else on it
 * changes; without a row, one is created with what the form knows. Throws on failure with the status
 * only: Notion's error bodies can repeat what was sent.
 */

const NOTION_URL = "https://api.notion.com/v1";
const NOTION_VERSION = "2025-09-03";
/** Two calls at most, so together they wait no longer than one Attio or Resend call (8 s). */
const NOTION_TIMEOUT_MS = 4_000;

/** The two properties the base needs before this is switched on: "Project" (text) and "Needed by" (select). */
export const NOTION_PROJECT = "Project";
export const NOTION_NEEDED_BY = "Needed by";

const text = (content: string) => [{ type: "text", text: { content } }];

/** Only the answers given, so an empty one never wipes what the base already holds. */
export function auditAnswerProperties(request: AuditRequest): Record<string, unknown> {
  const project = singleLine(request.project ?? "");
  return {
    ...(project ? { [NOTION_PROJECT]: { rich_text: text(project) } } : {}),
    ...(request.neededBy ? { [NOTION_NEEDED_BY]: { select: { name: request.neededBy } } } : {}),
  };
}

const brandOf = (request: AuditRequest) => singleLine(brandFromSite(request.site, request.name)).slice(0, 200);
const emailOf = (request: AuditRequest) => singleLine(request.email).toLowerCase();

/** A new row, in the shape the base's own rows have: the brand as title, the day in Austin, no audit sent. */
export function auditRowProperties(request: AuditRequest, now: Date): Record<string, unknown> {
  const brand = brandOf(request);
  const link = brand.startsWith("@") ? `https://www.instagram.com/${brand.slice(1)}/` : `https://${brand}`;
  return {
    Brand: { title: text(brand) },
    Email: { email: emailOf(request) },
    "Contact name": { rich_text: text(singleLine(request.name)) },
    Link: { url: link },
    Requested: { date: { start: new Intl.DateTimeFormat("en-CA", { timeZone: AUDIT_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now) } },
    "Audit sent": { select: { name: "none" } },
    ...auditAnswerProperties(request),
  };
}

export async function deliverAuditToNotion(request: AuditRequest, now: Date): Promise<void> {
  const token = process.env.NOTION_TOKEN || "";
  const dataSource = process.env.NOTION_FREE_AUDITS_DATA_SOURCE_ID || "";
  if (!token || !dataSource) return;
  const answers = auditAnswerProperties(request);
  if (!Object.keys(answers).length) return;

  const call = async (step: string, method: "POST" | "PATCH", path: string, body: unknown) => {
    const response = await fetch(`${NOTION_URL}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "Notion-Version": NOTION_VERSION },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(NOTION_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`${step} answered ${response.status}`);
    return (await response.json()) as { results?: { id: string }[] };
  };

  const found = await call("query", "POST", `/data_sources/${dataSource}/query`, {
    filter: {
      and: [
        { property: "Brand", title: { equals: brandOf(request) } },
        { property: "Email", email: { equals: emailOf(request) } },
      ],
    },
    sorts: [{ timestamp: "created_time", direction: "descending" }],
    page_size: 1,
  });
  const row = found.results?.[0];
  if (row) await call("update", "PATCH", `/pages/${row.id}`, { properties: answers });
  else await call("create", "POST", "/pages", { parent: { type: "data_source_id", data_source_id: dataSource }, properties: auditRowProperties(request, now) });
}
