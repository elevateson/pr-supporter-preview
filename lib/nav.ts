export const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "leadership", href: "/leadership" },
  { key: "platform", href: "/platform" },
  { key: "news", href: "/news" },
  { key: "media", href: "/media" },
  { key: "join", href: "/join" },
  { key: "contact", href: "/contact" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];
