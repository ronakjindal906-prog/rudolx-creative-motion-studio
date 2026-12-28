/** Business details shown across the site. PLACEHOLDERS: replace with the real ones. */
export const site = {
  name: "RudolX",
  phone: "9376132005",
  email: "ronakjindal906@gmail.com",
  address: [],
  clockCity: "INDIA",
} as const;

export const socials = [
  { label: "LinkedIn" },
  { label: "Instagram" },
  { label: "YouTube" },
] as const;

export type NavItem = { label: string; to: "/" | "/work" | "/workshops" | "/careers"; hash?: string };

export const menuItems: NavItem[] = [
  { label: "Home", to: "/", hash: "top" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Industries", to: "/", hash: "industries" },
  { label: "Case Studies", to: "/", hash: "projects" },
  { label: "Our Work", to: "/work" },
  { label: "Workshops", to: "/workshops" },
  { label: "Careers", to: "/careers" },
  { label: "Contact Us", to: "/", hash: "contact" },
  { label: "FAQs", to: "/", hash: "faqs" },
];

export const footerItems: NavItem[] = [
  { label: "Home", to: "/", hash: "top" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Case Studies", to: "/", hash: "projects" },
  { label: "Workshops", to: "/workshops" },
  { label: "Careers", to: "/careers" },
  { label: "About", to: "/", hash: "about" },
];
