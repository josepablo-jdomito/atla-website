import { Fragment, type ReactNode } from "react";
import {
  AtlaLongformLayout,
  LongformAction,
  LongformCta,
  LongformFaqItem,
  LongformHero,
  LongformParagraph,
  LongformSection,
  LongformSubTitle,
} from "@/components/atla/AtlaLongformLayout";
import { loteHrefAllowed, lotePageByPath } from "@/content/lote1Links";

type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; children: Inline[] }
  | { type: "link"; href: string; children: Inline[] };

type Block =
  | { type: "h1" | "h2" | "h3"; text: string }
  | { type: "p"; inlines: Inline[] }
  | { type: "list"; items: Inline[][] }
  | { type: "table"; headers: Inline[][]; rows: Inline[][][] };

function parseInline(source: string): Inline[] {
  const nodes: Inline[] = [];
  let buffer = "";
  const flush = () => {
    if (!buffer) return;
    nodes.push({ type: "text", text: buffer });
    buffer = "";
  };

  let index = 0;
  while (index < source.length) {
    if (source.startsWith("**", index)) {
      const end = source.indexOf("**", index + 2);
      if (end === -1) {
        buffer += "**";
        index += 2;
        continue;
      }
      flush();
      nodes.push({ type: "strong", children: parseInline(source.slice(index + 2, end)) });
      index = end + 2;
      continue;
    }

    if (source[index] === "[") {
      const match = /^\[([^\]]+)\]\(([^)]+)\)/.exec(source.slice(index));
      if (match) {
        flush();
        nodes.push({ type: "link", href: match[2].trim(), children: parseInline(match[1]) });
        index += match[0].length;
        continue;
      }
    }

    buffer += source[index];
    index += 1;
  }

  flush();
  return nodes;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(cells: string[]): boolean {
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function parseBlocks(copy: string): Block[] {
  const lines = copy.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push({ type: "h1", text: line.slice(2).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: Inline[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(parseInline(lines[index].trim().slice(2)));
        index += 1;
      }
      blocks.push({ type: "list", items });
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        tableLines.push(lines[index].trim());
        index += 1;
      }
      const parsed = tableLines.map(splitTableRow);
      const headers = parsed[0] ?? [];
      const body = parsed.slice(1).filter((cells) => !isTableSeparator(cells));
      blocks.push({
        type: "table",
        headers: headers.map((cell) => parseInline(cell)),
        rows: body.map((row) => row.map((cell) => parseInline(cell))),
      });
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length) {
      const next = lines[index].trim();
      if (!next || next.startsWith("#") || next.startsWith("- ") || next.startsWith("|")) break;
      paragraph.push(next);
      index += 1;
    }
    blocks.push({ type: "p", inlines: parseInline(paragraph.join(" ")) });
  }

  return blocks;
}

function inlineText(nodes: Inline[]): string {
  return nodes.map((node) => (node.type === "text" ? node.text : inlineText(node.children))).join("");
}

function linkOnly(block: Block): { href: string; label: string } | null {
  if (block.type !== "p") return null;
  const nodes = block.inlines.filter((node) => node.type !== "text" || node.text.trim());
  if (nodes.length !== 1 || nodes[0].type !== "link") return null;
  return { href: nodes[0].href, label: inlineText(nodes[0].children) };
}

function RenderInline({ nodes, pagePath }: { nodes: Inline[]; pagePath: string }) {
  return nodes.map((node, index) => {
    if (node.type === "text") return <Fragment key={index}>{node.text}</Fragment>;
    if (node.type === "strong") {
      return (
        <strong key={index}>
          <RenderInline nodes={node.children} pagePath={pagePath} />
        </strong>
      );
    }
    const label = <RenderInline nodes={node.children} pagePath={pagePath} />;
    if (!loteHrefAllowed(pagePath, node.href)) return <Fragment key={index}>{label}</Fragment>;
    return (
      <a key={index} href={node.href} className="longform-link">
        {label}
      </a>
    );
  });
}

