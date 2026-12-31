import { type ComponentType } from 'react';

export type TSocialLink = {
  name: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};
