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
  profession: 'Full-Stack Developer (.NET / Node.js / TypeScript)',
  summary:
    'Full-stack developer with 3 years of commercial web work (WordPress, PHP, React, Node.js) and tested back ends in C# / .NET and Node.js.',
  contacts: [
    { kind: 'email', label: 'dudnvova@gmail.com', href: 'mailto:dudnvova@gmail.com' },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/vovaddk' },
    { kind: 'telegram', label: 'Telegram', href: 'https://t.me/vovaddk' },
  ],
  projects: [
    {
      name: 'Stockroom WMS',
      url: 'https://github.com/vovaddk/stockroom-wms',
      summary: 'WMS API: receiving, FEFO picking, stock ledger, scanner UI.',
      stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'xUnit', 'JS'],
    },
    {
      name: 'WMS Integration Hub',
      url: 'https://github.com/vovaddk/wms-integration-hub',
      summary: 'ERP import: idempotent webhooks, inbox/outbox.',
      stack: ['.NET Worker', 'Dapper', 'T-SQL', 'Polly'],
    },
    {
      name: 'Tabby',
      url: 'https://github.com/vovaddk/tabby',
      summary: 'Expense splitter: auth, exact money math, e2e tests.',
      stack: ['Next.js', 'TypeScript', 'Drizzle', 'Playwright'],
    },
    {
      name: 'Sketchroom',
      url: 'https://github.com/vovaddk/sketchroom',
      summary: 'Real-time whiteboard with offline merge.',
      stack: ['TypeScript', 'Yjs', 'WebSockets', 'SQLite'],
    },
    {
      name: 'Slotting Twin',
      url: 'https://github.com/vovaddk/slotting-twin',
      summary: 'Warehouse slotting and pick-route optimisation.',
      stack: ['C#', '.NET', 'BenchmarkDotNet'],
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
        'Raised Lighthouse scores from ~55 to 85',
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
    'C# / .NET',
    'ASP.NET Core',
    'EF Core',
    'Dapper',
    'MS SQL / T-SQL',
    'REST APIs',
    'xUnit',
    'OOP, SOLID, patterns',
    'JavaScript / TypeScript',
    'React / Next.js',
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
