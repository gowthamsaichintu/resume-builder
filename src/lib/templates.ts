import type { ResumeData } from '../types/resume'

export type TemplateId = 'professional' | 'modern' | 'classic' | 'minimal' | 'executive' | 'creative' | 'developer' | 'formal' | 'elegant' | 'academic' | 'compact' | 'corporate'

export interface Template {
  id: TemplateId
  name: string
  description: string
  render: (resume: ResumeData) => string
}

const createTemplate = (id: TemplateId, name: string, description: string, render: (resume: ResumeData) => string): Template => ({
  id,
  name,
  description,
  render,
})

// Professional Template - Clean, modern, ATS-friendly with accent color
export const professionalTemplate = createTemplate(
  'professional',
  'Professional',
  'Clean and modern design optimized for ATS systems',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 850px; margin: 0 auto; color: #2c3e50; line-height: 1.6;">
      <div style="border-left: 5px solid #3498db; padding: 20px 0 20px 20px; margin-bottom: 25px;">
        <h1 style="margin: 0 0 5px; font-size: 32px; color: #1a1a1a; font-weight: 700;">${resume.profile.name}</h1>
        <p style="margin: 0 0 12px; font-size: 16px; color: #3498db; font-weight: 600; letter-spacing: 0.5px;">${resume.profile.title}</p>
        <div style="font-size: 13px; color: #555; display: flex; gap: 20px; flex-wrap: wrap;">
          <span>📧 ${resume.profile.email}</span>
          <span>📱 ${resume.profile.phone}</span>
          <span>📍 ${resume.profile.location}</span>
        </div>
      </div>
      ${resume.summary ? `<div style="margin-bottom: 22px; padding: 15px; background: #ecf0f1; border-radius: 6px; font-size: 14px; line-height: 1.7; color: #2c3e50;">${resume.summary}</div>` : ''}
      ${resume.experience.length > 0 ? `
        <div style="margin-bottom: 22px;">
          <h2 style="font-size: 16px; font-weight: 700; color: #1a1a1a; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 2px solid #3498db;">EXPERIENCE</h2>
          ${resume.experience.map(e => `
            <div style="margin-bottom: 16px;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                <strong style="font-size: 15px; color: #1a1a1a;">${e.role}</strong>
                <span style="font-size: 12px; color: #7f8c8d; background: #ecf0f1; padding: 4px 10px; border-radius: 12px;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 0 0 8px; font-size: 14px; color: #3498db; font-weight: 600;">${e.company}</p>
              <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #2c3e50;">
                ${e.bullets.map(b => `<li style="margin: 5px 0; line-height: 1.5;">✓ ${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.education.length > 0 ? `
        <div style="margin-bottom: 22px;">
          <h2 style="font-size: 16px; font-weight: 700; color: #1a1a1a; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 2px solid #3498db;">EDUCATION</h2>
          ${resume.education.map(e => `
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <strong style="font-size: 14px; color: #1a1a1a;">${e.degree}</strong>
                <span style="font-size: 12px; color: #7f8c8d;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 0; font-size: 13px; color: #555;">${e.school}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.skills.length > 0 ? `
        <div>
          <h2 style="font-size: 16px; font-weight: 700; color: #1a1a1a; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 2px solid #3498db;">SKILLS</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            ${resume.skills.map(s => `<span style="background: #3498db; color: white; padding: 7px 14px; border-radius: 20px; font-size: 13px; font-weight: 500;">${s}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `,
)

// Modern Template - Contemporary design with bold accents
export const modernTemplate = createTemplate(
  'modern',
  'Modern',
  'Contemporary design with bold accents',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 850px; margin: 0 auto; color: #2c3e50;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 35px; margin-bottom: 30px; border-radius: 12px; box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);">
        <h1 style="margin: 0 0 8px; font-size: 36px; font-weight: 700;">${resume.profile.name}</h1>
        <p style="margin: 0 0 15px; font-size: 18px; opacity: 0.95; font-weight: 500;">${resume.profile.title}</p>
        <div style="font-size: 13px; opacity: 0.9; display: flex; gap: 18px; flex-wrap: wrap;">
          <span>✉️ ${resume.profile.email}</span>
          <span>📞 ${resume.profile.phone}</span>
          <span>📍 ${resume.profile.location}</span>
        </div>
      </div>
      ${resume.summary ? `<div style="margin-bottom: 25px; padding: 15px; background: #f8f9fa; border-left: 4px solid #667eea; border-radius: 6px; font-size: 14px; line-height: 1.7; color: #2c3e50; font-weight: 500;">${resume.summary}</div>` : ''}
      ${resume.experience.length > 0 ? `
        <div style="margin-bottom: 25px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #2c3e50; margin: 0 0 18px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 4px; height: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 2px;"></span>
            EXPERIENCE
          </h2>
          ${resume.experience.map(e => `
            <div style="margin-bottom: 18px; padding: 12px; background: #f8f9fa; border-radius: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px;">
                <strong style="font-size: 15px; color: #2c3e50;">${e.role}</strong>
                <span style="font-size: 12px; color: #7f8c8d; background: white; padding: 5px 12px; border-radius: 12px;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 0 0 10px; font-size: 14px; color: #667eea; font-weight: 600;">${e.company}</p>
              <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #2c3e50;">
                ${e.bullets.map(b => `<li style="margin: 5px 0; line-height: 1.5;">→ ${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.skills.length > 0 ? `
        <div>
          <h2 style="font-size: 18px; font-weight: 700; color: #2c3e50; margin: 0 0 18px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 4px; height: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 2px;"></span>
            SKILLS & EXPERTISE
          </h2>
          <div style="display: flex; flex-wrap: wrap; gap: 12px;">
            ${resume.skills.map(s => `<span style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 8px 16px; border-radius: 25px; font-size: 13px; font-weight: 600; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);">${s}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `,
)

// Classic Template - Timeless two-column layout
export const classicTemplate = createTemplate(
  'classic',
  'Classic',
  'Timeless two-column layout',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 850px; margin: 0 auto; color: #333; display: flex; gap: 25px;">
      <div style="flex: 0.9; padding-right: 25px; border-right: 3px solid #8b7355;">
        <h1 style="margin: 0 0 8px; font-size: 32px; font-weight: 700; color: #1a1a1a;">${resume.profile.name}</h1>
        <p style="margin: 0 0 18px; font-size: 13px; color: #8b7355; text-transform: uppercase; letter-spacing: 2px; font-weight: 600;">${resume.profile.title}</p>
        <div style="font-size: 12px; color: #555; line-height: 2; border-bottom: 1px solid #ddd; padding-bottom: 15px; margin-bottom: 15px;">
          <p style="margin: 5px 0; font-weight: 500;">📧 ${resume.profile.email}</p>
          <p style="margin: 5px 0; font-weight: 500;">📱 ${resume.profile.phone}</p>
          <p style="margin: 5px 0; font-weight: 500;">📍 ${resume.profile.location}</p>
        </div>
        ${resume.experience.length > 0 ? `
          <div style="margin-bottom: 18px;">
            <h3 style="font-size: 13px; text-transform: uppercase; border-bottom: 2px solid #8b7355; padding-bottom: 6px; margin: 0 0 12px; font-weight: 700; letter-spacing: 1px;">Experience</h3>
            ${resume.experience.map(e => `
              <div style="margin-bottom: 12px;">
                <strong style="font-size: 13px; color: #1a1a1a;">${e.role}</strong> at <strong style="color: #8b7355;">${e.company}</strong>
                <p style="margin: 3px 0 6px; color: #7f8c8d; font-size: 11px;">${e.startDate} – ${e.endDate}</p>
                ${e.bullets.map(b => `<p style="margin: 4px 0; font-size: 12px; color: #555;">▪ ${b}</p>`).join('')}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
      <div style="flex: 1.1;">
        ${resume.summary ? `<div style="margin-bottom: 18px; font-size: 13px; line-height: 1.7; color: #555; padding-bottom: 15px; border-bottom: 1px solid #ddd;">${resume.summary}</div>` : ''}
        ${resume.education.length > 0 ? `
          <div style="margin-bottom: 18px;">
            <h3 style="font-size: 13px; text-transform: uppercase; border-bottom: 2px solid #8b7355; padding-bottom: 6px; margin: 0 0 12px; font-weight: 700; letter-spacing: 1px;">Education</h3>
            ${resume.education.map(e => `
              <div style="margin-bottom: 10px;">
                <strong style="font-size: 13px; color: #1a1a1a;">${e.degree}</strong>
                <p style="margin: 3px 0; font-size: 12px; color: #8b7355; font-weight: 600;">${e.school}</p>
                <p style="margin: 0; font-size: 11px; color: #7f8c8d;">${e.startDate} – ${e.endDate}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${resume.skills.length > 0 ? `
          <div>
            <h3 style="font-size: 13px; text-transform: uppercase; border-bottom: 2px solid #8b7355; padding-bottom: 6px; margin: 0 0 12px; font-weight: 700; letter-spacing: 1px;">Skills</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${resume.skills.map(s => `<span style="background: #f0e8e0; color: #8b7355; padding: 6px 12px; border-radius: 4px; font-size: 12px; font-weight: 600;">${s}</span>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `,
)

// Minimal Template - Simple and clean
export const minimalTemplate = createTemplate(
  'minimal',
  'Minimal',
  'Simple, clean design with minimal styling',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 750px; margin: 0 auto; color: #1a1a1a; font-size: 12px; line-height: 1.6;">
      <div style="margin-bottom: 18px; padding-bottom: 15px; border-bottom: 2px solid #ddd;">
        <p style="margin: 0; font-size: 24px; font-weight: 700;">${resume.profile.name}</p>
        <p style="margin: 6px 0 10px; font-size: 14px; color: #555; font-weight: 600;">${resume.profile.title}</p>
        <p style="margin: 0; font-size: 11px; color: #666; display: flex; gap: 16px; flex-wrap: wrap;">
          <span>${resume.profile.email}</span>
          <span>${resume.profile.phone}</span>
          <span>${resume.profile.location}</span>
        </p>
      </div>
      ${resume.summary ? `<p style="margin: 0 0 16px; font-size: 12px; line-height: 1.7; color: #333;">${resume.summary}</p>` : ''}
      ${resume.experience.length > 0 ? `
        <div style="margin-bottom: 16px;">
          <p style="margin: 0 0 10px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">EXPERIENCE</p>
          ${resume.experience.map(e => `
            <div style="margin-bottom: 10px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                <strong style="font-size: 12px;">${e.role}</strong>
                <span style="font-size: 11px; color: #7f8c8d;">${e.startDate} to ${e.endDate}</span>
              </div>
              <p style="margin: 0 0 6px; font-size: 11px; color: #555;">${e.company}</p>
              ${e.bullets.map(b => `<p style="margin: 3px 0 3px 12px; font-size: 11px;">▪ ${b}</p>`).join('')}
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.education.length > 0 ? `
        <div style="margin-bottom: 16px;">
          <p style="margin: 0 0 10px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">EDUCATION</p>
          ${resume.education.map(e => `
            <div style="margin-bottom: 8px;">
              <div style="display: flex; justify-content: space-between;">
                <strong style="font-size: 12px;">${e.degree}</strong>
                <span style="font-size: 11px; color: #7f8c8d;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 2px 0; font-size: 11px; color: #555;">${e.school}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.skills.length > 0 ? `
        <div>
          <p style="margin: 0 0 8px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">SKILLS</p>
          <p style="margin: 0; font-size: 12px; color: #333; line-height: 1.7;">${resume.skills.join(' • ')}</p>
        </div>
      ` : ''}
    </div>
  `,
)

// Executive Template - Premium appearance
export const executiveTemplate = createTemplate(
  'executive',
  'Executive',
  'Premium design for senior roles',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 850px; margin: 0 auto; color: #1a1a1a;">
      <div style="display: flex; align-items: flex-end; margin-bottom: 30px; padding-bottom: 25px; border-bottom: 3px double #1a1a1a;">
        <div style="flex: 1;">
          <h1 style="margin: 0; font-size: 40px; font-weight: 700; letter-spacing: 1px;">${resume.profile.name.toUpperCase()}</h1>
          <p style="margin: 12px 0 0; font-size: 18px; letter-spacing: 2px; color: #555; font-weight: 500;">${resume.profile.title}</p>
        </div>
        <div style="text-align: right; font-size: 13px; line-height: 2; color: #555;">
          <p style="margin: 0; font-weight: 500;">${resume.profile.email}</p>
          <p style="margin: 0; font-weight: 500;">${resume.profile.phone}</p>
          <p style="margin: 0; font-weight: 500;">${resume.profile.location}</p>
        </div>
      </div>
      ${resume.summary ? `<div style="margin-bottom: 25px; font-size: 14px; line-height: 1.8; color: #333; padding-bottom: 20px; border-bottom: 1px solid #ddd;">${resume.summary}</div>` : ''}
      ${resume.experience.length > 0 ? `
        <div style="margin-bottom: 25px;">
          <p style="font-size: 16px; font-weight: 700; letter-spacing: 1px; margin: 0 0 18px; color: #1a1a1a; text-transform: uppercase;">Professional Experience</p>
          ${resume.experience.map(e => `
            <div style="margin-bottom: 18px; padding-bottom: 16px; border-bottom: 1px solid #eee;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <strong style="font-size: 14px; color: #1a1a1a;">${e.role}</strong>
                <span style="font-size: 12px; color: #7f8c8d; font-weight: 500;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 0 0 10px; font-size: 13px; color: #555; font-weight: 600; letter-spacing: 0.5px;">${e.company}</p>
              <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #333;">
                ${e.bullets.map(b => `<li style="margin: 5px 0; line-height: 1.6;">▪ ${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.skills.length > 0 ? `
        <div>
          <p style="font-size: 16px; font-weight: 700; letter-spacing: 1px; margin: 0 0 15px; color: #1a1a1a; text-transform: uppercase;">Core Competencies</p>
          <p style="margin: 0; font-size: 13px; line-height: 1.8; color: #333;">${resume.skills.join(' • ')}</p>
        </div>
      ` : ''}
    </div>
  `,
)

// Developer Template - Tech-focused
export const developerTemplate = createTemplate(
  'developer',
  'Developer',
  'Modern tech-focused design',
  (resume) => `
    <div style="font-family: 'Segoe UI', -apple-system, sans-serif; max-width: 850px; margin: 0 auto; background: #f8f9fa; color: #2c3e50; padding: 30px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
      <div style="border-left: 5px solid #2ecc71; padding-left: 20px; margin-bottom: 25px;">
        <h1 style="margin: 0 0 8px; font-size: 32px; color: #1a1a1a; font-weight: 700;">${resume.profile.name}</h1>
        <p style="margin: 0 0 12px; font-size: 16px; color: #2ecc71; font-weight: 600;">${resume.profile.title}</p>
        <div style="font-size: 13px; color: #555; display: flex; gap: 16px; flex-wrap: wrap;">
          <span>📧 ${resume.profile.email}</span>
          <span>📞 ${resume.profile.phone}</span>
          <span>🌍 ${resume.profile.location}</span>
        </div>
      </div>
      ${resume.summary ? `<div style="margin-bottom: 22px; padding: 14px; background: white; border-left: 3px solid #2ecc71; border-radius: 6px; font-size: 13px; line-height: 1.7; color: #2c3e50;">${resume.summary}</div>` : ''}
      ${resume.experience.length > 0 ? `
        <div style="margin-bottom: 22px;">
          <h2 style="font-size: 16px; color: #2ecc71; margin: 0 0 15px; font-weight: 700; border-bottom: 2px solid #2ecc71; padding-bottom: 8px; text-transform: uppercase;">💼 Experience</h2>
          ${resume.experience.map(e => `
            <div style="margin-bottom: 14px; padding: 14px; background: white; border-radius: 8px; border-left: 3px solid #2ecc71;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <strong style="color: #2ecc71; font-size: 14px;">${e.role}</strong>
                <span style="font-size: 12px; color: #7f8c8d; background: #ecf0f1; padding: 4px 10px; border-radius: 12px;">${e.startDate} – ${e.endDate}</span>
              </div>
              <p style="margin: 0 0 8px; font-size: 13px; color: #555; font-weight: 600;">${e.company}</p>
              <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: #2c3e50;">
                ${e.bullets.map(b => `<li style="margin: 4px 0; line-height: 1.5;">→ ${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${resume.skills.length > 0 ? `
        <div style="padding: 14px; background: white; border-radius: 8px; border-left: 3px solid #2ecc71;">
          <h2 style="font-size: 16px; color: #2ecc71; margin: 0 0 14px; font-weight: 700; text-transform: uppercase;">⚙️ Skills</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            ${resume.skills.map(s => `<span style="background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%); color: white; padding: 7px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; box-shadow: 0 3px 10px rgba(46, 204, 113, 0.2);">${s}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `,
)

export const allTemplates = [
  professionalTemplate,
  modernTemplate,
  classicTemplate,
  minimalTemplate,
  executiveTemplate,
  developerTemplate,
]

export function getTemplate(id: TemplateId): Template {
  const template = allTemplates.find((t) => t.id === id)
  return template || professionalTemplate
}
