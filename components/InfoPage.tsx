import type { Metadata } from "next";
import { INFO_PAGES, PROFILE, SITE_URL } from "@/lib/siteProfile";
import { routing } from "@/i18n/routing";

/** Metadata for a simple info page, with a canonical URL of its own. */
export function infoPageMetadata(
  locale: string,
  slug: string,
  title: string,
  description: string
): Metadata {
  return {
    title: `${title} · ${PROFILE.name}`,
    description,
    alternates: {
      canonical: `/${locale}/${slug}`,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}/${l}/${slug}`])
        ),
        "x-default": `${SITE_URL}/en/${slug}`,
      },
    },
    openGraph: {
      title: `${title} · ${PROFILE.name}`,
      description,
      url: `${SITE_URL}/${locale}/${slug}`,
      type: "profile",
    },
  };
}

/**
 * Plain, fast, server-rendered page shell for About / Contact / Terms.
 * The root layout locks body scrolling for the desktop UI, so this shell
 * scrolls itself.
 */
export function InfoPage({
  locale,
  title,
  children,
}: {
  locale: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 overflow-y-auto bg-[#f5f5f7] text-[#1d1d1f] select-text">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
        <nav
          aria-label="Site pages"
          className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
        >
          <a
            href={`/${locale}`}
            className="font-semibold text-[#1d1d1f] hover:underline"
          >
            ← {PROFILE.name}
          </a>
          {INFO_PAGES.map((p) => (
            <a
              key={p.slug}
              href={`/${locale}/${p.slug}`}
              className="text-[#0066cc] hover:underline"
            >
              {p.label}
            </a>
          ))}
        </nav>
        <main id="main-desktop-area">
          <h1 className="mb-6 text-4xl font-semibold tracking-tight">
            {title}
          </h1>
          <div className="space-y-5 text-[17px] leading-relaxed text-[#333] [&_a]:text-[#0066cc] [&_a:hover]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#1d1d1f] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </main>
        <footer className="mt-16 border-t border-black/10 pt-6 text-sm text-[#6e6e73]">
          © {new Date().getFullYear()} {PROFILE.name} ·{" "}
          <a href={`mailto:${PROFILE.email}`} className="hover:underline">
            {PROFILE.email}
          </a>
        </footer>
      </div>
    </div>
  );
}
