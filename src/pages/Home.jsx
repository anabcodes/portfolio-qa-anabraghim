import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { SectionHead, CheckList, Tags, StatusChip, SeverityBar } from '../components/ui.jsx'
import { links } from '../data/site.js'
import { logos } from '../data/logos.js'

const navItems = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'competencias', label: 'O que eu faço' },
  { id: 'ferramentas', label: 'Ferramentas' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
]

const competencias = [
  {
    icon: 'target',
    title: 'Entendo o requisito',
    text: 'Participo do refinamento: tiro dúvidas, ajudo a escrever critérios de aceite e a definir quando uma tarefa está pronta para começar e para ser entregue.',
    tags: ['Critérios de aceite', 'DoR e DoD', 'Requisitos'],
  },
  {
    icon: 'clipboard',
    title: 'Planejo os testes',
    text: 'Monto o plano e os casos de teste, começando pelo que tem mais risco para o negócio.',
    tags: ['Plano de teste', 'Casos de teste', 'Caixa preta e branca'],
  },
  {
    icon: 'search',
    title: 'Testo como o cliente',
    text: 'Uso o produto como um cliente usaria para achar falhas antes dele.',
    tags: ['Funcional', 'Exploratório', 'Regressão'],
  },
  {
    icon: 'bug',
    title: 'Reporto bugs com clareza',
    text: 'Registro o passo a passo, as evidências e o impacto, e acompanho até a correção.',
    tags: ['Bug report', 'Severidade', 'Reteste'],
  },
  {
    icon: 'code',
    title: 'Automatizo o repetitivo',
    text: 'Crio testes automáticos para os fluxos mais importantes e testo APIs.',
    tags: ['Cypress', 'API REST', 'Postman'],
  },
  {
    icon: 'gauge',
    title: 'Cuido do que não se vê',
    text: 'Verifico velocidade, acessibilidade, segurança e compatibilidade do produto.',
    tags: ['Requisitos não funcionais', 'Performance', 'Acessibilidade'],
  },
]

// Ferramentas agrupadas por área. "logo" usa os logos oficiais; "icon" é para quem não tem logo disponível.
const ferramentas = [
  {
    area: 'Gestão e investigação',
    itens: [
      { logo: 'jira', name: 'Jira' },
      { logo: 'chrome', name: 'DevTools' },
      { icon: 'database', cor: '#336791', name: 'SQL' },
    ],
  },
  {
    area: 'Automação de testes',
    itens: [
      { logo: 'cypress', name: 'Cypress' },
      { logo: 'selenium', name: 'Selenium' },
      { logo: 'cucumber', name: 'Cucumber' },
      { logo: 'javascript', name: 'JavaScript' },
    ],
  },
  {
    area: 'API, performance e qualidade',
    itens: [
      { logo: 'postman', name: 'Postman' },
      { logo: 'jmeter', name: 'JMeter' },
      { logo: 'lighthouse', name: 'Lighthouse' },
    ],
  },
  {
    area: 'Código, CI e nuvem',
    itens: [
      { logo: 'github', name: 'Git e GitHub' },
      { logo: 'githubactions', name: 'GitHub Actions' },
      { logo: 'docker', name: 'Docker' },
      { icon: 'cloud', cor: '#FF9900', name: 'AWS' },
    ],
  },
]

