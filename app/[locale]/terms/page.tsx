import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { InfoPage, infoPageMetadata } from "@/components/InfoPage";
import { PROFILE } from "@/lib/siteProfile";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return infoPageMetadata(
    locale,
    "terms",
    "Terms & Privacy",
    `Terms of use and privacy notice for chirag.rocks, the portfolio of ${PROFILE.name}.`
  );
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <InfoPage locale={locale} title="Terms & Privacy">
      <p>
        chirag.rocks is the personal portfolio of {PROFILE.name}. By using it
        you agree to the terms below.
      </p>

      <h2>Use of this site</h2>
      <p>
        The site is provided free and &quot;as is&quot;, without warranties of
        any kind. It is a demonstration project; don&apos;t rely on it to
        store important files.
      </p>
      <p>
        macOS, Apple and related names and artwork are trademarks of Apple
        Inc. This site is not affiliated with or endorsed by Apple. Other
        product names belong to their owners.
      </p>

      <h2>Your data</h2>
      <ul>
        <li>
          Files, settings and notes you create are stored only in your own
          browser (local storage and the Origin Private File System). They are
          never uploaded to a server.
        </li>
        <li>
          Some apps fetch public data (weather, news, stocks, maps) from
          third-party services; your approximate location is used only if you
          allow it.
        </li>
        <li>
          Anonymous, cookie-free analytics may be collected to measure
          performance.
        </li>
      </ul>

      <h2>Content use</h2>
      <p>
        You may link to and quote this site. Search engines and AI assistants
        may index it to answer questions; it may not be used to train AI
        models.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
      </p>
    </InfoPage>
  );
}
