/** Business details shown across the site. PLACEHOLDERS: replace with the real ones. */
export const site = {
  name: "RudolX",
  phone: "+91 00000 00000",
  email: "hello@rudolx.example",
  address: ["Your street, Your area,", "Your city - 000000"],
  clockCity: "INDIA",
} as const;

export const socials = [
  { label: "Linkedin", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Youtube", href: "https://www.youtube.com/" },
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
