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
import { INDUSTRY_SERVICE_PAGES, buildServiceSchema } from "@/lib/serviceSchema";

const SERVICE_PAGE = INDUSTRY_SERVICE_PAGES.coffee;
const FAQ_ITEMS = SERVICE_PAGE.faqItems;

export default function AtlaCoffeeShopBranding() {
  return (
    <AtlaLongformLayout
      pathname={SERVICE_PAGE.path}
      title={SERVICE_PAGE.metaTitle}
      description={SERVICE_PAGE.description}
      structuredData={buildServiceSchema(SERVICE_PAGE)}
    >
      <LongformHero
        eyebrow="Coffee shop branding"
        h1={SERVICE_PAGE.name}
        paragraphs={[
          "A coffee brand is judged in two places. The bag gets a glance on a shelf or a thumbnail online. The café gets the visit: the cup, the window, the person who hands it over.",
          "Atla is a coffee shop branding agency for companies that roast, serve, or both. Coffee branding here is the bag and the café. The coffee work on this site is Pax & Beneficia, a roaster and café group from Dallas-Fort Worth, and Baristio, a café identity from 2025.",
        ]}
        cta={
          <LongformAction href="/brief">Start a project</LongformAction>
        }
      />

      <LongformSection title="Pax & Beneficia already had the cafés">
        <LongformSubTitle>A guest is an honored visitor</LongformSubTitle>
        <LongformParagraph>
          Pax &amp; Beneficia is a coffee roaster and café group from Dallas-Fort Worth, opened in Las Colinas in 2019.
          The work on this site is a rebrand, dated 2025. The company came to Atla to bring its brand up to the mission.
          The name means peace and blessings, and the cafés are built on it: a guest is an honored visitor. The company
          sells roasted coffee and handcrafted syrups online as well as over the counter.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/pax-and-beneficia" className="longform-link">
            View project: Pax &amp; Beneficia
          </a>
        </LongformParagraph>
        <LongformSubTitle>Stand out on the shelf, stay true in the café</LongformSubTitle>
        <LongformParagraph>
          In our reading, specialty coffee is crowded and much of it looks alike. The challenge was an identity bold
          enough to stand out on a shelf and still true to the café culture that started the company, carried from
          Turkey and Andalusia to Texas. It also had to work as a system, because new locations kept opening.
        </LongformParagraph>
        <LongformSubTitle>A tree, and the words on the bag</LongformSubTitle>
        <LongformParagraph>
          The mark is a tree: deep roots, growth outward. Apercu Mono sets the type, in warm earth tones with brighter
          accents. The company lives by its values, each a pair of P and B words: Prosper &amp; Bond, Persevere &amp;
          Become, Pause &amp; Breathe, Patience &amp; Belief, Pursue &amp; Beckon. Atla turned each one into a linocut
          illustration, so the values travel on the bag instead of staying in a document.
        </LongformParagraph>
        <LongformParagraph>
          The logo and its animation, an icon, iconography, a pattern and the type system. Packaging is the coffee bag,
          a box, labels, and labels for the syrup bottles. The illustrations then go onto cups, totes, cans and shop
          windows.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Baristio had to feel like more than a café">
        <LongformParagraph>
          Baristio was designed to feel more than a café. The case study is from 2025, in the United States. On the site
          it sits under Hospitality &amp; Travel, with brand identity, packaging and motion.
        </LongformParagraph>
        <LongformParagraph>
          Atla built an identity that blends craft, warmth and everyday ritual. The visual language moves between
          packaging, space and experience without losing coherence. The wordmark carries presence and familiarity, and
          the rest of the system stays simple enough to feel tactile and lived-in: natural in the hands, on the table
          and inside the space.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/baristio" className="longform-link">
            View project: Baristio
          </a>
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="One brand, two directions">
        <LongformParagraph>
          Pax &amp; Beneficia was already a roaster and a café group, and new locations kept opening. The brand had to
          come up to the mission and still be recognized on a shelf. Baristio had to feel like one place across the
          packaging, the room and the experience. One project is a rebrand of a company open since 2019. The other is a
          2025 identity built to feel like more than a café. For packaged products sold on a shelf, see our{" "}
          <a href="/cpg-branding" className="longform-link">
            CPG branding agency
          </a>{" "}
          page.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Questions about coffee shop branding">
        {FAQ_ITEMS.map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            <LongformParagraph>{item.answer}</LongformParagraph>
          </LongformFaqItem>
        ))}
      </LongformSection>

      <LongformSection title="When the brief is the room as well as the coffee">
        <LongformParagraph>
          A café shares the guest and the room with other hospitality brands. Baristio is listed with that work. For
          hotels, restaurants and travel, see{" "}
          <a href="/hospitality-branding" className="longform-link">
            hospitality branding
          </a>
          . For how a project is scoped, see{" "}
          <a href="/how-we-work" className="longform-link">
            how we work
          </a>{" "}
          and the{" "}
          <a href="/services" className="longform-link">
            services overview
          </a>
          . If your project is a dining room, see how we work as a{" "}
          <a href="/restaurant-branding-austin" className="longform-link">
            restaurant branding agency
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformCta
        title="Tell us about the coffee company"
        description="A café, a roaster, or a group that is both. Tell us where the brand has to travel, and we will say if we are the right fit."
        actions={[{ href: "/brief", label: "Start a project" }]}
      />
    </AtlaLongformLayout>
  );
}
