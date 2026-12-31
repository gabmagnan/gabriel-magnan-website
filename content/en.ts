import { type Content } from './types.ts';

export const en: Content = {
  meta: {
    title: 'Gabriel Magnan, software developer in Montréal',
    description:
      'Software developer in Montréal, currently at Dialogue. Web and mobile apps in React, React Native, TypeScript and Python.',
    about: {
      title: 'About',
      description:
        'Experience, studies and languages of Gabriel Magnan, software developer in Montréal.',
    },
    contact: {
      title: 'Contact',
      description: 'Write to Gabriel Magnan, software developer in Montréal.',
    },
  },
  nav: {
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
  },
  intro: {
    greeting: ["Hi, I'm", 'Gabriel.'],
    portrait: 'Portrait of Gabriel Magnan',
    text: [
      "**Software developer** in Montréal, currently at Dialogue, a virtual healthcare company. Main project so far: bringing Dialogue into **my Sunlife**, the Canadian insurer's app.",
      'Before that, almost three years at ArtMajeur, an online art marketplace in Paris. Started out by co-founding two companies: Bet Trends, a mobile app, and Gravity Agency, a software agency.',
      'Along the way, worked on first versions with no users yet and on apps used by **more than a million people**.',
    ],
  },
  resume: { label: 'Download resume', file: '/gabriel-magnan-resume.pdf' },
  experienceTitle: 'Experience',
  experiences: [
    {
      id: 'dialogue',
      company: 'Dialogue',
      role: 'Software developer',
      dates: 'July 2025 to today',
      place: 'Montréal',
      lead: 'Dialogue is a virtual healthcare company. People use its app to talk to a professional about their physical or mental health.',
      metric: { value: '1M+', label: 'active users a quarter in my Sunlife' },
      rows: [
        {
          term: 'Day to day',
          text: 'Building new features in **React** and **React Native**, for patients and for healthcare professionals.',
        },
        {
          term: 'Dialogue in my Sunlife',
          logo: 'sunlife',
          text: 'my Sunlife is the app Sunlife clients use for their insurance. Our team integrated Dialogue into it, which was a real challenge: our app is in **React Native**, theirs is native, in **Swift** and **Kotlin**.',
        },
        {
          term: 'My part',
          text: 'Worked on the bridge that lets the two apps talk to each other, then on the testing and the release.',
        },
        {
          term: 'Automation',
          text: 'With **CircleCI**, we automated the whole path from our code to a my Sunlife build we can test.',
        },
      ],
      technologies: {
        main: ['React Native', 'TypeScript', 'Swift', 'Kotlin', 'CircleCI'],
        others: ['React', 'MySQL'],
      },
      shots: [
        {
          image: 'dialogue-app',
          alt: 'Mental Health page of the Dialogue app',
          caption: 'The Dialogue app, written in React Native',
        },
        {
          image: 'sunlife-app',
          alt: 'Health Services page of the my Sunlife app',
          caption: 'my Sunlife, the native app we integrated it into',
        },
      ],
    },
    {
      id: 'artmajeur',
      company: 'ArtMajeur',
      role: 'Full-stack developer',
      dates: 'October 2022 to June 2025',
      place: 'Paris',
      lead: 'ArtMajeur is an online marketplace where artists and galleries sell their work.',
      metric: { value: '1M', label: 'unique users a month, at its peak' },
      rows: [
        {
          term: 'Web and mobile',
          text: 'Joined the team **six months before the launch** and developed new features in **React** and **TypeScript**.',
        },
        {
          term: 'Payments and maps',
          text: 'Connected services such as **Stripe** and Google Maps to the backend, in **Python** and **MongoDB**.',
        },
        {
          term: 'Quality',
          text: 'Set up automated tests and **CI/CD** pipelines, which made releases faster and safer.',
        },
        {
          term: 'Search engines',
          text: 'Worked on how the **Next.js** pages rank and load: rendering, images, translations and metadata.',
        },
      ],
      technologies: {
        main: ['React', 'Next.js', 'TypeScript', 'Python'],
        others: ['React Native', 'MongoDB', 'GraphQL', 'Stripe', 'GCP'],
      },
      shots: [
        {
          image: 'artmajeur-artwork',
          alt: 'A painting for sale in the ArtMajeur app',
          caption: 'An artwork page in the ArtMajeur app',
        },
        {
          image: 'artmajeur-selection',
          alt: 'Photographs and paintings selected by a curator in the ArtMajeur app',
          caption: 'A selection made by a curator',
        },
      ],
    },
    {
      id: 'gravity-agency',
      company: 'Gravity Agency',
      role: 'Co-founder and CEO',
      dates: '2022',
      place: 'Paris',
      lead: 'Gravity Agency was a software agency. We designed and built custom web platforms for other companies.',
      metric: { value: 'Millions', label: 'of users at some of our clients' },
      rows: [
        {
          term: 'With clients',
          text: 'Led the first meetings, helped clients clarify what they needed and followed each project until delivery.',
        },
        {
          term: 'In the code',
          text: 'Developed the platforms too, mainly in **React**, **Next.js** and **Node.js**.',
        },
      ],
      technologies: {
        main: ['React', 'Next.js', 'Node.js'],
        others: ['TypeScript', 'Python', 'MongoDB'],
      },
    },
    {
      id: 'bet-trends',
      company: 'Bet Trends',
      role: 'Co-founder and CEO',
      dates: '2019 to 2022',
      place: 'Paris',
      lead: 'Bet Trends was a mobile app that gathered data from several bookmakers in one dashboard.',
      metric: { value: '10k+', label: 'users on iOS and Android' },
      rows: [
        {
          term: 'The app',
          text: 'Designed the app, built it in **Flutter** and launched it on iOS and Android.',
        },
        {
          term: 'The company',
          text: 'A first company, which joined Le Tremplin, a startup incubator in Paris.',
        },
      ],
      technologies: {
        main: ['Flutter', 'Python'],
        others: ['Firebase', 'AWS', 'MongoDB'],
      },
    },
  ],
  technologies: {
    title: 'Technologies',
    groups: [
      {
        name: 'Web',
        main: ['TypeScript', 'React', 'Next.js'],
        others: ['GraphQL', 'SEO'],
      },
      {
        name: 'Mobile',
        main: ['React Native', 'Swift', 'Kotlin'],
        others: ['Flutter'],
      },
      {
        name: 'Backend',
        main: ['Python', 'Node.js', 'MongoDB'],
        others: ['Express', 'MySQL', 'Firebase'],
      },
      {
        name: 'Cloud and delivery',
        main: ['CircleCI', 'GCP', 'AWS'],
        others: ['GitLab CI/CD', 'Docker', 'Vercel'],
      },
      {
        name: 'AI tools',
        main: ['Claude Code'],
        others: ['Custom agents', 'Hooks', 'MCP servers'],
      },
    ],
  },
  studies: {
    title: 'Studies',
    items: [
      {
        degree: "Master's in Electronics and Industrial Computer Science",
        school: 'Polytech Sorbonne',
        dates: '2017 to 2020',
      },
      {
        degree: 'Two-year diploma in Electronics',
        school: 'Université Paris-Saclay',
        dates: '2015 to 2017',
      },
    ],
  },
  outside: {
    title: 'Outside work',
    text: [
      'Guitar, travel, investing and blockchain.',
      'Native French speaker, bilingual in English.',
    ],
  },
  about: {
    title: 'About',
    text: [
      '**Software developer** in Montréal, working on web and mobile apps: the screens people use, the services behind them and the pipelines that deliver them.',
      'Studied electronics and industrial computer science in Paris, and co-founded a first company, Bet Trends, along the way.',
      'Since October 2022, part of product teams: almost three years at ArtMajeur in Paris, and now Dialogue in Montréal.',
    ],
    experienceTitle: 'Experience',
    languagesTitle: 'Languages',
    languages: [
      { name: 'French', level: 'Native' },
      { name: 'English', level: 'Bilingual' },
      { name: 'Spanish', level: 'Intermediate' },
    ],
    interestsTitle: 'Interests',
    interests: 'Guitar, travel, investing, blockchain and entrepreneurship.',
  },
  contact: {
    title: 'Contact',
    text: 'A question, an idea or just a hello: every message is read.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Message sent. Thank you, a reply will follow soon.',
    failed: 'The message could not be sent. Please try again, or use LinkedIn.',
    errors: {
      name: 'Enter your name, with at least 2 characters.',
      email: 'Enter a valid email address, such as name@example.com.',
      message: 'Write a message of 10 to 5,000 characters.',
    },
  },
  footer: { write: 'Write to me here', or: 'or on', after: '.' },
  notFound: {
    title: 'This page does not exist',
    text: 'It may have moved, or the address has a typo.',
    back: 'Back to the home page',
  },
};
