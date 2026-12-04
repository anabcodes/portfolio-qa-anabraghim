import { Fragment } from 'react'
import Icon from '../components/Icon.jsx'
import { SectionHead, StatusChip, ProjectHeader, ProjectFooter, Tabs } from '../components/ui.jsx'
import { links } from '../data/site.js'

// Números da execução de 04/12/2026 (repositório testes-performance, resultados/resumo.json).
const info = [
  ['Ferramenta', 'JMeter 5.6.3 · Docker'],
  ['Alvo', 'Cópia local do portfólio (nginx, 1 CPU)'],
  ['Hospedagem', 'GitHub Pages'],
  ['Executado em', '04/12/2026'],
]

const LIMITE_P95 = 800

const criterios = [
  ['Tempo de resposta', `p95 < ${LIMITE_P95} ms`, '95% das requisições abaixo do limite.'],
  ['Taxa de erro', '< 1%', 'Respostas 5xx, timeouts e falhas de verificação.'],
  ['Vazão mínima', '35 req/s', 'Sustentada durante o teste de carga.'],
]

const cenarios = [
  {
    nome: 'Carga',
    aria: 'Subida gradual e patamar constante',
    grafico: (
      <>
        <path d="M0 66 L50 22 L200 22 L200 70 L0 70Z" fill="var(--ac-soft)" />
        <path d="M0 66 L50 22 L200 22" fill="none" stroke="var(--ac)" strokeWidth="2.5" />
      </>
    ),
    dados: [
      ['Usuários', '50'],
      ['Ramp-up', '60 s'],
      ['Duração', '5 min'],
    ],
  },
  {
    nome: 'Estresse',
    aria: 'Aumento em degraus até o limite',
    grafico: (
      <path
        d="M0 66 L40 66 L40 52 L80 52 L80 38 L120 38 L120 24 L160 24 L160 8 L200 8"
        fill="none"
        stroke="var(--ac)"
        strokeWidth="2.5"
      />
    ),
    dados: [
      ['Degraus', '100 → 1.500'],
      ['A cada', '2,5 min'],
      ['Até', 'ruptura'],
    ],
  },
  {
    nome: 'Pico',
    aria: 'Base baixa com pico repentino',
    grafico: (
      <path d="M0 58 L80 58 L92 6 L108 6 L120 58 L200 58" fill="none" stroke="var(--ac)" strokeWidth="2.5" />
    ),
    dados: [
      ['Base', '50'],
      ['Pico', '550 em 10 s'],
      ['Duração', '5 min'],
    ],
  },
]

// [cenário, usuários, média, p95, vazão, erros, status, rótulo]
const resultados = [
  ['Carga', '50', '2 ms', '8 ms', '38,6 req/s', '0%', 'ok', 'Atendeu'],
  ['Estresse · capacidade', '800', '40 ms', '278 ms', '602,6 req/s', '0%', 'ok', 'Atendeu'],
  ['Estresse · degradação', '1.000', '526 ms', '1.699 ms', '550,3 req/s', '0%', 'fail', 'Não atendeu'],
  ['Estresse · ruptura', '1.500', '1.560 ms', '5.799 ms', '524,2 req/s', '1,3%', 'fail', 'Não atendeu'],
  ['Pico', '550', '2 ms', '7 ms', '358,4 req/s', '0%', 'ok', 'Atendeu'],
]

// p95 por degrau do estresse: antes (gzip a cada requisição) e depois (arquivos pré-comprimidos)
const estresse = [
  { u: 100, p95: 8 },
  { u: 200, p95: 8 },
  { u: 400, p95: 8 },
  { u: 600, p95: 7 },
  { u: 800, p95: 278 },
  { u: 1000, p95: 1699 },
  { u: 1200, p95: 2301 },
  { u: 1500, p95: 5799 },
]
const experimento = [
  { u: 800, p95: 2 },
  { u: 1000, p95: 2 },
  { u: 1200, p95: 2 },
  { u: 1500, p95: 2 },
]
const DEGRADACAO = 1000

