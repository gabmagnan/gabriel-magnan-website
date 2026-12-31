import { type Route } from 'next';
import Link from 'next/link';
import { Menu } from '@/components/menu';
import { type Content } from '@/content/types';

export function Header({ nav }: { nav: Content['nav'] }) {
  const links: { href: Route; label: string }[] = [
    { href: '/#experience', label: nav.experience },
    { href: '/about', label: nav.about },
    { href: '/contact', label: nav.contact },
  ];

  return (
    <header className="relative flex h-21 items-center justify-between text-base font-bold">
      <Link className="whitespace-nowrap" href="/">
        Gabriel Magnan
      </Link>
      <nav>
        <ul className="hidden gap-8 text-mute desk:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                className="transition-colors hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Menu label={nav.menu} links={links} />
      </nav>
    </header>
  );
}