const experiencias = [
  {
    when: 'out/2026 — atual',
    role: 'Desenvolvimento back-end · Bolsista',
    org: 'AI/R Fellowship',
    logo: { src: 'img/logos/air.svg', alt: 'Logo da AI/R' },
    text: 'Desenvolvo na AWS um agente de IA que simula os pagamentos de um e-commerce. Modelei o banco de dados, fiz o deploy serverless com API Gateway e Lambda, configurei a autenticação com Cognito e integrei ferramentas ao agente via MCP. Escrevo testes unitários, de API e de integração com Jest e Postman.',
    tags: ['AWS', 'Serverless', 'Testes de API', 'Testes de integração', 'Jest', 'Postman', 'MCP'],
  },
  {
    when: 'jan — jun/2026',
    role: 'Analista de Requisitos e Scrum Master · Bolsista',
    org: 'Pantanal.dev — B3 e UFMS',
    logo: { src: 'img/logos/b3.jpg', alt: 'Logo da B3' },
    text: 'Atuei em duas funções ao mesmo tempo. Como analista de requisitos, entrevistei stakeholders, levantei requisitos e detalhei as histórias de usuário do backlog. Como Scrum Master, conduzi as cerimônias ágeis do time.',
    tags: ['Análise de requisitos', 'Scrum Master', 'Histórias de usuário', 'Stakeholders'],
  },
  {
    when: 'jul — dez/2025',
    role: 'Desenvolvimento front-end · Bolsista',
    org: 'AI/R Fellowship',
    logo: { src: 'img/logos/air.svg', alt: 'Logo da AI/R' },
    text: 'Desenvolvi interfaces com React e Next.js e testei o que construía: auditei performance e acessibilidade com o Lighthouse e escrevi testes de componentes com Jest e React Testing Library.',
    tags: ['React', 'Next.js', 'Lighthouse', 'Jest', 'Testing Library', 'Acessibilidade'],
  },
  {
    when: 'fev/2024 — dez/2025',
    role: 'Diretora de Gestão de Pessoas',
    org: 'Mega Júnior — FACOM/UFMS',
    logo: { src: 'img/logos/mega-jr.svg', alt: 'Logo da Mega Jr.' },
    text: 'Liderei processos seletivos, acompanhei o desenvolvimento de cada pessoa do time e organizei as reuniões mensais da empresa.',
    tags: ['Liderança', 'Comunicação', 'Gestão de pessoas'],
  },
]

function Cred({ icon, title, sub, boxClass = 'icon-box--white' }) {
  return (
    <div className="cred">
      <span className={`icon-box ${boxClass}`}>
        <Icon name={icon} size={20} />
      </span>
      <div>
        <div className="cred__title">{title}</div>
        <div className="lbl" style={{ fontSize: 12 }}>
          {sub}
        </div>
      </div>
    </div>
  )
}

function Logo({ nome, size = 24 }) {
  const l = logos[nome]
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={l.cor} aria-hidden="true">
      <path d={l.d} />
    </svg>
  )
}

function ToolChip({ logo, children }) {
  return (
    <span className="chip">
      <Logo nome={logo} size={14} />
      {children}
    </span>
  )
}

function Stat({ value, label }) {
  return (
    <div className="card stat">
      <div className="num">{value}</div>
      <div className="lbl">{label}</div>
    </div>
  )
}

