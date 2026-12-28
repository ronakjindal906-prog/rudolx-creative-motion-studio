import { createFileRoute, Link } from "@tanstack/react-router";

import { ArtImage } from "@/components/marketing/art-image";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — RudolX" },
      { name: "description", content: "Meet the RudolX point of view and say hello if you love making thoughtful creative work." },
      { property: "og:title", content: "Careers — RudolX" },
      { property: "og:description", content: "Good people make good work. Get to know RudolX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  const points = [
    { title: "Stay curious.", body: "Ask better questions, collect new references and keep looking beyond the obvious." },
    { title: "Make with care.", body: "Sweat the details, share what you know and leave the work stronger than you found it." },
    { title: "Be a good human.", body: "Generosity, clear words and respect for each other are part of the craft." },
  ];
  return (
    <>
      <section className="case-hero" aria-labelledby="career-title">
        <div className="case-hero-copy">
          <span className="eyebrow">Careers at RudolX</span>
          <h1 id="career-title">Good people.<span>Good work.</span></h1>
          <p>We like working with people who bring curiosity, generous ideas and care for the details. If that sounds like you, tell us a little about yourself.</p>
          <Link to="/" hash="contact" className="round-link"><span>Say hello</span><span aria-hidden="true">↗</span></Link>
        </div>
        <div className="case-hero-art"><ArtImage name="t2" alt="Original RudolX portrait illustration" priority /></div>
      </section>
      <section className="section-pad" aria-labelledby="career-values-title">
        <span className="eyebrow">How we like to work</span>
        <h2 className="section-heading" id="career-values-title">Bring your<br /><em>whole self.</em></h2>
        <div className="career-points">
          {points.map((point, index) => (
            <article className="career-point" key={point.title}>
              <span className="eyebrow">0{index + 1}</span>
              <h2>{point.title}</h2>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="subpage-banner">
        <h2>Your story<br />starts here.</h2>
        <div><p>Use the contact form to introduce yourself and include a portfolio link in your note if you have one.</p><Link to="/" hash="contact" className="round-link round-link-light"><span>Get in touch</span><span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}