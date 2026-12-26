import { useCallback, useEffect, useMemo, useState } from 'react'
import { candidatesApi } from './api.js'

const statuses = ['NEW', 'SCREENING', 'INTERVIEW', 'OFFER', 'HIRED', 'REJECTED']
const blank = { fullName: '', email: '', phone: '', currentCompany: '', position: '', location: '', experienceYears: 0, skills: '', status: 'NEW' }
const initials = (name = '') => name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
const colors = ['#e8e9ff', '#ddf4ed', '#fff0df', '#fce5ed', '#dff1f8']
const label = (status) => status?.charAt(0) + status?.slice(1).toLowerCase()

function CandidateModal({ candidate, onClose, onSave, busy }) {
  const [form, setForm] = useState(candidate || blank)
  const [error, setError] = useState('')
  const set = (key) => (event) => setForm(current => ({ ...current, [key]: event.target.value }))
  async function submit(event) {
    event.preventDefault(); setError('')
    try { await onSave({ ...form, experienceYears: Number(form.experienceYears) }) }
    catch (err) { setError(err.message) }
  }
  return <div className="scrim" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-head"><div><span className="eyebrow">Candidate profile</span><h2>{candidate ? 'Edit candidate' : 'Add candidate'}</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close">×</button></div>
      <div className="form-grid">
        <label>Full name *<input autoFocus required maxLength="120" value={form.fullName} onChange={set('fullName')} placeholder="e.g. Aisha Patel" /></label>
        <label>Email *<input required type="email" maxLength="254" value={form.email} onChange={set('email')} placeholder="name@example.com" /></label>
        <label>Position *<input required maxLength="120" value={form.position} onChange={set('position')} placeholder="e.g. Software Engineer" /></label>
        <label>Current company<input maxLength="120" value={form.currentCompany || ''} onChange={set('currentCompany')} placeholder="Company name" /></label>
        <label>Location<input maxLength="120" value={form.location || ''} onChange={set('location')} placeholder="City, country" /></label>
        <label>Experience (years)<input type="number" min="0" max="60" value={form.experienceYears} onChange={set('experienceYears')} /></label>
        <label>Phone<input maxLength="40" value={form.phone || ''} onChange={set('phone')} placeholder="Optional" /></label>
        <label>Status<select value={form.status} onChange={set('status')}>{statuses.map(s => <option key={s} value={s}>{label(s)}</option>)}</select></label>
        <label className="span-two">Skills<input maxLength="500" value={form.skills || ''} onChange={set('skills')} placeholder="Java, Spring Boot, PostgreSQL" /></label>
      </div>
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="modal-actions"><button className="button button-quiet" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={busy}>{busy ? 'Saving…' : candidate ? 'Save changes' : 'Create candidate'}</button></div>
    </form>
  </div>
}

