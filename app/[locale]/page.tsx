import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import HomeApp from "@/components/HomeApp";
import { INFO_PAGES, PROFILE, PROJECTS } from "@/lib/siteProfile";

/**
 * Server-rendered summary of the portfolio. It is visually hidden (the
 * desktop UI shows the same things), but gives screen readers, search
 * engines and AI agents a real heading, project list and contact links
 * without needing to run the JavaScript desktop.
 */
function HomeSummary({ locale }: { locale: string }) {
  return (
    <div className="sr-only">
      <h1>
        {PROFILE.name} — {PROFILE.role} portfolio
      </h1>
      <p>
        {PROFILE.tagline} This site is an interactive macOS-style desktop that
        runs in your browser.
      </p>
      <nav aria-label="Site pages">
        <ul>
          {INFO_PAGES.map((p) => (
            <li key={p.slug}>
              <a href={`/${locale}/${p.slug}`}>{p.label}</a>
            </li>
          ))}
          <li>
            <a href={PROFILE.resume}>Resume (PDF)</a>
          </li>
          <li>
            <a href={`mailto:${PROFILE.email}`}>Email {PROFILE.name}</a>
          </li>
        </ul>
      </nav>
      <section aria-label="Projects">
        <h2>Projects</h2>
        <ul>
          {PROJECTS.map((p) => (
            <li key={p.url}>
              <a href={p.url}>{p.name}</a> — {p.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <HomeSummary locale={locale} />
      {/* Splash painted straight from the HTML, before any JavaScript runs.
          It matches the first-run "hello" screen and is covered by the app
          once it loads, so the page shows content immediately. */}
      {/* Same optimized image URL as the Setup Assistant background, so
          it's fetched once and the setup screen reuses it. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <Image
          src="/hello-gradient-bg.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          className="object-cover"
        />
      </div>
      <HomeApp />
    </>
  );
}
