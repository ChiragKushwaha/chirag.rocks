import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { InfoPage, infoPageMetadata } from "@/components/InfoPage";
import { PROFILE } from "@/lib/siteProfile";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return infoPageMetadata(
    locale,
    "contact",
    "Contact",
    `Get in touch with ${PROFILE.name} for work, collaborations or questions.`
  );
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <InfoPage locale={locale} title="Contact">
      <p>
        The best way to reach me is email. I usually reply within a couple of
        days.
      </p>
      <address className="not-italic">
        <ul>
          <li>
            Email:{" "}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </li>
          <li>
            LinkedIn: <a href={PROFILE.social.linkedin}>chirag-kushwaha</a>
          </li>
          <li>
            Book a call: <a href={PROFILE.social.topmate}>Topmate</a>
          </li>
          <li>
            Location: {PROFILE.location.city}, {PROFILE.location.region},{" "}
            {PROFILE.location.countryName}
          </li>
        </ul>
      </address>
    </InfoPage>
  );
}
