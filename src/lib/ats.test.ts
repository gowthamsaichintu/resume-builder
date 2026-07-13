import { describe, it, expect } from 'vitest'
import { calculateAtsScore, extractKeywordsFromText } from './ats'

describe('ATS engine', () => {
  it('scores a well-structured resume highly', () => {
    const resume = {
      profile: {
        name: 'Alex Rivera',
        email: 'alex@example.com',
        phone: '555-0100',
        location: 'Austin, TX',
        website: 'alexrivera.dev',
      },
      summary: 'Senior software engineer with React, TypeScript, and Node.js experience.',
      experience: [
        {
          role: 'Senior Frontend Engineer',
          company: 'Northstar Labs',
          startDate: '2022-01',
          endDate: 'Present',
          bullets: ['Led a React 19 migration that improved delivery speed by 35%.', 'Built TypeScript services used by 20 teams.'],
        },
      ],
      skills: ['React', 'TypeScript', 'Node.js', 'Testing'],
      achievements: ['Improved performance by 40%'],
    }

    const result = calculateAtsScore(resume as never, 'React TypeScript Node.js performance testing')

    expect(result.score).toBeGreaterThan(80)
    expect(result.matchPercent).toBeGreaterThan(70)
    expect(result.suggestions.length).toBeGreaterThan(0)
  })

  it('extracts domain-specific keywords from text', () => {
    const keywords = extractKeywordsFromText('Build React and TypeScript APIs with Node.js, CI/CD, and testing')

    expect(keywords).toContain('react')
    expect(keywords).toContain('typescript')
    expect(keywords).toContain('node')
    expect(keywords).toContain('testing')
  })
})
