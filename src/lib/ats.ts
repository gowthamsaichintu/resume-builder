export interface ResumeSnapshot {
  profile?: {
    name?: string
    email?: string
    phone?: string
    location?: string
    website?: string
  }
  summary?: string
  experience?: Array<{
    role?: string
    company?: string
    bullets?: string[]
  }>
  education?: Array<{ school?: string }>
  skills?: string[]
  achievements?: string[]
  projects?: Array<{ name?: string; description?: string }>
  certifications?: string[]
}

export interface AtsResult {
  score: number
  matchPercent: number
  suggestions: string[]
  strengths: string[]
  keywordMatches: string[]
}

const weakWords = ['very', 'really', 'good', 'nice', 'thing', 'stuff', 'maybe']
const passiveIndicators = ['was', 'were', 'is', 'are', 'been', 'being']
const actionVerbs = ['built', 'led', 'designed', 'developed', 'improved', 'delivered', 'created', 'implemented', 'optimized', 'launched']

export function extractKeywordsFromText(text: string): string[] {
  const normalized = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
  const tokens = normalized.split(/\s+/).filter(Boolean)
  const stopWords = new Set(['and', 'the', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'our', 'have', 'has', 'been', 'were', 'was'])
  return tokens.filter((token) => token.length > 2 && !stopWords.has(token))
}

export function calculateAtsScore(resume: ResumeSnapshot, jobDescription: string): AtsResult {
  const keywordMatches = extractKeywordsFromText(jobDescription).filter((keyword) => {
    const haystack = [
      resume.summary ?? '',
      (resume.experience ?? []).map((entry) => `${entry.role ?? ''} ${entry.company ?? ''} ${entry.bullets?.join(' ') ?? ''}`).join(' '),
      (resume.skills ?? []).join(' '),
      (resume.achievements ?? []).join(' '),
      (resume.projects ?? []).map((project) => `${project.name ?? ''} ${project.description ?? ''}`).join(' '),
    ].join(' ').toLowerCase()
    return haystack.includes(keyword)
  })

  const sectionsPresent = [resume.summary, resume.experience?.length, resume.education?.length, resume.skills?.length, resume.achievements?.length].filter(Boolean).length
  const hasContactInfo = Boolean(resume.profile?.name && resume.profile?.email && resume.profile?.phone)
  const hasQuantifiedResults = (resume.experience ?? []).some((entry) => /\d+%|\d+\s*(x|times|years|months|days|weeks)/i.test(entry.bullets?.join(' ') ?? ''))
  const textLengthScore = (resume.summary?.length ?? 0) + (resume.experience ?? []).reduce((total, entry) => total + (entry.bullets?.join(' ').length ?? 0), 0)
  const lengthScore = textLengthScore > 250 ? 1 : 0.7
  const grammarScore = (resume.summary?.split(/\s+/).length ?? 0) > 8 ? 1 : 0.8

  const baseScore = 45 + sectionsPresent * 8 + (hasContactInfo ? 10 : 0) + (hasQuantifiedResults ? 8 : 0) + (lengthScore === 1 ? 8 : 0) + (grammarScore === 1 ? 6 : 0) + Math.min(keywordMatches.length * 3, 15)
  const score = Math.min(100, Math.round(baseScore))
  const matchPercent = Math.min(100, Math.round((keywordMatches.length / Math.max(1, extractKeywordsFromText(jobDescription).length)) * 100))

  const suggestions = [
    'Keep your contact information visible at the top.',
    'Add quantified outcomes to each role.',
    'Mirror key employer keywords from the role description.',
    'Use stronger action verbs like led, built, optimized, and delivered.',
  ]

  if (!hasContactInfo) suggestions.push('Include full name, email, phone, and LinkedIn.')
  if (!hasQuantifiedResults) suggestions.push('Add numbers to prove impact and improve ATS relevance.')
  if (keywordMatches.length < 4) suggestions.push('Add domain keywords such as React, TypeScript, Node.js, and testing.')

  const strengths = [
    'Clear section hierarchy is present.',
    'Experience and skills sections are populated.',
    hasQuantifiedResults ? 'Quantified results are helping your impact stand out.' : 'Add metrics to strengthen your result statements.',
  ]

  return {
    score,
    matchPercent,
    suggestions,
    strengths,
    keywordMatches,
  }
}

export function analyzeGrammar(text: string) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const weakWordMatches = words.filter((word) => weakWords.includes(word))
  const passiveMatches = words.filter((word) => passiveIndicators.includes(word))
  const repeatedWords = words.filter((word, index) => words.indexOf(word) !== index)
  const actionVerbHits = words.filter((word) => actionVerbs.includes(word)).length
  return {
    weakWordMatches,
    passiveMatches,
    repeatedWords,
    sentenceCount: text.split(/[.!?]+/).filter(Boolean).length,
    actionVerbHits,
  }
}
