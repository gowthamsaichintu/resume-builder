import { describe, it, expect } from 'vitest'
import { exportResumeJson } from './export'

// html2pdf.js is browser-only, skip PDF tests in Node environment
describe('Offline export helpers', () => {
  it('exports resume data as JSON string', () => {
    const resume = {
      profile: { name: 'Alex Rivera', title: 'Senior Engineer' },
      summary: 'Builds React products',
      skills: ['React', 'TypeScript'],
    }

    const json = exportResumeJson(resume)
    const parsed = JSON.parse(json)

    expect(parsed.profile.name).toBe('Alex Rivera')
    expect(parsed.skills).toContain('React')
  })
})
