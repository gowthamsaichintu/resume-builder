export interface ExperienceEntry {
  role: string
  company: string
  startDate: string
  endDate: string
  bullets: string[]
}

export interface EducationEntry {
  school: string
  degree: string
  startDate: string
  endDate: string
}

export interface ProjectEntry {
  name: string
  description: string
  link: string
}

export interface ResumeData {
  id: string
  name: string
  profile: {
    name: string
    title: string
    email: string
    phone: string
    location: string
    website: string
    linkedin: string
  }
  summary: string
  experience: ExperienceEntry[]
  education: EducationEntry[]
  projects: ProjectEntry[]
  skills: string[]
  certifications: string[]
  achievements: string[]
  awards: string[]
  languages: string[]
  volunteer: string[]
  templateId: string
  layout: {
    color: string
    fontFamily: string
    spacing: string
    showPhoto: boolean
  }
  jobDescription: string
}
