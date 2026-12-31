import Link from 'next/link';
import { type Content } from '@/content/types';
import { LINKEDIN_URL } from '@/lib/site';

export function Footer({ text }: { text: Content['footer'] }) {
  const link = 'font-bold underline decoration-2 underline-offset-[5px]';
  return (
    <footer className="border-t border-line pt-11 pb-16 text-[21px]">
      <Link className={link} href="/contact">
        {text.write}
      </Link>{' '}
      {text.or}{' '}
      <a className={link} href={LINKEDIN_URL} rel="noopener" target="_blank">
        LinkedIn
      </a>
      {text.after}
    </footer>
  );
}