const analise = [
  [
    'Conclusão',
    'Suporta o uso esperado com muita folga: p95 de 8 ms com 50 usuários simultâneos. Aguenta até 800 usuários dentro do critério e degrada a partir de 1.000, quando a CPU chega a 100% e a vazão trava em cerca de 550 req/s. O pico de 550 usuários passou sem erros e o site se recuperou na hora.',
  ],
  [
    'Gargalo encontrado',
    'O servidor comprimia o arquivo JavaScript com gzip a cada requisição, e isso consumia a CPU. Para provar, repeti o estresse com os arquivos já comprimidos: com 1.500 usuários, o p95 caiu de 5,8 s para 2 ms e a CPU de 97% para 27%.',
  ],
  [
    'Recomendações',
    'Comprimir os arquivos no build. Corrigir as páginas de projeto, que respondem HTTP 404 no GitHub Pages e atrapalham buscadores e previews de link. Converter as capturas em PNG, que são 92% do peso de uma visita, para WebP.',
  ],
]

const terminal = `git clone ${links.repoJMeter}
cd testes-performance

# sobe o alvo e roda o JMeter em Docker
scripts/rodar.sh carga

# por baixo, o comando do JMeter:
jmeter -n -t jmeter/plano.jmx \\
  -l resultados.jtl \\
  -e -o relatorio \\
  -Jusuarios=50 -Jrampup=60 -Jduracao=300`

// Gráfico p95 × usuários: escala fixa nos dados medidos
const G = { x0: 80, x1: 960, y0: 220, y1: 24, maxU: 1500, maxP: 6400 }
const gx = (u) => G.x0 + (u / G.maxU) * (G.x1 - G.x0)
const gy = (p) => G.y0 - (p / G.maxP) * (G.y0 - G.y1)
const pontos = (lista) => lista.map((p) => `${gx(p.u)},${gy(p.p95)}`).join(' ')
const fmt = (n) => n.toLocaleString('pt-BR')

function GraficoEstresse() {
  return (
    <svg
      viewBox="0 0 1000 260"
      style={{ width: '100%', minWidth: 560, height: 260 }}
      role="img"
      aria-label={`p95 por degrau de usuários. Compressão a cada requisição: ${estresse
        .map((p) => `${fmt(p.u)} usuários ${fmt(p.p95)} ms`)
        .join(', ')}. Com arquivos pré-comprimidos: 2 ms de 800 a 1.500 usuários.`}
      fontFamily="Inter, sans-serif"
    >
      {[0, 2000, 4000, 6000].map((v) => (
        <g key={v}>
          <line x1={G.x0} y1={gy(v)} x2={G.x1} y2={gy(v)} stroke="#E2E8F0" />
          <text x={G.x0 - 10} y={gy(v) + 4} textAnchor="end" fontSize="12" fill="#475569">
            {fmt(v)} ms
          </text>
        </g>
      ))}
      {estresse.map((p) => (
        <text key={p.u} x={gx(p.u)} y={245} textAnchor="middle" fontSize="12" fill="#475569">
          {fmt(p.u)}
        </text>
      ))}
      <text x={G.x1} y={259} textAnchor="end" fontSize="12" fill="#475569">
        usuários →
      </text>

      <line x1={G.x0} y1={gy(LIMITE_P95)} x2={G.x1} y2={gy(LIMITE_P95)} stroke="#C2410C" strokeDasharray="6 6" />
      <text x={G.x0 + 8} y={gy(LIMITE_P95) - 8} fontSize="13" fill="#9A3412">
        limite p95 · {LIMITE_P95} ms
      </text>

      <line x1={gx(DEGRADACAO)} y1={G.y1} x2={gx(DEGRADACAO)} y2={G.y0} stroke="#94A3B8" strokeDasharray="3 5" />
      <text x={gx(DEGRADACAO) - 8} y={G.y1 + 12} textAnchor="end" fontSize="13" fill="#334155">
        ponto de degradação · {fmt(DEGRADACAO)} usuários
      </text>

      <polyline points={pontos(estresse)} fill="none" stroke="var(--ac)" strokeWidth="2.5" strokeLinejoin="round" />
      {estresse.map((p) => (
        <circle key={p.u} cx={gx(p.u)} cy={gy(p.p95)} r="5" fill="var(--ac)" stroke="#fff" strokeWidth="2">
          <title>{`${fmt(p.u)} usuários: p95 ${fmt(p.p95)} ms`}</title>
        </circle>
      ))}
      <text x={gx(1500) - 10} y={gy(5799) + 4} textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A">
        5.799 ms
      </text>

      <polyline points={pontos(experimento)} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" />
      {experimento.map((p) => (
        <rect key={p.u} x={gx(p.u) - 5} y={gy(p.p95) - 5} width="10" height="10" rx="2" fill="#2563EB" stroke="#fff" strokeWidth="2">
          <title>{`${fmt(p.u)} usuários com arquivos pré-comprimidos: p95 ${p.p95} ms`}</title>
        </rect>
      ))}
      <text x={gx(1500) - 10} y={gy(2) - 12} textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A">
        2 ms pré-comprimido
      </text>
    </svg>
  )
}

