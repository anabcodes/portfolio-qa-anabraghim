import Icon from '../components/Icon.jsx'
import {
  SectionHead,
  StatusChip,
  ProjectHeader,
  ProjectFooter,
  Tabs,
  Kpi,
  Resumo,
  Processo,
  Detalhes,
  ChamadaRepo,
} from '../components/ui.jsx'
import { links } from '../data/site.js'

// Números da execução de 04/12/2026 (repositório testes-performance, resultados/resumo.json).
const repo = links.repoJMeter
const relatorio = `${repo}/blob/main/docs/relatorio.md`
const LIMITE_P95 = 800

// Cenários explicados em linguagem simples, com o nome técnico ao lado
const cenarios = [
  {
    nome: 'Uso normal',
    tecnico: 'Teste de carga',
    pergunta: 'Com o movimento esperado, o site cumpre as metas?',
    simulacao: '50 pessoas navegando ao mesmo tempo durante 5 minutos.',
    resultado:
      'Cumpriu todas: 95% das respostas chegaram em 0,008 s (a meta era até 0,8 s), nenhum erro e 38,6 requisições atendidas por segundo (a meta era 35).',
    status: 'Atendeu às metas',
    ok: true,
    grafico: (
      <>
        <path d="M0 66 L50 22 L200 22 L200 70 L0 70Z" fill="var(--ac-soft)" />
        <path d="M0 66 L50 22 L200 22" fill="none" stroke="var(--ac)" strokeWidth="2.5" />
      </>
    ),
  },
  {
    nome: 'Até onde aguenta',
    tecnico: 'Teste de estresse',
    pergunta: 'Quantas pessoas o site atende antes de deixar de cumprir as metas?',
    simulacao: 'Rodadas com 100, 200, 400, 600, 800, 1.000, 1.200 e 1.500 pessoas, 2 minutos cada.',
    resultado:
      'Até 800 pessoas, dentro das metas. Com 1.000, 95% das respostas passaram a levar 1,7 s, mais que o dobro do limite. Com 1.500, 5,8 s e os primeiros erros. Encontrar esse limite era o objetivo deste cenário.',
    status: 'Limite encontrado',
    ok: false,
    grafico: (
      <path
        d="M0 66 L40 66 L40 52 L80 52 L80 38 L120 38 L120 24 L160 24 L160 8 L200 8"
        fill="none"
        stroke="var(--ac)"
        strokeWidth="2.5"
      />
    ),
  },
  {
    nome: 'Pico repentino',
    tecnico: 'Teste de pico',
    pergunta: 'Se um post viralizar e o acesso explodir de uma vez, o site aguenta?',
    simulacao: '50 pessoas navegando e, de repente, 550 em apenas 10 segundos.',
    resultado:
      'Aguentou: mesmo no pico, 95% das respostas chegaram em 0,007 s e não houve nenhum erro. Quando o pico passou, o site voltou ao normal na hora.',
    status: 'Atendeu às metas',
    ok: true,
    grafico: <path d="M0 58 L80 58 L92 6 L108 6 L120 58 L200 58" fill="none" stroke="var(--ac)" strokeWidth="2.5" />,
  },
]

