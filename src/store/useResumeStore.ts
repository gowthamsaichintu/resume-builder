import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ResumeData } from '../types/resume'

const defaultResume = (): ResumeData => ({
  id: crypto.randomUUID(),
  name: 'My Resume',
  profile: {
    name: 'Alex Rivera',
    title: 'Senior Software Engineer',
    email: 'alex@example.com',
    phone: '+1 (555) 010-1234',
    location: 'Austin, TX',
    website: 'alexrivera.dev',
    linkedin: 'linkedin.com/in/alexrivera',
  },
  summary: 'Senior software engineer focused on React, TypeScript, and high-impact product delivery.',
  experience: [
    {
      role: 'Senior Frontend Engineer',
      company: 'Northstar Labs',
      startDate: '2022-01',
      endDate: 'Present',
      bullets: ['Led a React 19 migration that improved delivery speed by 35%.', 'Built TypeScript services used by 20 teams.'],
    },
  ],
  education: [{ school: 'University of Texas', degree: 'B.Sc. Computer Science', startDate: '2014', endDate: '2018' }],
  projects: [{ name: 'ATS Resume Studio', description: 'Built a local-first resume editor for hiring teams.', link: 'https://example.com' }],
  skills: ['React', 'TypeScript', 'Node.js', 'Testing', 'Design Systems'],
  certifications: ['AWS Certified Developer'],
  achievements: ['Improved conversion by 40%'],
  awards: [],
  languages: ['English', 'Spanish'],
  volunteer: [],
  templateId: 'professional',
  layout: {
    color: '#0f172a',
    fontFamily: 'Inter',
    spacing: '1.1',
    showPhoto: false,
  },
  jobDescription: 'Senior frontend engineer with React, TypeScript, Node.js, and testing experience.',
})

interface ResumeStore {
  resumes: ResumeData[]
  activeResumeId: string | null
  setActiveResume: (id: string) => void
  updateResume: (updates: Partial<ResumeData>) => void
  createResume: () => ResumeData
  duplicateResume: (id: string) => void
  deleteResume: (id: string) => void
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumes: [defaultResume()],
      activeResumeId: null,
      setActiveResume: (id) => set({ activeResumeId: id }),
      updateResume: (updates) => {
        const activeId = get().activeResumeId ?? get().resumes[0]?.id
        set((state) => ({
          resumes: state.resumes.map((resume) => (resume.id === activeId ? { ...resume, ...updates } : resume)),
          activeResumeId: activeId,
        }))
      },
      createResume: () => {
        const newResume = defaultResume()
        set((state) => ({ resumes: [newResume, ...state.resumes], activeResumeId: newResume.id }))
        return newResume
      },
      duplicateResume: (id) => {
        const source = get().resumes.find((resume) => resume.id === id)
        if (!source) return
        const duplicate = { ...source, id: crypto.randomUUID(), name: `${source.name} Copy` }
        set((state) => ({ resumes: [duplicate, ...state.resumes], activeResumeId: duplicate.id }))
      },
      deleteResume: (id) => {
        set((state) => {
          const nextResumes = state.resumes.filter((resume) => resume.id !== id)
          return {
            resumes: nextResumes,
            activeResumeId: nextResumes[0]?.id ?? null,
          }
        })
      },
    }),
    { name: 'resume-builder-store' },
  ),
)

export const selectActiveResume = () => {
  const { resumes, activeResumeId } = useResumeStore.getState()
  return resumes.find((resume) => resume.id === (activeResumeId ?? resumes[0]?.id)) ?? resumes[0]
}
