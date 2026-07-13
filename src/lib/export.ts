import { getTemplate } from './templates'

export function exportResumeJson(resume: Record<string, unknown>): string {
  return JSON.stringify(resume, null, 2)
}

export async function downloadResumePdf(resume: Record<string, unknown>): Promise<void> {
  const html2pdf = (await import('html2pdf.js')).default
  const template = getTemplate((resume.templateId as TemplateId) || 'professional')
  const htmlContent = template.render(resume as never)

  const element = document.createElement('div')
  element.innerHTML = htmlContent

  const opt = {
    margin: 10,
    filename: `${(resume.profile as { name?: string } | undefined)?.name || 'resume'.toLowerCase().replace(/\s+/g, '-')}.pdf`,
    image: { type: 'png' as const, quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
  }

  html2pdf().set(opt).from(element).save()
}

type TemplateId = 'professional' | 'modern' | 'classic' | 'minimal' | 'executive' | 'developer'

export function generateCoverLetter(resume: Record<string, unknown>, roleTitle: string): string {
  const name = (resume.profile as { name?: string } | undefined)?.name ?? 'Your Name'
  const summary = (resume.summary as string | undefined) ?? 'I deliver impact through thoughtful engineering.'
  const skills = ((resume.skills as string[] | undefined) ?? []).slice(0, 4).join(', ')

  return `Dear Hiring Manager,\n\nI am ${name}, a professional focused on ${summary}. I am excited to apply for the ${roleTitle} role and bring a strong foundation in ${skills} to your team.\n\nI would welcome the chance to discuss how I can contribute to your organization with measurable impact and dependable execution.\n\nSincerely,\n${name}`
}

export function exportTextResume(resume: Record<string, unknown>): string {
  const profile = resume.profile as { name?: string; title?: string; email?: string; phone?: string } | undefined
  return [profile?.name, profile?.title, profile?.email, profile?.phone].filter(Boolean).join('\n')
}
