import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download, Search, Copy, Trash2, Wand2 } from 'lucide-react'
import { calculateAtsScore } from './lib/ats'
import { downloadResumePdf } from './lib/export'
import { allTemplates } from './lib/templates'
import { useResumeStore } from './store/useResumeStore'
import type { ResumeData } from './types/resume'

const templates = [
  { id: 'professional', label: 'Professional' },
  { id: 'modern', label: 'Modern' },
  { id: 'classic', label: 'Classic' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'executive', label: 'Executive' },
  { id: 'developer', label: 'Developer' },
]

function App() {
  const resumes = useResumeStore((state) => state.resumes)
  const activeResumeId = useResumeStore((state) => state.activeResumeId)
  const setActiveResume = useResumeStore((state) => state.setActiveResume)
  const createResume = useResumeStore((state) => state.createResume)
  const duplicateResume = useResumeStore((state) => state.duplicateResume)
  const deleteResume = useResumeStore((state) => state.deleteResume)
  const updateResume = useResumeStore((state) => state.updateResume)

  const activeResume = useMemo(() => {
    const fallback = resumes[0]
    if (!activeResumeId) return fallback
    return resumes.find((resume) => resume.id === activeResumeId) ?? fallback
  }, [activeResumeId, resumes])

  const [search, setSearch] = useState('')

  const ats = useMemo(() => {
    if (!activeResume) return null
    return calculateAtsScore(activeResume as never, activeResume.jobDescription)
  }, [activeResume])

  const filteredResumes = resumes.filter((resume) => resume.name.toLowerCase().includes(search.toLowerCase()))

  const handleFieldChange = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    updateResume({ [key]: value } as Partial<ResumeData>)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-pill">ATS • Local</div>
          <h1>Resume Builder</h1>
          <p>Design polished CVs and score them locally with an ATS-first workflow.</p>
        </div>

        <button className="primary-btn" onClick={() => createResume()}>
          <Plus size={16} /> Create Resume
        </button>

        <div className="search-box">
          <Search size={16} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search resumes" />
        </div>

        <div className="resume-list">
          {filteredResumes.map((resume) => (
            <button key={resume.id} className={`resume-card ${resume.id === activeResume?.id ? 'active' : ''}`} onClick={() => setActiveResume(resume.id)}>
              <div>
                <strong>{resume.name}</strong>
                <p>{resume.profile.title}</p>
              </div>
              <div className="card-actions">
                <Copy size={14} onClick={(event) => { event.stopPropagation(); duplicateResume(resume.id) }} />
                <Trash2 size={14} onClick={(event) => { event.stopPropagation(); deleteResume(resume.id) }} />
              </div>
            </button>
          ))}
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Offline-first experience</p>
            <h2>{activeResume?.name ?? 'Resume Builder'}</h2>
          </div>
          <div className="topbar-actions">
            <button className="ghost-btn"><Wand2 size={16} /> AI Rewrite</button>
            <button className="ghost-btn" onClick={() => activeResume && downloadResumePdf(activeResume as never)}><Download size={16} /> Download PDF</button>
          </div>
        </header>

        <section className="stats-grid">
          <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="stat-card">
            <div className="stat-title">ATS Score</div>
            <div className="stat-value">{ats?.score ?? 0}</div>
            <div className="muted">{ats?.matchPercent ?? 0}% role match</div>
          </motion.article>
          <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="stat-card">
            <div className="stat-title">Template</div>
            <div className="stat-value">{activeResume?.templateId ?? 'professional'}</div>
            <div className="muted">ATS friendly layout</div>
          </motion.article>
          <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
            <div className="stat-title">Keywords</div>
            <div className="stat-value">{ats?.keywordMatches.length ?? 0}</div>
            <div className="muted">Matched to your role</div>
          </motion.article>
        </section>

        <div className="workspace-grid">
          <section className="editor-pane">
            <div className="pane-title-row">
              <h3>Resume Editor</h3>
              <span className="badge">Autosaves locally every second</span>
            </div>

            <div className="field-group">
              <label>Resume Name</label>
              <input value={activeResume?.name ?? ''} onChange={(event) => handleFieldChange('name', event.target.value)} />
            </div>

            <div className="field-group">
              <label>Full Name</label>
              <input value={activeResume?.profile.name ?? ''} onChange={(event) => handleFieldChange('profile', { ...activeResume!.profile, name: event.target.value })} />
            </div>

            <div className="field-group">
              <label>Professional Title</label>
              <input value={activeResume?.profile.title ?? ''} onChange={(event) => handleFieldChange('profile', { ...activeResume!.profile, title: event.target.value })} />
            </div>

            <div className="field-grid">
              <div className="field-group">
                <label>Email</label>
                <input value={activeResume?.profile.email ?? ''} onChange={(event) => handleFieldChange('profile', { ...activeResume!.profile, email: event.target.value })} />
              </div>
              <div className="field-group">
                <label>Phone</label>
                <input value={activeResume?.profile.phone ?? ''} onChange={(event) => handleFieldChange('profile', { ...activeResume!.profile, phone: event.target.value })} />
              </div>
            </div>

            <div className="field-group">
              <label>Summary</label>
              <textarea rows={4} value={activeResume?.summary ?? ''} onChange={(event) => handleFieldChange('summary', event.target.value)} />
            </div>

            <div className="field-group">
              <label>Skills</label>
              <input value={activeResume?.skills.join(', ') ?? ''} onChange={(event) => handleFieldChange('skills', event.target.value.split(',').map((item) => item.trim()).filter(Boolean))} />
            </div>

            <div className="field-group">
              <label>Job Description</label>
              <textarea rows={4} value={activeResume?.jobDescription ?? ''} onChange={(event) => handleFieldChange('jobDescription', event.target.value)} />
            </div>

            <div className="field-group">
              <label>Template</label>
              <select value={activeResume?.templateId ?? 'professional'} onChange={(event) => handleFieldChange('templateId', event.target.value)}>
                {templates.map((template) => <option key={template.id} value={template.id}>{template.label}</option>)}
              </select>
            </div>
          </section>

          <section className="preview-pane">
            <div className="pane-title-row">
              <h3>Live Preview</h3>
              <span className="badge alt">{activeResume?.templateId ?? 'professional'}</span>
            </div>
            <div className="preview-card" dangerouslySetInnerHTML={{ __html: allTemplates.find(t => t.id === (activeResume?.templateId as never) || 'professional')?.render(activeResume as never) ?? '' }} />
            <div className="insights-card">
              <h5>ATS Insights</h5>
              <ul>
                {ats?.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