function renderBlock(block: Block, pagePath: string, key: string): ReactNode {
  if (block.type === "list") {
    return (
      <div key={key} className="longform-prose">
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>
              <RenderInline nodes={item} pagePath={pagePath} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (block.type === "h3") return <LongformSubTitle key={key}>{block.text}</LongformSubTitle>;
  if (block.type === "table") {
    return (
      <div key={key} className="longform-table-wrap">
        <table className="longform-table">
          <thead>
            <tr>
              {block.headers.map((header, headerIndex) => (
                <th key={headerIndex} scope="col">
                  <RenderInline nodes={header} pagePath={pagePath} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>
                    <RenderInline nodes={cell} pagePath={pagePath} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "p") {
    const link = linkOnly(block);
    if (link && loteHrefAllowed(pagePath, link.href)) {
      return <LongformAction key={key} href={link.href}>{link.label}</LongformAction>;
    }
    return (
      <LongformParagraph key={key}>
        <RenderInline nodes={block.inlines} pagePath={pagePath} />
      </LongformParagraph>
    );
  }
  return null;
}

type Section = { title: string; blocks: Block[] };

function sectionsAfter(blocks: Block[], start: number): Section[] {
  const sections: Section[] = [];
  let current: Section | null = null;
  for (const block of blocks.slice(start)) {
    if (block.type === "h2") {
      current = { title: block.text, blocks: [] };
      sections.push(current);
      continue;
    }
    current?.blocks.push(block);
  }
  return sections;
}

function groupFaq(blocks: Block[]): Array<{ question: string; blocks: Block[] }> {
  const items: Array<{ question: string; blocks: Block[] }> = [];
  let current: { question: string; blocks: Block[] } | null = null;
  for (const block of blocks) {
    if (block.type === "h3") {
      current = { question: block.text, blocks: [] };
      items.push(current);
      continue;
    }
    current?.blocks.push(block);
  }
  return items;
}

function RenderSection({ section, pagePath, closing }: { section: Section; pagePath: string; closing: boolean }) {
  if (section.title.startsWith("Questions")) {
    return (
      <LongformSection title={section.title}>
        {groupFaq(section.blocks).map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            {item.blocks.map((block, index) => renderBlock(block, pagePath, `${item.question}-${index}`))}
          </LongformFaqItem>
        ))}
      </LongformSection>
    );
  }

  const last = section.blocks[section.blocks.length - 1];
  const cta = closing && last ? linkOnly(last) : null;
  if (cta && loteHrefAllowed(pagePath, cta.href) && section.blocks.every((block) => block.type === "p")) {
    const prose = section.blocks.slice(0, -1).filter((block) => block.type === "p");
    return (
      <LongformCta
        title={section.title}
        description={
          <>
            {prose.map((block, index) =>
              block.type === "p" ? (
                <Fragment key={index}>
                  {index > 0 ? " " : null}
                  <RenderInline nodes={block.inlines} pagePath={pagePath} />
                </Fragment>
              ) : null,
            )}
          </>
        }
        actions={[{ href: cta.href, label: cta.label }]}
      />
    );
  }

  return (
    <LongformSection title={section.title}>
      {section.blocks.map((block, index) => renderBlock(block, pagePath, `${section.title}-${index}`))}
    </LongformSection>
  );
}

export function LoteServicePage({ path }: { path: string }) {
  const page = lotePageByPath(path);
  const blocks = parseBlocks(page.copy);
  const h1 = blocks[0];
  if (!h1 || h1.type !== "h1") throw new Error(`${path} copy is missing its H1`);

  let cursor = 1;
  const heroParagraphs: Block[] = [];
  let heroCta: { href: string; label: string } | null = null;
  while (cursor < blocks.length && blocks[cursor].type !== "h2") {
    const block = blocks[cursor];
    const link = linkOnly(block);
    if (link && !heroCta && loteHrefAllowed(path, link.href)) heroCta = link;
    else heroParagraphs.push(block);
    cursor += 1;
  }

  const sections = sectionsAfter(blocks, cursor);

  return (
    <AtlaLongformLayout
      pathname={page.path}
      title={page.title}
      titleSuffix="Atla"
      description={page.description}
      structuredData={page.schema as Record<string, unknown>}
    >
      <LongformHero
        h1={h1.text}
        paragraphs={heroParagraphs.map((block, index) =>
          block.type === "p" ? <RenderInline key={index} nodes={block.inlines} pagePath={path} /> : null,
        )}
        cta={heroCta ? <LongformAction href={heroCta.href}>{heroCta.label}</LongformAction> : undefined}
      />
      {sections.map((section, index) => (
        <RenderSection key={section.title} section={section} pagePath={path} closing={index === sections.length - 1} />
      ))}
    </AtlaLongformLayout>
  );
}

export function lotePage(path: string) {
  return function Page() {
    return <LoteServicePage path={path} />;
  };
}