function App() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [location, setLocation] = useState('')
  const [minExperience, setMinExperience] = useState('')
  const [maxExperience, setMaxExperience] = useState('')
  const [page, setPage] = useState(0)
  const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const params = useMemo(() => ({ q: query, status, location, minExperience, maxExperience, page, size: 8, sort: 'created' }), [query, status, location, minExperience, maxExperience, page])

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try { setData(await candidatesApi.list(params)) }
    catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }, [params])
  useEffect(() => { const timer = setTimeout(load, 220); return () => clearTimeout(timer) }, [load])
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 2600); return () => clearTimeout(timer) }, [notice])

  async function save(candidate) {
    setBusy(true)
    try {
      if (modal?.id) await candidatesApi.update(modal.id, candidate)
      else await candidatesApi.create(candidate)
      setModal(null); setNotice(modal?.id ? 'Candidate updated' : 'Candidate added'); await load()
    } finally { setBusy(false) }
  }
  async function remove(candidate) {
    if (!window.confirm(`Delete ${candidate.fullName}? This cannot be undone.`)) return
    try { await candidatesApi.remove(candidate.id); setNotice('Candidate deleted'); await load() }
    catch (err) { setError(err.message) }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#top"><span className="brand-mark">c</span><span>candidate<span className="brand-light">desk</span></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <button className="nav-item active"><span className="nav-icon">▦</span> Candidates <span className="nav-count">{data.totalElements}</span></button>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-icon">✦</span><strong>Talent, in focus.</strong><p>Keep every conversation moving.</p></div><div className="profile"><div className="profile-avatar">JD</div><div><strong>Jordan Davis</strong><small>Recruiting team</small></div><span className="profile-dots">···</span></div></div>
    </aside>
    <main className="main" id="top">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <strong>Candidates</strong></div><div className="top-actions"><button className="icon-button notification" aria-label="Notifications">♧<i /></button><div className="top-avatar">JD</div></div></header>
      <section className="content">
        <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> YOUR TALENT PIPELINE</div><h1>Candidates <span className="title-count">{data.totalElements}</span></h1><p>Find the right people for what comes next.</p></div><button className="button button-primary add-button" onClick={() => setModal({ candidate: null })}><span>＋</span> Add candidate</button></div>
        <div className="summary-row"><div className="summary-card"><div className="summary-icon purple">♧</div><div><span>Total candidates</span><strong>{data.totalElements}</strong></div><span className="summary-trend">↗ pipeline</span></div><div className="summary-card"><div className="summary-icon green">◷</div><div><span>In interviews</span><strong>{data.content.filter(c => c.status === 'INTERVIEW').length}</strong></div><span className="summary-sub">this page</span></div><div className="summary-card"><div className="summary-icon orange">✦</div><div><span>New this page</span><strong>{data.content.filter(c => c.status === 'NEW').length}</strong></div><span className="summary-sub">recent profiles</span></div></div>
        <section className="table-card">
          <div className="table-heading"><div><h2>All candidates</h2><span className="muted">Manage your candidate pipeline</span></div><span className="result-count">{data.totalElements} {data.totalElements === 1 ? 'profile' : 'profiles'}</span></div>
          <div className="toolbar"><label className="search-box"><span>⌕</span><input aria-label="Search candidates" placeholder="Search by name, role or skill…" value={query} onChange={event => { setQuery(event.target.value); setPage(0) }} /><kbd>⌘ K</kbd></label><div className="filter-wrap"><span className="filter-symbol">☷</span><select aria-label="Filter by status" value={status} onChange={event => { setStatus(event.target.value); setPage(0) }}><option value="">All statuses</option>{statuses.map(s => <option key={s} value={s}>{label(s)}</option>)}</select></div><label className="location-filter"><span>⌖</span><input aria-label="Filter by location" value={location} onChange={event => { setLocation(event.target.value); setPage(0) }} placeholder="Location" /></label><label className="experience-filter"><span>Exp.</span><input aria-label="Minimum experience" type="number" min="0" max="60" placeholder="Min" value={minExperience} onChange={event => { setMinExperience(event.target.value); setPage(0) }} /><b>–</b><input aria-label="Maximum experience" type="number" min="0" max="60" placeholder="Max" value={maxExperience} onChange={event => { setMaxExperience(event.target.value); setPage(0) }} /></label><button className="refresh-button" onClick={load} title="Refresh">↻</button></div>
          {error && <div className="error-banner" role="alert"><span>Couldn’t load candidates: {error}</span><button onClick={load}>Try again</button></div>}
          <div className="table-scroll"><table><thead><tr><th><input type="checkbox" aria-label="Select all candidates" /></th><th>Candidate</th><th>Position</th><th>Experience</th><th>Location</th><th>Status</th><th>Added</th><th></th></tr></thead><tbody>
            {loading ? <tr><td colSpan="8" className="table-message">Loading candidates…</td></tr> : data.content.length === 0 ? <tr><td colSpan="8" className="table-message"><div className="empty-icon">⌕</div><strong>{error ? 'The list is unavailable' : 'No candidates found'}</strong><span>{error ? 'Check that the API is running, then try again.' : 'Try adjusting your filters or add someone to your pipeline.'}</span>{!error && <button className="button button-secondary" onClick={() => setModal({ candidate: null })}>＋ Add first candidate</button>}</td></tr> : data.content.map((candidate, index) => <tr key={candidate.id}>
              <td><input type="checkbox" aria-label={`Select ${candidate.fullName}`} /></td><td><div className="candidate-cell"><div className="candidate-avatar" style={{ background: colors[index % colors.length] }}>{initials(candidate.fullName)}</div><div><strong>{candidate.fullName}</strong><span>{candidate.email}</span></div></div></td><td><div className="position-cell"><strong>{candidate.position}</strong><span>{candidate.currentCompany || candidate.skills || '—'}</span></div></td><td>{candidate.experienceYears} {candidate.experienceYears === 1 ? 'year' : 'years'}</td><td><span className="location-cell"><span>⌖</span>{candidate.location || '—'}</span></td><td><span className={`status status-${candidate.status.toLowerCase()}`}><i />{label(candidate.status)}</span></td><td className="date-cell">{new Date(candidate.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</td><td><div className="row-actions"><button onClick={() => setModal({ id: candidate.id, candidate })} aria-label={`Edit ${candidate.fullName}`} title="Edit">✎</button><button onClick={() => remove(candidate)} aria-label={`Delete ${candidate.fullName}`} title="Delete">⌫</button></div></td>
            </tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing {data.totalElements ? page * 8 + 1 : 0}–{Math.min((page + 1) * 8, data.totalElements)} of {data.totalElements} candidates</span><div className="pagination"><button disabled={page <= 0 || loading} onClick={() => setPage(p => p - 1)}>← Previous</button><span>Page {data.totalPages ? page + 1 : 0} of {data.totalPages}</span><button disabled={page + 1 >= data.totalPages || loading} onClick={() => setPage(p => p + 1)}>Next →</button></div></div>
        </section>
        <footer className="footer"><span>CandidateDesk <span>·</span> Talent workspace</span><span>Thoughtful hiring starts here.</span></footer>
      </section>
    </main>
    {modal && <CandidateModal key={modal.id || 'new'} candidate={modal.candidate} onClose={() => setModal(null)} onSave={save} busy={busy} />}
    {notice && <div className="toast" role="status"><span>✓</span>{notice}</div>}
  </div>
}

export default App
