import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { ArtImage } from "@/components/marketing/art-image";
import { cases } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = cases.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.project.name ?? "Concept project";
    const description = loaderData?.project.intro ?? "An original RudolX creative concept.";
    return {
      meta: [
        { title: `${title} — RudolX Concept Work` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} — RudolX` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "robots", content: loaderData ? "index,follow" : "noindex,nofollow" },
      ],
    };
  },
  notFoundComponent: () => (
    <section className="subpage-hero">
      <span className="eyebrow">No project here</span>
      <h1>That idea<br /><em>moved on.</em></h1>
      <Link to="/work" className="round-link"><span>Back to concept work</span><span aria-hidden="true">↗</span></Link>
    </section>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <section className="subpage-hero">
      <span className="eyebrow">Something went wrong</span>
      <h1>Let’s try<br /><em>that again.</em></h1>
      <p className="subpage-hero-copy">{error instanceof Error ? error.message : "This concept page could not be loaded."}</p>
      <Link to="/work" className="round-link"><span>Back to concept work</span><span aria-hidden="true">↗</span></Link>
    </section>
  ),
  component: CasePage,
});

function CasePage() {
  const { project } = Route.useLoaderData();
  const heroImage = project.media[0]?.image ?? "g1";
  return (
    <>
      <section className={`case-hero case-hero-toned ${project.tone}`} aria-labelledby="case-title">
        <div className="case-hero-copy">
          <span className="eyebrow">Independent concept · {project.kind}</span>
          <h1 id="case-title">{project.headline}<span>{project.headlineAccent}</span></h1>
          <p>{project.intro}</p>
          <Link to="/work" className="text-link">All concept work <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="case-hero-art"><ArtImage name={heroImage} alt={`${project.name} concept artwork`} priority /></div>
      </section>
      <section className="case-idea" aria-label="Concept idea">
        <h2>{project.backdrop}</h2>
        <p>{project.idea}</p>
      </section>
      <section className="section-pad" aria-labelledby="case-media-title">
        <span className="eyebrow">{project.sticker}</span>
        <h2 className="section-heading" id="case-media-title">{project.mediaTitle}<br /><em>in pieces.</em></h2>
        <div className="case-media-grid">
          {project.media.map((media) => (
            <article className="case-media-card" key={media.title}>
              <ArtImage name={media.image} alt={`${project.name} — ${media.title}`} />
              <div><h3>{media.title}</h3><p>{media.line}</p></div>
            </article>
          ))}
        </div>
        <div className="case-steps">
          {project.steps.map((step, index) => (
            <article className="case-step" key={step.title}>
              <span>0{index + 1} / 04</span>
              <h3>{step.title}</h3>
              <strong>{step.line}</strong>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="subpage-banner">
        <h2>Make room<br />for your idea.</h2>
        <div><p>This is concept work. Your brief, your audience and your world come first.</p><Link to="/" hash="contact" className="round-link round-link-light"><span>Talk to RudolX</span><span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}