import { createFileRoute, Link, Outlet, useChildMatches } from "@tanstack/react-router";

import { ProjectCard } from "@/components/marketing/project-card";
import { cases } from "@/lib/content";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Concept Work — RudolX" },
      { name: "description", content: "Explore original concept projects created by RudolX for invented brands." },
      { property: "og:title", content: "Concept Work — RudolX" },
      { property: "og:description", content: "Original creative concepts for invented brands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const childMatches = useChildMatches();
  if (childMatches.length > 0) {
    return <Outlet />;
  }

  return (
    <>
      <section className="subpage-hero" aria-labelledby="work-title">
        <span className="eyebrow">RudolX independent concepts</span>
        <h1 id="work-title">A good idea<br /><em>in action.</em></h1>
        <p className="subpage-hero-copy">A collection of original directions, stories and campaign worlds made to explore what could be.</p>
        <span className="work-intro-note">All projects<br />are concepts,<br />not client work.</span>
      </section>
      <section className="projects-section section-pad" aria-label="Concept project gallery">
        <div className="project-grid">
          {cases.map((item) => <ProjectCard item={item} key={item.slug} />)}
        </div>
        <p className="project-disclaimer">These projects are original concepts for invented brands. They are not client case studies.</p>
      </section>
      <section className="subpage-banner">
        <h2>Have a real<br />challenge?</h2>
        <div>
          <p>Tell us where you want to go. We’ll bring a few good questions and start from there.</p>
          <Link to="/" hash="contact" className="round-link round-link-light"><span>Start a conversation</span><span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}