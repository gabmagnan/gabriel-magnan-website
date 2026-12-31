'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MailIcon, MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import CustomLink from '@/components/CustomLink';
import { LinkedinIcon } from '@/components/linkedin-icon';
import { Button } from '@/components/ui/button';
import { type TSocialLink } from '@/types/socialLink';
import { fadeInUpAnimation } from '@/utils/animations';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { setTheme, theme } = useTheme();

  const socialLinks: TSocialLink[] = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gabriel-magnan/',
      icon: LinkedinIcon,
    },
    {
      name: 'Email',
      href: '/contact',
      icon: MailIcon,
    },
  ];

  return (
    <motion.footer
      className="bg-background/95 supports-[backdrop-filter]:bg-background/60 border-t backdrop-blur"
      initial="hidden"
      variants={fadeInUpAnimation({
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      })}
      viewport={{ once: true }}
      whileInView="visible"
    >
      <div className="container mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="py-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Gabriel Magnan</h3>
              <p className="text-muted-foreground max-w-xs text-sm">
                Software developer specializing in building exceptional digital
                experiences.
              </p>
            </div>

            <nav className="space-y-4">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    href="/"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    href="/resume"
                  >
                    Resume
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    href="/contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-4 md:text-right">
              <h3 className="text-lg font-semibold">Connect</h3>
              <div className="flex gap-4 md:justify-end">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <CustomLink
                      key={link.name}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      href={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Icon className="size-5" />
                      <span className="sr-only">{link.name}</span>
                    </CustomLink>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 border-t pt-8">
            <Button
              className="rounded-full"
              size="icon"
              variant="ghost"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <SunIcon className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <MoonIcon className="absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <p className="text-muted-foreground text-sm">
              © {currentYear} Gabriel Magnan. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
