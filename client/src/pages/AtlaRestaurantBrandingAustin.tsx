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
import { INDUSTRY_SERVICE_PAGES, RESTAURANT_BRANDING_GRAPH } from "@/lib/serviceSchema";
import { AUSTIN_ADDRESS } from "@shared/siteSeo";

const SERVICE_PAGE = INDUSTRY_SERVICE_PAGES.restaurant;
const FAQ_ITEMS = SERVICE_PAGE.faqItems;

export default function AtlaRestaurantBrandingAustin() {
  return (
    <AtlaLongformLayout
      pathname={SERVICE_PAGE.path}
      title={SERVICE_PAGE.metaTitle}
      description={SERVICE_PAGE.description}
      structuredData={RESTAURANT_BRANDING_GRAPH}
    >
      <LongformHero
        eyebrow="Restaurant branding"
        h1={SERVICE_PAGE.name}
        paragraphs={[
          "Atla is a restaurant branding agency working from Austin. Rústico is an open-fire dinner at Acre, a resort and farm in San José del Cabo. TigreTigre is a sushi and sake restaurant on Avenida Chapultepec in San Luis Potosí.",
          "Acre already had a restaurant. Rústico had to read as Acre's, the baby brother of a bigger restaurant to come, and it had to disappear into the setting. TigreTigre had to be casual on a Tuesday and formal on a Saturday, and still read as one place.",
        ]}
        cta={<LongformAction href="/brief">Start a project</LongformAction>}
      />

      <LongformSection title="The brief came with the season">
        <LongformParagraph>
          With the season starting, the owner wrote Atla the brief himself. In the empty center of a circular
          permaculture garden, the owners were running the dinner as a pop-up, planned for private buyouts and
          winemaker dinners, a dark sky above. Cam Watt's brief: "We want to create an 'experience' or a 'memory'."
        </LongformParagraph>
        <LongformParagraph>
          His worry was obviousness. "Avoid anything too obvious or predictable. Simple and clear always works for me."
          Acre's restaurant holds a Michelin Green Star. We wrote Acre's brand architecture and brand book.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/rustico" className="longform-link">
            View project: Rústico
          </a>
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Read as Acre's, and disappear into the field">
        <LongformParagraph>
          Acre already had a brand and a family under it: a bar, the restaurant, weddings, treehouses. Rústico had to
          read as Acre's without competing with the reputation next door. A place like that cannot out-shout its
          setting.
        </LongformParagraph>
        <LongformParagraph>
          We showed several routes. Cam liked the burgundy in one; we recommended the structure of another with that
          color. He answered: "I trust you." The idea is a circle: seed, harvest, fire, table, community. A wordmark
          set in Forevs lifts the dinner from casual to ceremonial. A hand-led second logotype keeps the farm in it.
          Mulled wine, fired brick, terracotta and white linen: firelight in the field, soil underfoot.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="What was ready for the sign">
        <LongformParagraph>
          Brand strategy and essence, the identity system and a brand book: primary and secondary logotypes, the "by
          Acre" lockup, color, Maison Neue with Caslon Ionic, a set of stamps, headline frames cut like flame,
          photography rules and social templates. Logo files and graphic elements, ready for the sign Cam needed right
          away.
        </LongformParagraph>
        <LongformParagraph>
          Paolo Vincenti, co-owner: "We consider this approved." Rústico runs under the name, and Acre kept a page of
          its own for it because, in their words, it is new. The work grew into a brand manual for the whole resort,
          which the owners said they had been missing for some time.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Casual on Tuesday, formal on Saturday">
        <LongformParagraph>
          TigreTigre is a sushi and sake restaurant on Avenida Chapultepec in San Luis Potosí. José Pablo and his
          partners opened it in 2023, and the brand was made before the doors opened. The pitch fits on a sticker:
          after-office sake and food. Japanese comfort plates made with good ingredients, cocktails and premium sake, a
          place to land when the day ends.
        </LongformParagraph>
        <LongformParagraph>
          The restaurant is casual on a Tuesday, with ramen and sake, and formal on a Saturday, with author plates. It
          needed a brand that could be both. The name already repeats itself. The identity had to turn that repetition
          into a character, so the place would read as one restaurant across both moods.
        </LongformParagraph>
        <LongformParagraph>
          The wordmark mixes a casual type style with a formal one, so the name moves. The icon is a double-headed tiger
          sharing one eye, the duality and the repetition taken straight from the name. A kanji mark, 虎虎, covers the
          small places. Stickers carry the voice, with lines like "Sake it off" and "Have a rice day."
        </LongformParagraph>
        <LongformParagraph>
          The logotype and its variants, the double-headed tiger, the kanji mark, color and type. Stationery and cards,
          stickers and labels, the menu, posters and flyers, a bag and packaging mockup, social templates and the design
          of the first website. The restaurant is open, with a new menu for 2026.
        </LongformParagraph>
        <LongformParagraph>
          <a href="/projects/tigretigre" className="longform-link">
            View project: TigreTigre
          </a>
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Hiring a restaurant branding agency: what the work covers">
        <LongformParagraph>
          <strong>Strategy before the logo.</strong> A restaurant brand starts with a decision about who the room is for
          and how it should feel, and every later choice answers to that decision.
        </LongformParagraph>
        <LongformParagraph>
          <strong>An identity that reaches the guest.</strong> The system has to work on the menu, the sign outside, the
          cards, the packaging and the first website, so the place reads as one restaurant wherever someone meets it.
        </LongformParagraph>
        <LongformParagraph>
          <strong>A clear place inside a larger property.</strong> When a dining concept opens inside a resort or next to
          an established name, the brand has to belong to that family and still be recognized on its own.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Where we work.</strong> We are a restaurant branding agency based in Austin, and the two restaurants on
          this page are in San José del Cabo and San Luis Potosí. Hotels and resorts are covered on our hospitality
          branding page.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Comparing restaurant branding agencies">
        <LongformParagraph>
          We made this table, and Atla is one of its rows, so it is a starting point and not a ranking. Each row only
          uses what that agency shows on its own website.
        </LongformParagraph>
        <div className="longform-table-wrap">
          <table className="longform-table">
            <thead>
              <tr>
                <th scope="col">Agency</th>
                <th scope="col">Restaurant work it names</th>
                <th scope="col">What it lists doing</th>
                <th scope="col">Based in</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atla</td>
                <td>
                  <a href="/projects/rustico" className="longform-link">Rústico</a> at Acre, San José del Cabo;{" "}
                  <a href="/projects/tigretigre" className="longform-link">TigreTigre</a>, San Luis Potosí
                </td>
                <td>Strategy, identity system and brand book, menu, packaging and the first website</td>
                <td>Austin, Texas</td>
              </tr>
              <tr>
                <td>Mucca</td>
                <td>Frenchette, Sant Ambroeus, Skirt Steak, Saraghina Caffè</td>
                <td>Branding and design for food and drink</td>
                <td>New York</td>
              </tr>
              <tr>
                <td>Pentagram</td>
                <td>Shake Shack</td>
                <td>Brand identity, packaging and environmental graphics</td>
                <td>Partners in New York, London and Austin</td>
              </tr>
              <tr>
                <td>JKR</td>
                <td>Burger King</td>
                <td>Rebrand</td>
                <td>New York and London</td>
              </tr>
            </tbody>
          </table>
        </div>
        <LongformParagraph>
          On a first call, ask to see a menu and a sign each studio designed, in use, and who on its team would work on
          your restaurant.
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Questions about the restaurants">
        {FAQ_ITEMS.map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            <LongformParagraph>{item.answer}</LongformParagraph>
          </LongformFaqItem>
        ))}
      </LongformSection>

      <LongformSection title="Working from Austin">
        <LongformParagraph>
          Atla is based in Austin, Texas, at {AUSTIN_ADDRESS}. The team also works from Mexico City, Barcelona, Lima and
          Caracas. Rústico is in San José del Cabo. TigreTigre is in San Luis Potosí. The studio page is{" "}
          <a href="/branding-agency-austin" className="longform-link">
            Austin branding agency
          </a>
          .
        </LongformParagraph>
        <LongformParagraph>
          Alma Brava is a mezcal from San Luis Potosí that began life as Xantolo. Tequila Unido is a tequila built alone
          by Carlos Alvarado, a Texan with roots in Jalisco. Both are on{" "}
          <a href="/beverage-branding" className="longform-link">
            beverage branding
          </a>
          . Hotels and the wider guest work are on{" "}
          <a href="/hospitality-branding" className="longform-link">
            hospitality branding
          </a>
          , and the cafés are on{" "}
          <a href="/coffee-shop-branding" className="longform-link">
            coffee shop branding
          </a>
          . Packaged food and drink brands sold on a shelf are on{" "}
          <a href="/cpg-branding" className="longform-link">
            CPG branding
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformCta
        title="Tell us about the restaurant"
        description="A dinner inside a resort, a room that changes from Tuesday to Saturday, or a second concept beside a name the property already has. Tell us the room, and we will say if we are the right fit."
        actions={[{ href: "/brief", label: "Start a project" }]}
      />
    </AtlaLongformLayout>
  );
}
