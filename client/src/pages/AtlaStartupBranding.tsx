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

const SERVICE_PAGE = INDUSTRY_SERVICE_PAGES.startup;
const FAQ_ITEMS = SERVICE_PAGE.faqItems;

export default function AtlaStartupBranding() {
  return (
    <AtlaLongformLayout
      pathname="/startup-branding"
      title="Startup Branding Agency for Funded Startups"
      titleSuffix="Atla"
      description="Atla builds brand strategy and identity for startups before and after a raise. See the work for Anything AI and Pathize Health."
      structuredData={buildServiceSchema(SERVICE_PAGE)}
    >
      <LongformHero
        h1="Startup branding for companies about to raise, or just done"
        paragraphs={[
          "Atla is a startup branding agency for the moment the brand starts to cost you: right before a round, or right after one. We build positioning, identity and website as one system, so the company investors meet in the deck is the same company customers meet in the product and buyers meet in procurement.",
        ]}
        cta={<LongformAction href="/brief">Start a project →</LongformAction>}
      />

      <LongformSection title="What to weigh before you hire">
        <LongformParagraph>
          If you are choosing a studio, weigh the timing, the scope, the team and the work you can already read.
        </LongformParagraph>
        <LongformParagraph>
          <strong>When the timing is wrong.</strong> Before product-market fit. If you are still working out who the
          customer is, the positioning will move, and a brand built on it will move too.
        </LongformParagraph>
        <LongformParagraph>
          <strong>When the window is open.</strong> After product-market fit and before scale. You know who you are for.
          You are about to spend on hires, sales and marketing, and every one of those investments will either amplify a
          strong brand or multiply a weak one. In practice, that window often lines up with the move from seed to Series
          A, or from Series A to B.
        </LongformParagraph>
        <LongformParagraph>
          <strong>What a startup rebrand includes.</strong> Brand strategy and positioning, a visual identity system, a
          website, and investor and sales materials, built as one system.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Diagnosis first.</strong> Not every startup needs all of it. Before we rebuild anything, we find
          out what is broken. Sometimes the logo is fine and the problem is the messaging, or the website, or
          inconsistency across channels. The diagnosis tells you where the money pays back first.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Who does the work.</strong> The team is senior and small. The people in the kickoff are the people
          doing the work, with no account-manager relay between you and the designers. We present two or three
          strategically grounded options with a recommendation, not endless concept rounds.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Work you can read.</strong>{" "}
          <a href="/projects/anything-ai" className="longform-link">
            Anything AI
          </a>
          , first called Create, is an AI app builder that came to Atla with a launch date and a brand to rebuild before
          it. The brand became typographic and stayed free of the glow and gradients the category leans on.{" "}
          <a href="/projects/pathize-health" className="longform-link">
            Pathize Health
          </a>{" "}
          came on a referral. We built the brand identity, the brand strategy, and pages for the website.
        </LongformParagraph>
        <LongformAction href="/brief">Start a project →</LongformAction>
      </LongformSection>

      <LongformSection title="When to rebrand: before or after the round">
        <LongformParagraph>The timing depends on the business, not on how you feel about the logo.</LongformParagraph>
        <LongformParagraph>
          Too early is before product-market fit. If you are still working out who the customer is, the positioning will
          move, and a brand built on it will move too.
        </LongformParagraph>
        <LongformParagraph>
          The right window is after product-market fit and before scale. You know who you are for. You are about to spend
          on hires, sales and marketing, and every one of those investments will either amplify a strong brand or multiply
          a weak one. In practice, that window often lines up with the move from seed to Series A, or from Series A to B.
        </LongformParagraph>
        <LongformParagraph>
          Before the round, the brand sits in every investor meeting. A clear story and a deck that feels intentional do
          not raise the money, but a rough brand adds friction to every conversation.
        </LongformParagraph>
        <LongformParagraph>
          After the round, the money goes to growth. That is the moment to lock the brand, before the first enterprise deal
          and before the first serious marketing spend, because every dollar of marketing amplifies whatever brand exists
          at that moment.
        </LongformParagraph>
        <LongformParagraph>
          We wrote the long version in{" "}
          <a href="/journal/why-most-startups-rebrand-too-late" className="longform-link">
            why most startups rebrand too late
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="What's included">
        <LongformParagraph>
          A startup rebrand at Atla is one system, not a set of files. Depending on the stage, it covers:
        </LongformParagraph>
        <LongformParagraph>
          <strong>Brand strategy and positioning.</strong> Category framing, audience, competitive differentiation and a
          messaging hierarchy, so the company is understood for what matters, not for a feature list.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Visual identity system.</strong> Logo, typography, color, iconography and illustration, built to hold
          across product UI and marketing.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Website.</strong> Clear information architecture, stronger conversion paths and content structure that
          search can read.
        </LongformParagraph>
        <LongformParagraph>
          <strong>Investor and sales materials.</strong> Pitch deck master templates, key slides and one-pagers held to the
          same standard as the product and the site.
        </LongformParagraph>
        <LongformParagraph>
          Not every startup needs all of it. Before we rebuild anything, we find out what is broken. Sometimes the logo is
          fine and the problem is the messaging, or the website, or inconsistency across channels. The diagnosis tells you
          where the money pays back first.
        </LongformParagraph>
        <LongformParagraph>
          If your startup is software, our{" "}
          <a href="/saas-branding" className="longform-link">
            SaaS branding
          </a>{" "}
          page goes deeper on product and marketing systems.
        </LongformParagraph>
        <LongformParagraph>
          By category:{" "}
          <a href="/ai-startup-branding" className="longform-link">
            AI startups
          </a>
          ,{" "}
          <a href="/fintech-branding" className="longform-link">
            fintech
          </a>
          ,{" "}
          <a href="/healthtech-branding" className="longform-link">
            healthtech
          </a>{" "}
          and{" "}
          <a href="/climate-tech-branding" className="longform-link">
            climate tech
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="How we work">
        <LongformParagraph>
          Strategy decisions happen before design decisions. Design decisions happen before production. No phase starts
          until the previous one is locked.
        </LongformParagraph>
        <LongformParagraph>
          Every engagement runs through the same four phases, scaled to scope: discovery, strategy, identity design, and
          application and launch. The strategy document becomes the decision framework for every creative choice after it,
          and that sequencing is what prevents revision cascades later.
        </LongformParagraph>
        <LongformParagraph>
          The team is senior and small. The people in the kickoff are the people doing the work, with no account-manager
          relay between you and the designers. We present two or three strategically grounded options with a
          recommendation, not endless concept rounds.
        </LongformParagraph>
        <LongformParagraph>
          The full process is on{" "}
          <a href="/how-we-work" className="longform-link">
            how we work
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Startups we've branded">
        <LongformParagraph>
          <strong>Anything AI.</strong> Anything, first called Create, is an AI app builder: you type what you want and it
          comes back as a working product. The company came to Atla with a launch date on the calendar and a brand to
          rebuild before it. In the middle of the project the team chose the name Anything, and the identity had to carry
          it. The brand became typographic, an editorial serif italic set against a plain grotesk, and stayed free of the
          glow and gradients the category leans on. Website, brand identity and motion, United States, 2026. A rebrand. The
          funding round that followed made TechCrunch.{" "}
          <a href="/projects/anything-ai" className="longform-link">
            See Anything AI
          </a>
          .
        </LongformParagraph>
        <LongformParagraph>
          <strong>Pathize Health.</strong> Pathize Health built an app for people living with Long COVID, ME/CFS and POTS.
          The app reads data from wearables like Apple Health, Fitbit, Garmin and Polar, and helps each person pace the day
          against a personal limit. In 2023 the team came to Atla on a referral. We built the brand identity and the brand
          strategy, plus pages for the website: a heart icon made of pills that meet, Cooper Light and Circular on cream,
          sky blue, mint and mustard. United States.{" "}
          <a href="/projects/pathize-health" className="longform-link">
            See Pathize Health
          </a>
          .
        </LongformParagraph>
      </LongformSection>

      <LongformSection title="Questions founders ask">
        {FAQ_ITEMS.map((item) => (
          <LongformFaqItem key={item.question}>
            <LongformSubTitle>{item.question}</LongformSubTitle>
            <LongformParagraph>{item.answer}</LongformParagraph>
          </LongformFaqItem>
        ))}
      </LongformSection>

      <LongformCta
        title="Start a project"
        description="Tell us where the company is going next: the round, the first enterprise deal, the launch. We will tell you what the brand needs first, and whether we are the right fit."
        actions={[{ href: "/brief", label: "Start a project →" }]}
      />
    </AtlaLongformLayout>
  );
}
