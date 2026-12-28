import { createFileRoute } from "@tanstack/react-router";

import { ArtImage } from "@/components/marketing/art-image";
import { WorkshopForm } from "@/components/marketing/forms";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops — RudolX" },
      { name: "description", content: "Share what your team wants to learn and explore a practical RudolX workshop." },
      { property: "og:title", content: "Workshops — RudolX" },
      { property: "og:description", content: "Practical, creative workshops shaped around your team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkshopsPage,
});

function WorkshopsPage() {
  return (
    <>
      <section className="subpage-hero" aria-labelledby="workshop-title">
        <span className="eyebrow">Curious people welcome</span>
        <h1 id="workshop-title">Learn by<br /><em>making.</em></h1>
        <p className="subpage-hero-copy">Good workshops turn ideas into things you can use. Tell us what your team wants to explore and we’ll start a conversation.</p>
        <div className="work-intro-note">Bring a<br />question.<br />Leave with a start.</div>
      </section>
      <section className="section-pad workshop-layout" aria-label="Workshop information and interest form">
        <aside className="workshop-aside">
          <span className="eyebrow">Made for your team</span>
          <h2>Useful, hands-on, and built around a real question.</h2>
          <p>Topics can include brand thinking, content ideas, creative direction or how to make a product page clearer. Share what would help and we’ll shape the next step together.</p>
          <ArtImage name="i10" alt="Original hand-drawn illustration of creative ideas" />
        </aside>
        <div>
          <span className="eyebrow">Workshop interest</span>
          <h2 className="section-heading">Tell us<br /><em>what you need.</em></h2>
          <WorkshopForm />
        </div>
      </section>
      <section className="subpage-banner">
        <h2>One good<br />question first.</h2>
        <p>There are no dates or formats to choose yet. This form helps us understand what would be useful for your group.</p>
      </section>
    </>
  );
}