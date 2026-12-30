import { Fragment } from "react";
import { Link } from "wouter";
import { PageShell } from "@/components/site/PageShell";
import { useSiteProjects } from "@/components/site/siteProjects";
import { SeoHead } from "@/components/seo/SeoHead";
import { siteCopy } from "@/content/siteCopy";
import { formatMetaTitle, ORGANIZATION_SCHEMA } from "@shared/siteSeo";

/**
 * Why Atla, at /about (the URL stays for SEO). The argument a CMO reads before
 * hiring: the thesis, how we work, proof, clients, ways in, the team.
 */
const copy = siteCopy.about;
const engagements = siteCopy.services;
// The lead's first "Austin" links to /branding-agency-austin; the text itself does not change.
const AUSTIN_AT = copy.lead.indexOf("Austin");
const leadBefore = AUSTIN_AT < 0 ? copy.lead : copy.lead.slice(0, AUSTIN_AT);
const leadAfter = AUSTIN_AT < 0 ? undefined : copy.lead.slice(AUSTIN_AT + "Austin".length);

/** The project page a proof line is about, when that project is on the site. */
function proofSlug(line: string, slugs: Set<string>) {
  return Object.entries(siteCopy.project.proof).find(([slug, text]) => text === line && slugs.has(slug))?.[0];
}

export default function About() {
  const { projects } = useSiteProjects();
  const slugs = new Set(projects.map((project) => project.slug));
  return (
    <PageShell>
      <SeoHead
        title={formatMetaTitle(copy.metaTitle, copy.metaSuffix)}
        description={copy.metaDescription}
        pathname="/about"
        image="/figmaAssets/about-hero.jpg"
        structuredData={ORGANIZATION_SCHEMA}
      />
      <div className="site-page-body why">
        <header className="page-intro why-intro">
          <h1 className="page-intro__title why-intro__title">{copy.title}</h1>
          <p className="page-intro__lead">
            {leadBefore}
            {leadAfter !== undefined ? (
              <>
                <Link href="/branding-agency-austin" className="longform-link">
                  Austin
                </Link>
                {leadAfter}
              </>
            ) : null}
          </p>
        </header>

        <section className="page-section" aria-labelledby="why-thesis">
          <h2 id="why-thesis" className="site-section-title">
            {copy.thesisLabel}
          </h2>
          <div className="page-section__body">
            <ol className="how-steps why-thesis">
              {copy.thesis.map((item) => (
                <li key={item.title} className="how-step">
                  <h3 className="site-item-title how-step__title why-thesis__title">{item.title}</h3>
                  <p className="how-step__body">
                    {item.title === "Your next customer may not be a person." ? (
                      <>
                        Some assistants now compare and book for people. We build identities they can read too, including
                        dedicated systems for{" "}
                        <Link href="/ai-startup-branding" className="longform-link">
                          AI startup branding
                        </Link>
                        .
                      </>
                    ) : item.title === "A brand has to survive its third agency." ? (
                      <>
                        We write the rules so your team, your next agency and your newest hire keep making the same
                        brand. Engineering-led teams can see how we apply that system as a{" "}
                        <Link href="/devtools-branding" className="longform-link">
                          devtools branding agency
                        </Link>
                        .
                      </>
                    ) : (
                      item.body
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="page-section" aria-labelledby="about-how">
          <h2 id="about-how" className="site-section-title">
            {copy.howLabel}
          </h2>
          <div className="page-section__body">
            <ol className="how-steps">
              {copy.how.map((step) => (
                <li key={step.title} className="how-step">
                  <h3 className="site-item-title how-step__title">{step.title}</h3>
                  <p className="how-step__body">
                    {step.title === "Hand it over" ? (
                      <>
                        Guidelines your team can use without us. And we stay on if you want us to. For software
                        companies, that handoff is described on our{" "}
                        <Link href="/saas-branding" className="longform-link">
                          SaaS branding
                        </Link>{" "}
                        page.
                      </>
                    ) : (
                      step.body
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="page-section" aria-labelledby="why-proof">
          <h2 id="why-proof" className="site-section-title">
            {copy.proofLabel}
          </h2>
          <div className="page-section__body">
            <ul className="why-proof">
              {copy.proof.map((line) => {
                const slug = proofSlug(line, slugs);
                return (
                  <Fragment key={line}>
                    <li>
                      {slug ? (
                        <Link href={`/projects/${slug}`} className="why-proof__link">
                          {line}
                        </Link>
                      ) : (
                        line
                      )}
                    </li>
                    {line.includes("Acre's restaurant") ? (
                      <li>
                        Restaurant projects, including the dining concept created for Acre, are on our{" "}
                        <Link href="/restaurant-branding-austin" className="longform-link">
                          restaurant branding
                        </Link>{" "}
                        page.
                      </li>
                    ) : null}
                  </Fragment>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="page-section" aria-labelledby="why-clients">
          <h2 id="why-clients" className="site-section-title">
            {copy.clientsLabel}
          </h2>
          <div className="page-section__body">
            <p className="why-clients">{copy.clients.join("  ·  ")}</p>
          </div>
        </section>

        <section className="page-section" aria-labelledby="why-ways">
          <h2 id="why-ways" className="site-section-title">
            {copy.engagementsLabel}
          </h2>
          <div className="page-section__body">
            <ol className="how-steps">
              {engagements.engagements.map((item) => (
                <li key={item.title} className="how-step">
                  <h3 className="site-item-title how-step__title">{item.title}</h3>
                  <p className="how-step__body">
                    {item.line}
                    {item.title === "Full build" ? (
                      <>
                        {" "}
                        For consumer products sold on shelves, see our{" "}
                        <Link href="/cpg-branding" className="longform-link">
                          CPG branding and packaging
                        </Link>
                        . For founders getting ready to ship, see our{" "}
                        <Link href="/startup-branding" className="longform-link">
                          startup branding before launch
                        </Link>
                        .
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="page-section" aria-labelledby="about-team" data-block="team">
          <h2 id="about-team" className="site-section-title">
            {copy.teamLabel}
          </h2>
          <div className="page-section__body">
            <ul className="team-list">
              {copy.team.map((member) => (
                <li key={member.name} className="team-list__row">
                  <span className="team-list__name">{member.name}</span>
                  <span className="team-list__role">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
