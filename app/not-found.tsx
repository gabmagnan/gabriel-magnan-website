import Link from 'next/link';
import { en } from '@/content/en';

export const metadata = { title: en.notFound.title };

export default function NotFound() {
  return (
    <div className="max-w-200 pt-14 pb-24 desk:pt-24 desk:pb-36">
      <h1 className="text-[clamp(42px,5.4vw,78px)] leading-none tracking-[-.03em] text-balance">
        {en.notFound.title}
      </h1>
      <p className="mt-6 text-[21px] text-mute">{en.notFound.text}</p>
      <Link
        className="mt-8 inline-flex min-h-13.5 items-center rounded-full bg-paper px-7 font-bold text-ink transition-colors hover:bg-white focus-visible:outline-paper"
        href="/"
      >
        {en.notFound.back}
      </Link>
    </div>
  );
}
