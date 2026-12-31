import Image from 'next/image';
import { Device } from '@/components/device';
import { Rich } from '@/components/rich';
import { type Experience, type ExperienceId } from '@/content/types';
import { cn } from '@/lib/utils';

// --panel is the panel colour; --chip is the fill of the main technology labels.
const looks: Record<
  ExperienceId,
  { colours: string; logo?: { src: string; width: number; height: number } }
> = {
  dialogue: {
    colours:
      'text-paper [--chip:var(--color-paper)] [--panel:var(--color-dialogue)]',
    logo: { src: '/work/dialogue-logo.svg', width: 184, height: 36 },
  },
  artmajeur: {
    colours:
      'text-paper [--chip:var(--color-paper)] [--panel:var(--color-artmajeur)]',
    logo: { src: '/work/artmajeur-logo.svg', width: 186, height: 36 },
  },
  'gravity-agency': {
    colours:
      'text-ink [--chip:var(--color-ink)] [--panel:var(--color-gravity)]',
  },
  'bet-trends': {
    colours: 'text-ink [--chip:var(--color-ink)] [--panel:var(--color-bet)]',
  },
};

export function ExperiencePanel({ experience }: { experience: Experience }) {
  const { id, company, shots } = experience;
  const { colours, logo } = looks[id];
  const wide = Boolean(shots);

  const heading = (
    <>
      <div className="flex h-9.5 items-center text-[27px] font-black tracking-[-.02em]">
        {logo ? (
          <Image
            alt={company}
            className="h-9 w-auto"
            height={logo.height}
            src={logo.src}
            width={logo.width}
          />
        ) : (
          company
        )}
      </div>
      <h3 className="mt-5.5 text-[30px] leading-[1.15]" id={`${id}-role`}>
        {experience.role}
        <span className="sr-only">, {company}</span>
      </h3>
      <p className="mt-1.5 text-[17px]">
        {experience.dates}, {experience.place}
      </p>
    </>
  );

  const metric = (
    <p
      className={cn(
        'flex items-center gap-4 desk:gap-5',
        wide ? 'mt-7.5' : 'mt-6'
      )}
    >
      <strong
        className={cn(
          'font-black tracking-[-.04em] whitespace-nowrap',
          wide
            ? 'text-[56px] desk:text-[68px]'
            : 'text-[50px] desk:text-[58px]',
          'leading-none'
        )}
      >
        {experience.metric.value}
      </strong>
      <span className="max-w-[13em] text-[17px] leading-[1.3] font-bold text-balance desk:text-[19px]">
        {experience.metric.label}
      </span>
    </p>
  );

  const lead = (
    <p
      className={cn(
        'text-[19px] leading-[1.55]',
        wide ? 'desk:text-[21px]' : 'mt-6.5'
      )}
    >
      {experience.lead}
    </p>
  );

  const details = (
    <>
      <dl className="mt-6">
        {experience.rows.map((row) => (
          <div
            key={row.term}
            className={cn(
              'grid gap-1 border-t border-current/25 py-4.5',
              wide && 'desk:grid-cols-[150px_minmax(0,1fr)] desk:gap-6'
            )}
          >
            <dt className="font-bold">
              {row.term}
              {row.logo === 'sunlife' && (
                <span className="mt-3.5 mb-2 flex h-11.5 w-fit items-center rounded-[10px] bg-[#fff8de] px-3.25 desk:mb-0">
                  <Image
                    alt="Sunlife"
                    className="h-6.5 w-auto"
                    height={26}
                    src="/work/sunlife-logo.svg"
                    width={108}
                  />
                </span>
              )}
            </dt>
            <dd>
              <Rich text={row.text} />
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-auto flex flex-wrap gap-2 border-t border-current/25 pt-5">
        {experience.technologies.main.map((name) => (
          <li
            key={name}
            className="rounded-full border-[1.5px] border-(--chip) bg-(--chip) px-3.75 py-2.5 text-base leading-none font-bold text-(--panel)"
          >
            {name}
          </li>
        ))}
        {experience.technologies.others.map((name) => (
          <li
            key={name}
            className="rounded-full border-[1.5px] border-current/55 px-3.75 py-2.5 text-base leading-none font-bold"
          >
            {name}
          </li>
        ))}
      </ul>
    </>
  );

  // The id sits outside the moving part, so links to a panel stop at the right place.
  return (
    <article
      aria-labelledby={`${id}-role`}
      className={cn(wide && 'desk:col-span-2')}
      id={id}
    >
      <div
        className={cn(
          'rise h-full rounded-3xl bg-(--panel) px-6 py-7.5 desk:rounded-[28px] desk:p-13',
          colours,
          wide
            ? 'grid gap-8.5 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-15'
            : 'flex flex-col'
        )}
      >
        {wide ? (
          <>
            <div>
              {heading}
              {metric}
              <figure className="mt-8.5">
                <div className="flex gap-4.5 perspective-[1300px] desk:gap-7">
                  {shots?.images.map((shot) => (
                    <Device key={shot.image} {...shot} />
                  ))}
                </div>
                <figcaption className="mt-4.5 text-[15px] leading-normal italic">
                  {shots?.caption}
                </figcaption>
              </figure>
            </div>
            <div>
              {lead}
              {details}
            </div>
          </>
        ) : (
          <>
            {heading}
            {lead}
            {metric}
            {details}
          </>
        )}
      </div>
    </article>
  );
}
