export const SITE_NAME = "showcase";
export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yourdomain.com";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "/blogs/all" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  twitter: "#",
  github: "#",
  linkedin: "#",
} as const;
