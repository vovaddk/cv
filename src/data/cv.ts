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
  profession: 'Junior Back-End Developer (C#, .NET)',
  summary:
    '3 years of commercial web development, now focused on back-end work in C#, ASP.NET Core and SQL Server, with clean, tested code.',
  contacts: [
    { kind: 'email', label: 'dudnvova@gmail.com', href: 'mailto:dudnvova@gmail.com' },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/vovaddk' },
    { kind: 'telegram', label: 'Telegram', href: 'https://t.me/vovaddk' },
  ],
  projects: [
    {
      name: 'Stockroom WMS',
      url: 'https://github.com/vovaddk/stockroom-wms',
      summary: 'WMS API: receiving, put-away, FEFO picking, stock ledger, scanner UI.',
      stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'xUnit', 'JS'],
    },
    {
      name: 'WMS Integration Hub',
      url: 'https://github.com/vovaddk/wms-integration-hub',
      summary: 'ERP order import: idempotent webhooks, inbox/outbox, T-SQL reports.',
      stack: ['.NET Worker', 'Dapper', 'T-SQL', 'Polly'],
    },
    {
      name: 'Slotting Twin',
      url: 'https://github.com/vovaddk/slotting-twin',
      summary: 'Warehouse digital twin: ABC slotting and pick-route optimisation.',
      stack: ['C#', 'ASP.NET Core', 'BenchmarkDotNet', 'Canvas'],
    },
    {
      name: 'Pulse Monitor',
      url: 'https://github.com/vovaddk/pulse-monitor',
      summary: 'Uptime monitor with incidents, webhooks and a status page.',
      stack: ['Node.js', 'Hono', 'SQLite', 'React'],
    },
    {
      name: 'Tabby',
      url: 'https://github.com/vovaddk/tabby',
      summary: 'Expense splitter with exact money math and debt settlement.',
      stack: ['Next.js', 'TypeScript', 'Drizzle'],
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
      title: 'WordPress / Full-Stack Developer',
      period: 'December 2023 - Present',
      location: 'Ukraine',
      duties: [
        'Delivered 15+ production sites, including WooCommerce stores',
        'Built custom themes and Elementor widgets in OOP PHP',
        'Wrote plugins for external API integrations',
        'Built features for a commercial React / Node.js app',
        'Raised Lighthouse scores from ~55 to 85',
        'Turned Figma designs into responsive layouts; automated workflows with n8n',
      ],
    },
    {
      title: 'System Administrator',
      company: 'Khmelnytsky City Council',
      period: 'August 2020 - December 2020',
      location: 'Ukraine',
      duties: ['Maintained servers and workstations'],
    },
  ],
  education: [
    {
      school: 'Khmelnytskyi National University',
      major: "Computer Engineering: Bachelor's 2024, Master's 2026",
      period: '2021 - 2026',
      location: 'Ukraine',
    },
    {
      school: 'Khmelnytsky Polytechnic College',
      major: 'Computer engineering',
      period: 'September 2017 - June 2021',
      location: 'Ukraine',
    },
  ],
  techSkills: [
    'C# / .NET',
    'ASP.NET Core',
    'EF Core',
    'Dapper',
    'MS SQL / T-SQL',
    'REST APIs',
    'xUnit',
    'OOP, SOLID, patterns',
    'JavaScript / TypeScript',
    'React',
    'Node.js',
    'PHP / WordPress',
    'HTML / CSS',
    'Git',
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
