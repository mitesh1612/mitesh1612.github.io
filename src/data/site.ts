export const site = {
  name: "Mitesh Shah",
  title: "Mitesh Shah",
  description:
    "Senior software engineer at Microsoft. I build cloud infrastructure for testing software and running browsers for AI agents.",
  role: "Senior Software Engineer, Microsoft",
  location: "Vadodara, India",
  /** The blog is a separate repo served at /blog/, so link to it in full; a relative link would 404 locally. */
  blogUrl: "https://mitesh1612.github.io/blog/",
  blogFeedUrl: "https://mitesh1612.github.io/blog/rss.xml",
} as const;

export type SocialLink = { label: string; href: string };

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/mitesh1612" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mitesh-shah16/" },
  { label: "X", href: "https://x.com/mitesh_1612" },
  { label: "RSS", href: "https://mitesh1612.github.io/blog/rss.xml" },
];

/** Main navigation, shown as keys at the top of every page. */
export const navItems = [
  { label: "work", href: "/work/", color: "orange" },
  { label: "writing", href: site.blogUrl, color: "white" },
  { label: "games", href: "/games/", color: "blue" },
  { label: "books", href: "/books/", color: "yellow" },
] as const;
