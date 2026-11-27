import { describe, expect, it } from 'vitest';
import { cv, personJsonLd } from './cv';

describe('cv data', () => {
  it('has every section filled', () => {
    expect(cv.summary.length).toBeGreaterThan(0);
    expect(cv.contacts).toHaveLength(3);
    expect(cv.projects).toHaveLength(6);
    expect(cv.experience).toHaveLength(2);
    expect(cv.education).toHaveLength(2);
    expect(cv.techSkills.length).toBeGreaterThan(0);
    expect(cv.softSkills.length).toBeGreaterThan(0);
  });

  it('uses absolute https links and a summary for projects', () => {
    for (const p of cv.projects) {
      expect(p.url).toMatch(/^https:\/\//);
      expect(p.summary.length).toBeGreaterThan(0);
    }
  });
});

describe('personJsonLd', () => {
  const ld = personJsonLd(cv, 'https://vovaddk.github.io/cv/');

  it('maps identity and contacts', () => {
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Vova Dudnyk');
    expect(ld.jobTitle).toBe(cv.profession);
    expect(ld.email).toBe('mailto:dudnvova@gmail.com');
    expect(ld.sameAs).toEqual(['https://github.com/vovaddk', 'https://t.me/vovaddk']);
  });

  it('lists schools and skills from the data', () => {
    expect(ld.alumniOf.map((a) => a.name)).toEqual([
      'Khmelnytskyi National University',
      'Khmelnytskyi Polytechnic Professional College',
    ]);
    expect(ld.knowsAbout).toEqual(cv.techSkills);
  });
});
