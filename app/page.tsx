import { DownloadResume } from '@/components/download-resume';
import { ExperiencePanel } from '@/components/experience-panel';
import { Portrait } from '@/components/portrait';
import { Rich } from '@/components/rich';
import { Studies } from '@/components/studies';
import { en } from '@/content/en';
import { pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({ ...en.meta, path: '/' }),
  title: { absolute: en.meta.title },
};

export default function Home() {
  const { intro, resume, technologies, outside } = en;

  return (
    <>
      <section className="grid gap-7 pt-8 pb-11 desk:grid-cols-2 desk:grid-rows-[auto_auto] desk:gap-x-14 desk:gap-y-8 desk:pt-14 desk:pb-17">
        <div className="flex items-center gap-5 desk:gap-8 desk:self-end">
          <Portrait alt={intro.portrait} />
          <h1 className="text-[clamp(46px,5.4vw,78px)] leading-none tracking-[-.03em] whitespace-nowrap">
            {intro.greeting[0]} <br />
            {intro.greeting[1]}
          </h1>
        </div>
        <div className="space-y-4 text-[19px] leading-[1.55] text-mute first:*:text-soft desk:row-span-2 desk:self-center desk:text-[21px] [&_b]:text-white">
          {intro.text.map((paragraph) => (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
        <DownloadResume className="self-start justify-self-start" {...resume} />
      </section>

      <section
        aria-labelledby="experience-title"
        className="grid gap-6 desk:grid-cols-2"
        id="experience"
      >
        <h2 className="sr-only" id="experience-title">
          {en.experienceTitle}
        </h2>
        {en.experiences.map((experience) => (
          <ExperiencePanel key={experience.id} experience={experience} />
        ))}
      </section>

      <section className="pt-18 desk:pt-26">
        <h2 className="mb-7.5 text-[34px]">{technologies.title}</h2>
        <div className="grid grid-cols-2 gap-x-5.5 gap-y-8.5 desk:grid-cols-5 desk:gap-x-7">
          {technologies.groups.map((group) => (
            <div key={group.name}>
              <h3 className="mb-4 border-b border-line pb-3.5 text-base font-bold tracking-normal text-mute">
                {group.name}
              </h3>
              <ul className="text-xl leading-normal font-bold tracking-[-.01em] desk:text-[23px]">
                {group.main.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <ul className="mt-1.5 leading-[1.65] text-faint">
                {group.others.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-10 pt-16 pb-18 desk:grid-cols-2 desk:gap-12 desk:pt-22 desk:pb-24">
        <Studies studies={en.studies} />
        <section>
          <h2 className="mb-4.5 text-[26px]">{outside.title}</h2>
          <div className="space-y-3.5 text-mute">
            {outside.text.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
