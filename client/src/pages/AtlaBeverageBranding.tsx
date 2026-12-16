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

const SERVICE_PAGE = INDUSTRY_SERVICE_PAGES.beverage;
const FAQ_ITEMS = SERVICE_PAGE.faqItems;

export default function AtlaBeverageBranding() {
  return (
    <AtlaLongformLayout
      pathname={SERVICE_PAGE.path}
      title={SERVICE_PAGE.metaTitle}
      description={SERVICE_PAGE.description}
      structuredData={buildServiceSchema(SERVICE_PAGE)}
    >
      <LongformHero
        eyebrow="Beverage branding"
        h1={SERVICE_PAGE.name}
        paragraphs={[
          "Atla is a beverage branding agency. The spirits this page follows are Alma Brava and Tequila Unido.",
          "Alma Brava is a mezcal from San Luis Potosí that began life as Xantolo. The old brand dressed it in the Day of the Dead the way a movie would, and the name had to change. Tequila Unido arrived with a symbol, a bottle and a blue label, on a shelf where the blue is everywhere, and the name stayed.",
        ]}
        cta={<LongformAction href="/brief">Start a project</LongformAction>}
      />

      <LongformSection title="Alma Brava had to leave the holiday">
        <LongformParagraph>
          Its producer came to Atla for a complete renewal: a name, an identity and a seal. The product was good. He
          wanted something that could compete in a demanding market with a daring presence, and keep the elegance of how
          mezcal is made.
        </LongformParagraph>
        <LongformParagraph>
          The first decision was the name. Anything tied to the Day of the Dead or a national holiday would keep the
          brand inside the costume. The verbal identity had to carry courage, daring and pride, so the name became Alma
          Brava, brave soul: the part of you that fights for what it wants without fear of the limits along the way.
        </LongformParagraph>
        <LongformParagraph>
          The identity is black, almost nothing else, with a typeface of generous proportions and a seal. It is elegant
          and fine, so the daring lives in the name and the restraint lives in the object. The brand book carries the
          line "Sentimiento icónico, orgullo de nuestra tierra."
        </LongformParagraph>
        <LongformParagraph>
          The naming and the verbal identity. A logotype, a monogram and a seal. The brand book. The front and back
          label and the art direction for the bottle, and a product photoshoot. We made it between 2020 and 2021, with
          José Pablo as art director and Andrés Domínguez as creative director. The Dieline and Packaging of the World
          both selected the work in 2021. The name was registered as a trademark the following year. The project page
          dates the case 2025 and lists Food &amp; Drink, packaging, brand identity and art direction, Mexico, as a
          rebrand.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/alma-brava" className="longform-link">
            View project: Alma Brava
          </a>
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Tequila Unido had to leave the blue">
        <LongformParagraph>
          Tequila Unido is a tequila built alone by Carlos Alvarado, a Texan with roots in Jalisco. He calls himself
          "tejano jalisciense." He registered the name, partnered with a family distillery in Arandas founded in 1915,
          and carried samples by bus to Dallas distributors. The brand had to be clarified and kept.
        </LongformParagraph>
        <LongformParagraph>
          His symbol, a rigid geometric knot in a circle, read like a keyboard key. His culture could never become a
          costume, and the story could not be about him: "hay que hacer mi historia en la historia de todos." Unido had
          to mean something you could say at a bar. The idea was already in his brief: "unido is how you order it." Good
          tequila is offered and shared.
        </LongformParagraph>
        <LongformParagraph>
          We took the mariachi, his father's trade, as the cultural key without naming the family: a medallion label
          shaped by the sombrero, ornaments from the brooches of a mariachi jacket, a symbol that reads as rope, ribbon
          or bow. Paper, deep red, gold and green. The eagle was redrawn: the first one, in his words, was a pigeon.
        </LongformParagraph>
        <LongformParagraph>
          A moodboard and the brand direction. Labels for Blanco, Reposado, Añejo and Extra Añejo, and the small bottle.
          Brand guidelines with the custom wordmark, symbol, badges, Schoolbook and Latino Gothic, photography direction
          and the Instagram system. A coming-soon page. The case box and the shipper art, ready to print for the
          distributor. The project page lists Food &amp; Drink, packaging, brand identity and a website, United States
          &amp; Mexico, 2025, as a rebrand.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/tequila-unido" className="longform-link">
            View project: Tequila Unido
          </a>
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Questions about these two spirits">
        {FAQ_ITEMS.map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            <LongformParagraph>{item.answer}</LongformParagraph>
          </LongformFaqItem>
        ))}
      </LongformSection>

      <LongformSection title="The dinner, the café, and the wider shelf">
        <LongformParagraph>
          Rústico, the open-fire dinner at Acre in San José del Cabo, is on{" "}
          <a href="/restaurant-branding-austin" className="longform-link">
            restaurant branding in Austin
          </a>
          . The cafés and the roaster are on{" "}
          <a href="/coffee-shop-branding" className="longform-link">
            coffee shop branding
          </a>
          . Tequila Unido also sits with Ando, Bovi Health and Oxylife on{" "}
          <a href="/cpg-branding" className="longform-link">
            CPG branding
          </a>
          , where the work is read as packaging. For how a project is scoped, see{" "}
          <a href="/how-we-work" className="longform-link">
            how we work
          </a>{" "}
          and the{" "}
          <a href="/services" className="longform-link">
            services overview
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformCta
        title="Tell us about the bottle"
        description="A spirit that already has a name, or one that still needs one. Tell us what is on the bottle now, and we will say if we are the right fit."
        actions={[{ href: "/brief", label: "Start a project" }]}
      />
    </AtlaLongformLayout>
  );
}
