import { INFO_PAGES, PROFILE, PROJECTS, SITE_URL } from "./siteProfile";

export type MarkdownPage = "home" | "about" | "contact" | "terms";

export const MARKDOWN_PAGES: readonly MarkdownPage[] = [
  "home",
  "about",
  "contact",
  "terms",
];

const projectList = () =>
  PROJECTS.map((p) => `- [${p.name}](${p.url}): ${p.description}`).join("\n");

const pageLinks = (locale: string) =>
  INFO_PAGES.map(
    (p) => `- [${p.label}](${SITE_URL}/${locale}/${p.slug})`
  ).join("\n");

const contactLines = () =>
  [
    `- Email: [${PROFILE.email}](mailto:${PROFILE.email})`,
    `- LinkedIn: ${PROFILE.social.linkedin}`,
    `- GitHub: ${PROFILE.social.github}`,
    `- Book a call: ${PROFILE.social.topmate}`,
    `- Location: ${PROFILE.location.city}, ${PROFILE.location.region}, ${PROFILE.location.countryName}`,
  ].join("\n");

/** Markdown version of a page, for AI agents that send Accept: text/markdown. */
export function renderMarkdown(page: MarkdownPage, locale: string): string {
  switch (page) {
    case "home":
      return `# ${PROFILE.name} — ${PROFILE.role} portfolio

> ${PROFILE.tagline} The site itself is an interactive macOS-style desktop that runs in the browser.

## Projects

${projectList()}

## Pages

${pageLinks(locale)}
- [Resume (PDF)](${PROFILE.resume})

## Contact

${contactLines()}

## More for agents

- [llms.txt](${SITE_URL}/llms.txt)
- [Full context (llms-full.txt)](${SITE_URL}/llms-full.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
    case "about":
      return `# About ${PROFILE.name}

${PROFILE.name} is a ${PROFILE.role} based in ${PROFILE.location.city}, ${PROFILE.location.countryName}, building fast, native-feeling web apps that run in the browser, work offline and keep data on the user's device.

## Projects

${projectList()}

## Skills

${PROFILE.skills.join(", ")}

## Links

- [Resume (PDF)](${PROFILE.resume})
- [GitHub](${PROFILE.social.github})
- [LinkedIn](${PROFILE.social.linkedin})
- [X](${PROFILE.social.x})
- [LeetCode](${PROFILE.social.leetcode})
`;
    case "contact":
      return `# Contact ${PROFILE.name}

Email is the best way to reach me; I usually reply within a couple of days.

${contactLines()}
`;
    case "terms":
      return `# Terms & Privacy — chirag.rocks

- The site is the personal portfolio of ${PROFILE.name}, provided free and "as is".
- Files, settings and notes you create stay in your own browser and are never uploaded.
- Some apps fetch public data (weather, news, stocks, maps) from third parties; location is used only with permission.
- Not affiliated with or endorsed by Apple Inc.
- Content may be indexed by search engines and used by AI assistants to answer questions, but not used to train AI models.
- Questions: [${PROFILE.email}](mailto:${PROFILE.email})
`;
  }
}
