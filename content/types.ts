// Text wrapped in **double asterisks** is shown in bold (see components/rich.tsx).
export type ExperienceId =
  'dialogue' | 'artmajeur' | 'gravity-agency' | 'bet-trends';

export type Experience = {
  id: ExperienceId;
  company: string;
  role: string;
  dates: string;
  place: string;
  lead: string;
  metric: { value: string; label: string };
  rows: { term: string; text: string; logo?: 'sunlife' }[];
  technologies: { main: string[]; others: string[] };
  shots?: { images: { image: ShotId; alt: string }[]; caption: string };
};

export type ShotId =
  | 'sunlife-health'
  | 'dialogue-in-sunlife'
  | 'artmajeur-artwork'
  | 'artmajeur-selection';

export type Content = {
  meta: {
    title: string;
    description: string;
    about: { title: string; description: string };
    contact: { title: string; description: string };
  };
  nav: { experience: string; about: string; contact: string; menu: string };
  intro: { greeting: [string, string]; portrait: string; text: string[] };
  resume: { label: string; file: string };
  experienceTitle: string;
  experiences: Experience[];
  technologies: {
    title: string;
    groups: { name: string; main: string[]; others: string[] }[];
  };
  studies: {
    title: string;
    items: { degree: string; school: string; dates: string }[];
  };
  outside: { title: string; text: string[] };
  about: {
    title: string;
    text: string[];
    experienceTitle: string;
    languagesTitle: string;
    languages: { name: string; level: string }[];
    interestsTitle: string;
    interests: string;
  };
  contact: {
    title: string;
    text: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    failed: string;
    errors: { name: string; email: string; message: string };
  };
  footer: { write: string; or: string; after: string };
  notFound: { title: string; text: string; back: string };
};
