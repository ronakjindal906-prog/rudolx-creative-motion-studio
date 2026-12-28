import { Link } from "@tanstack/react-router";
import type { FocusEvent, PointerEvent } from "react";

import { ArtImage } from "@/components/marketing/art-image";
import type { CaseStudy } from "@/lib/content";

export function ProjectCard({ item }: { item: CaseStudy }) {
  const image = item.media[0]?.image ?? "g1";

  function tiltCard(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${(y * -7).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
  }

  function resetTilt(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  function resetTiltOnBlur(event: FocusEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      className="project-card"
      onPointerMove={tiltCard}
      onPointerLeave={resetTilt}
      onBlur={resetTiltOnBlur}
    >
      <div className="project-card-image">
        <ArtImage name={image} alt={`${item.name} independent concept artwork`} />
        <span className="project-card-badge">Concept project</span>
      </div>
      <div className="project-card-copy">
        <span className="project-card-kind">{item.kind}</span>
        <h3 className="project-card-title">{item.name}</h3>
        <span className="project-card-arrow" aria-hidden="true">↗</span>
      </div>
    </Link>
  );
}