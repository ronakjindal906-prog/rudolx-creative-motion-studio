import { art } from "@/lib/art";

type ArtImageProps = {
  name: string;
  alt?: string;
  className?: string;
  priority?: boolean;
};

export function ArtImage({ name, alt = "", className = "", priority = false }: ArtImageProps) {
  const isPortrait = /^v[1-4]$/.test(name);
  const isSquare = /^[it]\d+$/.test(name);
  const isWide = /^(g9|g10|g11)$/.test(name);
  const width = isPortrait ? 640 : isSquare ? 640 : 960;
  const height = isPortrait ? 1138 : isSquare ? 640 : isWide ? 540 : 720;

  return (
    <img
      alt={alt}
      className={className}
      height={height}
      src={art(name)}
      width={width}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
    />
  );
}