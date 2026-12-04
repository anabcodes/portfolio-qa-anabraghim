import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { links } from '../data/site.js'

export function Brand({ to = '/' }) {
  return (
    <Link to={to} className="brand">
      Ana Braghim<span>.</span>
    </Link>
  )
}

export function SectionHead({ eyebrow, title, size = 'h2', children, style }) {
  return (
    <div className="section-head" style={style}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={size}>{title}</h2>
      {children}
    </div>
  )
}

export function CheckList({ items, small = false }) {
  return (
    <ul className={`clean checklist${small ? ' checklist--sm' : ''}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Icon name="check" strokeWidth={2.4} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  )
}

export function StatusChip({ done }) {
  return done ? (
    <span className="chip chip--done">
      <Icon name="check" size={14} strokeWidth={2.6} />
      Concluído
    </span>
  ) : (
    <span className="chip chip--wip">Em andamento</span>
  )
}

const SEV = [
  { key: 'alta', label: 'Alta', color: 'var(--sev-alta)' },
  { key: 'media', label: 'Média', color: 'var(--sev-media)' },
  { key: 'baixa', label: 'Baixa', color: 'var(--sev-baixa)' },
]

export function SeverityBar({ counts, height = 12 }) {
  const total = SEV.reduce((s, x) => s + counts[x.key], 0)
  return (
    <>
      <div className="sev-bar" style={{ height }} role="img" aria-label={`Alta ${counts.alta}, Média ${counts.media}, Baixa ${counts.baixa}`}>
        {SEV.map((s) => (
          <div key={s.key} style={{ width: `${(counts[s.key] / total) * 100}%`, background: s.color }} />
        ))}
      </div>
      <div className="legend">
        {SEV.map((s) => (
          <span key={s.key}>
            <span className="swatch" style={{ background: s.color }} />
            {s.label} <b>{counts[s.key]}</b>
          </span>
        ))}
      </div>
    </>
  )
}

export function SeverityBadge({ level }) {
  const cls = { Alta: 'alta', Média: 'media', Baixa: 'baixa' }[level]
  return <span className={`badge badge--${cls}`}>{level}</span>
}

export function ProjectHeader({ repoUrl }) {
  return (
    <header className="site-header">
      <nav className="wrap site-nav" style={{ minHeight: 68 }}>
        <Link to="/" className="back-link">
          ← Voltar ao portfólio
        </Link>
        <Brand />
        <a href={repoUrl} className="btn btn--dark" target="_blank" rel="noreferrer">
          <Icon name="github" size={16} />
          Repositório no GitHub
        </a>
      </nav>
    </header>
  )
}

export function ProjectFooter({ label, to, title }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer__inner" style={{ alignItems: 'center', paddingTop: 48, paddingBottom: 48 }}>
        <div className="stack" style={{ gap: 6 }}>
          <span style={{ color: '#94A3B8', fontSize: 14 }}>{label}</span>
          <Link to={to} className="footer__next">
            {title} →
          </Link>
        </div>
        <Link to="/" className="btn btn--hi">
          Voltar ao portfólio
        </Link>
      </div>
    </footer>
  )
}

export function Tabs({ items }) {
  return (
    <div className="wrap tabs">
      {items.map((t, i) => (
        <a key={t.id} href={`#${t.id}`} className={i === 0 ? 'active' : undefined}>
          {t.label}
        </a>
      ))}
    </div>
  )
}

export { links }