export default function ProjetoJMeter() {
  return (
    <div>
      <ProjectHeader repoUrl={links.repoJMeter} />

      {/* Hero */}
      <section className="p-hero" style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap stack" style={{ paddingTop: 64, paddingBottom: 48, gap: 20 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip">Performance</span>
            <span className="chip">Apache JMeter</span>
            <StatusChip done />
          </div>
          <h1 style={{ maxWidth: 860 }}>
            Carga, estresse e pico <span className="hi">neste portfólio</span>
          </h1>
          <p className="lead" style={{ maxWidth: 760 }}>
            Simulei muitos acessos ao mesmo tempo com o JMeter para medir a velocidade do site, descobrir o seu limite e
            entender o que o deixa lento.
          </p>
          <div className="note note--accent" style={{ maxWidth: 860 }}>
            <Icon name="info" size={20} />
            <span>
              O portfólio fica no GitHub Pages. Estressar esse endereço mediria a infraestrutura do GitHub, não o site.
              Por isso montei uma <b>homologação local</b>: o mesmo build que está no ar, num servidor nginx com 1 CPU,
              configurado para se comportar como o Pages. Produção recebeu só um teste de fumaça, com 1 usuário.
            </span>
          </div>
          <div className="grid g-4 keep-2" style={{ gap: 16, marginTop: 4 }}>
            {info.map(([k, v]) => (
              <div key={k} className="card" style={{ padding: 16 }}>
                <div className="lbl" style={{ fontSize: 12 }}>
                  {k}
                </div>
                <div style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <Tabs
          items={[
            { id: 'criterios', label: 'Critérios' },
            { id: 'plano', label: 'Plano de teste' },
            { id: 'resultados', label: 'Resultados' },
            { id: 'analise', label: 'Análise' },
            { id: 'reproduzir', label: 'Como reproduzir' },
          ]}
        />
      </section>

      {/* 01 Critérios */}
      <section id="criterios" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="01 · Objetivo e critérios de aceite" title="O que é “passar” neste teste" size="h2-sm" />
        <div className="grid g-3" style={{ gap: 16 }}>
          {criterios.map(([k, v, d]) => (
            <div key={k} className="card stack" style={{ padding: 22, gap: 6 }}>
              <div className="lbl" style={{ fontSize: 12 }}>
                {k}
              </div>
              <div className="num" style={{ fontSize: 28 }}>
                {v}
              </div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 Plano */}
      <section id="plano" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <SectionHead eyebrow="02 · Plano de teste" title="Três cenários, um objetivo cada" size="h2-sm" />
            <a href={`${import.meta.env.BASE_URL}plano.jmx`} download="plano.jmx" className="btn btn--outline">
              <Icon name="download" />
              Baixar plano (.jmx)
            </a>
          </div>
          <div className="grid g-3" style={{ gap: 16 }}>
            {cenarios.map((c) => (
              <div key={c.nome} className="card stack" style={{ padding: 22, gap: 12 }}>
                <div style={{ fontWeight: 600, fontSize: 17 }}>{c.nome}</div>
                <svg viewBox="0 0 200 70" style={{ width: '100%', height: 64 }} role="img" aria-label={c.aria}>
                  {c.grafico}
                </svg>
                <div className="grid g-2 keep-2" style={{ gap: 8, fontSize: 14 }}>
                  {c.dados.map(([k, v]) => (
                    <Fragment key={k}>
                      <span className="lbl" style={{ fontSize: 12 }}>
                        {k}
                      </span>
                      <b>{v}</b>
                    </Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
            Cada usuário virtual faz uma visita: página inicial, JavaScript e CSS, página de projeto com duas imagens e
            outra página de projeto. Entre as páginas há uma pausa de 2 a 4 s para simular leitura. Os endereços do JS e
            do CSS mudam a cada deploy, então o plano os extrai do HTML em vez de deixá-los fixos.
          </p>
        </div>
      </section>

      {/* 03 Resultados */}
      <section id="resultados" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="03 · Resultados" title="Como o site se comportou" size="h2-sm" />
        <div className="card table-box">
          <table className="table" style={{ minWidth: 820 }}>
            <thead>
              <tr>
                <th>Cenário</th>
                <th>Usuários</th>
                <th>Média</th>
                <th>p95</th>
                <th>Vazão</th>
                <th>Erros</th>
                <th>Critério</th>
              </tr>
            </thead>
            <tbody>
              {resultados.map(([nome, usuarios, media, p95, vazao, erros, status, label]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{usuarios}</td>
                  <td>{media}</td>
                  <td>{p95}</td>
                  <td>{vazao}</td>
                  <td>{erros}</td>
                  <td>
                    <span className={`badge badge--${status}`}>{label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card stack" style={{ padding: 24, gap: 14 }}>
          <div className="row" style={{ justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontWeight: 600 }}>Tempo de resposta (p95) × usuários simultâneos</span>
            <div className="row" style={{ gap: 16, fontSize: 13, color: 'var(--muted)' }}>
              <span className="row" style={{ gap: 6 }}>
                <svg width="10" height="10" aria-hidden="true">
                  <circle cx="5" cy="5" r="5" fill="var(--ac)" />
                </svg>
                compressão a cada requisição
              </span>
              <span className="row" style={{ gap: 6 }}>
                <svg width="10" height="10" aria-hidden="true">
                  <rect width="10" height="10" rx="2" fill="#2563EB" />
                </svg>
                arquivos pré-comprimidos
              </span>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <GraficoEstresse />
          </div>
        </div>
      </section>

      {/* 04 Análise */}
      <section id="analise" className="band">
        <div className="wrap section-md grid g-3" style={{ gap: 20 }}>
          <SectionHead eyebrow="04 · Análise" title="O que os números dizem" size="h2-sm" style={{ gridColumn: '1 / -1', marginBottom: 4 }} />
          {analise.map(([t, d]) => (
            <div key={t} className="card stack" style={{ padding: 22, gap: 8 }}>
              <h3 style={{ fontSize: 17 }}>{t}</h3>
              <p className="muted" style={{ lineHeight: 1.6, fontSize: 15 }}>
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 Reproduzir */}
      <section id="reproduzir" className="wrap section-md grid g-2" style={{ gap: 32, alignItems: 'start' }}>
        <div className="stack" style={{ gap: 14 }}>
          <SectionHead eyebrow="05 · Como reproduzir" title="Rodando o teste na sua máquina" size="h2-sm" />
          <p className="muted" style={{ lineHeight: 1.6 }}>
            Só precisa de Docker e Node.js: o JMeter e o servidor alvo rodam em containers. O JMeter roda em modo não
            gráfico, o recomendado para testes de carga, e gera o relatório HTML ao final.
          </p>
          <div className="stack" style={{ gap: 8, fontSize: 14, color: 'var(--ink-2)' }}>
            <div>
              <code className="inline">-n</code> sem interface gráfica
            </div>
            <div>
              <code className="inline">-t</code> plano de teste · <code className="inline">-l</code> arquivo de
              resultados
            </div>
            <div>
              <code className="inline">-e -o</code> gera o dashboard HTML na pasta indicada
            </div>
            <div>
              <code className="inline">-J</code> parâmetros do cenário (usuários, ramp-up, duração)
            </div>
          </div>
        </div>
        <div className="code">
          <div className="code__bar">
            <span>terminal</span>
          </div>
          <pre style={{ lineHeight: 1.8 }}>{terminal}</pre>
        </div>
      </section>

      <ProjectFooter label="Outro projeto" to="/projetos/milky-moo" title="Exploratório no site da Milky Moo" />
    </div>
  )
}
