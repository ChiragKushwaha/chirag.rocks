import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { InfoPage, infoPageMetadata } from "@/components/InfoPage";
import { PROFILE, PROJECTS } from "@/lib/siteProfile";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return infoPageMetadata(
    locale,
    "about",
    "About",
    `${PROFILE.name} is a ${PROFILE.role} based in ${PROFILE.location.city}, ${PROFILE.location.countryName}. Projects, skills and background.`
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <InfoPage locale={locale} title={`About ${PROFILE.name}`}>
      <p>
        I&apos;m {PROFILE.name}, a {PROFILE.role} based in{" "}
        {PROFILE.location.city}, {PROFILE.location.countryName}. I build
        fast, polished web apps that feel native — most of them run entirely
        in the browser, work offline and keep your data on your device.
      </p>
      <p>
        This website is one of them: a working macOS-style desktop with
        windows, a Dock, Launchpad, Spotlight, a terminal, a file system and
        more, built with Next.js and React.
      </p>

      <h2>Projects</h2>
      <ul>
        {PROJECTS.map((p) => (
          <li key={p.url}>
            <a href={p.url}>{p.name}</a> — {p.description}
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      <p>{PROFILE.skills.join(" · ")}</p>

      <h2>Elsewhere</h2>
      <ul>
        <li>
          <a href={PROFILE.resume}>Resume (PDF)</a>
        </li>
        <li>
          <a href={PROFILE.social.github} rel="me">
            GitHub
          </a>
        </li>
        <li>
          <a href={PROFILE.social.linkedin} rel="me">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={PROFILE.social.x} rel="me">
            X (Twitter)
          </a>
        </li>
        <li>
          <a href={PROFILE.social.leetcode} rel="me">
            LeetCode
          </a>
        </li>
      </ul>
    </InfoPage>
  );
}
