import Link from 'next/link';
import { DownloadResume } from '@/components/download-resume';
import { Portrait } from '@/components/portrait';
import { Rich } from '@/components/rich';
import { Studies } from '@/components/studies';
import { en } from '@/content/en';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ ...en.meta.about, path: '/about' });

export default function About() {
  const { about, experiences, intro, resume } = en;

  return (
    <div className="grid gap-12 pt-8 pb-18 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-15 desk:pt-14 desk:pb-24">
      <div className="flex flex-col items-start gap-7">
        <Portrait alt={intro.portrait} />
        <h1 className="text-[clamp(46px,5.4vw,78px)] leading-none tracking-[-.03em]">
          {about.title}
        </h1>
        <DownloadResume {...resume} />
      </div>

      <div className="space-y-14">
        <div className="space-y-4 text-[19px] leading-[1.55] text-mute first:*:text-soft desk:text-[21px] [&_b]:text-white">
          {about.text.map((paragraph) => (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>

        <section>
          <h2 className="mb-4.5 text-[26px]">{about.experienceTitle}</h2>
          <ul>
            {experiences.map((experience) => (
              <li key={experience.id} className="border-t border-line">
                <Link
                  className="group grid gap-x-6 py-4 desk:grid-cols-[11rem_minmax(0,1fr)_auto]"
                  href={`/#${experience.id}`}
                >
                  <strong className="font-bold underline-offset-[5px] group-hover:underline">
                    {experience.company}
                  </strong>
                  <span>{experience.role}</span>
                  <span className="text-mute">{experience.dates}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Studies studies={en.studies} />

        <div className="grid gap-14 desk:grid-cols-2 desk:gap-12">
          <section>
            <h2 className="mb-4.5 text-[26px]">{about.languagesTitle}</h2>
            <ul className="space-y-1.5 text-mute">
              {about.languages.map((language) => (
                <li key={language.name}>
                  <strong className="font-bold text-paper">
                    {language.name}
                  </strong>
                  , {language.level.toLowerCase()}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="mb-4.5 text-[26px]">{about.interestsTitle}</h2>
            <p className="text-mute">{about.interests}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
