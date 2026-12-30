import { Fragment } from "react";
import {
  AtlaLongformLayout,
  LongformAction,
  LongformFaqItem,
  LongformCta,
  LongformHero,
  LongformParagraph,
  LongformSection,
  LongformSubTitle,
} from "@/components/atla/AtlaLongformLayout";
import { CPG_BRANDING_GRAPH, INDUSTRY_SERVICE_PAGES } from "@/lib/serviceSchema";

const SERVICE_PAGE = INDUSTRY_SERVICE_PAGES.cpg;
const FAQ_ITEMS = SERVICE_PAGE.faqItems;

const CASES = [
  {
    href: "/projects/ando",
    title: "Ando: a pouch that does not borrow the gummy's color.",
    body: (
      <>
        Ando is a berry-flavored gummy from Brooklyn, sold to prevent and ease the alcohol flush. The founders hired
        Atla in 2023, ahead of the first production run, before the name was settled. When the gummy came out of
        production a dark red, we kept that color out of the brand and used it only as an accent next to cobalt and
        mint. José Pablo told the founders: "I don't believe that the brand must be aligned to the gummy color." The
        pouch walks buyers through how to use it in plain steps, and the wordmark is heavy, rounded and black on cream.
        The job covered the visual identity, the packaging artwork, Figma designs for the home and product pages, and a
        brand guide.{" "}
        <a href="/projects/ando" className="longform-link">
          View project: Ando
        </a>
      </>
    ),
  },
  {
    href: "/projects/bovi-health",
    title: "Bovi Health: labels that passed the manufacturer's review.",
    body: (
      <>
        Bovi Health is a US supplement brand whose two products, colostrum and organ capsules from grass-fed beef, come
        from a contract manufacturer. At the close of 2024 its founders asked Atla to handle branding, packaging and an
        online store. From two routes, they chose the rustic one and pushed it toward an East Coast farm: pastures, red
        barns, denim and bottled milk. The logo is a hand-drawn script inside a round seal with a cow, and the pouches
        are photographed in open pasture. The labels for both products went through the manufacturer's compliance
        review. When the project was handed over in May 2025, Shannon wrote: "It all looks great... We are very excited
        about how this turned out."{" "}
        <a href="/projects/bovi-health" className="longform-link">
          View project: Bovi Health
        </a>
      </>
    ),
  },
  {
    href: "/projects/oxylife",
    title: "Oxylife: a can label that reads in two languages.",
    body: (
      <>
        Oxylife was canned oxygenated water, produced in Prague and sold into the UAE. In 2021 its founder, Suhail
        Alameri, asked Atla to create the brand and the label for the can while the name was still open. The label sits
        on a white can with a slim, wide serif wordmark, black and a cool cyan. One label serves both English and Arabic
        readers, and it carries the product claim, a heart built from chemical formulas and small icons for moments like
        driving, flying or the gym. The deliverables were the branding presentation, the logo and the label for the
        can.{" "}
        <a href="/projects/oxylife" className="longform-link">
          View project: Oxylife
        </a>
      </>
    ),
  },
  {
    href: "/projects/tequila-unido",
    title: "Tequila Unido: labels for four expressions, plus the case and the shipper.",
    body: (
      <>
        Tequila Unido is the tequila of Carlos Alvarado, who is from Texas and has family roots in Jalisco, made
        together with a family-owned distillery in Arandas. He brought an existing symbol, bottle and blue label, and
        wanted the brand made clearer without being replaced. He did not want his culture turned into a costume, so we
        used mariachi music, the trade of his father, as the reference: a label medallion that follows the shape of a
        sombrero, with details drawn from the ornaments on a mariachi jacket. The colors moved to paper tones with deep
        red, gold and green. His brief said: "unido is how you order it." The work ended with a label for each of the
        four expressions, from Blanco to Extra Añejo, plus the case box and shipper artwork prepared for the distributor
        to print.{" "}
        <a href="/projects/tequila-unido" className="longform-link">
          View project: Tequila Unido
        </a>
      </>
    ),
  },
] as const;

