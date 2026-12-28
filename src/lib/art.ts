const files = import.meta.glob<string>("../assets/*.webp", { eager: true, import: "default" });

/** URL of an artwork file in src/assets, by its name without the extension. */
export function art(name: string): string {
  return files[`../assets/${name}.webp`] ?? "";
}
