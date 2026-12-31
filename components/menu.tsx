'use client';

import { useEffect, useRef, useState } from 'react';
import { type Route } from 'next';
import Link from 'next/link';

type Props = { label: string; links: { href: Route; label: string }[] };

// Small screens only: the header shows the links directly on larger ones.
export function Menu({ label, links }: Props) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <div className="desk:hidden">
      <button
        ref={button}
        aria-controls="menu"
        aria-expanded={open}
        className="-mr-3 min-h-11 cursor-pointer px-3 font-bold"
        type="button"
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      <ul
        className="absolute inset-x-0 top-19 z-10 rounded-2xl bg-paper p-2 text-xl font-bold text-ink shadow-2xl"
        hidden={!open}
        id="menu"
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              className="block rounded-xl px-4 py-3 hover:bg-black/5 focus-visible:-outline-offset-2"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
