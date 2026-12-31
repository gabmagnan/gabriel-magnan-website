import { type Content } from '@/content/types';

export function Studies({ studies }: { studies: Content['studies'] }) {
  return (
    <section>
      <h2 className="mb-4.5 text-[26px]">{studies.title}</h2>
      <ul className="space-y-3.5 text-mute">
        {studies.items.map((item) => (
          <li key={item.degree}>
            <strong className="block font-bold text-paper">
              {item.degree}
            </strong>
            {item.school}, {item.dates}
          </li>
        ))}
      </ul>
    </section>
  );
}