export default function Home() {
  return (
    <div>
      {/* Header */}
      <header className="site-header">
        <nav className="wrap site-nav">
          <a href="#topo" className="brand">
            Ana Braghim<span>.</span>
          </a>
          <div className="nav-links">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
          <a href={links.curriculo} download="Curriculo Ana Braghim QA.pdf" className="btn btn--dark">
            <Icon name="download" size={16} />
            Currículo
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="topo" className="hero">
        <div className="wrap grid hero__grid">
          <div className="stack" style={{ gap: 24 }}>
            <div className="pill">
              <span className="pill__dot" />
              QA · Analista de Testes
            </div>
            <h1>
              Encontro o <span className="hi">bug</span> antes do seu cliente.
            </h1>
            <p className="lead">
              Sou Ana Braghim. Atuo em todo o ciclo de qualidade: do refinamento dos requisitos ao planejamento,
              execução e automação dos testes, até acompanhar cada bug na entrega — sempre de olho no impacto para o
              negócio.
            </p>
            <div className="row" style={{ gap: 12 }}>
              <a href="#projetos" className="btn btn--primary">
                Ver projetos
              </a>
              <a href={links.curriculo} download="Curriculo Ana Braghim QA.pdf" className="btn btn--outline">
                <Icon name="download" />
                Baixar currículo
              </a>
            </div>
            <div className="hero__creds">
              <Cred icon="graduation" title="Sistemas de Informação" sub="UFMS · conclusão em 2027/1" />
              <Cred icon="award" title="AWS Cloud Practitioner" sub="Certificação" />
              <Cred icon="users" title="Scrum Master e requisitos" sub="Pantanal.dev · B3" />
            </div>
          </div>

          <div className="hero__photo-wrap">
            <div className="hero__photo">
              {links.foto ? (
                <img src={links.foto} alt="Foto de Ana Braghim" />
              ) : (
                <>
                  <Icon name="user" size={72} strokeWidth={1.5} />
                  <span style={{ fontWeight: 600, fontSize: 16 }}>[Sua foto]</span>
                </>
              )}
            </div>
            <div className="card hero__badge">
              <span className="icon-box">
                <Icon name="shield" size={20} />
              </span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Disponível para vagas</div>
                <div className="lbl">Remoto ou híbrido</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section id="projetos" className="wrap section stack" style={{ gap: 28 }}>
        <SectionHead eyebrow="Projetos" title="O que eu já entreguei" />

        <article className="card project">
          <div className="grid project__grid">
            <div className="project__main">
              <div className="row" style={{ gap: 8 }}>
                <span className="chip">Teste exploratório</span>
                <span className="chip">Automação</span>
                <StatusChip done />
              </div>
              <h3>Teste exploratório no site da Milky Moo</h3>
              <p className="muted" style={{ lineHeight: 1.6, fontSize: 17 }}>
                Em 1 hora de teste, encontrei 7 bugs no site — entre eles, um mapa de lojas que não funciona e um
                formulário de contato que aceita dados inválidos.
              </p>
              <div className="stack" style={{ gap: 10 }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>O que eu fiz</span>
                <CheckList
                  items={[
                    'Explorei 9 páginas no desktop e no celular, usando o console do DevTools para achar erros',
                    'Documentei cada bug com evidência, impacto para o negócio e prioridade de correção',
                    'Transformei os bugs em 7 casos de teste e automatizei 6 com Cypress',
                  ]}
                />
              </div>
              <div className="row" style={{ gap: 8 }}>
                <span className="lbl" style={{ marginRight: 4 }}>
                  Ferramentas
                </span>
                <ToolChip logo="chrome">DevTools</ToolChip>
                <ToolChip logo="cypress">Cypress</ToolChip>
                <ToolChip logo="githubactions">GitHub Actions</ToolChip>
              </div>
              <div className="row" style={{ gap: 10, marginTop: 4 }}>
                <Link to="/projetos/milky-moo" className="btn btn--primary">
                  Ver projeto completo →
                </Link>
                <a href={links.repoMilkMoo} className="btn btn--outline" target="_blank" rel="noreferrer">
                  <Icon name="github" />
                  GitHub
                </a>
              </div>
            </div>
            <div className="project__side">
              <span style={{ fontWeight: 600, fontSize: 15 }}>Resultado</span>
              <div className="grid g-2 keep-2" style={{ gap: 10 }}>
                <Stat value="7" label="bugs encontrados" />
                <Stat value="6" label="testes automatizados" />
              </div>
              <div className="stack" style={{ gap: 10, paddingTop: 4 }}>
                <span className="lbl">Bugs por gravidade</span>
                <SeverityBar counts={{ alta: 1, media: 3, baixa: 3 }} />
              </div>
            </div>
          </div>
        </article>

        <article className="card project">
          <div className="grid project__grid">
            <div className="project__main">
              <div className="row" style={{ gap: 8 }}>
                <span className="chip">Teste de performance</span>
                <StatusChip done />
              </div>
              <h3>Até onde este portfólio aguenta?</h3>
              <p className="muted" style={{ lineHeight: 1.6, fontSize: 17 }}>
                Usei o JMeter para medir quantos acessos ao mesmo tempo este portfólio aguenta, com que velocidade
                responde e em que ponto falha. Com esses números, dá para saber se a infraestrutura atual dá conta e
                quando vai precisar crescer — antes que o usuário sinta.
              </p>
              <div className="stack" style={{ gap: 10 }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>O que eu fiz</span>
                <CheckList
                  items={[
                    <>
                      <b>Teste de carga:</b> verifiquei se o site suporta o volume de acessos esperado
                    </>,
                    <>
                      <b>Teste de estresse:</b> aumentei os acessos até o site falhar
                    </>,
                    <>
                      <b>Teste de pico:</b> simulei um salto repentino de acessos, como após uma divulgação, para ver se
                      o site aguenta e se recupera
                    </>,
                    <>
                      <b>Análise do gargalo:</b> descobri o que deixa o site lento e provei a correção com um teste antes ×
                      depois
                    </>,
                  ]}
                />
              </div>
              <div className="row" style={{ gap: 8 }}>
                <span className="lbl" style={{ marginRight: 4 }}>
                  Ferramentas
                </span>
                <ToolChip logo="jmeter">JMeter</ToolChip>
                <ToolChip logo="docker">Docker</ToolChip>
                <ToolChip logo="githubactions">GitHub Actions</ToolChip>
              </div>
              <div className="row" style={{ gap: 10, marginTop: 4 }}>
                <Link to="/projetos/jmeter" className="btn btn--primary">
                  Ver projeto completo →
                </Link>
                <a href={links.repoJMeter} className="btn btn--outline" target="_blank" rel="noreferrer">
                  <Icon name="github" />
                  GitHub
                </a>
              </div>
            </div>
            <div className="project__side">
              <span style={{ fontWeight: 600, fontSize: 15 }}>Resultado</span>
              <div className="grid g-2 keep-2" style={{ gap: 10 }}>
                <Stat value="800" label="acessos simultâneos dentro do limite" />
                <Stat value="8 ms" label="tempo de resposta (p95) no uso esperado" />
              </div>
              <Stat value="0%" label="taxa de erro na carga e no pico" />
              <p className="row" style={{ gap: 8, fontSize: 13, lineHeight: 1.5, color: 'var(--ac-deep)', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                <Icon name="info" size={16} style={{ marginTop: 1 }} />
                Carga, estresse e pico rodaram numa cópia local do site, como numa homologação. Produção recebeu só um
                teste de fumaça.
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* Competências */}
      <section id="competencias" className="band">
        <div className="wrap section stack" style={{ gap: 32 }}>
          <SectionHead eyebrow="O que eu faço" title="Qualidade do requisito à entrega" style={{ maxWidth: 680 }} />
          <div className="grid g-3" style={{ gap: 16 }}>
            {competencias.map((c) => (
              <div key={c.title} className="card skill">
                <span className="icon-box icon-box--lg">
                  <Icon name={c.icon} size={22} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Tags items={c.tags} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ferramentas */}
      <section id="ferramentas" className="wrap section stack" style={{ gap: 28 }}>
        <SectionHead eyebrow="Ferramentas" title="Com o que eu trabalho" />
        <div className="grid tools">
          {ferramentas.map((g) => (
            <div key={g.area} className="card tools__group">
              <span className="lbl tools__area">{g.area}</span>
              <ul className="clean tools__list">
                {g.itens.map((f) => (
                  <li key={f.name} className="tool">
                    <span className="tool__logo">
                      {f.logo ? <Logo nome={f.logo} size={f.logo === 'jmeter' ? 38 : 26} /> : <Icon name={f.icon} size={26} style={{ color: f.cor }} />}
                    </span>
                    {f.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experiência */}
      <section id="experiencia" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap section grid g-3" style={{ gap: 40, alignItems: 'start' }}>
          <div className="stack exp__intro" style={{ gap: 20 }}>
            <SectionHead eyebrow="Experiência" title="Minha trajetória" size="h2-sm">
              <p className="muted" style={{ lineHeight: 1.6 }}>
                Venho de engenharia de software. Por isso entendo como o produto é construído — e onde ele costuma
                falhar.
              </p>
            </SectionHead>
          </div>
          <div className="span-2 stack" style={{ gap: 14 }}>
            {experiencias.map((e) => (
              <div key={e.when} className="card job">
                <span className="lbl job__when">{e.when}</span>
                <div className="stack" style={{ gap: 8 }}>
                  <div className="job__head">
                    <span className="job__logo">
                      <img src={`${import.meta.env.BASE_URL}${e.logo.src}`} alt={e.logo.alt} loading="lazy" />
                    </span>
                    <div>
                      <h3>{e.role}</h3>
                      <div className="job__org">{e.org}</div>
                    </div>
                  </div>
                  <p>{e.text}</p>
                  <Tags items={e.tags} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <footer id="contato" className="site-footer">
        <div className="wrap footer__inner">
          <div className="stack" style={{ gap: 14, maxWidth: 560 }}>
            <h2 className="h2">Vamos conversar?</h2>
            <p style={{ color: '#CBD5E1', fontSize: 17, lineHeight: 1.6 }}>
              Disponível para vagas de QA e Analista de Testes.
            </p>
          </div>
          <div className="row" style={{ gap: 12 }}>
            <a href={`mailto:${links.email}`} className="btn btn--hi">
              <Icon name="mail" />
              {links.email}
            </a>
            <a href={links.linkedin} className="btn btn--ghost-dark" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={links.github} className="btn btn--ghost-dark" target="_blank" rel="noreferrer">
              <Icon name="github" />
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
