import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { INFO_PAGES, SITE_URL } from "@/lib/siteProfile";

// One entry per page and locale, each listing its translations so search
// engines can pick the right language version.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    ...INFO_PAGES.map((p) => ({
      path: `/${p.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
  ];

  return paths.flatMap(({ path, priority, changeFrequency }) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority: locale === routing.defaultLocale ? priority : priority * 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
          ),
          "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
        },
      },
    }))
  );
}
