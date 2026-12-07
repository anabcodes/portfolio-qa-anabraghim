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
      <nav className="wrap site-nav site-nav--project" style={{ minHeight: 68 }}>
        <Link to="/" className="back-link" aria-label="Voltar ao portfólio">
          ← Voltar<span className="hide-mobile"> ao portfólio</span>
        </Link>
        <Brand />
        <a href={repoUrl} className="btn btn--dark" target="_blank" rel="noreferrer" aria-label="Repositório no GitHub">
          <Icon name="github" size={16} />
          <span className="hide-mobile">Repositório no </span>GitHub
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

// ---------- Blocos das páginas de projeto ----------

// Número grande com rótulo em linguagem simples (e um detalhe técnico opcional)
export function Kpi({ value, label, detail }) {
  return (
    <div className="kpi card">
      <div className="num kpi__value">{value}</div>
      <div className="kpi__label">{label}</div>
      {detail && <div className="kpi__detail">{detail}</div>}
    </div>
  )
}

// "Em resumo": desafio → o que eu fiz → resultado
export function Resumo({ itens }) {
  return (
    <div className="grid g-3 resumo" style={{ gap: 16 }}>
      {itens.map(([icon, titulo, texto]) => (
        <div key={titulo} className="card stack" style={{ padding: 22, gap: 10 }}>
          <div className="row" style={{ gap: 10 }}>
            <span className="icon-box">
              <Icon name={icon} size={18} />
            </span>
            <b style={{ fontSize: 16 }}>{titulo}</b>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>{texto}</p>
        </div>
      ))}
    </div>
  )
}

// Processo em passos numerados
export function Processo({ passos, lista = false }) {
  return (
    <ol className={`clean steps${lista ? ' steps--lista' : ''}`} style={{ '--n': passos.length }}>
      {passos.map(([titulo, texto], i) => (
        <li key={titulo} className="step">
          <span className="step__n">{i + 1}</span>
          <b className="step__t">{titulo}</b>
          <span className="step__d">{texto}</span>
        </li>
      ))}
    </ol>
  )
}

// Conteúdo técnico recolhido: aparece só para quem quiser se aprofundar
export function Detalhes({ titulo, children }) {
  return (
    <details className="detalhes card">
      <summary>{titulo}</summary>
      <div className="detalhes__corpo">{children}</div>
    </details>
  )
}

// Chamada final para o repositório
export function ChamadaRepo({ titulo, texto, children }) {
  return (
    <div className="card chamada">
      <div className="stack" style={{ gap: 6, maxWidth: 560 }}>
        <b style={{ fontSize: 19 }}>{titulo}</b>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
          {texto}
        </p>
      </div>
      <div className="row" style={{ gap: 10 }}>
        {children}
      </div>
    </div>
  )
}

export { links }
