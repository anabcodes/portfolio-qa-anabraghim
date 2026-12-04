import { Fragment } from 'react'
import Icon from '../components/Icon.jsx'
import { SectionHead, StatusChip, ProjectHeader, ProjectFooter, Tabs } from '../components/ui.jsx'
import { links } from '../data/site.js'

// Placeholders [entre colchetes]: preencha quando rodar os testes.
const info = [
  ['Ferramenta', 'JMeter [versão]'],
  ['Alvo', '[URL do portfólio]'],
  ['Hospedagem', '[Vercel · Netlify · …]'],
  ['Executado em', '[data]'],
]

const criterios = [
  ['Tempo de resposta', 'p95 < [N] ms', '95% das requisições abaixo do limite.'],
  ['Taxa de erro', '< [N]%', 'Respostas HTTP 4xx/5xx ou timeouts.'],
  ['Vazão mínima', '[N] req/s', 'Sustentada durante o teste de carga.'],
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
      ['Usuários', '[N]'],
      ['Ramp-up', '[N] s'],
      ['Duração', '[N] min'],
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
      ['Degraus', '[N] → [N]'],
      ['A cada', '[N] min'],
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
      ['Base', '[N]'],
      ['Pico', '[N] em [N] s'],
      ['Duração', '[N] min'],
    ],
  },
]

const resultados = [
  ['Carga', 'ok', '[Atendeu]'],
  ['Estresse', 'fail', '[Não atendeu]'],
  ['Pico', 'tbd', '[A definir]'],
]

const analise = [
  ['Conclusão', '[suporta o uso esperado com folga; degrada a partir de [N] usuários.]'],
  ['Possível gargalo', '[imagens sem compressão aumentam o tempo da página inicial.]'],
  ['Recomendação', '[cache de assets e novo teste para comparar antes × depois.]'],
]

const terminal = `git clone [url-do-repositorio]
cd [pasta-do-projeto]

jmeter -n -t carga.jmx \\
  -l resultados/carga.jtl \\
  -e -o relatorio/carga`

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
            <StatusChip done={false} />
          </div>
          <h1 style={{ maxWidth: 860 }}>
            Carga, estresse e pico <span className="hi">neste portfólio</span>
          </h1>
          <p className="lead" style={{ maxWidth: 760 }}>
            Simulei muitos acessos ao mesmo tempo com o JMeter para medir a velocidade do site e descobrir o seu limite.
          </p>
          <div className="note note--accent" style={{ maxWidth: 860 }}>
            <Icon name="info" size={20} />
            <span>
              Executado em produção por ser o meu próprio site e não ter usuários impactados. Em um projeto real, testes
              de performance rodam em <b>homologação</b>, com ambiente equivalente ao de produção, janela combinada com o
              time e monitoramento ativo.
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
            <a href="#" className="btn btn--outline">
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
            Requisições do plano: [página inicial · página de projeto · arquivo do currículo]. Pausa entre ações de [N]
            s para simular leitura.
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
              {resultados.map(([nome, status, label]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>[N]</td>
                  <td>[N] ms</td>
                  <td>[N] ms</td>
                  <td>[N] req/s</td>
                  <td>[N]%</td>
                  <td>
                    <span className={`badge badge--${status}`}>{label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card stack" style={{ padding: 24, gap: 14 }}>
          <span style={{ fontWeight: 600 }}>Tempo de resposta (p95) × usuários simultâneos</span>
          <div style={{ overflowX: 'auto' }}>
            <svg
              viewBox="0 0 1000 260"
              style={{ width: '100%', minWidth: 560, height: 260 }}
              role="img"
              aria-label="Curva ilustrativa: tempo de resposta estável e subindo rápido após o limite"
              fontFamily="Inter, sans-serif"
            >
              <line x1="60" y1="20" x2="60" y2="220" stroke="#E2E8F0" />
              <line x1="60" y1="220" x2="980" y2="220" stroke="#E2E8F0" />
              <line x1="60" y1="120" x2="980" y2="120" stroke="#EA580C" strokeDasharray="6 6" />
              <text x="975" y="110" textAnchor="end" fontSize="13" fill="#9A3412">
                limite p95 · [N] ms
              </text>
              <path d="M60 200 C 250 196, 450 188, 600 170 S 820 80, 960 30" fill="none" stroke="var(--ac)" strokeWidth="3" />
              <line x1="690" y1="20" x2="690" y2="220" stroke="#94A3B8" strokeDasharray="3 5" />
              <text x="698" y="40" fontSize="13" fill="#334155">
                ponto de degradação · [N] usuários
              </text>
              <text x="60" y="245" fontSize="12" fill="#475569">
                0
              </text>
              <text x="980" y="245" textAnchor="end" fontSize="12" fill="#475569">
                usuários →
              </text>
            </svg>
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
            Execução em modo não gráfico (recomendado para testes de carga), gerando o relatório HTML do JMeter ao
            final.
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
