// Lote 1 service and vertical pages (5 Dec 2026). Titles match the publication list.
// Body copy is the approved draft. keepLote2 lists lote-2 routes this page already linked.

export type LoteJson =
  | string
  | number
  | boolean
  | null
  | LoteJson[]
  | { [key: string]: LoteJson };

export type LotePage = {
  path: string;
  /** Publication title, without the " | Atla" suffix formatMetaTitle adds. */
  title: string;
  description: string;
  h1: string;
  copy: string;
  schema: { [key: string]: LoteJson };
  /** Lote-2 paths this page already linked before this deploy. */
  keepLote2: string[];
};

export const LOTE_PAGES: LotePage[] = [
  {
    "path": "/saas-branding",
    "title": "SaaS Branding Agency for Software Companies",
    "description": "Atla is a SaaS branding agency for software companies that should not look like everyone else's. Positioning, identity, website and decks built as one system.",
    "h1": "SaaS branding agency for companies that should not look like everyone else's",
    "copy": "# SaaS branding agency for companies that should not look like everyone else's\n\nAtla is a SaaS branding agency. Hire Atla when a software brand has to stand apart from the rest of its category. We build positioning, identity, website and decks as one system, with room to grow with the company.\n\n[Anything AI](/projects/anything-ai), an AI app builder, asked for a brand that felt human in a space dominated by robotic AI branding, free of the glow and gradients the category leans on. The first route had a symbol. The client saw a news network in it, so we dropped symbols and made the brand typographic: an editorial serif italic against a plain grotesk. A second mark, overlapping shapes tilted upward, became the icon the team calls the rocket.\n\n[Start a project](/brief)\n\n## How Anything AI stood apart from its category\n\n### The brief: human, not robotic\n\nAnything, first called Create, is an AI app builder: you type what you want and it comes back as a working product. The company came to Atla with a launch date on the calendar and a brand to rebuild before it. The company had been underestimated, and bigger rivals took the attention.\n\nThe brief put the whole problem in one sentence: \"We're human in a space dominated by robotic AI branding.\" The team wanted to feel premium: powerful first, then beautiful, then intuitive, and free of the glow and gradients the category leans on.\n\n### The first symbol dropped, a typographic brand, and the rocket\n\nThe first route had a symbol. The client saw a news network in it, so we dropped symbols altogether. The brand became typographic: an editorial serif italic set against a plain grotesk, so the wordmark itself shows an idea turning into a product. A second mark, overlapping shapes tilted upward, became the icon the team calls the rocket.\n\nPhotography went soft and dreamlike, with a computer standing alone in a field, and the palette is light blue and deep navy with pink and cream.\n\nIn the middle of the project they chose a new name for the product, Anything, and the identity had to carry it.\n\n[See Anything AI](/projects/anything-ai).\n\n## Comparing SaaS branding agencies\n\nAtla wrote this comparison and is one of the agencies in it. Every agency is described with the same three columns, filled only from what each agency publishes on its own site. Where the agency pages we reviewed do not say, the cell says not stated. Use it to see who each studio says it serves and what it says it delivers, then give every agency on your shortlist the same brief.\n\n| Agency | Who they say they work with | What the brand work covers | SaaS or software work they show |\n| --- | --- | --- | --- |\n| Atla | Software companies that want to stand apart in their category | Positioning, visual identity, website and sales decks, designed as one system | Anything AI, an AI app builder |\n| The Branx | AI, SaaS and B2B tech startups, from coming out of stealth to Series B | Strategy, identity, web design and motion | Calls itself a branding agency for B2B SaaS startups; shows Dablam, North and SolveAI |\n| Klutch Studio | Tech and SaaS startups, from pre-seed to Series B | Brand strategy and positioning, naming where required, messaging, visual identity, guidelines, pitch deck template; website design and build optional | Has a SaaS branding page and says it builds SaaS brands across every touchpoint buyers, investors and candidates meet |\n| Condensed | Startups and creative organizations, from pre-launch ventures to established organizations | Brand strategy, naming, visual identity, packaging, illustration, website design, animation and web development | Not stated |\n| FINE | Startup companies, from a founder bootstrapping to a portfolio lead bringing a new concept to market | Naming, messaging, visual identity, first pitch deck, website and campaign | Not stated |\n| Phable | Technology startups and technology companies | Brand strategy, positioning, messaging and content | Has a page on branding for SaaS and software companies |\n| Red Antler | Startups and established businesses; consumer and B2B companies at every stage | Brand strategy, naming, visual and verbal identity, product design and advertising | Shows B2B work for Ramp and Figure |\n| Ramotion | SaaS businesses of all sizes, from early-stage startups to Fortune 500 companies | Brand strategy and positioning, naming and verbal identity, brand identity design, marketing websites and UI/UX design | Has a SaaS branding agency page |\n| Clay | Brands across industries, with experience in B2B, SaaS, AI and fintech | Visual and verbal identities, brand guidelines, websites, apps and development | Says one of its most common scenarios is preparing SaaS startups to cater to enterprise clients |\n| Focus Lab | B2B tech and manufacturing companies, from startups to enterprises | Brand strategy, positioning, visual and verbal identity, brand guidelines, website design and sales enablement | Not stated |\n| C42D | Ambitious startups and the firms that fund them, from seed to Series C and beyond | Strategy, identity and websites, delivered as a system | Labels Cloudzero, a Series C rebrand, as saas |\n\nA table cannot tell you how an agency thinks. For that, ask each one to walk you through a software case: the business problem, the decision they made and what changed because of it.\n\n## What a SaaS brand has to survive\n\nA SaaS brand is not a homepage. It has to hold in places most branding never reaches:\n\n- **The product.** Users see the brand every day in the interface, long after the website.\n- **The sales cycle.** Demos, proposals, security reviews, procurement. Enterprise buyers judge the company in documents nobody designed.\n- **The investor deck.** Read without you, forwarded to partners who were never on the call.\n- **Paid and organic search.** Ads, comparison pages and AI assistants that summarize your company in a sentence.\n- **Every new hire and every agency.** Each one makes the brand a little differently unless the rules are written down.\n\n## What SaaS companies usually ask us for\n\n**Strategy and positioning.** Differentiation, category framing, audience segments and a messaging hierarchy. People should remember why you matter, and a feature list does not do that. See [brand strategy](/brand-strategy).\n\n**One visual system for product and marketing.** Logo, type, color, icons and illustration that hold in the product and in the marketing. We can fit the brand to your existing product tokens, or carry it further into the product: the visual language and how components should look. See [brand identity](/brand-identity).\n\n**Websites designed to convert.** Marketing sites designed with a clear structure, a shorter path to sign up or to a demo, and content written to be found in search. See [website design](/website-design).\n\n**Sales and investor materials.** Pitch decks and one-pagers held to the same standard as the product and the website, with a master template your team can keep using. See [pitch deck design](/pitch-deck-design).\n\n## Why SaaS teams hire Atla\n\n**Strategy first.** We start with positioning and how your buyers decide, then we design. The method is on our [strategy page](/brand-strategy).\n\n**Opinionated on purpose.** In a crowded market, safe design is expensive because nobody notices it. We push for signals you can own.\n\n**Senior team, no relay.** No account managers passing notes. The people at kickoff are the people doing the work, and a creative director decides what ships.\n\n**Built for the next stage.** We build brands for the years after launch: the next round, the first enterprise deal, the second product.\n\n## SaaS and software work\n\n**Anything AI.** An AI app builder, first called Create, that came to Atla with a launch date and a brand to rebuild before it. The brief: \"We're human in a space dominated by robotic AI branding.\" The answer was a typographic identity instead of the first symbol, with a second mark the team calls the rocket. The decisions are in the section above. [See Anything AI](/projects/anything-ai).\n\n**Pathize Health.** An app for people living with Long COVID, ME/CFS and POTS that reads data from Apple Health, Fitbit, Garmin and Polar. Brand strategy, identity and the website: a heart icon made of pills that meet, and a brand book the team used to finish a website relaunch. [See Pathize Health](/projects/pathize-health).\n\n## Best branding agency for SaaS: how to choose\n\nThe best branding agency for SaaS is the one that can show how it made a software brand specific, and explain who will do the work. Five checks help:\n\n- **Positioning before design.** Ask how the agency decides what the company stands for, and how that decision shows up in the product, the site and the deck.\n- **Differentiation in your category.** Ask to see a software case that explains the business problem, the decision and what changed. The Anything AI case on this page walks through the brief, the first symbol that was dropped, the typographic brand that replaced it and the rocket.\n- **Scope and deliverables.** Check whether the agency covers strategy, identity, website and sales material as one system, or only one piece of it, and whether you get guidelines your team can use without them.\n- **Timeline around your dates.** Ask how the work is scoped around your launch or your raise, and what ships at each step.\n- **Who does the work.** Ask who leads strategy and who leads design, and whether they are the people you meet at kickoff.\n\nThen go with the agency that asked better questions. For a general checklist, read [how to select a branding agency](/journal/how-to-select-a-branding-agency).\n\n## SaaS branding cost and timeline\n\nThere is no single price for SaaS branding, because the cost follows the scope. The scope depends on a few things:\n\n- **What is included.** Positioning only, identity only, or positioning, identity, website and sales materials built as one system.\n- **How much already exists.** A brand built from the position up is a different job from a rebrand that has to review what existing customers already recognize and decide what to keep.\n- **Where the brand has to work.** A brand that has to hold inside the product, fit existing product tokens or reach sales material such as decks and one-pagers takes more design and more review.\n\nThe timeline follows the same scope, and we plan it around your launch or your raise, running focused sprints when timing is tight. Every engagement is sized to the work and scoped before it starts, so you know what is included and when it ships. Once the scope is fixed, there is no hourly drift and no quiet expansion. For what drives the price of a branding project, read [how much branding costs](/journal/how-much-does-branding-cost).\n\n### Scope by type of project\n\nHere are four types of project we can work on.\n\n| Type of project | What shapes the work |\n| --- | --- |\n| Positioning only | The decision about what sets you apart, the category you claim and how you speak to each audience. |\n| Identity only | A logo, type, color and graphic system that works on screen and in sales material. |\n| Full system | Positioning, identity, the website and sales materials designed together, so each one follows the same decision. |\n| Rebrand | A look at what current customers already know you by, then a choice of what stays. |\n\nEach row is one way to start. Many projects mix rows, and the mix is agreed in the scope before kickoff.\n\n## Already in market with the wrong brand?\n\nIf the product, the name or the category has moved on and the brand still describes the earlier version, that is a rebrand, and it needs a different plan. See [SaaS rebranding](/saas-rebranding). If you are a funded startup outside software, see [startup branding](/startup-branding). If you sell to teams through a sales cycle, see [B2B and enterprise SaaS](/b2b-saas-branding). By category: [AI startups](/ai-startup-branding), [developer tools](/devtools-branding), [healthtech](/healthtech-branding), [cybersecurity](/cybersecurity-branding), [climate tech](/climate-tech-branding) and [fintech](/fintech-branding).\n\n## Hiring a SaaS branding agency: what to settle before the first call\n\nMost teams that look for a SaaS branding agency already know the brand is holding something back. What they have not settled is which problem they are buying a fix for. Naming it early keeps the scope honest and makes it easier to compare agencies on the same terms.\n\n- **Nobody can say what makes you different.** Prospects describe you with the same words they use for three competitors. This is a positioning problem, and design alone will not solve it.\n- **The brand was made for an earlier version of the company.** The product, the buyer or the price point moved, and the identity still speaks to the first customers.\n- **Each surface tells a different story.** The homepage, the product and the sales deck were made at different times by different people, so a buyer who sees all three is not sure which company they are dealing with.\n- **A date is coming.** A launch, a raise or a move into larger accounts gives the work a deadline and decides what has to ship first.\n\nOnce the problem is named, ask each agency how it would approach that specific case, who would lead the strategy and what you would hold in your hands at the end. The answers usually separate the shortlist faster than portfolios do.\n\n## How a SaaS engagement runs\n\nStrategy comes before design. Design comes before production. No step starts until the one before it is locked. We read the market and what your buyers say in public, interview leadership, sales and product, pick the position with you, design the system and test it on the product, the site and the deck, then hand it over with guidelines your team can use without us. We scope the work around your launch or your raise. The full process is on [how we work](/how-we-work).\n\n## Questions SaaS teams ask\n\n### Can you work with our existing product design system?\nYes. We can fit the new brand to your existing product tokens, or carry the brand further into the product where it needs it.\n\n### Do you design actual product UI?\nYes, the brand side of the product UI. We design the visual language and how components should look. For deep UX work, we partner with your product design team.\n\n### What about pitch decks?\nIncluded in most SaaS scopes. We build a master template and the key slides, so your team can update the deck and keep it consistent.\n\n### How fast can you move?\nHow long a project takes depends on its scope, planned around the date you are working toward. When timing is tight, we run focused sprints.\n\n### We are pre-seed. Is it too early?\nUsually, for a full system. At that stage you need a clean, credible identity that does not work against you in a pitch meeting. The full system comes after product-market fit.\n\n### How do you price SaaS branding?\nIt depends on the scope. Every engagement is sized to the work and scoped before it starts. No hourly drift and no quiet expansion.\n\n### What should a SaaS branding project deliver?\nA SaaS branding project delivers, at minimum, a clear position and messaging hierarchy, a visual identity (logo, type, color, icons and illustration), and guidelines your team can use without us. Most SaaS scopes also include the marketing website and a master template for pitch decks and one-pagers, so the product, the site and the sales material look like the same company.\n\n### Do you work with product-led and sales-led SaaS companies?\nYes. The brand has to do a different job in each. In a product-led company, people meet the brand inside the product and on the sign-up path, so the identity has to hold in the interface. In a sales-led company, buyers also judge it in demos, proposals, security reviews and procurement documents. We set the position first, then design the system for the places your buyers actually meet it. If you sell to teams through a sales cycle, see [B2B and enterprise SaaS](/b2b-saas-branding).\n\n### Should we build a brand from scratch or rebrand?\nIf the company is new or the current brand was never really defined, we build it from the position up. If the product, the name or the category has moved on and the brand still describes the earlier version, that is a rebrand, and it needs a different plan. See [SaaS rebranding](/saas-rebranding).\n\n### How does Atla work with a SaaS team?\nStrategy comes before design, and design comes before production. We read the market and what your buyers say in public, interview leadership, sales and product, pick the position with you, design the system and test it on the product, the site and the deck, then hand it over with guidelines. The people at kickoff are the people doing the work.\n\n### What does a SaaS branding agency do?\nIt decides how a software company should be understood by its buyers and turns that decision into a name treatment, a visual identity, messaging and the guidelines that keep them consistent. Many also design the marketing website and the sales deck, so every place a prospect meets the company says the same thing.\n\n### How do we compare SaaS branding agencies before we choose one?\nGive each agency the same brief and ask three things: which problem they think your brand has, who on their team will do the strategy and the design, and what you will receive at handoff. Compare the answers side by side instead of comparing only the look of past projects.\n\n### Should we hire a SaaS branding agency or a generalist studio?\nA specialist is useful when the brand has to work inside the product, across a long sales cycle and in investor material at the same time. A generalist can be enough for a logo and a simple site. What matters most is whether the team can explain software to the people who buy it.\n\n## Start with a conversation\n\nTell us about the product, the market pressure and the timeline. We will tell you what to fix first and if we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "SaaS branding",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/saas-branding#service",
          "name": "SaaS branding",
          "serviceType": "Brand strategy and identity for software companies",
          "url": "https://www.atla.design/saas-branding",
          "description": "Atla is a SaaS branding agency for software companies that should not look like everyone else's. Positioning, identity, website and decks built as one system.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups and growing companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/saas-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Can you work with our existing product design system?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can fit the new brand to your existing product tokens, or carry the brand further into the product where it needs it."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design actual product UI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, the brand side of the product UI. We design the visual language and how components should look. For deep UX work, we partner with your product design team."
              }
            },
            {
              "@type": "Question",
              "name": "What about pitch decks?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Included in most SaaS scopes. We build a master template and the key slides, so your team can update the deck and keep it consistent."
              }
            },
            {
              "@type": "Question",
              "name": "How fast can you move?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "How long a project takes depends on its scope, planned around the date you are working toward. When timing is tight, we run focused sprints."
              }
            },
            {
              "@type": "Question",
              "name": "We are pre-seed. Is it too early?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usually, for a full system. At that stage you need a clean, credible identity that does not work against you in a pitch meeting. The full system comes after product-market fit."
              }
            },
            {
              "@type": "Question",
              "name": "How do you price SaaS branding?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on the scope. Every engagement is sized to the work and scoped before it starts. No hourly drift and no quiet expansion."
              }
            },
            {
              "@type": "Question",
              "name": "What should a SaaS branding project deliver?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A SaaS branding project delivers, at minimum, a clear position and messaging hierarchy, a visual identity (logo, type, color, icons and illustration), and guidelines your team can use without us. Most SaaS scopes also include the marketing website and a master template for pitch decks and one-pagers, so the product, the site and the sales material look like the same company."
              }
            },
            {
              "@type": "Question",
              "name": "Do you work with product-led and sales-led SaaS companies?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The brand has to do a different job in each. In a product-led company, people meet the brand inside the product and on the sign-up path, so the identity has to hold in the interface. In a sales-led company, buyers also judge it in demos, proposals, security reviews and procurement documents. We set the position first, then design the system for the places your buyers actually meet it. If you sell to teams through a sales cycle, see B2B and enterprise SaaS."
              }
            },
            {
              "@type": "Question",
              "name": "Should we build a brand from scratch or rebrand?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "If the company is new or the current brand was never really defined, we build it from the position up. If the product, the name or the category has moved on and the brand still describes the earlier version, that is a rebrand, and it needs a different plan. See SaaS rebranding."
              }
            },
            {
              "@type": "Question",
              "name": "How does Atla work with a SaaS team?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Strategy comes before design, and design comes before production. We read the market and what your buyers say in public, interview leadership, sales and product, pick the position with you, design the system and test it on the product, the site and the deck, then hand it over with guidelines. The people at kickoff are the people doing the work."
              }
            },
            {
              "@type": "Question",
              "name": "What does a SaaS branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It decides how a software company should be understood by its buyers and turns that decision into a name treatment, a visual identity, messaging and the guidelines that keep them consistent. Many also design the marketing website and the sales deck, so every place a prospect meets the company says the same thing."
              }
            },
            {
              "@type": "Question",
              "name": "How do we compare SaaS branding agencies before we choose one?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Give each agency the same brief and ask three things: which problem they think your brand has, who on their team will do the strategy and the design, and what you will receive at handoff. Compare the answers side by side instead of comparing only the look of past projects."
              }
            },
            {
              "@type": "Question",
              "name": "Should we hire a SaaS branding agency or a generalist studio?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A specialist is useful when the brand has to work inside the product, across a long sales cycle and in investor material at the same time. A generalist can be enough for a logo and a simple site. What matters most is whether the team can explain software to the people who buy it."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/saas-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "SaaS branding",
              "item": "https://www.atla.design/saas-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": [
      "/brand-strategy",
      "/services"
    ]
  },
  {
    "path": "/saas-rebranding",
    "title": "SaaS Rebranding Agency for Funded Software Companies",
    "description": "When the product, the name or the market moved and the brand did not. Strategy, identity, site and decks rebuilt as one system for the company you are now.",
    "h1": "SaaS rebranding for software that has outgrown its launch brand",
    "copy": "# SaaS rebranding for software that has outgrown its launch brand\n\nYour product shipped three major versions. The brand shipped one. It was made before the first customer, when the company was a different company, and it still describes that version. Buyers meet one company in the product and another in the marketing. Investors meet a third one in the deck. Meanwhile, competitors with louder brands take the attention you earned with a better product.\n\nAtla rebuilds brand strategy and identity for software companies whose product, name or category has moved on. We build one system across the product, the website, sales and investor materials, so buyers and investors meet the company you are now.\n\n[Start a project](/brief)\n\n## Signs your SaaS has outgrown its brand\n\n- **The product moved upmarket and the brand stayed small.** You sell to enterprise now. The brand still looks like the side project it was.\n- **Sales re-explains the company on every call.** If the first ten minutes go to correcting what the website said, the brand is costing you pipeline.\n- **Bigger rivals take the attention.** You are better, but from the outside you look like everyone else in the category, and the category looks like a gradient.\n- **The name or the category changed.** A pivot, a new platform, a rename. The brand still describes the earlier version.\n- **Every team invents its own version.** Product, marketing, sales and the agency all make the brand differently, so it stops looking like one company.\n- **A round just closed.** The money is about to turn into hires and campaigns, and every one of them will amplify whatever brand exists at that moment.\n\nIf the company is still finding product-market fit, a full rebrand is usually early: the positioning will move, and a brand built on it will move too. We wrote about that timing in [why most startups rebrand too late](/journal/why-most-startups-rebrand-too-late).\n\n## Rebrand or refresh: the diagnosis comes first\n\nNot every SaaS company needs a full rebrand. Sometimes the logo is fine and the problem is the messaging, or the website, or inconsistency across channels. Before we rebuild anything, we find out what is broken and where the money pays back first. If the identity has equity worth keeping, we keep it. If it is working against you, we tell you.\n\n## What a SaaS rebrand at Atla includes\n\nA SaaS rebrand at Atla is one system. Depending on the diagnosis, it covers:\n\n- **Brand strategy and positioning.** Category framing, audience, competitive differentiation and a messaging hierarchy, so the company is understood for what it is now, not for a feature list. See [brand strategy](/brand-strategy).\n- **Naming, when the name is part of the problem.** See [naming and voice](/naming).\n- **Visual identity system.** Logo, typography, color, iconography and illustration, built to hold across product UI and marketing. See [brand identity](/brand-identity).\n- **The brand in the product.** We can fit the new brand to the product tokens you already have, or carry it further into the product: the visual language and how components should look.\n- **Website.** Clear information architecture, a shorter path to sign up or to a demo, and content structure that search can read. See [website design](/website-design).\n- **Sales and investor materials.** A pitch deck master template, key slides and one-pagers held to the same standard as the product and the site. See [pitch deck design](/pitch-deck-design).\n- **Guidelines your team can use without us,** so the next hire and the next agency keep making the same brand.\n\n## How the rebrand runs\n\nStrategy comes before design. Design comes before production. No step starts until the one before it is locked, which is what keeps a rebrand from eating its own budget.\n\n**1. Read the market.** AI gathers what customers and competitors say in public. A strategist reads it next to a competitive audit, a category analysis and a review of the brand you have.\n\n**2. Talk to your people.** Leadership, sales, product and whoever answers the phone. People do this part, not software. A rebrand that ignores what sales hears every day will not survive its first quarter.\n\n**3. Pick the position.** Positioning directions with the tradeoffs spelled out and a recommendation. You and we choose one.\n\n**4. Design the system.** Directions grounded in the strategy, refined into one system and tested on the product, the site and the deck. A creative director decides what ships.\n\n**5. Hand it over and launch.** The identity on the touchpoints that matter for the launch, with guidelines your team can use without us. We stay on if you want us to. The full process is on [how we work](/how-we-work).\n\nThe people at kickoff are the people doing the work. No account-manager relay between you and the designers.\n\n## SaaS and software rebrands in the work\n\n**Anything AI.** An AI app builder, first called Create. The company came to Atla with a launch date on the calendar and a brand to rebuild before it. It had been underestimated, and bigger rivals took the attention. The brief put the problem in one sentence: \"We're human in a space dominated by robotic AI branding.\" In the middle of the project the team chose a new name, Anything, and the identity had to carry it and still be ready to launch. The brand became typographic, an editorial serif italic set against a plain grotesk, and stayed free of the glow and gradients the category leans on. Website, identity and motion. The founding designer, the day after launch: \"our launch was yesterday and it went very well!!\" The funding round that followed made TechCrunch. That is the standard we work to: a brand that can hold a launch, a rename and the next conversation with investors. [See Anything AI](/projects/anything-ai).\n\n**Pathize Health.** An app for people living with Long COVID, ME/CFS and POTS that reads data from wearables and helps each person pace the day. Not a rebrand: a new identity and brand strategy, plus pages for the website, with a brand book the team used to finish a website relaunch. [See Pathize Health](/projects/pathize-health).\n\nOutside software, the same method rebuilt **Shop Latinx**, a marketplace for Latino brands that needed a rebrand without falling into stereotypes (its founder later described Atla to contacts at a16z as \"the 360 agency that I've been working with\"). [See Shop Latinx](/projects/shop-latinx).\n\n\n## Building a SaaS brand from the start?\n\nIf you are branding a software product for the first time, see [SaaS branding](/saas-branding). If you are a funded startup outside software, see [startup branding](/startup-branding). Developer tool companies can see [developer tools branding](/devtools-branding), and climate, energy or cleantech companies [climate tech branding](/climate-tech-branding).\n\n## Questions SaaS founders ask about rebranding\n\n### Should we rebrand before or after we raise?\nIf the round is close, fix what investors will see first: the story, the deck and the site. If the round just closed, rebrand before the money turns into hires and campaigns, so growth amplifies the right brand.\n\n### Do we need a full rebrand or just a new logo?\nOften neither on its own. We diagnose first. If the logo works and the messaging does not, we fix the messaging.\n\n### Will a rebrand hurt the equity we have built?\nOnly if it throws away what works. We review what customers already recognize and keep the parts with equity. A rebrand should make the company easier to recognize, not harder.\n\n### Can you work with our existing product design system?\nYes. We can align a new brand to the product tokens you already have, or extend the brand into a broader product expression where it is needed.\n\n### Can we rename in the middle of the rebrand?\nYes. Anything AI chose its new name in the middle of the project, and the identity was built to carry it. If the name is part of the problem, we would rather know early.\n\n### We are pre-seed. Is it too early?\nUsually, for a full rebrand. At that stage you need a clean, credible identity that does not work against you in a pitch meeting. The full system comes after product-market fit.\n\n### How long does a SaaS rebrand take, and what does it cost?\nEvery engagement is sized to the work and scoped before it starts, and we set the timeline with you during scoping. If there is a launch or a round on the calendar, tell us in the brief.\n\n## Rebrand for the company you are now\n\nTell us about the product, where the brand has to go next and the timeline. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://www.atla.design/saas-rebranding#service",
          "name": "SaaS rebranding",
          "serviceType": "Rebranding",
          "url": "https://www.atla.design/saas-rebranding",
          "description": "When the product, the name or the market moved and the brand did not. Strategy, identity, site and decks rebuilt as one system for the company you are now.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups and growing companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/saas-rebranding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Should we rebrand before or after we raise?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "If the round is close, fix what investors will see first: the story, the deck and the site. If the round just closed, rebrand before the money turns into hires and campaigns, so growth amplifies the right brand."
              }
            },
            {
              "@type": "Question",
              "name": "Do we need a full rebrand or just a new logo?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Often neither on its own. We diagnose first. If the logo works and the messaging does not, we fix the messaging."
              }
            },
            {
              "@type": "Question",
              "name": "Will a rebrand hurt the equity we have built?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Only if it throws away what works. We review what customers already recognize and keep the parts with equity. A rebrand should make the company easier to recognize, not harder."
              }
            },
            {
              "@type": "Question",
              "name": "Can you work with our existing product design system?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can align a new brand to the product tokens you already have, or extend the brand into a broader product expression where it is needed."
              }
            },
            {
              "@type": "Question",
              "name": "Can we rename in the middle of the rebrand?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Anything AI chose its new name in the middle of the project, and the identity was built to carry it. If the name is part of the problem, we would rather know early."
              }
            },
            {
              "@type": "Question",
              "name": "We are pre-seed. Is it too early?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usually, for a full rebrand. At that stage you need a clean, credible identity that does not work against you in a pitch meeting. The full system comes after product-market fit."
              }
            },
            {
              "@type": "Question",
              "name": "How long does a SaaS rebrand take, and what does it cost?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts, and we set the timeline with you during scoping. If there is a launch or a round on the calendar, tell us in the brief."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/saas-rebranding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "SaaS rebranding",
              "item": "https://www.atla.design/saas-rebranding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/b2b-saas-branding",
    "title": "B2B SaaS Branding for Sales-Led Companies",
    "description": "Enterprise deals are decided when you are not in the room. Positioning, identity, site and sales material for funded B2B SaaS companies that sell to teams.",
    "h1": "B2B SaaS branding for deals decided when you are not in the room",
    "copy": "# B2B SaaS branding for deals decided when you are not in the room\n\nIn a sales-led SaaS company, the brand does most of its work after the demo. Your champion forwards the deck to a VP who was not on the call. A procurement lead compares three vendors from their websites. A CFO asks whether you will be around in three years. None of those people talk to your sales team first. They read your brand, and they decide whether you look like the safe choice or the risky one.\n\nThis page is about that buyer. If you are looking at SaaS branding in general, start with our [SaaS branding](/saas-branding) page. Here we focus on B2B software sold to teams, through a sales cycle, to people who have to defend the decision internally.\n\n[Start a project](/brief)\n\n## Where B2B SaaS brands lose deals\n\n- **The champion cannot retell the story.** They loved the demo. Upstairs, they fumble the explanation, and the deal slips a quarter.\n- **The company looks smaller than it is.** The product is enterprise-ready. The website and the deck still look like the seed round. If you are getting ready to launch, see how we work as a [startup branding agency](/startup-branding).\n- **Every rep has their own deck.** Sales improvises the story, and the buyer hears a different company on each call.\n- **A louder competitor sets the category story.** You win on the product and lose the shortlist.\n- **Product, marketing and sales look like three companies.** The seams show exactly where enterprise buyers look for risk.\n\n## What a B2B SaaS brand has to do\n\n**Be easy to retell.** The position has to fit in a sentence your champion can repeat to someone who has never heard of you.\n\n**Speak to the buying committee.** The user, the budget owner, IT and procurement read the same site and deck. Each needs their answer, in their language. If you sell financial products to readers like these, see how we work as a [fintech branding agency](/fintech-branding).\n\n**Look like the safe choice without looking like everyone else.** Credibility comes from clarity and consistency. Distinctiveness keeps you on the shortlist. If you sell software into clinical or digital health teams, see our approach to [healthtech branding](/healthtech-branding).\n\n**Hold in sales material.** Decks, one-pagers, proposals and case studies are where enterprise deals are decided. They are part of the brand, not an afterthought.\n\n## What we can show, honestly\n\nWe have not published a case of a B2B SaaS company selling to enterprise teams. If that is the deciding factor for you, you should know it before the first call. Our published software work:\n\n- **Anything AI**, an AI app builder that came to Atla underestimated, with bigger rivals taking the attention. We rebuilt the brand before launch, including a rename in the middle of the project, across the website, the identity and motion. The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai). If you are building an AI product, see our [AI startup branding](/ai-startup-branding).\n- **Pathize Health**, an app for people living with Long COVID, ME/CFS and POTS. Brand strategy, identity and the website, with a brand book the team used to finish a website relaunch. [See Pathize Health](/projects/pathize-health).\n\n## Where to start\n\nStart where the deal stalls. If champions cannot retell the story, start with the positioning and the deck. If buyers drop off after visiting the site, start with the website structure. If every team makes the brand differently, start with the system and the guidelines. If the product moved upmarket and the identity stayed behind, it is a rebrand. We diagnose first, so the money goes where it pays back first, and we tell you if the problem is not the brand at all.\n\n## What we build for B2B SaaS companies\n\n- **Positioning and messaging by role:** user, budget owner, IT, procurement and investor. See [brand strategy](/brand-strategy).\n- **One identity for product, marketing and sales.** We can fit it to your existing product tokens. See [brand identity](/brand-identity).\n- **Website** structured for evaluation: what you do, for whom, proof, security and the path to a demo. Designed and handed to your developers. See [website design](/website-design).\n- **Sales and investor material:** a deck master, key slides and one-pagers your reps use the same way. See [pitch deck design](/pitch-deck-design).\n- **Brand direction after launch,** if you want someone to keep sales, marketing and product consistent. See [fractional brand director](/fractional-brand-director).\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read the market and what buyers and competitors say in public, then interview leadership, sales, product and whoever handles the hardest objections. In B2B, the sales team usually knows the real position before anyone writes it down. We pick the position with you, design the system and test it on the product, the site and the sales deck. A creative director decides what ships.\n\n## Already in market with the wrong brand?\n\nIf the product moved upmarket and the brand stayed behind, that is a rebrand. See [SaaS rebranding](/saas-rebranding).\n\n## Who it is for\n\nFounders and CMOs of funded B2B SaaS companies with a sales team, a longer sales cycle and a brand that looks smaller or more generic than the product. For product-led or general SaaS, see [SaaS branding](/saas-branding). If you sell climate, energy or cleantech software to teams, see our [climate tech branding](/climate-tech-branding). If you sell security software to teams, see our [cybersecurity branding](/cybersecurity-branding). If you build developer tools sold to teams, see our [developer tools branding](/devtools-branding).\n\n## Questions B2B SaaS founders ask\n\n### How is B2B SaaS branding different from SaaS branding in general?\nThe buyer. In sales-led B2B, several people decide, most of them never see a demo, and the brand has to carry the case in decks and documents. That changes what the positioning and the sales material have to do.\n\n### Have you branded enterprise B2B software before?\nWe have not published an enterprise B2B case. Our published software work is Anything AI and Pathize Health. We would rather say that up front.\n\n### Can the brand help sales directly?\nIt can make the story easier to retell and the company easier to defend internally. We do not promise pipeline numbers; we build the material your team sells with.\n\n### Will a rebrand confuse our existing customers?\nOnly if it throws away what they recognize. We review what has equity and keep it.\n\n### Can you work with our product design system?\nYes. We can align the brand to the product tokens you already have, or extend it into the product where it is needed.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n## Win the meeting you are not in\n\nTell us who buys, who signs and where deals stall. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://www.atla.design/b2b-saas-branding#service",
          "name": "B2B SaaS branding",
          "serviceType": "Brand strategy and identity for sales-led B2B software companies",
          "url": "https://www.atla.design/b2b-saas-branding",
          "description": "Enterprise deals are decided when you are not in the room. Positioning, identity, site and sales material for funded B2B SaaS companies that sell to teams.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/b2b-saas-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How is B2B SaaS branding different from SaaS branding in general?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The buyer. In sales-led B2B, several people decide, most of them never see a demo, and the brand has to carry the case in decks and documents. That changes what the positioning and the sales material have to do."
              }
            },
            {
              "@type": "Question",
              "name": "Have you branded enterprise B2B software before?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We have not published an enterprise B2B case. Our published software work is Anything AI and Pathize Health. We would rather say that up front."
              }
            },
            {
              "@type": "Question",
              "name": "Can the brand help sales directly?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It can make the story easier to retell and the company easier to defend internally. We do not promise pipeline numbers; we build the material your team sells with."
              }
            },
            {
              "@type": "Question",
              "name": "Will a rebrand confuse our existing customers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Only if it throws away what they recognize. We review what has equity and keep it."
              }
            },
            {
              "@type": "Question",
              "name": "Can you work with our product design system?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can align the brand to the product tokens you already have, or extend it into the product where it is needed."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/b2b-saas-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "SaaS branding",
              "item": "https://www.atla.design/saas-branding"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "B2B SaaS branding",
              "item": "https://www.atla.design/b2b-saas-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/ai-startup-branding",
    "title": "AI Startup Branding Agency",
    "description": "Every AI company is starting to look the same. Positioning, identity, website and decks for funded AI startups that need to be remembered, not just seen.",
    "h1": "Branding for AI startups that refuse to look generated",
    "copy": "# Branding for AI startups that refuse to look generated\n\nOpen ten AI product sites and you will see the same thing: a dark background, a glowing gradient, an abstract node network and a promise to supercharge something. The category moved so fast that it borrowed one look, and now most of it is interchangeable. That is a problem when you are the smaller company. When everyone looks the same, buyers and investors default to the name they already know, and bigger rivals take the attention you earned with a better product.\n\nAtla builds brands for AI companies that need to be told apart: the position, the name when it needs one, the identity, the website and the deck, as one system.\n\n[Start a project](/brief)\n\n## The problem we hear from AI founders\n\n- **\"We're being underestimated.\"** The product is better, but from the outside it looks like every other AI startup, and the louder company gets the coverage.\n- **The product changed faster than the brand.** You launched as one thing. The model, the use case and sometimes the name have moved on. The brand still describes the first demo.\n- **Buyers do not know what it does.** \"AI-powered\" is not a position. If the homepage says what the model is and not what it does for the customer, sales has to fix it on every call.\n- **A round or a launch is on the calendar.** Investors and press will judge the company in one look. The brand has to survive that look.\n\n## What an AI brand has to do\n\n**Say what the product does, not that it is AI.** Every product uses AI now. The position, the name and the first sentence on the homepage have to say what yours does for people.\n\n**Look like nobody else in the category.** The glow, the gradient and the robot are taken. The identity has to come from the company's own idea, so it is recognizable without the logo.\n\n**Feel human where it matters.** Buyers are deciding whether to trust a system they cannot see inside. Tone, typography and imagery carry a lot of that trust.\n\n**Survive the next pivot.** AI products change quickly. A brand built on one clear idea can carry a new model, a new product or a new name without being redrawn.\n\n## The case we can show: Anything AI\n\nAnything, first called Create, is an AI app builder: you type what you want and it comes back as a working product. The company came to Atla with a launch date on the calendar and a brand to rebuild before it. It had been underestimated, and bigger rivals took the attention.\n\nThe brief put the whole problem in one sentence: \"We're human in a space dominated by robotic AI branding.\" The team wanted to feel premium, powerful first, then beautiful, then intuitive, and free of the glow and gradients the category leans on.\n\nThe first route had a symbol. The client saw a news network in it, so we dropped symbols altogether. The brand became typographic: an editorial serif italic set against a plain grotesk, so the wordmark itself shows an idea turning into a product. A second mark, overlapping shapes tilted upward, became the icon the team calls the rocket. Photography went soft and dreamlike, with a computer standing alone in a field. In the middle of the project the team chose a new name, Anything, and the identity had to carry it.\n\nWe delivered the logo and symbol, the palette, a type hierarchy, icons, photography direction, the homepage with its \"i want to build a...\" prompt, social templates, launch assets and a brand book in PDF and Figma, and later animations for the logo, the symbol and the icons.\n\nThe founding designer, the day after launch: \"our launch was yesterday and it went very well!! ... the computer in a field image has been a huge hit!\" The funding round that followed made TechCrunch. We do not claim the brand raised it. We built a brand that could hold a launch, a rename and the next conversation with investors. [See Anything AI](/projects/anything-ai).\n\n## What we build for AI startups\n\n- **Positioning and messaging.** What the product does, for whom and why it wins, in language that does not lean on the word AI. See [brand strategy](/brand-strategy).\n- **Naming,** when the name is part of the problem, as it was for Anything. See [naming and voice](/naming).\n- **Identity.** A system built from your idea, not from the category's defaults. See [brand identity](/brand-identity).\n- **Website.** A homepage that shows what the product does in the first screen, designed and handed to your developers. See [website design](/website-design).\n- **Decks.** A pitch deck and sales material built on the same story. See [pitch deck design](/pitch-deck-design).\n- **Motion.** The mark and the product in movement, for launch. See [motion and campaigns](/motion-design).\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read the market and what your buyers and competitors say in public, interview your leadership, sales and product team, pick the position with you, then design and test the system on the product, the site and the deck. AI does first passes and production work. A creative director decides what ships. The people at kickoff are the people doing the work.\n\n## What an AI startup should settle before a launch or a raise\n\n**The one sentence that says what the product does.** Not the model and not the word AI: the job the customer gets done. If sales has to explain it on every call, the sentence is not ready.\n\n**Whether the name still fits.** If the product moved on from the first demo, check whether the name describes the company you are now. Anything, an AI app builder, began as Create and took its current name partway through the work, so the visual system was shaped to suit that new name.\n\n**What the brand looks like without the category defaults.** If the homepage could be swapped with a competitor's and nobody would notice, the identity is not doing its job.\n\n**What has to be ready by the date.** A launch or a raise sets the order: story, deck and site first, then the rest of the system.\n\n## Who it is for\n\nFounders and CMOs of AI companies with a round behind them, a product in market and a brand that no longer matches it. If you are an AI software company with a launch brand you have outgrown, see also [SaaS rebranding](/saas-rebranding). For funded startups in general, see [startup branding](/startup-branding). If your product is sold as software to other businesses, our [SaaS branding agency](/saas-branding) page covers the wider category.\n\n## Questions AI founders ask\n\n### Do we need to look technical to be taken seriously?\nNo. Anything chose to feel human in a category of robotic branding. Being taken seriously comes from clarity and consistency, not from looking like a terminal.\n\n### Should our name include \"AI\"?\nUsually not. Every product uses AI now, so the word stops telling buyers anything. We work out what the name has to carry before we decide.\n\n### Our product changes every month. Will the brand keep up?\nThat is what the system is for. A brand built on one idea, with clear rules, can carry a new model or a new product without a redesign.\n\n### Can you rebrand before a launch date?\nThat is how Anything came to us: a launch date and a brand to rebuild before it. We scope the work around your date and tell you honestly what fits.\n\n### Can you rename us in the middle of the rebrand?\nYes. Anything chose its new name during the project, and the identity was built to carry it.\n\n### Do you design our product UI?\nWe design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product design team.\n\n### What does an AI startup branding agency do?\nAn AI startup branding agency builds positioning, visual identity, website architecture and pitch decks as one system so a funded AI company stands apart from category defaults and stays recognizable as models and features evolve.\n\n### How do you brand an AI product when the category shifts every quarter?\nWe anchor the identity in the problem you solve and the way your product feels to use, not in a single model name or short-lived trend. That is how we built the typographic system for Anything AI, an AI app builder.\n\n## Be the AI company people remember\n\nTell us what the product does, who keeps getting the attention instead of you and what is on the calendar. We will tell you what to fix first.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "AI startup branding",
            "Startup branding",
            "SaaS branding",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/ai-startup-branding#service",
          "name": "AI startup branding",
          "serviceType": "Brand strategy and identity for AI companies",
          "url": "https://www.atla.design/ai-startup-branding",
          "description": "Every AI company is starting to look the same. Positioning, identity, website and decks for funded AI startups that need to be remembered, not just seen.",
          "areaServed": [
            "United States",
            "Latin America"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded AI startups"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/ai-startup-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do we need to look technical to be taken seriously?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Anything chose to feel human in a category of robotic branding. Being taken seriously comes from clarity and consistency, not from looking like a terminal."
              }
            },
            {
              "@type": "Question",
              "name": "Should our name include \"AI\"?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usually not. Every product uses AI now, so the word stops telling buyers anything. We work out what the name has to carry before we decide."
              }
            },
            {
              "@type": "Question",
              "name": "Our product changes every month. Will the brand keep up?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is what the system is for. A brand built on one idea, with clear rules, can carry a new model or a new product without a redesign."
              }
            },
            {
              "@type": "Question",
              "name": "Can you rebrand before a launch date?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is how Anything came to us: a launch date and a brand to rebuild before it. We scope the work around your date and tell you honestly what fits."
              }
            },
            {
              "@type": "Question",
              "name": "Can you rename us in the middle of the rebrand?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Anything chose its new name during the project, and the identity was built to carry it."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design our product UI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product design team."
              }
            },
            {
              "@type": "Question",
              "name": "What does an AI startup branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "An AI startup branding agency builds positioning, visual identity, website architecture and pitch decks as one system so a funded AI company stands apart from category defaults and stays recognizable as models and features evolve."
              }
            },
            {
              "@type": "Question",
              "name": "How do you brand an AI product when the category shifts every quarter?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We anchor the identity in the problem you solve and the way your product feels to use, not in a single model name or short-lived trend. That is how we built the typographic system for Anything AI, an AI app builder."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/ai-startup-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "AI startup branding",
              "item": "https://www.atla.design/ai-startup-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/devtools-branding",
    "title": "Developer Tools Branding Agency",
    "description": "Developers distrust marketing, and the buyer who signs needs more than a terminal theme. Positioning and identity for funded developer tool companies.",
    "h1": "Branding for developer tools that engineers and buyers both trust",
    "copy": "# Branding for developer tools that engineers and buyers both trust\n\nDeveloper tools have two audiences who want opposite things. The engineer who tries the product distrusts marketing, reads the docs before the homepage and leaves the moment a claim sounds inflated. The person who signs the contract wants proof that the company is real, secure and still going to exist in three years. Most devtool brands pick one. They either look like a terminal theme that every other tool also uses, or they sound like enterprise software and lose the developers who were going to bring them in.\n\nAtla builds brands that hold for both: a position an engineer can respect, an identity that does not look like the category default, and a website and deck that give the buyer what they need to say yes.\n\n[Start a project](/brief)\n\n## What we hear from devtool founders\n\n- **\"We look like every other devtool.\"** Dark background, monospace, a green accent and a grid. Developer-familiar, and instantly forgettable.\n- **Bottom-up adoption stalled at the contract.** Engineers use the free tier. The deal dies when a manager has to explain the company upward.\n- **The open-source project and the company are two brands.** The community knows one name and one look; the commercial product has another.\n- **A bigger competitor owns the category story.** Your tool is better at the job. Theirs is better known.\n\n## What a devtool brand has to do\n\n**Show the product, not adjectives.** Developers trust what they can see working. The position and the homepage have to say what the tool does in one plain line, with the claims backed by something they can check.\n\n**Have a point of view.** Developers remember tools with character. The identity needs one idea of its own, not the category's dark-mode defaults.\n\n**Work in technical places.** Docs, code blocks, a README, a changelog, a conference booth. The system has to hold where engineers actually meet it.\n\n**Give the buyer a path.** Security, pricing, procurement answers and a story a manager can retell. The brand has to carry the company past the first engineer.\n\n## What we can show, honestly\n\nWe have not published a developer tools case. If devtool experience is the deciding factor for you, you should know that now. What we bring is a method for companies whose brand is costing them deals, and published software work:\n\n- **Anything AI**, an AI app builder, not a developer tool. It came to us underestimated, in a category where bigger rivals took the attention and every brand leaned on the same glow and gradients. The brand became typographic, so the wordmark shows an idea turning into a product, and the identity carried a rename in the middle of the project. The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai).\n\n## Where to start\n\nMost devtool companies do not need everything at once. If developers love the product and the deals stall, start with the positioning and the material a champion uses to sell you upward. If nobody remembers you after a conference, start with the identity. If the open-source project and the company are two brands, start with the architecture: which name leads, what the community keeps and what the commercial product adds. We diagnose first, so you only rebuild what is actually costing you.\n\n## The surfaces where developers actually meet the brand\n\n**Docs and README.** For many tools, the documentation is the first page a developer reads. Headings, code blocks and examples carry the voice as much as the homepage does.\n\n**Changelog and release notes.** A steady, plain record of what shipped tells developers the team is active and honest about what changed.\n\n**Command line, errors and empty states.** The words inside the product are brand moments. Clear errors and useful empty states earn more trust than a slogan.\n\n**Community spaces and conference booths.** The open-source project, the forum and the booth are where developers decide whether the company is one of them.\n\nThe buyer who signs later rarely starts in those places. They arrive through a champion, a security review or a pricing page. The system has to look like one company across both paths, which is why we test the identity in docs, code blocks and product UI before it ships.\n\n## What we build for developer tool companies\n\n- **Positioning and messaging** for the engineer and for the buyer. See [brand strategy](/brand-strategy).\n- **Identity** with an idea of its own, tested in docs, code blocks and product UI. See [brand identity](/brand-identity).\n- **Website** that shows the product first and gives the buyer a clear path, designed and handed to your developers. See [website design](/website-design).\n- **Deck and sales material** that let a champion explain the company upward. See [pitch deck design](/pitch-deck-design).\n- **Guidelines** that work for the community and the company.\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read what developers and buyers say about you and your competitors in public, interview leadership, engineering, sales and the people closest to the community, and pick the position with you. Then we design the system and test it where developers meet it. A creative director decides what ships.\n\n## Who it is for\n\nFounders and CMOs of funded developer tool, API and infrastructure companies whose brand looks like the category default, or that convert developers but lose the contract. Usually there is a round behind you and a bigger, better-known competitor in front of you. If you sell software to enterprises through a sales team, see also [B2B SaaS branding](/b2b-saas-branding). For software companies in general, see [SaaS branding](/saas-branding). For AI products, see [AI startup branding](/ai-startup-branding).\n\n## Questions devtool founders ask\n\n### Have you branded developer tools before?\nWe have not published a developer tools case. Our closest published work is Anything AI, an AI app builder. We would rather tell you that before the first call.\n\n### Will the brand put off developers?\nNot if it is built on what the product does. We test the identity in docs, code and the product, and we keep claims to what the engineering can back up.\n\n### Can you rebrand without losing our open-source community?\nThe approach is to keep what the community already recognizes and change what no longer fits the company. We review what has equity before we propose anything new.\n\n### Do you build the website?\nWe design it and hand it to your developers, ready to build.\n\n### Do you design product UI or docs?\nWe design the brand side of the interface and the docs: the visual language and how components should look. For deep UX work, we partner with your product team.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n### What does a developer tools branding agency do?\nA developer tools branding agency creates positioning, visual identity, documentation-ready design systems and marketing websites that earn respect from engineers while giving technical buyers and VPs the clarity they need to approve a deal.\n\n### How do you balance developer credibility with enterprise buyer trust?\nWe keep the technical voice direct and free of marketing fluff for engineers, while structuring the site, decks and pricing narrative so engineering leaders and procurement teams can defend the purchase internally.\n\n## A brand engineers respect and buyers sign\n\nTell us who uses the tool, who buys it and where the deal stalls. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "Developer tools branding",
            "Devtools branding",
            "SaaS branding",
            "Brand strategy",
            "Brand identity",
            "Website design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/devtools-branding#service",
          "name": "Developer tools branding",
          "serviceType": "Brand strategy and identity for developer tool companies",
          "url": "https://www.atla.design/devtools-branding",
          "description": "Developers distrust marketing, and the buyer who signs needs more than a terminal theme. Positioning and identity for funded developer tool companies.",
          "areaServed": [
            "United States",
            "Latin America"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and engineering leaders of funded developer tool companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/devtools-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Have you branded developer tools before?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We have not published a developer tools case. Our closest published work is Anything AI, an AI app builder. We would rather tell you that before the first call."
              }
            },
            {
              "@type": "Question",
              "name": "Will the brand put off developers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not if it is built on what the product does. We test the identity in docs, code and the product, and we keep claims to what the engineering can back up."
              }
            },
            {
              "@type": "Question",
              "name": "Can you rebrand without losing our open-source community?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The approach is to keep what the community already recognizes and change what no longer fits the company. We review what has equity before we propose anything new."
              }
            },
            {
              "@type": "Question",
              "name": "Do you build the website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We design it and hand it to your developers, ready to build."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design product UI or docs?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We design the brand side of the interface and the docs: the visual language and how components should look. For deep UX work, we partner with your product team."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            },
            {
              "@type": "Question",
              "name": "What does a developer tools branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A developer tools branding agency creates positioning, visual identity, documentation-ready design systems and marketing websites that earn respect from engineers while giving technical buyers and VPs the clarity they need to approve a deal."
              }
            },
            {
              "@type": "Question",
              "name": "How do you balance developer credibility with enterprise buyer trust?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We keep the technical voice direct and free of marketing fluff for engineers, while structuring the site, decks and pricing narrative so engineering leaders and procurement teams can defend the purchase internally."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/devtools-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Developer tools branding",
              "item": "https://www.atla.design/devtools-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/fintech-branding",
    "title": "Fintech Branding Agency for Funded Startups",
    "description": "In fintech, the brand is part of the trust decision. Positioning, identity, website and decks for funded fintech companies that look like everyone else.",
    "h1": "Fintech branding for companies that have to be trusted before they are tried",
    "copy": "# Fintech branding for companies that have to be trusted before they are tried\n\nIn fintech, nobody tries the product first. They decide whether to trust you, and then they try it. A buyer at a bank, a finance lead at a mid-size company, a consumer moving their paycheck: each one reads your brand for signs that you will be here next year, that you take their money seriously and that you understand their world. They cannot test any of that in a demo, so they read it from how you look and sound.\n\nThat is why so many fintech brands end up looking the same: navy, a sans serif, a rounded card, a promise of simplicity. Safe, and invisible. When every competitor looks trustworthy in the same way, trust stops being a difference, and the company with the bigger budget wins the comparison.\n\nAtla builds brands for funded companies that need to be trusted and remembered at the same time: the position, the identity, the website and the deck, as one system. For funded AI teams competing in a crowded launch window, see how we work as an [AI startup branding agency](/ai-startup-branding).\n\n[Start a project](/brief)\n\n## What we hear from fintech founders\n\n- **\"We look like every other fintech.\"** The product is different. The brand says the same thing as the five competitors on the buyer's shortlist.\n- **The brand was built to raise, not to sell.** It worked in the seed deck. Now you are selling to finance teams, banks or partners who expect an established company.\n- **The product moved upmarket.** The brand still speaks to early adopters while the deals now go through procurement and risk review.\n- **The website, deck and product look like different companies.** Each was made at a different stage by different people. Buyers notice the seams.\n\n## What a fintech brand has to do\n\n**Earn trust without hiding.** Trust comes from clarity and consistency more than from navy blue. A brand that says exactly what it does, the same way everywhere, reads as safer than one that sounds like every bank.\n\n**Say what changes for the customer.** \"Modern financial infrastructure\" is not a position. The brand has to name the work it takes off the customer's plate.\n\n**Speak to more than one reader.** The user, the finance lead, the risk reviewer and the investor read the same site. The messaging has to give each of them their answer. Digital health companies face a similar multi-stakeholder review, which we cover on our [healthtech brand positioning](/healthtech-branding) page.\n\n**Hold in documents nobody designed.** Proposals, onboarding emails, statements and security pages are part of the brand in fintech. The system has to reach them. For vendors selling directly to CISOs and security buyers, see our [cybersecurity branding](/cybersecurity-branding) page.\n\n## What we can show, honestly\n\nWe have not published a fintech case. If fintech experience is the deciding factor for you, you should know that before the first call. What we bring is a method for companies whose brand is costing them trust, and published work for funded companies in other categories:\n\n- **Anything AI**, an AI app builder that came to us underestimated, with bigger rivals taking the attention. We rebuilt the brand before launch, including a rename in the middle of the project. The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai).\n- **Castro Capital**, a real estate investment firm in San Luis Potosí, not a fintech. The brief was a balance we see in finance generally: to be seen as powerful and respected, and also close and trustworthy. The posters speak to investors in plain Spanish about where the money goes. [See Castro Capital](/projects/castro-capital).\n\n## What we build for fintech companies\n\n- **Positioning and messaging** for each reader: user, buyer, risk reviewer, investor. See [brand strategy](/brand-strategy).\n- **Identity** that carries trust and still looks like nobody else in the category. See [brand identity](/brand-identity).\n- **Website** structured around what buyers and partners need to check, designed and handed to your developers. See [website design](/website-design).\n- **Investor and sales decks** on the same story. See [pitch deck design](/pitch-deck-design).\n- **Guidelines** your team can use without us, including the documents that usually escape the brand.\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read the market and what customers and competitors say in public, interview leadership, sales and product, and pick the position with you. Then we design the system and test it on the product, the website and the deck. A creative director decides what ships. Compliance review of claims stays with your team and counsel; we write so their review is easy, not so it is necessary.\n\n## Who it is for\n\nFounders and CMOs of funded fintech companies whose brand looks like the category, was built for the seed round or no longer matches a product that moved upmarket. For funded startups in general, see [startup branding](/startup-branding). For software companies, see [SaaS branding](/saas-branding). If you build developer tools, see our [developer tools branding](/devtools-branding). If you sell climate, energy or cleantech, see our [climate tech branding](/climate-tech-branding).\n\n## Questions fintech founders ask\n\n### Have you worked with fintech companies before?\nWe have not published a fintech case. Our published work is in software, health, hospitality and consumer brands. We would rather tell you that up front.\n\n### Does a fintech brand have to look conservative to be trusted?\nNo. Trust comes from saying exactly what you do, the same way everywhere. A brand can be distinctive and still read as safe.\n\n### Can you work within our compliance requirements?\nYes. Claims and disclosures are reviewed by your team and counsel. We write and design so that review is straightforward.\n\n### Should we rebrand before or after the round?\nIf the round is close, fix what investors will see first: the story, the deck and the site. If it just closed, rebrand before the money turns into hires and campaigns.\n\n### Do you design the product as well?\nWe design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product design team.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n### What does a fintech branding agency do?\nA fintech branding agency builds the position, the identity, the website and the deck as one system, so a buyer who cannot test the product yet reads the same company everywhere. At Atla that covers positioning and messaging for each reader, the user, the buyer, the risk reviewer and the investor, plus identity, website, investor and sales decks, and guidelines your team can use without us, including the documents that usually escape the brand.\n\n### How do we choose a fintech branding agency if we cannot judge it by a fintech portfolio?\nAsk how the agency decides the position before it designs, who will do the work, and how it keeps claims ready for your compliance review. Look at whether its cases show the website, the deck and the product telling the same story. We have not published a fintech case, and we would rather tell you that up front. What we bring is a method for companies whose brand is costing them trust, and published work for funded companies in other categories.\n\n### Can you make our website, deck and product look like the same company?\nYes. In fintech, the website, deck and product often look like different companies because each was made at a different stage by different people, and buyers notice the seams. We pick the position with you, design the system and test it on the product, the website and the deck, so the company a buyer meets on the site is the company in the deck.\n\n## Trusted, and remembered\n\nTell us who you sell to, who you lose deals to and where the brand stops matching the company. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "Startup branding",
            "Fintech branding",
            "SaaS branding",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": ["United States", "Latin America"]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/fintech-branding#service",
          "name": "Fintech branding",
          "serviceType": "Brand strategy and identity for fintech companies",
          "url": "https://www.atla.design/fintech-branding",
          "description": "In fintech, the brand is part of the trust decision. Positioning, identity, website and decks for funded fintech companies that look like everyone else.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/fintech-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Have you worked with fintech companies before?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We have not published a fintech case. Our published work is in software, health, hospitality and consumer brands. We would rather tell you that up front."
              }
            },
            {
              "@type": "Question",
              "name": "Does a fintech brand have to look conservative to be trusted?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Trust comes from saying exactly what you do, the same way everywhere. A brand can be distinctive and still read as safe."
              }
            },
            {
              "@type": "Question",
              "name": "Can you work within our compliance requirements?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Claims and disclosures are reviewed by your team and counsel. We write and design so that review is straightforward."
              }
            },
            {
              "@type": "Question",
              "name": "Should we rebrand before or after the round?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "If the round is close, fix what investors will see first: the story, the deck and the site. If it just closed, rebrand before the money turns into hires and campaigns."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design the product as well?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product design team."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            },
            {
              "@type": "Question",
              "name": "What does a fintech branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A fintech branding agency builds the position, the identity, the website and the deck as one system, so a buyer who cannot test the product yet reads the same company everywhere. At Atla that covers positioning and messaging for each reader, the user, the buyer, the risk reviewer and the investor, plus identity, website, investor and sales decks, and guidelines your team can use without us, including the documents that usually escape the brand."
              }
            },
            {
              "@type": "Question",
              "name": "How do we choose a fintech branding agency if we cannot judge it by a fintech portfolio?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ask how the agency decides the position before it designs, who will do the work, and how it keeps claims ready for your compliance review. Look at whether its cases show the website, the deck and the product telling the same story. We have not published a fintech case, and we would rather tell you that up front. What we bring is a method for companies whose brand is costing them trust, and published work for funded companies in other categories."
              }
            },
            {
              "@type": "Question",
              "name": "Can you make our website, deck and product look like the same company?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. In fintech, the website, deck and product often look like different companies because each was made at a different stage by different people, and buyers notice the seams. We pick the position with you, design the system and test it on the product, the website and the deck, so the company a buyer meets on the site is the company in the deck."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/fintech-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Fintech branding",
              "item": "https://www.atla.design/fintech-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/cybersecurity-branding",
    "title": "Cybersecurity Branding Agency",
    "description": "Security buyers have heard every claim. Positioning, identity, website and decks for funded security companies that need to be believed, not just noticed.",
    "h1": "Cybersecurity branding for companies buyers have to believe",
    "copy": "# Cybersecurity branding for companies buyers have to believe\n\nSecurity buyers have heard every claim. Every vendor stops breaches, every platform is AI-driven, every dashboard glows on a black background with a shield or a padlock somewhere in the logo. The category taught its buyers to discount what they read, and then filled every booth at every conference with the same look. If your product is genuinely better, the brand is often what is hiding it.\n\nThe stakes are specific. A security buyer is staking their own reputation on the vendor they pick. They want a company that is clear about what it does, honest about what it does not do, and consistent enough to feel like it will still be there after the contract renews. They read all of that from your brand before they read your documentation.\n\nAtla builds brands for funded companies that need to be believed: the position, the identity, the website and the deck, as one system.\n\n[Start a project](/brief)\n\n## What we hear from security founders\n\n- **\"We look like every other security vendor.\"** Dark mode, a shield, a promise of total protection. The buyer cannot tell you apart from the five other companies on the shortlist.\n- **A bigger incumbent owns the story.** Your product does the job better; theirs is the name the CISO already knows.\n- **The message is a feature list.** Detection, response, posture, coverage. None of it says why this company and not another.\n- **The brand was built for the first customers.** Now you sell to larger organizations with procurement, legal and a board asking about vendor risk.\n\n## What a security brand has to do\n\n**Make a claim you can defend.** Security buyers punish inflated claims. The position has to be specific, true and provable.\n\n**Be calm, not alarming.** Fear is the category default. Clarity and steadiness read as more trustworthy than another warning.\n\n**Look like nobody else.** The shield, the lock and the matrix are taken. The identity needs one idea of its own.\n\n**Serve the whole committee.** The practitioner, the security leader, IT, procurement and the board read the same site and deck. Each needs their answer.\n\n## What we can show, honestly\n\nWe have not published a cybersecurity case, and we will not pretend otherwise. If security experience is the deciding factor for you, you should know it before the first call. What we bring is a method for companies whose brand is costing them deals, and published software work in a crowded category:\n\n- **Anything AI**, an AI app builder, not a security product. It came to us underestimated, with bigger rivals taking the attention, in a category where every brand leaned on the same glow and gradients. The team chose to feel human instead. The brand became typographic and carried a rename in the middle of the project. The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai).\n\n## Where to start\n\nIf buyers keep asking what makes you different, start with the positioning: one claim you can defend, written for each person on the committee. If you are remembered as \"one of the shield companies,\" start with the identity. If the website and the sales deck tell different stories, start with the system that ties them together. We diagnose first, so you only rebuild what is costing you deals, and we will tell you if the brand is not the problem.\n\n## What each person in a security deal reads first\n\n**The practitioner reads for precision.** An engineer or analyst checks whether the site describes what the product actually does, in language they would use themselves, and whether it says plainly what it does not do.\n\n**The security leader reads for a claim they can defend.** A CISO or security director has to explain the choice to people who were not in the demo. The position has to fit in one sentence they can repeat without rewriting it.\n\n**Procurement, legal and the board read for risk.** They look for a company that sounds consistent across the website, the sales deck and the security questionnaire, and that looks like it will still be there at renewal.\n\nA security brand earns the shortlist when those three readings agree. That is why we write the position by reader, and why the website is structured for evaluation: what you do, what you do not do, proof and the path to a conversation.\n\n## What we build for security companies\n\n- **Positioning and messaging** that makes a specific, defensible claim, by reader. See [brand strategy](/brand-strategy).\n- **Identity** that reads as calm and credible without the category's defaults. See [brand identity](/brand-identity).\n- **Website** structured for evaluation: what you do, what you do not do, proof and the path to a conversation, designed and handed to your developers. See [website design](/website-design).\n- **Sales and investor decks** on the same story. See [pitch deck design](/pitch-deck-design).\n- **Guidelines** your team and your event partners can use without us.\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read what buyers and competitors say in public, interview leadership, sales, product and the people who handle the hardest technical objections, and pick the position with you. Then we design the system and test it on the product, the website and the deck. A creative director decides what ships. Technical claims are checked by your team before anything goes out.\n\n## Who it is for\n\nFounders and CMOs of funded security companies whose brand looks like the category, whose story is a feature list, or who keep losing the shortlist to a better-known incumbent. Usually there is a round behind you and a larger market in front of you. If you sell software through a sales cycle, see also [B2B SaaS branding](/b2b-saas-branding) and [SaaS branding](/saas-branding).\n\n## Questions security founders ask\n\n### Have you branded cybersecurity companies?\nNo published case. Our closest published work is Anything AI, a software company in a crowded category. We would rather tell you that up front.\n\n### Does a security brand need to look dark and technical?\nNo. That is the category default, which is why it no longer tells buyers anything. Credibility comes from clarity, specificity and consistency.\n\n### How do you avoid claims we cannot back up?\nEvery claim in the positioning is checked against what the product does, and your team reviews technical language before anything ships.\n\n### Can you design for events and trade shows?\nYes. The system includes guidelines and templates so your team and event partners keep the brand consistent at booths and in campaigns.\n\n### Do you design the product UI?\nWe design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product team.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n### What does a cybersecurity branding agency do?\nA cybersecurity branding agency aligns positioning, visual identity, website structure and sales decks so CISOs, security engineers and procurement teams can tell what your product actually does and trust the vendor behind it.\n\n### How do you differentiate a security vendor when every competitor promises total protection?\nWe replace broad fear-based slogans with specific, verifiable positioning backed by clear visual hierarchy and consistent documentation, so buyers can evaluate the product without sorting through hype.\n\n## Be the vendor they believe\n\nTell us who buys, who you lose to and what the brand says today. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "Cybersecurity branding",
            "B2B SaaS branding",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/cybersecurity-branding#service",
          "name": "Cybersecurity branding",
          "serviceType": "Brand strategy and identity for security companies",
          "url": "https://www.atla.design/cybersecurity-branding",
          "description": "Security buyers have heard every claim. Positioning, identity, website and decks for funded security companies that need to be believed, not just noticed.",
          "areaServed": [
            "United States",
            "Latin America"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders, CISOs and CMOs of funded cybersecurity companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/cybersecurity-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Have you branded cybersecurity companies?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No published case. Our closest published work is Anything AI, a software company in a crowded category. We would rather tell you that up front."
              }
            },
            {
              "@type": "Question",
              "name": "Does a security brand need to look dark and technical?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. That is the category default, which is why it no longer tells buyers anything. Credibility comes from clarity, specificity and consistency."
              }
            },
            {
              "@type": "Question",
              "name": "How do you avoid claims we cannot back up?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every claim in the positioning is checked against what the product does, and your team reviews technical language before anything ships."
              }
            },
            {
              "@type": "Question",
              "name": "Can you design for events and trade shows?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The system includes guidelines and templates so your team and event partners keep the brand consistent at booths and in campaigns."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design the product UI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We design the brand side of the interface: the visual language and how components should look. For deep UX work, we partner with your product team."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            },
            {
              "@type": "Question",
              "name": "What does a cybersecurity branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A cybersecurity branding agency aligns positioning, visual identity, website structure and sales decks so CISOs, security engineers and procurement teams can tell what your product actually does and trust the vendor behind it."
              }
            },
            {
              "@type": "Question",
              "name": "How do you differentiate a security vendor when every competitor promises total protection?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We replace broad fear-based slogans with specific, verifiable positioning backed by clear visual hierarchy and consistent documentation, so buyers can evaluate the product without sorting through hype."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/cybersecurity-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Cybersecurity branding",
              "item": "https://www.atla.design/cybersecurity-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/healthtech-branding",
    "title": "Healthtech Branding Agency for Digital Health",
    "description": "Clinicians, buyers and investors all read your brand for proof you are safe and here to stay. Positioning, identity and site for funded healthtech teams.",
    "h1": "Healthtech branding that clinicians, buyers and investors can trust",
    "copy": "# Healthtech branding that clinicians, buyers and investors can trust\n\nA health technology company is judged on things nobody can test in a demo. Will this company still exist in three years? Does it take data seriously? Does it understand clinical work, or did it learn the vocabulary last quarter? A clinical champion, a budget owner and an investor all ask those questions, and they read the answers from your brand: how clearly you say what you do, how consistent you look, and whether the company in the deck is the company on the site.\n\nMost healthtech brands answer with the same thing: blue and white, a heartbeat line, a stock photo of a smiling clinician. It looks safe and it looks like everyone. When every vendor looks trustworthy in the same way, the buyer picks the one they already know.\n\nAtla builds brands for funded health technology companies that need to be trusted and told apart: the position, the identity, the website and the deck, as one system.\n\n[Start a project](/brief)\n\n## What we hear from healthtech founders\n\n- **\"We look like every other healthtech company.\"** The product is different; the brand is blue, white and interchangeable.\n- **The brand was built to raise.** It worked in the pitch. Now it has to win enterprise deals with people who expect an established vendor.\n- **The story is too complicated.** The science is real, and nobody outside the team can retell it.\n- **Patients, clinicians and buyers hear three different companies.** Each audience got its own materials at a different time.\n\n## What a healthtech brand has to do\n\n**Make the complex simple without making it smaller.** The story has to be clear enough for a buyer and precise enough for a clinician. Technical founders translating hard science for buyers can also review our approach to [climate tech branding](/climate-tech-branding).\n\n**Signal permanence and care.** Calm, precise and consistent reads as safe. Generic reads as replaceable. That same discipline applies to security vendors, which we detail on our [cybersecurity branding agency](/cybersecurity-branding) page.\n\n**Speak to every reader.** Patient or user, clinician, operational buyer, IT and investor. Each one needs their answer in their language.\n\n**Feel human.** Health is personal even when the buyer is an institution. The brand should never feel cold or clinical by default.\n\n## What we can show, honestly\n\nOur published healthtech work is patient-facing. We have not published a case of a company selling to health systems, payers or employers, and if that is the deciding factor, you should know it now.\n\n- **Pathize Health** built an app for people living with Long COVID, ME/CFS and POTS. It reads data from wearables like Apple Health, Fitbit, Garmin and Polar, and helps each person pace the day against a personal limit. The team came on a referral, with a website relaunch close behind. We built the brand strategy, the identity and pages for the website: a heart icon made of pills that meet, Cooper Light and Circular on cream, sky blue, mint and mustard, hand-drawn scribbles that mark the words that matter, and a brand book. The team used the files to finish the relaunch. Their reaction to the logo: \"We really love the logotype (simple! clean!) and love the heart.\" [See Pathize Health](/projects/pathize-health).\n- **Peachy** was a healthcare startup built for patients. The team came to Atla after trying to brand the company themselves. The founder put it in one sentence: \"I had no idea branding for my startup would end up being the hardest part of my job.\" Strategy, identity and website. The referral to Pathize came from Peachy's founder. [See Peachy](/projects/peachy-patients).\n\nIf you build consumer wellness products, see [wellness branding](/wellness-branding).\n\n## What we build for healthtech companies\n\n- **Positioning and messaging by reader:** user, clinician, buyer, investor. See [brand strategy](/brand-strategy).\n- **Identity** that feels calm, precise and human, and still looks like nobody else. See [brand identity](/brand-identity).\n- **Website** that explains the product in plain language and gives each reader their path, designed and handed to your developers. See [website design](/website-design).\n- **Investor and sales decks** on the same story. See [pitch deck design](/pitch-deck-design).\n- **Guidelines** your team can use without us.\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read what patients, clinicians and competitors say in public, interview leadership, clinical, sales and product people, and pick the position with you. Then we design the system and test it on the product, the website and the deck. A creative director decides what ships. Clinical and regulatory claims are reviewed by your team; we write so that review is straightforward.\n\n## Who it is for\n\nFounders and CMOs of funded health technology companies whose brand looks like the category, was built for the pitch, or no longer matches a product moving into enterprise. Usually the round is closed and the next buyers are larger. If you sell software to teams through a sales cycle, see also [B2B SaaS branding](/b2b-saas-branding) and [SaaS branding](/saas-branding). See [startup branding](/startup-branding). If you build financial technology, see [financial technology branding](/fintech-branding). If you are an AI company, see our [AI startup branding](/ai-startup-branding). If you build developer tools, see our [devtools branding agency](/devtools-branding).\n\n## Questions healthtech founders ask\n\n### Have you worked with healthtech companies?\nYes, patient-facing ones: Pathize Health and Peachy. We have not published a case of a company selling to health systems or payers, and we would rather say that up front.\n\n### Does a health brand have to be blue to be trusted?\nNo. Trust comes from clarity, consistency and care. Pathize is cream, sky blue, mint and mustard, and the team loved the heart icon built from pills.\n\n### Can you handle clinical and regulatory language?\nWe write and design the brand. Clinical and regulatory claims are reviewed by your team and counsel, and we make that review easy.\n\n### Can you work with our existing app?\nYes. We can fit the brand to the product you have, or carry it further into the interface where it is needed.\n\n### What if we sell to both patients and institutions?\nThat is a positioning decision we make early: one master story, with messaging for each reader.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n### What does a healthtech branding agency do?\nA healthtech branding agency defines positioning, visual identity, messaging, website structure and sales decks so clinicians, patients, operational buyers and investors read the company as credible and distinct from day one.\n\n### How do you build clinical credibility without promising regulatory certifications?\nWe anchor the brand in clear product explanation, consistent visual systems and plain language that your clinical and legal reviewers can sign off on quickly. We never write unverified medical claims or imply certifications your team does not hold.\n\n### How do you position a digital health company selling to health systems or payers versus patients?\nWe set one core positioning narrative and then map separate proof points for each audience: plain, empathetic language for patients and members, and clear workflow, reliability and value language for clinical champions, payers and procurement leads.\n\n## Trusted, and told apart\n\nTell us who uses the product, who buys it and where the brand stops matching the company. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "Healthtech branding",
            "Digital health brand strategy",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/healthtech-branding#service",
          "name": "Healthtech branding",
          "serviceType": "Brand strategy and identity for health technology companies",
          "url": "https://www.atla.design/healthtech-branding",
          "description": "Clinicians, buyers and investors all read your brand for proof you are safe and here to stay. Positioning, identity and site for funded healthtech teams.",
          "areaServed": [
            "United States",
            "Latin America"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded healthtech companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/healthtech-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Have you worked with healthtech companies?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, patient-facing ones: Pathize Health and Peachy. We have not published a case of a company selling to health systems or payers, and we would rather say that up front."
              }
            },
            {
              "@type": "Question",
              "name": "Does a health brand have to be blue to be trusted?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Trust comes from clarity, consistency and care. Pathize is cream, sky blue, mint and mustard, and the team loved the heart icon built from pills."
              }
            },
            {
              "@type": "Question",
              "name": "Can you handle clinical and regulatory language?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We write and design the brand. Clinical and regulatory claims are reviewed by your team and counsel, and we make that review easy."
              }
            },
            {
              "@type": "Question",
              "name": "Can you work with our existing app?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can fit the brand to the product you have, or carry it further into the interface where it is needed."
              }
            },
            {
              "@type": "Question",
              "name": "What if we sell to both patients and institutions?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is a positioning decision we make early: one master story, with messaging for each reader."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            },
            {
              "@type": "Question",
              "name": "What does a healthtech branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A healthtech branding agency defines positioning, visual identity, messaging, website structure and sales decks so clinicians, patients, operational buyers and investors read the company as credible and distinct from day one."
              }
            },
            {
              "@type": "Question",
              "name": "How do you build clinical credibility without promising regulatory certifications?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We anchor the brand in clear product explanation, consistent visual systems and plain language that your clinical and legal reviewers can sign off on quickly. We never write unverified medical claims or imply certifications your team does not hold."
              }
            },
            {
              "@type": "Question",
              "name": "How do you position a digital health company selling to health systems or payers versus patients?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We set one core positioning narrative and then map separate proof points for each audience: plain, empathetic language for patients and members, and clear workflow, reliability and value language for clinical champions, payers and procurement leads."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/healthtech-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Healthtech branding",
              "item": "https://www.atla.design/healthtech-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/climate-tech-branding",
    "title": "Climate Tech Branding Agency",
    "description": "Buyers and investors discount green promises. Positioning, identity, site and decks for funded climate companies that need to be believed, not just liked.",
    "h1": "Climate tech branding for companies that have to be believed",
    "copy": "# Climate tech branding for companies that have to be believed\n\nClimate companies face a strange version of the trust problem. Buyers, partners and investors have read so many green promises that they discount them on sight. A leaf in the logo, a gradient from blue to green and the word \"sustainable\" no longer tell anyone anything. Meanwhile the real work, the chemistry, the hardware, the grid economics, is too complicated to fit on a homepage, so many climate brands end up saying either too much or nothing at all.\n\nThe companies that break through are the ones that make a specific claim, prove it plainly and look like nobody else while doing it. That is a brand problem as much as a technology problem.\n\nAtla builds brands for funded companies that need to be believed: the position, the identity, the website and the deck, as one system.\n\n[Start a project](/brief)\n\n## What we hear from climate founders\n\n- **\"Nobody understands what we actually do.\"** The technology is real. The explanation needs a PhD.\n- **We look like every other green company.** Leaves, globes, blue and green. The buyer cannot tell you apart, and an investor cannot remember you after the meeting.\n- **We sell to buyers who do not care about the climate.** Utilities, manufacturers and procurement teams buy on cost, risk and reliability. The brand speaks about saving the planet.\n- **The brand was built for the first round.** Now there are commercial customers, partners and a bigger raise ahead.\n\n## What a climate brand has to do\n\n**Lead with the outcome the buyer pays for.** Cost, reliability, compliance, speed. The climate impact is the reason the company exists; the buyer's outcome is the reason they sign.\n\n**Make the science legible.** One clear sentence for the buyer, and the depth available for the engineer and the analyst who check.\n\n**Avoid the green clichés.** The leaf and the globe are taken, and they invite the suspicion you are trying to avoid.\n\n**Hold for very different readers.** Industrial buyers, policy people, partners and investors read the same site and deck.\n\n## What we can show, honestly\n\nWe have not published a climate tech case, and we will not claim one. If climate experience is the deciding factor for you, you should know it before the first call. What we bring is a method for companies whose brand is costing them trust, and published work for companies with a story that was hard to tell:\n\n- **Anything AI**, an AI app builder in a crowded category, rebuilt before launch so the brand felt human and clear instead of following the category's look. The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai).\n- **Huémac**, an outdoor experiences platform in Querétaro, not a climate company. Its strategy came first, with a vision of a platform that makes people fall in love with the planet and want to look after it, and the identity followed it. [See Huémac](/projects/huemac).\n\n## Where to start\n\nIf investors and buyers cannot retell what you do, start with the positioning: one sentence for the buyer, with the depth behind it. If you are remembered as \"another green company,\" start with the identity. If the deck, the site and the partner materials each explain the technology differently, start with the messaging system. We diagnose first, so you only rebuild what is costing you trust, and we tell you honestly if the brand is not the problem.\n\n## Three climate tech buyers, three different first questions\n\n**The industrial buyer asks what changes in their operation.** Utilities, manufacturers and plant operators want to know cost, uptime, integration and risk before they ask about impact. The homepage has to answer that in their words.\n\n**The project finance or grant reader asks whether the technology is proven.** They look for evidence, pilots and partners, and they read broad green language as a warning sign.\n\n**The investor asks whether the story can scale.** They need a position that holds from the pilot to the commercial contract, and a deck that explains the technology without a lecture.\n\nOne brand has to serve all three without splitting into three stories. We write the buyer's outcome first, keep the climate impact credible and specific, and give the engineer and the analyst the depth they check.\n\n## What we build for climate companies\n\n- **Positioning and messaging** that leads with the buyer's outcome and makes the impact credible. See [brand strategy](/brand-strategy).\n- **Identity** that avoids the green defaults and still feels right for the mission. See [brand identity](/brand-identity).\n- **Website** that explains the technology in plain language and gives each reader their path, designed and handed to your developers. See [website design](/website-design).\n- **Investor and partner decks** on the same story. See [pitch deck design](/pitch-deck-design).\n- **Guidelines** your team can use without us.\n\n## How the work runs\n\nStrategy comes before design and design comes before production. We read what buyers, investors and competitors say in public, interview leadership, the technical team and the people who sell, and pick the position with you. Then we design the system and test it on the website, the deck and the materials your partners see. A creative director decides what ships. Impact and technical claims are checked by your team before anything goes out.\n\n## Who it is for\n\nFounders and CMOs of funded climate, energy and cleantech companies whose story is too complicated to retell, whose brand looks like every other green company, or who sell to buyers who purchase on cost and risk. For funded startups in general, see [startup branding](/startup-branding). If you sell software through a sales cycle, see [B2B SaaS branding](/b2b-saas-branding).\n\n## Questions climate founders ask\n\n### Have you branded climate tech companies?\nNo published case. We would rather tell you that up front than let a portfolio imply it.\n\n### Should a climate brand look green?\nNot necessarily. Green signals the category, which is exactly why it no longer helps you stand out. The identity should come from the company's own idea.\n\n### How do you avoid greenwashing?\nEvery impact claim is tied to something the company can show, and your team reviews it before it ships. Specific and modest beats broad and impressive.\n\n### Our technology is very complex. Can you make it simple without dumbing it down?\nThat is the core of the positioning work: one sentence for the buyer, with the depth available for the people who check.\n\n### Can you help us before a raise?\nYes. If the round is close, we fix what investors see first: the story, the deck and the site.\n\n### How is the engagement priced?\nEvery engagement is sized to the work and scoped before it starts.\n\n### What does a climate tech branding agency do?\nA climate tech branding agency builds positioning, visual identity, websites and investor decks so technical founders can explain hard science clearly to enterprise buyers, policy stakeholders and investors.\n\n### How do you communicate measurable impact to institutional buyers and investors?\nWe pair plain commercial positioning with concrete evidence your team can substantiate, keeping claims disciplined and verifiable so both procurement leads and climate funds can inspect them.\n\n## Make the impact believable\n\nTell us what the technology does, who buys it and what the brand says today. We will tell you what to fix first, and whether we are the right fit.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.atla.design/#organization",
          "name": "Atla",
          "url": "https://www.atla.design/",
          "logo": "https://www.atla.design/figmaAssets/logo.svg",
          "sameAs": [
            "https://www.instagram.com/atla.design",
            "https://www.behance.net/atla",
            "https://www.linkedin.com/company/atlabrandingagency"
          ],
          "knowsAbout": [
            "Climate tech branding",
            "Startup branding",
            "Brand strategy",
            "Brand identity",
            "Website design",
            "Pitch deck design"
          ],
          "areaServed": [
            "United States",
            "Latin America"
          ]
        },
        {
          "@type": "Service",
          "@id": "https://www.atla.design/climate-tech-branding#service",
          "name": "Climate tech branding",
          "serviceType": "Brand strategy and identity for climate tech companies",
          "url": "https://www.atla.design/climate-tech-branding",
          "description": "Buyers and investors discount green promises. Positioning, identity, site and decks for funded climate companies that need to be believed, not just liked.",
          "areaServed": [
            "United States",
            "Latin America"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded climate tech companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/climate-tech-branding#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Have you branded climate tech companies?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No published case. We would rather tell you that up front than let a portfolio imply it."
              }
            },
            {
              "@type": "Question",
              "name": "Should a climate brand look green?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not necessarily. Green signals the category, which is exactly why it no longer helps you stand out. The identity should come from the company's own idea."
              }
            },
            {
              "@type": "Question",
              "name": "How do you avoid greenwashing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every impact claim is tied to something the company can show, and your team reviews it before it ships. Specific and modest beats broad and impressive."
              }
            },
            {
              "@type": "Question",
              "name": "Our technology is very complex. Can you make it simple without dumbing it down?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is the core of the positioning work: one sentence for the buyer, with the depth available for the people who check."
              }
            },
            {
              "@type": "Question",
              "name": "Can you help us before a raise?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. If the round is close, we fix what investors see first: the story, the deck and the site."
              }
            },
            {
              "@type": "Question",
              "name": "How is the engagement priced?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every engagement is sized to the work and scoped before it starts."
              }
            },
            {
              "@type": "Question",
              "name": "What does a climate tech branding agency do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A climate tech branding agency builds positioning, visual identity, websites and investor decks so technical founders can explain hard science clearly to enterprise buyers, policy stakeholders and investors."
              }
            },
            {
              "@type": "Question",
              "name": "How do you communicate measurable impact to institutional buyers and investors?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We pair plain commercial positioning with concrete evidence your team can substantiate, keeping claims disciplined and verifiable so both procurement leads and climate funds can inspect them."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/climate-tech-branding#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Climate tech branding",
              "item": "https://www.atla.design/climate-tech-branding"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/pitch-deck-design",
    "title": "Pitch Deck Design for Funded Startups",
    "description": "Investors judge the company before they open the deck. Pitch decks, one-pagers and sales material built on your brand, with a master your team can keep.",
    "h1": "Pitch decks that look like the company you are about to become",
    "copy": "# Pitch decks that look like the company you are about to become\n\nInvestors judge the company before they open the deck, and then they judge it again on every slide. A clear story and a deck that feels intentional do not raise the money. A rough one adds friction to every conversation: the partner who was not on the call, the forward to the investment committee, the enterprise buyer who gets the sales version a week later.\n\nAtla designs pitch decks, one-pagers and sales material as part of the brand, from the same strategy and the same system as your website and product. The result is a deck that tells one story, looks like one company and comes with a master template your team can keep using after we hand it over.\n\n[Start a project](/brief)\n\n## When founders call us about the deck\n\n- **A round is close.** The story, the deck and the site are what investors see first. If the round is near, that is what we fix first.\n- **The deck and the site tell different stories.** Investors check. When the deck says one thing and the homepage says another, it costs you trust you need in the room.\n- **The deck works when you present it and fails when it is forwarded.** Most decks are read without the founder. They have to explain the company on their own.\n- **Sales is improvising.** Every rep has a version of the deck. None of them match.\n- **A rebrand or a rename.** The new brand has to arrive in the deck the same day it arrives everywhere else.\n\n## What we design\n\n- **Pitch deck.** The story in the right order, key slides designed to be read without you, built on the brand.\n- **Master template.** A deck system with layouts for the slides your team will make next, so the deck stays consistent after we hand it over.\n- **One-pager.** The company on a single page, for the intro email and the follow up.\n- **Investor and sales material.** The sales deck and supporting material held to the same standard as the product and the site.\n\n## How the work runs\n\n**1. Story from strategy.** The deck is a compressed version of the brand strategy: what the company stands for, who it is for, where it wins. If the strategy is settled, we build the story from it. If it is not, we settle it first. See [brand strategy](/brand-strategy).\n\n**2. Structure.** We agree on the order of the argument and what each slide has to prove before any design starts.\n\n**3. Design in the system.** Key slides first, with a recommendation, then the full deck, built on your identity. If the identity is part of the problem, we fix that too. See [brand identity](/brand-identity).\n\n**4. Master and handoff.** The deck, the master template and the one-pager, in the tools your team presents from.\n\n## Decks in the work\n\nA deck does not raise a round, and we would not claim one did. What we can show is how the deck sits inside the brand.\n\n**Anything AI.** The company came to Atla with a launch date and a brand to rebuild before it, after being underestimated while bigger rivals took the attention. The rebrand covered the identity, the website, launch assets and motion. The funding round that followed made TechCrunch. That is the standard we work to: a brand that can hold a launch, a rename and the next conversation with investors. [See Anything AI](/projects/anything-ai).\n\n**Sexto Abismo.** A gin from San Luis Potosí that José Pablo started in 2021 with partners, and whose brand he built himself. In 2025 Atla added a content strategy and a refresh deck for the brand. [See Sexto Abismo](/projects/sexto-abismo).\n\nFor software and funded startups, the deck is part of the same system as the site and the product. See [startup branding](/startup-branding) and [SaaS rebranding](/saas-rebranding). Security companies can see our [cybersecurity branding agency](/cybersecurity-branding) page, and AI companies our [AI startup branding agency](/ai-startup-branding) page.\n\n## One story, three surfaces\n\nThe deck, the website and the product are read by the same people, often in the same week. We design them from one strategy and one identity, so investors, buyers and new hires meet the same company. See [website design](/website-design). Software companies can see how that plays out in our [SaaS branding agency](/saas-branding) work.\n\n## Before or after the round\n\nIf the round is close, fix what investors will see first: the story, the deck and the site. If the round just closed, rebrand before the money turns into hires and campaigns, so growth amplifies the right brand. We wrote the long version in [why most startups rebrand too late](/journal/why-most-startups-rebrand-too-late).\n\n## Who it is for\n\nFounders preparing a round, and CMOs who need the sales and investor story to match the brand. If you only need slides reformatted from a finished deck, a specialist deck studio is probably a better fit, and we will say so.\n\n## Questions founders ask about pitch deck design\n\n### Do you write the story or only design the slides?\nWe build the story from the brand strategy and design the deck around it. The numbers and the ask are yours; we make sure they land in the right order.\n\n### Do we get a template we can edit?\nYes. We build master templates and key slides so the team can keep the deck consistent after we hand it over.\n\n### Can you do the deck without a rebrand?\nYes, if the brand underneath is working. We diagnose first. If the identity or the story is the problem, a new deck will not fix it on its own.\n\n### Do you design sales decks and one-pagers too?\nYes. Investor and sales material is part of the same service, held to the same standard as the product and the site.\n\n### Will the deck match our website?\nThat is the point. We design both from the same strategy and system, so the deck and the site tell one story.\n\n### How fast can you turn a deck around?\nWe set the timeline with you during scoping. If the round has a date, tell us in the brief and we will tell you honestly what fits before it.\n\n## Walk into the room as one company\n\nTell us when the round is, what the deck says today and what investors keep asking. We will tell you what to fix first.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://www.atla.design/pitch-deck-design#service",
          "name": "Pitch deck and investor materials design",
          "serviceType": "Pitch deck design",
          "url": "https://www.atla.design/pitch-deck-design",
          "description": "Investors judge the company before they open the deck. Pitch decks, one-pagers and sales material built on your brand, with a master your team can keep.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups and growing companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/pitch-deck-design#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do you write the story or only design the slides?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We build the story from the brand strategy and design the deck around it. The numbers and the ask are yours; we make sure they land in the right order."
              }
            },
            {
              "@type": "Question",
              "name": "Do we get a template we can edit?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We build master templates and key slides so the team can keep the deck consistent after we hand it over."
              }
            },
            {
              "@type": "Question",
              "name": "Can you do the deck without a rebrand?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, if the brand underneath is working. We diagnose first. If the identity or the story is the problem, a new deck will not fix it on its own."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design sales decks and one-pagers too?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Investor and sales material is part of the same service, held to the same standard as the product and the site."
              }
            },
            {
              "@type": "Question",
              "name": "Will the deck match our website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is the point. We design both from the same strategy and system, so the deck and the site tell one story."
              }
            },
            {
              "@type": "Question",
              "name": "How fast can you turn a deck around?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We set the timeline with you during scoping. If the round has a date, tell us in the brief and we will tell you honestly what fits before it."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/pitch-deck-design#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Pitch deck design",
              "item": "https://www.atla.design/pitch-deck-design"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  },
  {
    "path": "/motion-design",
    "title": "Brand Motion Design and Logo Animation",
    "description": "The brand in movement, without a second system. Logo animation, social, product UI motion and campaign direction, built from your identity.",
    "h1": "The brand in movement, without a second system",
    "copy": "# The brand in movement, without a second system\n\nMore of your brand is seen moving than standing still. The logo opens a launch video, the product animates on every click, social runs on motion, and the campaign lives in feeds that never stop scrolling. When motion is an afterthought, it gets made by whoever is closest, in whatever style they like, and the brand splits in two: one that holds still and one that moves.\n\nAtla designs motion as part of the identity. The same principles that shape the logo, the type and the color decide how the brand moves, so the launch film, the product and the social feed look like one company.\n\n[Start a project](/brief)\n\n## When a company needs motion\n\n- **A launch or a rename.** The new brand needs to arrive moving: the logo, the symbol, the launch assets.\n- **The product feels like a different brand.** Transitions, loaders and micro-interactions were designed by engineering defaults, not by the brand.\n- **Social and ads look like someone else's.** Each agency animates the brand its own way.\n- **A campaign is coming.** It needs creative direction that stays inside the system instead of inventing a new one.\n\n## What we design\n\n- **Logo and symbol animation.** How the mark enters, settles and exits, in every format you need.\n- **Motion for social.** Templates and principles so your team can make moving content that stays on brand.\n- **Motion for product UI.** The brand's rules for movement inside the product, ready to hand to your designers and engineers.\n- **Creative direction for campaigns.** The idea, the art direction and the standards, so the campaign extends the brand instead of replacing it.\n\n## How the work runs\n\nMotion starts from the identity. If the identity is being built, we design the motion principles alongside it, so the brand is drawn to move from the first sketch. If the identity already exists, we study its shapes and rules and write motion that follows them. A creative director decides what ships, and our motion designer builds it. See [brand identity](/brand-identity) and [how we work](/how-we-work).\n\n## What you get\n\n- **Motion principles.** How the brand moves: speed, rhythm, easing, how shapes enter and leave, what never moves. Written so a designer who has never met us can follow them.\n- **Logo and symbol animations,** exported in the formats your team and your partners use.\n- **Social motion templates** your team can edit without rebuilding the system each time.\n- **Product UI motion guidance** for transitions, loaders and states, ready for your designers and engineers.\n- **Launch assets** in motion, when there is a launch, a rename or a campaign on the calendar.\n\n## Why motion belongs to the identity\n\nMotion is where a brand is most often rebuilt by accident. The identity guidelines cover the logo, the color and the type, and say nothing about how any of it moves. So the launch video, the product and the ads each invent an answer. Three answers are a second system, and a second system is how a brand stops looking like one company.\n\nWhen motion is designed with the identity, the answer already exists. The shapes were drawn to move, the rules say how, and your team, your product engineers and your next agency all start from the same file. That is the standard we hold the rest of the brand to: it has to survive its third agency, still and moving.\n\n## Motion in the work\n\n**Anything AI.** The identity was built around a wordmark that shows an idea turning into a product, and a second mark, overlapping shapes tilted upward, that the team calls the rocket. After the launch assets, we made animations for the logo, the symbol and the icons. The founding designer, the day after launch: \"our launch was yesterday and it went very well!!\" The funding round that followed made TechCrunch. [See Anything AI](/projects/anything-ai).\n\n**Pathize Health.** The heart icon is made of pills that meet. The team noticed early that it would animate well out of the P of Pathize, which is the kind of decision we want to make at the identity stage, not after. [See Pathize Health](/projects/pathize-health).\n\n**Sexto Abismo.** A gin whose label tells a story. The brand runs from the bottle to posters, a billboard, a mural and a trailer. [See Sexto Abismo](/projects/sexto-abismo).\n\n**Baristio.** A visual language that moves between packaging, space and experience without losing coherence. [See Baristio](/projects/baristio).\n\n## Who it is for\n\nFounders and CMOs launching or renaming a brand, and teams whose product and social have drifted away from the identity. If you need a one-off animated video with no brand system behind it, a production studio is probably a better fit. See [SaaS branding](/saas-branding).\n\n## Questions founders ask about motion design\n\n### Do you animate an existing logo or only ones you designed?\nBoth. If the identity already exists, we study its rules and design motion that follows them.\n\n### Can you design motion for our product UI?\nYes. Motion for product UI is part of the service: principles and specs your designers and engineers can build from.\n\n### Do you produce full campaigns?\nWe provide creative direction for campaigns: the idea, the art direction and the standards. Tell us in the brief what production you need and we will scope it.\n\n### Do we need motion if we are not launching?\nNot always. If your product, social and ads already move in the brand's way, you may not. If each one moves differently, motion is part of why the brand looks like more than one company.\n\n### Will our team be able to make new motion content?\nThat is the goal. We hand over templates and principles so your team can keep producing on brand.\n\n## One brand, still or moving\n\nTell us what is launching, what already moves and where it stops looking like you. We will tell you what motion the brand needs first.\n\n[Start a project](/brief)",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://www.atla.design/motion-design#service",
          "name": "Motion and campaigns",
          "serviceType": "Brand motion design",
          "url": "https://www.atla.design/motion-design",
          "description": "The brand in movement, without a second system. Logo animation, social, product UI motion and campaign direction, built from your identity.",
          "provider": {
            "@type": "Organization",
            "@id": "https://www.atla.design/#organization",
            "name": "Atla",
            "url": "https://www.atla.design/"
          },
          "audience": {
            "@type": "BusinessAudience",
            "audienceType": "Founders and CMOs of funded startups and growing companies"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.atla.design/motion-design#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do you animate an existing logo or only ones you designed?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Both. If the identity already exists, we study its rules and design motion that follows them."
              }
            },
            {
              "@type": "Question",
              "name": "Can you design motion for our product UI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Motion for product UI is part of the service: principles and specs your designers and engineers can build from."
              }
            },
            {
              "@type": "Question",
              "name": "Do you produce full campaigns?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We provide creative direction for campaigns: the idea, the art direction and the standards. Tell us in the brief what production you need and we will scope it."
              }
            },
            {
              "@type": "Question",
              "name": "Do we need motion if we are not launching?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not always. If your product, social and ads already move in the brand's way, you may not. If each one moves differently, motion is part of why the brand looks like more than one company."
              }
            },
            {
              "@type": "Question",
              "name": "Will our team be able to make new motion content?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That is the goal. We hand over templates and principles so your team can keep producing on brand."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.atla.design/motion-design#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.atla.design/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://www.atla.design/services"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Motion and campaigns",
              "item": "https://www.atla.design/motion-design"
            }
          ]
        }
      ]
    },
    "keepLote2": []
  }
];