const COMPARISON = [
  {
    href: "/projects/ando",
    name: "Ando",
    format: "Pouch; travel tin added in 2024",
    deliverables:
      "Visual identity, color, packaging artwork, home and product page designs, brand book; revised labels and travel tin in 2024",
    decision: "Keep the brand free of the gummy's dark red",
  },
  {
    href: "/projects/bovi-health",
    name: "Bovi Health",
    format: "Pouches, two products",
    deliverables:
      "Moodboards, logo, brand guidelines, labels for both products, website that became a Shopify store",
    decision: "Rustic route moved toward an East Coast farm; labels through the manufacturer's compliance review",
  },
  {
    href: "/projects/oxylife",
    name: "Oxylife",
    format: "Can",
    deliverables: "Branding presentation, logo, bilingual can label",
    decision: "A white can with black and cool cyan, carrying the product claim",
  },
  {
    href: "/projects/tequila-unido",
    name: "Tequila Unido",
    format: "Bottle labels, four expressions, plus small bottle",
    deliverables:
      "Moodboard, brand direction, labels, brand guidelines, coming-soon page, case box and shipper artwork",
    decision: "Mariachi as the cultural reference, away from the blue of the category",
  },
] as const;

export default function AtlaCpgBranding() {
  return (
    <AtlaLongformLayout
      pathname="/cpg-branding"
      title="CPG Branding Agency for Packaging and Identity"
      description="Atla is a CPG branding agency for product brands: strategy, identity and packaging for Ando, Bovi Health, Oxylife and Tequila Unido."
      structuredData={CPG_BRANDING_GRAPH}
    >
      <LongformHero
        eyebrow="CPG branding"
        updated="Updated December 2026"
        h1="CPG branding agency for products that get picked off the shelf"
        paragraphs={[
          "A packaged product gets a glance on the shelf, a thumbnail on a marketplace and a thumb on social. That is all the time it gets.",
          "Atla is a CPG branding agency. We build the strategy, the identity, the packaging and the launch assets as one system, so the product reads the same on the shelf, on a marketplace and on its own product page. Our CPG work includes Ando, a gummy from Brooklyn, Bovi Health supplements, Oxylife oxygenated water and Tequila Unido.",
        ]}
        cta={
          <LongformAction href="/brief">Start a project</LongformAction>
        }
      />

      <LongformSection title="What a CPG branding agency does on a product brand">
        <LongformSubTitle>Positioning before the pack.</LongformSubTitle>
        <LongformParagraph>
          We decide where the product sits and why someone reaches for it. On Tequila Unido, that meant finding a way
          off a shelf where blue dominates.
        </LongformParagraph>
        <LongformSubTitle>Packaging and labels.</LongformSubTitle>
        <LongformParagraph>
          Pouches, cans, bottles, labels and the artwork that goes to print. For Ando, we designed the artwork on the
          supplier's dieline. For Bovi Health, the labels for both products went through the manufacturer's compliance
          review. For Tequila Unido, the work covered labels for four expressions, the small bottle, and the case box
          and shipper artwork.
        </LongformParagraph>
        <LongformSubTitle>The brand off the package.</LongformSubTitle>
        <LongformParagraph>
          Logo, type, color and visual language for the website, ads, social and retail. Ando carried its voice to
          billboards and ads, and Bovi Health grew from a landing page into a Shopify store.
        </LongformParagraph>
        <LongformSubTitle>After launch.</LongformSubTitle>
        <LongformParagraph>Ando came back in 2024 for revised labels and a travel tin.</LongformParagraph>
      </LongformSection>

      <LongformSection title="CPG work, case by case">
        {CASES.map((item) => (
          <Fragment key={item.href}>
            <LongformSubTitle>{item.title}</LongformSubTitle>
            <LongformParagraph>{item.body}</LongformParagraph>
          </Fragment>
        ))}
      </LongformSection>

      <LongformSection title="CPG packaging at a glance">
        <div className="longform-table-wrap">
          <table className="longform-table">
            <thead>
              <tr>
                <th scope="col">Case</th>
                <th scope="col">Packaging format</th>
                <th scope="col">Deliverables</th>
                <th scope="col">Key decision</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.href}>
                  <td>
                    <a href={row.href} className="longform-link">
                      {row.name}
                    </a>
                  </td>
                  <td>{row.format}</td>
                  <td>{row.deliverables}</td>
                  <td>{row.decision}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </LongformSection>

      <LongformSection title="How we make packaging decisions">
        <LongformSubTitle>The product does not have to dictate the palette.</LongformSubTitle>
        <LongformParagraph>On Ando, the gummy's color stayed out of the brand.</LongformParagraph>
        <LongformSubTitle>The label has to survive the manufacturer.</LongformSubTitle>
        <LongformParagraph>
          Bovi Health's labels went through the manufacturer's compliance review before launch.
        </LongformParagraph>
        <LongformSubTitle>The format decides what fits.</LongformSubTitle>
        <LongformParagraph>
          Oxylife had to fit its claim, two languages and usage icons on one can label.
        </LongformParagraph>
        <LongformSubTitle>Retail needs more than the front label.</LongformSubTitle>
        <LongformParagraph>
          Tequila Unido also needed a case box and shipper artwork ready for the distributor.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Shelf readiness: what the pack has to do in a few seconds">
        <LongformParagraph>
          Shelf readiness means the product can be recognized, understood and trusted in the moment someone sees it, on a
          shelf, in a marketplace thumbnail or on its own product page. In our CPG work, that comes down to four checks:
        </LongformParagraph>
        <div className="longform-prose">
          <ul>
            <li>
              <strong>Recognized from a distance.</strong> On Pax &amp; Beneficia, a coffee roaster that sells roasted
              coffee and syrups, the challenge was an identity bold enough to stand out on a shelf and still true to the
              café culture that started the company.
            </li>
            <li>
              <strong>Understood up close.</strong> The Ando pouch explains the product in plain steps, starting with
              taking Ando before you drink.
            </li>
            <li>
              <strong>Ready for retail beyond the front.</strong> Tequila Unido needed labels for four expressions, plus
              the case box and shipper artwork, ready to print for the distributor.
            </li>
            <li>
              <strong>Ready for the range.</strong> A new variant should extend the system instead of reopening it, so the
              shelf still reads as one brand.
            </li>
          </ul>
        </div>
        <LongformParagraph>
          See the packaging work:{" "}
          <a href="/projects/pax-and-beneficia" className="longform-link">
            Pax &amp; Beneficia
          </a>
          ,{" "}
          <a href="/projects/ando" className="longform-link">
            Ando
          </a>{" "}
          and{" "}
          <a href="/projects/tequila-unido" className="longform-link">
            Tequila Unido
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="What to send a CPG branding agency before the first conversation">
        <LongformParagraph>
          <strong>The product and where it sells.</strong> Format, pack size, and whether it sells in stores, on a
          marketplace, on its own product page or in all three.
        </LongformParagraph>
        <LongformParagraph>
          <strong>The manufacturer constraints.</strong> Substrate, print method and dieline, if they already exist. On
          Ando, we designed the artwork on the supplier's dieline.
        </LongformParagraph>
        <LongformParagraph>
          <strong>The range today and the range planned.</strong> One product or several expressions. Tequila Unido needed
          a label for each of four expressions, from Blanco to Extra Añejo.
        </LongformParagraph>
        <LongformParagraph>
          <strong>What has to stay.</strong> An existing symbol, bottle or label that customers already recognize, as with
          Tequila Unido, or a name that is still open, as with Oxylife.
        </LongformParagraph>
        <LongformParagraph>
          With that, the first conversation can start with positioning and packaging decisions instead of discovery
          questions.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Questions CPG teams ask">
        {FAQ_ITEMS.map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            <LongformParagraph>{item.answer}</LongformParagraph>
          </LongformFaqItem>
        ))}
      </LongformSection>

      <LongformSection title="Related reads">
        <LongformParagraph>
          When the website, the deck and the packaging look like different companies, read{" "}
          <a href="/journal/website-deck-packaging-look-like-different-companies" className="longform-link">
            who fixes that
          </a>
          . Before design, read about{" "}
          <a href="/brand-strategy" className="longform-link">
            brand strategy
          </a>{" "}
          and the{" "}
          <a href="/services" className="longform-link">
            full service model
          </a>
          . For wellness products, see{" "}
          <a href="/wellness-branding" className="longform-link">
            wellness branding
          </a>
          . For dining rooms and restaurant identities, see our{" "}
          <a href="/restaurant-branding-austin" className="longform-link">
            restaurant branding agency
          </a>{" "}
          page.
        </LongformParagraph>
      </LongformSection>

      <LongformCta
        title="Start with a conversation"
        description="Tell us about the product, the category and where it sells. We will say if we are the right partner."
        actions={[{ href: "/brief", label: "Start a project" }]}
      />
    </AtlaLongformLayout>
  );
}
