import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/marketing/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RudolX — Ideas that move brands" },
      { name: "description", content: "Independent marketing, brand, content and commerce thinking for brands ready to move." },
      { property: "og:title", content: "RudolX — Ideas that move brands" },
      { property: "og:description", content: "Independent marketing, brand, content and commerce thinking for brands ready to move." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});