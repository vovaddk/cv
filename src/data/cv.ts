// Single source of truth for the CV; components only decide how it is laid out.

export type ContactKind = 'email' | 'github' | 'telegram';

export interface Contact {
  kind: ContactKind;
  label: string;
  href: string;
}

export interface Project {
  name: string;
  url: string;
  summary: string;
  stack: string[];
}

export interface Job {
  title: string;
  company?: string;
  period: string;
  location: string;
  duties: string[];
}

export interface Degree {
  school: string;
  major: string;
  period: string;
  location: string;
}

export interface Cv {
  name: string;
  profession: string;
  summary: string;
  contacts: Contact[];
  projects: Project[];
  experience: Job[];
  education: Degree[];
  techSkills: string[];
  softSkills: string[];
}

export const cv: Cv = {
  name: 'Vova Dudnyk',
  profession: 'WordPress / Full-Stack Developer (PHP, React)',
  summary:
    'WordPress developer with full-stack skills (PHP, React, Node.js), 3 years of commercial experience and 15+ production projects. I work directly with clients and take a project from Figma to launch.',
  contacts: [
    { kind: 'email', label: 'dudnvova@gmail.com', href: 'mailto:dudnvova@gmail.com' },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/vovaddk' },
    { kind: 'telegram', label: 'Telegram', href: 'https://t.me/vovaddk' },
  ],
  projects: [
    {
      name: 'Parcelpoint',
      url: 'https://github.com/vovaddk/parcelpoint',
      summary: 'Nova Poshta delivery for WooCommerce.',
      stack: ['PHP', 'WooCommerce', 'JavaScript'],
    },
    {
      name: 'Leadwire',
      url: 'https://github.com/vovaddk/leadwire',
      summary: 'Lead forms that keep every lead when the CRM is down.',
      stack: ['PHP', 'WordPress', 'Elementor'],
    },
    {
      name: 'Duebook',
      url: 'https://github.com/vovaddk/duebook',
      summary: 'Invoices, payments and customer debt.',
      stack: ['Laravel', 'React', 'PostgreSQL'],
    },
    {
      name: 'trellis-ui',
      url: 'https://github.com/vovaddk/trellis-ui',
      summary: 'Accessible React component library.',
      stack: ['React', 'TypeScript', 'Storybook'],
    },
    {
      name: 'Tabby',
      url: 'https://github.com/vovaddk/tabby',
      summary: 'Splits group expenses, exact to the cent.',
      stack: ['Next.js', 'TypeScript', 'SQLite'],
    },
    {
      name: 'ikadcloset.com',
      url: 'https://ikadcloset.com/',
      summary: 'Production WordPress site built for a client.',
      stack: ['PHP', 'WordPress'],
    },
  ],
  experience: [
    {
      title: 'Middle WordPress Developer',
      company: 'DROAM',
      period: '2026 - Present',
      location: 'Ukraine',
      duties: [
        'Custom themes, plugins and Elementor widgets in OOP PHP',
        'Plugins for external API integrations and form logic',
        'Raised Lighthouse performance from about 55 to 85',
        'News pipeline automated with n8n and the Claude API',
      ],
    },
    {
      title: 'WordPress Developer',
      company: 'Global Partner Soft',
      period: '2023 - 2025',
      location: 'Ukraine',
      duties: [
        'Corporate sites and WooCommerce stores for clients',
        'Rebuilt existing themes from scratch',
        'ACF fields so that clients could edit content themselves',
        'SEO, Lighthouse audits and page-speed work',
      ],
    },
  ],
  education: [
    {
      school: 'Khmelnytskyi National University',
      major: "Information Systems and Technologies: Bachelor's 2024, Master's 2026",
      period: '2021 - 2026',
      location: 'Ukraine',
    },
    {
      school: 'Khmelnytskyi Polytechnic Professional College',
      major: 'Junior Specialist, Information Systems and Technologies',
      period: 'September 2017 - June 2021',
      location: 'Ukraine',
    },
  ],
  techSkills: [
    'PHP (OOP)',
    'WordPress',
    'WooCommerce',
    'Elementor',
    'Gutenberg',
    'ACF',
    'MySQL',
    'REST APIs',
    'JavaScript / TypeScript',
    'React / Next.js',
    'Node.js',
    'HTML / CSS / SCSS',
    'Tailwind CSS',
    'n8n',
    'Laravel',
    'Python',
    'Git',
    'Docker',
  ],
  softSkills: ['Problem solving', 'Self-discipline', 'Responsibility', 'Teamwork'],
};

/** schema.org Person built only from the CV data above. */
export function personJsonLd(data: Cv, pageUrl: string) {
  const byKind = (kind: ContactKind) => data.contacts.find((c) => c.kind === kind)?.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.name,
    jobTitle: data.profession,
    url: pageUrl,
    email: byKind('email'),
    sameAs: [byKind('github'), byKind('telegram')].filter(Boolean),
    alumniOf: [...new Set(data.education.map((d) => d.school))].map((name) => ({
      '@type': 'EducationalOrganization',
      name,
    })),
    knowsAbout: data.techSkills,
    address: { '@type': 'PostalAddress', addressCountry: 'UA' },
  };
}