// Requisitos não funcionais definidos no plano de teste, antes da primeira execução
const requisitos = [
  {
    icon: 'gauge',
    tema: 'Velocidade',
    meta: '95% das respostas em até 0,8 segundo',
    texto:
      'A média esconde os acessos lentos, então usei o p95: o tempo dentro do qual 95% das respostas chegaram. Na prática, no máximo 5 em cada 100 acessos podem demorar mais que 0,8 s.',
  },
  {
    icon: 'shield',
    tema: 'Estabilidade',
    meta: 'Menos de 1% de erros',
    texto:
      'No máximo 1 em cada 100 pedidos pode falhar, como uma página que não abre ou uma imagem que não carrega.',
  },
  {
    icon: 'users',
    tema: 'Capacidade',
    meta: 'Pelo menos 35 requisições por segundo com 50 pessoas',
    texto:
      'Cada página visitada gera vários pedidos ao servidor (página, imagens, arquivos). 50 pessoas navegando geram cerca de 39 por segundo; a meta aceita até 10% abaixo disso.',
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

// p95 por degrau do estresse: antes (compressão a cada acesso) e depois (arquivos pré-comprimidos)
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

// Gráfico p95 × pessoas: escala fixa nos dados medidos
const G = { x0: 80, x1: 960, y0: 220, y1: 24, maxU: 1500, maxP: 6400 }
const gx = (u) => G.x0 + (u / G.maxU) * (G.x1 - G.x0)
const gy = (p) => G.y0 - (p / G.maxP) * (G.y0 - G.y1)
const pontos = (lista) => lista.map((p) => `${gx(p.u)},${gy(p.p95)}`).join(' ')
const fmt = (n) => n.toLocaleString('pt-BR')
const seg = (ms) => `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} s`

function GraficoEstresse() {
  return (
    <svg
      viewBox="0 0 1000 260"
      style={{ width: '100%', minWidth: 560, height: 260 }}
      role="img"
      aria-label={`Tempo de resposta por número de pessoas. Antes da correção: ${estresse
        .map((p) => `${fmt(p.u)} pessoas ${fmt(p.p95)} ms`)
        .join(', ')}. Depois da correção: 2 ms de 800 a 1.500 pessoas.`}
      fontFamily="Inter, sans-serif"
    >
      {[0, 2000, 4000, 6000].map((v) => (
        <g key={v}>
          <line x1={G.x0} y1={gy(v)} x2={G.x1} y2={gy(v)} stroke="#E2E8F0" />
          <text x={G.x0 - 10} y={gy(v) + 4} textAnchor="end" fontSize="12" fill="#475569">
            {v === 0 ? '0 s' : seg(v)}
          </text>
        </g>
      ))}
      {estresse.map((p) => (
        <text key={p.u} x={gx(p.u)} y={245} textAnchor="middle" fontSize="12" fill="#475569">
          {fmt(p.u)}
        </text>
      ))}
      <text x={G.x1} y={259} textAnchor="end" fontSize="12" fill="#475569">
        pessoas ao mesmo tempo →
      </text>

      <line x1={G.x0} y1={gy(LIMITE_P95)} x2={G.x1} y2={gy(LIMITE_P95)} stroke="#C2410C" strokeDasharray="6 6" />
      <text x={G.x0 + 8} y={gy(LIMITE_P95) - 8} fontSize="13" fill="#9A3412">
        limite aceitável · 0,8 s
      </text>

      <line x1={gx(DEGRADACAO)} y1={G.y1} x2={gx(DEGRADACAO)} y2={G.y0} stroke="#94A3B8" strokeDasharray="3 5" />
      <text x={gx(DEGRADACAO) - 8} y={G.y1 + 12} textAnchor="end" fontSize="13" fill="#334155">
        começa a ficar lento · {fmt(DEGRADACAO)} pessoas
      </text>

      <polyline points={pontos(estresse)} fill="none" stroke="var(--ac)" strokeWidth="2.5" strokeLinejoin="round" />
      {estresse.map((p) => (
        <circle key={p.u} cx={gx(p.u)} cy={gy(p.p95)} r="5" fill="var(--ac)" stroke="#fff" strokeWidth="2">
          <title>{`${fmt(p.u)} pessoas: ${fmt(p.p95)} ms`}</title>
        </circle>
      ))}
      <text x={gx(1500) - 10} y={gy(5799) + 4} textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A">
        5,8 s antes
      </text>

      <polyline points={pontos(experimento)} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" />
      {experimento.map((p) => (
        <rect key={p.u} x={gx(p.u) - 5} y={gy(p.p95) - 5} width="10" height="10" rx="2" fill="#2563EB" stroke="#fff" strokeWidth="2">
          <title>{`${fmt(p.u)} pessoas depois da correção: ${p.p95} ms`}</title>
        </rect>
      ))}
      <text x={gx(1500) - 10} y={gy(2) - 12} textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A">
        0,002 s depois
      </text>
    </svg>
  )
}

function AntesDepois({ rotulo, antes, depois }) {
  return (
    <div className="card stack" style={{ padding: 20, gap: 8 }}>
      <span className="lbl">{rotulo}</span>
      <div className="antes-depois">
        <span className="num antes" style={{ fontSize: 22 }}>
          {antes}
        </span>
        <span className="muted">→</span>
        <span className="num depois" style={{ fontSize: 30 }}>
          {depois}
        </span>
      </div>
    </div>
  )
}

function Bloco({ n, titulo, children }) {
  return (
    <div className="card stack" style={{ padding: 22, gap: 8 }}>
      <div className="row" style={{ gap: 10, flexWrap: 'nowrap' }}>
        <span className="step__n" style={{ width: 28, height: 28, fontSize: 14, flex: 'none' }}>
          {n}
        </span>
        <b style={{ fontSize: 17 }}>{titulo}</b>
      </div>
      <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>{children}</p>
    </div>
  )
}

export default function ProjetoJMeter() {
  return (
    <div>
      <ProjectHeader repoUrl={repo} />

      {/* Hero */}
      <section className="p-hero" style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap stack" style={{ paddingTop: 56, paddingBottom: 48, gap: 22 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip">Teste de performance</span>
            <span className="chip">Apache JMeter</span>
            <StatusChip done />
          </div>
          <h1>
            Até onde <span className="hi">este portfólio</span> aguenta?
          </h1>
          <p className="lead" style={{ maxWidth: 800 }}>
            Simulei centenas de pessoas acessando este site ao mesmo tempo para medir a velocidade, descobrir quantas
            ele aguenta e encontrar o que o deixava lento. Depois apliquei uma correção e repeti o teste para provar
            a melhora com números.
          </p>
          <div className="kpis">
            <Kpi value="800" label="pessoas ao mesmo tempo dentro das metas de velocidade" detail="limite medido antes da correção" />
            <Kpi value="1.500" label="pessoas sem lentidão depois da correção" detail="mesmo servidor, só um ajuste de configuração" />
            <Kpi value="0,008 s" label="para responder no uso normal, com 50 pessoas" detail="a meta era de até 0,8 s" />
            <Kpi value="0" label="erros no pico repentino de 50 para 550 pessoas" detail="em 10 segundos" />
          </div>
          <div className="row" style={{ gap: 12 }}>
            <a href={relatorio} className="btn btn--primary" target="_blank" rel="noreferrer">
              <Icon name="file" />
              Relatório completo
            </a>
            <a href={`${import.meta.env.BASE_URL}plano.jmx`} download="plano.jmx" className="btn btn--outline">
              <Icon name="download" />
              Baixar plano (.jmx)
            </a>
          </div>
        </div>
        <Tabs
          items={[
            { id: 'resumo', label: 'Resumo' },
            { id: 'metas', label: 'Metas' },
            { id: 'processo', label: 'Processo' },
            { id: 'resultados', label: 'Resultados' },
            { id: 'solucao', label: 'Problema e solução' },
          ]}
        />
      </section>

      {/* 01 Resumo */}
      <section id="resumo" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="01 · Em resumo" title="O projeto em 30 segundos" size="h2-sm" />
        <Resumo
          itens={[
            ['target', 'A pergunta', 'Se muita gente entrar no site ao mesmo tempo, por exemplo depois de um post viralizar, ele continua rápido? Até quantas pessoas ele aguenta?'],
            ['gauge', 'O que eu fiz', 'Defini metas de desempenho, simulei visitantes reais com o JMeter em 3 situações (uso normal, aumento até o limite e pico repentino) e comparei os resultados com as metas.'],
            ['check', 'O resultado', 'O site atende 800 pessoas ao mesmo tempo dentro das metas. Descobri o que causava a lentidão acima disso, e um ajuste de configuração fez o mesmo servidor atender 1.500 pessoas sem lentidão.'],
          ]}
        />
        <div className="note note--accent">
          <Icon name="info" size={20} />
          <span>
            <b>Por que isso importa:</b> a empresa conhece o limite do sistema antes que o cliente sinta a lentidão,
            resolve com um ajuste de configuração em vez de pagar por um servidor maior e toma decisões com base em
            números, não em achismo.
          </span>
        </div>
      </section>

      {/* 02 Metas */}
      <section id="metas" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <SectionHead eyebrow="02 · Metas" title="Antes de testar: o que é um site rápido o suficiente?" size="h2-sm">
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 800 }}>
              Um teste de performance só tem valor se houver uma meta clara para comparar. Por isso, antes da primeira
              execução, defini os requisitos não funcionais: as metas de desempenho que o site precisa cumprir. Todos
              os resultados abaixo foram avaliados contra elas.
            </p>
          </SectionHead>
          <div className="grid g-3" style={{ gap: 16 }}>
            {requisitos.map((r) => (
              <div key={r.tema} className="card stack" style={{ padding: 22, gap: 10 }}>
                <div className="row" style={{ gap: 10 }}>
                  <span className="icon-box">
                    <Icon name={r.icon} size={20} />
                  </span>
                  <span className="lbl">{r.tema}</span>
                </div>
                <b style={{ fontSize: 19, lineHeight: 1.3 }}>{r.meta}</b>
                <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>{r.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Processo */}
      <section id="processo" className="wrap section-md stack" style={{ gap: 28 }}>
        <SectionHead eyebrow="03 · Processo" title="Como conduzi o teste, passo a passo" size="h2-sm" />
        <Processo
          lista
          passos={[
            ['Definir as metas', 'Registrei as metas de velocidade, estabilidade e capacidade no plano de teste antes de rodar qualquer coisa, para que o resultado não fosse ajustado depois.'],
            ['Preparar um ambiente de teste', 'Testar o site no ar sobrecarregaria o servidor do GitHub. Montei uma cópia fiel em Docker, com o servidor limitado a 1 processador, como um servidor modesto.'],
            ['Simular visitantes reais', 'No JMeter, cada visitante virtual abre a página inicial, entra nos projetos, carrega as imagens e faz pausas de leitura, como uma pessoa faria.'],
            ['Executar os 3 cenários', 'Uso normal, aumento gradual até o limite e pico repentino. Durante cada rodada, também medi o uso do processador do servidor.'],
            ['Analisar, corrigir e testar de novo', 'Cruzei os dados para achar a causa da lentidão, apliquei a correção e repeti exatamente o mesmo teste para comparar antes e depois.'],
          ]}
        />
      </section>

      {/* 04 Resultados */}
      <section id="resultados" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <SectionHead eyebrow="04 · Resultados" title="Os 3 cenários e o que cada um mostrou" size="h2-sm" />
          <div className="grid g-3" style={{ gap: 16 }}>
            {cenarios.map((c) => (
              <div key={c.nome} className="card stack" style={{ padding: 22, gap: 12 }}>
                <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <b style={{ fontSize: 18 }}>{c.nome}</b>
                  <span className="lbl">{c.tecnico}</span>
                </div>
                <svg viewBox="0 0 200 70" style={{ width: '100%', height: 48 }} aria-hidden="true">
                  {c.grafico}
                </svg>
                <div className="stack" style={{ gap: 4 }}>
                  <span className="lbl">A pergunta</span>
                  <p style={{ fontSize: 15, lineHeight: 1.5 }}>{c.pergunta}</p>
                </div>
                <div className="stack" style={{ gap: 4 }}>
                  <span className="lbl">Como simulei</span>
                  <p style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--ink-2)' }}>{c.simulacao}</p>
                </div>
                <div className="stack" style={{ gap: 6, marginTop: 'auto' }}>
                  <span className={`badge badge--${c.ok ? 'ok' : 'fail'}`} style={{ alignSelf: 'flex-start' }}>
                    {c.status}
                  </span>
                  <p style={{ fontSize: 15, lineHeight: 1.5, fontWeight: 500 }}>{c.resultado}</p>
                </div>
              </div>
            ))}
          </div>
          <Detalhes titulo="Ver a tabela técnica (p95, vazão e erros)">
            <div className="table-box">
              <table className="table" style={{ minWidth: 760 }}>
                <thead>
                  <tr>
                    <th>Cenário</th>
                    <th>Usuários</th>
                    <th>Média</th>
                    <th>p95</th>
                    <th>Vazão</th>
                    <th>Erros</th>
                    <th>Metas</th>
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
            <p className="muted" style={{ fontSize: 13, padding: '12px 16px 16px' }}>
              p95 = tempo dentro do qual 95% das respostas chegaram. Vazão = requisições atendidas por segundo. Metas:
              p95 até 800 ms, erros abaixo de 1% e vazão de pelo menos 35 req/s no cenário de carga.
            </p>
          </Detalhes>
        </div>
      </section>

      {/* 05 Problema e solução */}
      <section id="solucao" className="wrap section-md stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="05 · Problema e solução" title="O que deixava o site lento e como resolvi" size="h2-sm" />
        <div className="grid g-2" style={{ gap: 16 }}>
          <Bloco n="1" titulo="O sintoma">
            Até 800 pessoas, 95% das respostas chegavam em 0,28 s. Com 1.000 pessoas, esse tempo saltou para 1,7 s, e
            com 1.500 chegou a 5,8 s, quando também começaram a aparecer erros.
          </Bloco>
          <Bloco n="2" titulo="A causa">
            Ao cruzar o tempo de resposta com o uso do servidor, vi o processador em 97%, praticamente no limite. Para
            o site carregar mais rápido, o servidor compacta os arquivos antes de enviá-los (gzip). O problema é que
            ele refazia essa compactação a cada visita, sempre com os mesmos arquivos.
          </Bloco>
          <Bloco n="3" titulo="A correção">
            Os arquivos passaram a ser compactados uma única vez, quando o site é publicado, e o servidor foi
            configurado para entregar essas versões prontas (gzip_static, no nginx). Nenhuma linha do site mudou e não
            foi preciso um servidor maior.
          </Bloco>
          <Bloco n="4" titulo="A prova">
            Repeti exatamente o mesmo teste: mesmo servidor, mesmo limite de 1 processador e o mesmo número de
            pessoas. Com 1.500 pessoas ao mesmo tempo, o resultado foi este:
          </Bloco>
        </div>
        <div className="grid g-3" style={{ gap: 16 }}>
          <AntesDepois rotulo="Tempo para 95% das respostas" antes="5,8 s" depois="0,002 s" />
          <AntesDepois rotulo="Uso do processador" antes="97%" depois="27%" />
          <AntesDepois rotulo="Requisições atendidas por segundo" antes="524" depois="1.162" />
        </div>
        <div className="card stack" style={{ padding: 24, gap: 14 }}>
          <div className="row" style={{ justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontWeight: 600 }}>Tempo de resposta × pessoas ao mesmo tempo</span>
            <div className="row" style={{ gap: 16, fontSize: 13, color: 'var(--muted)' }}>
              <span className="row" style={{ gap: 6 }}>
                <svg width="10" height="10" aria-hidden="true">
                  <circle cx="5" cy="5" r="5" fill="var(--ac)" />
                </svg>
                antes
              </span>
              <span className="row" style={{ gap: 6 }}>
                <svg width="10" height="10" aria-hidden="true">
                  <rect width="10" height="10" rx="2" fill="#2563EB" />
                </svg>
                depois da correção
              </span>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <GraficoEstresse />
          </div>
          <p className="muted" style={{ fontSize: 13 }}>
            Cada ponto é uma rodada de teste. Quanto mais alto o ponto, mais o visitante espera. A linha tracejada é a
            meta de 0,8 s.
          </p>
        </div>
        <div className="note">
          <Icon name="info" size={20} />
          <span>
            <b>Onde essa correção se aplica:</b> o portfólio no ar fica no GitHub Pages, cuja rede de distribuição
            (CDN) já entrega os arquivos compactados. A correção vale para quando o site roda em servidor próprio, que
            é o cenário que testei. O mesmo método serve para encontrar e comprovar gargalos em qualquer sistema.
          </span>
        </div>
        <div className="card stack" style={{ padding: 22, gap: 10 }}>
          <b>Outras melhorias que encontrei e recomendei</b>
          <ul className="clean stack" style={{ gap: 8, fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
            <li>
              <b>Páginas de projeto respondem com erro 404 no GitHub Pages:</b> quem visita não percebe, mas o Google
              e as prévias de link do LinkedIn tratam a página como inexistente.
            </li>
            <li>
              <b>Imagens pesadas:</b> as capturas de tela são 92% do que o visitante baixa. Convertê-las para o
              formato WebP deve reduzir esse peso pela metade.
            </li>
          </ul>
        </div>
      </section>

      {/* Chamada para o repositório */}
      <section className="band">
        <div className="wrap section-sm">
          <ChamadaRepo
            titulo="Para quem quer o lado técnico"
            texto="O repositório tem o plano de teste com as metas definidas antes da execução, o plano do JMeter, os scripts para reproduzir tudo em Docker e o relatório com a análise completa."
          >
            <a href={relatorio} className="btn btn--primary" target="_blank" rel="noreferrer">
              <Icon name="file" />
              Relatório
            </a>
            <a href={repo} className="btn btn--outline" target="_blank" rel="noreferrer">
              <Icon name="github" />
              Código
            </a>
          </ChamadaRepo>
        </div>
      </section>

      <ProjectFooter label="Outro projeto" to="/projetos/milky-moo" title="Exploratório no site da Milky Moo" />
    </div>
  )
}
