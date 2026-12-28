import { Link } from "@tanstack/react-router";

import { ArtImage } from "@/components/marketing/art-image";
import type { CaseStudy } from "@/lib/content";

export function ProjectCard({ item }: { item: CaseStudy }) {
  const image = item.media[0]?.image ?? "g1";

  return (
    <Link to="/work/$slug" params={{ slug: item.slug }} className="project-card">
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