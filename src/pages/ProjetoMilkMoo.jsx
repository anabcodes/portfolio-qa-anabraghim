import { Fragment } from 'react'
import Icon from '../components/Icon.jsx'
import {
  SectionHead,
  CheckList,
  StatusChip,
  SeverityBar,
  SeverityBadge,
  ProjectHeader,
  ProjectFooter,
  Tabs,
} from '../components/ui.jsx'
import { links } from '../data/site.js'

const repo = links.repoMilkMoo
const relatorio = `${repo}/blob/main/docs/relatorio.md`
const casosDeTeste = `${repo}/blob/main/docs/casos-de-teste.md`

const bugs = [
  ['BUG-01', 'O mapa de Encontrar loja carrega com erro e não responde aos cliques', 'Encontrar loja', 'Alta', 'Alta'],
  ['BUG-02', 'Algumas lojas aparecem com “null, 0, null, null” no lugar do endereço', 'Encontrar loja', 'Média', 'Alta'],
  ['BUG-03', 'Formulário é enviado com e-mail sem domínio (ex.: a@j)', 'Contato', 'Média', 'Alta'],
  ['BUG-04', 'Formulário é enviado com WhatsApp inexistente', 'Contato', 'Média', 'Alta'],
  ['BUG-05', 'Formulário é enviado com nome só com números', 'Contato', 'Baixa', 'Média'],
  ['BUG-06', 'No celular, voltar dos detalhes do milkshake leva ao topo da lista', 'Cardápio', 'Baixa', 'Média'],
  ['BUG-07', 'Janela do milkshake não fecha ao clicar fora dela', 'Cardápio', 'Baixa', 'Baixa'],
]

const casos = [
  ['CT-01', 'Mapa carrega sem erros e as lojas respondem ao clique', 'Smoke', true],
  ['CT-02', 'Lojas mostram o endereço completo', 'Smoke', true],
  ['CT-03', 'Contato recusa e-mail sem domínio', 'Regressão', true],
  ['CT-04', 'Contato recusa WhatsApp inválido', 'Regressão', true],
  ['CT-05', 'Contato recusa nome só com números', 'Regressão', true],
  ['CT-06', '“Voltar para o cardápio” mantém a posição da lista', 'Regressão', true],
  ['CT-07', 'Janela do milkshake fecha ao clicar fora', 'Só reteste', false],
]

const porPagina = [
  ['Contato', 3],
  ['Encontrar loja', 2],
  ['Cardápio', 2],
]

const codigo = `dadosInvalidos.forEach(({ ct, bug, campo, valor, descricao }) => {
  it(\`\${ct}: recusa \${descricao} (\${bug})\`,
    { tags: ['@regressao', '@bug-aberto'] }, () => {
      preencherFormulario(dadosValidos)
      cy.get(\`[name="\${campo}"]\`).clear().type(valor)
      clicarEmEnviar()
      cy.validacaoDeveAparecer(campo)
      cy.formularioNaoDeveTerSidoEnviado()
  })
})`

function Stat({ value, label }) {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="num" style={{ fontSize: 40 }}>
        {value}
      </div>
      <div className="lbl">{label}</div>
    </div>
  )
}

function MethodCard({ icon, title, children }) {
  return (
    <div className="card stack" style={{ padding: 24, gap: 10 }}>
      <span className="icon-box">
        <Icon name={icon} size={20} />
      </span>
      <h3 style={{ fontSize: 18 }}>{title}</h3>
      <p className="muted" style={{ lineHeight: 1.6, fontSize: 15 }}>
        {children}
      </p>
    </div>
  )
}

export default function ProjetoMilkMoo() {
  return (
    <div>
      <ProjectHeader repoUrl={repo} />

      {/* Hero */}
      <section className="p-hero" style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap stack" style={{ paddingTop: 64, paddingBottom: 56, gap: 22 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip">Teste exploratório</span>
            <span className="chip">Automação</span>
            <StatusChip done />
          </div>
          <h1>
            Teste exploratório no site da <span className="hi">Milky Moo</span>
          </h1>
          <p className="lead" style={{ maxWidth: 800 }}>
            Em 1 hora de teste em 9 páginas, encontrei 7 bugs. O mais grave: o mapa de lojas não funciona. Também
            descobri que o formulário de contato aceita dados inválidos. Depois, transformei os bugs em casos de teste e
            automatizei a regressão com Cypress.
          </p>
          <div className="note note--white" style={{ maxWidth: 800 }}>
            <Icon name="info" size={20} style={{ color: 'var(--ac)' }} />
            <span>
              <b style={{ color: 'var(--ink)' }}>Projeto independente, sem vínculo com a Milky Moo.</b> Fiz para estudo
              e portfólio, usando apenas a parte pública do site e dados fictícios.
            </span>
          </div>
          <div className="row" style={{ gap: 12 }}>
            <a href={relatorio} className="btn btn--primary" target="_blank" rel="noreferrer">
              <Icon name="file" />
              Ler o relatório completo
            </a>
            <a href={repo} className="btn btn--outline" target="_blank" rel="noreferrer">
              <Icon name="github" />
              Ver código no GitHub
            </a>
          </div>
          <div className="row muted" style={{ gap: '10px 28px', fontSize: 14, paddingTop: 8 }}>
            <span><b style={{ color: 'var(--ink)' }}>Data</b> 03/12/2026</span>
            <span><b style={{ color: 'var(--ink)' }}>Ambiente</b> Produção (site público)</span>
            <span><b style={{ color: 'var(--ink)' }}>Navegador</b> Edge · desktop e mobile</span>
            <span><b style={{ color: 'var(--ink)' }}>Ferramentas</b> DevTools · Cypress · GitHub Actions</span>
          </div>
        </div>
        <Tabs
          items={[
            { id: 'resultado', label: 'Resultado' },
            { id: 'achados', label: 'Principais achados' },
            { id: 'bugs', label: 'Todos os bugs' },
            { id: 'automacao', label: 'Casos de teste e automação' },
            { id: 'como', label: 'Como eu testei' },
          ]}
        />
      </section>

      {/* 01 Resultado */}
      <section id="resultado" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="01 · Resultado" title="O teste em números" size="h2-sm" />
        <div className="grid g-4 keep-2" style={{ gap: 16 }}>
          <Stat value="7" label="bugs encontrados" />
          <Stat value="1h" label="de teste em 9 páginas" />
          <Stat value="7" label="casos de teste criados" />
          <Stat value="6" label="testes automatizados" />
        </div>
        <div className="grid g-2" style={{ gap: 16 }}>
          <div className="card stack" style={{ padding: 24, gap: 16 }}>
            <span style={{ fontWeight: 600 }}>Bugs por gravidade</span>
            <SeverityBar counts={{ alta: 1, media: 3, baixa: 3 }} height={14} />
          </div>
          <div className="card stack" style={{ padding: 24, gap: 14 }}>
            <span style={{ fontWeight: 600 }}>Bugs por página</span>
            <div className="bars">
              {porPagina.map(([pagina, n]) => (
                <Fragment key={pagina}>
                  <span>{pagina}</span>
                  <div className="bar">
                    <div style={{ width: `${(n / 3) * 100}%` }} />
                  </div>
                  <b>{n}</b>
                </Fragment>
              ))}
            </div>
            <span className="lbl">As outras 6 páginas não tiveram bugs.</span>
          </div>
        </div>
      </section>

      {/* 02 Achados */}
      <section id="achados" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <SectionHead eyebrow="02 · Principais achados" title="O que mais afeta o negócio" size="h2-sm" />
          <div className="grid g-2" style={{ gap: 16, alignItems: 'start' }}>
            <article className="card finding" style={{ overflow: 'hidden' }}>
              <img
                src={`${import.meta.env.BASE_URL}img/bug-mapa-lojas.png`}
                alt="Página Encontrar loja com alerta de erro do Google Maps e o console mostrando os erros"
              />
              <div className="stack" style={{ padding: 22, gap: 10 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="lbl">BUG-01</span>
                  <SeverityBadge level="Alta" />
                </div>
                <h3 style={{ fontSize: 19, lineHeight: 1.3 }}>
                  O mapa de lojas carrega com erro e não responde aos cliques
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                  <b>Impacto:</b> o cliente não consegue achar a loja pelo mapa.
                </p>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                  O console do DevTools mostrou a causa provável: o faturamento do Google Cloud desativado. A correção é
                  de configuração, não de código.
                </p>
              </div>
            </article>
            <article className="card finding" style={{ overflow: 'hidden' }}>
              <img
                src={`${import.meta.env.BASE_URL}img/bug-formulario-contato.png`}
                alt="Formulário de contato preenchido com nome 111, e-mail a@j e WhatsApp (00) 00000-0000"
              />
              <div className="stack" style={{ padding: 22, gap: 10 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="lbl">BUG-03 a 05</span>
                  <SeverityBadge level="Média" />
                </div>
                <h3 style={{ fontSize: 19, lineHeight: 1.3 }}>
                  O formulário de contato aceita e-mail, WhatsApp e nome inválidos
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                  <b>Impacto:</b> a empresa recebe contatos aos quais não consegue responder.
                </p>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                  Uma única revisão na validação do formulário corrige os três bugs.
                </p>
              </div>
            </article>
          </div>
          <div className="card grid g-3" style={{ padding: 24, gap: 24 }}>
            <div className="span-3">
              <span style={{ fontWeight: 600, fontSize: 16 }}>O que eu recomendei corrigir primeiro</span>
            </div>
            {[
              ['1º', 'Encontrar loja', 'BUG-01 e 02: afetam a função principal da página.'],
              ['2º', 'Contato', 'BUG-03, 04 e 05: uma revisão na validação resolve os três.'],
              [
                '3º',
                'Cardápio e melhorias',
                'BUG-06 e 07, mais 2 melhorias que sugeri: exigir um tamanho mínimo na mensagem e indicar os campos obrigatórios. Melhoram a experiência, mas não impedem o uso.',
              ],
            ].map(([ordem, titulo, texto]) => (
              <div key={ordem} className="stack" style={{ gap: 6 }}>
                <span className="num" style={{ fontSize: 22, color: 'var(--ac)' }}>
                  {ordem}
                </span>
                <b>{titulo}</b>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Bugs */}
      <section id="bugs" className="wrap section-sm stack" style={{ gap: 24 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <SectionHead eyebrow="03 · Todos os bugs" title="7 bugs documentados" size="h2-sm" />
          <a href={relatorio} className="link-accent" target="_blank" rel="noreferrer">
            Passo a passo e evidências no relatório →
          </a>
        </div>
        <div className="card table-box">
          <table className="table" style={{ minWidth: 760 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Bug</th>
                <th>Página</th>
                <th>Gravidade</th>
                <th>Prioridade</th>
              </tr>
            </thead>
            <tbody>
              {bugs.map(([id, desc, pagina, grav, prio]) => (
                <tr key={id}>
                  <td className="muted nowrap">{id}</td>
                  <td>{desc}</td>
                  <td className="nowrap">{pagina}</td>
                  <td>
                    <SeverityBadge level={grav} />
                  </td>
                  <td>{prio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted" style={{ fontSize: 14 }}>
          Cada bug tem passos para reproduzir, resultado esperado × obtido, ambiente e evidência (print, GIF ou
          console).
        </p>
      </section>

      {/* 04 Automação */}
      <section id="automacao" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <SectionHead eyebrow="04 · Casos de teste e automação" title="Do bug ao teste automático" size="h2-sm">
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 760 }}>
              Cada bug virou um caso de teste. Escolhi quais entram no smoke (o mais crítico) e na regressão, e
              automatizei 6 deles com Cypress para conferir as correções sempre que precisar.
            </p>
          </SectionHead>
          <div className="grid g-5" style={{ gap: 20, alignItems: 'start' }}>
            <div className="card table-box span-3">
              <table className="table" style={{ minWidth: 560 }}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Caso de teste</th>
                    <th>Suíte</th>
                    <th>Execução</th>
                  </tr>
                </thead>
                <tbody>
                  {casos.map(([id, desc, suite, auto]) => (
                    <tr key={id}>
                      <td className="muted">{id}</td>
                      <td>{desc}</td>
                      <td>{suite}</td>
                      <td>
                        {auto ? (
                          <span className="row" style={{ gap: 6, color: 'var(--ac)', fontWeight: 600, flexWrap: 'nowrap' }}>
                            <Icon name="code" size={15} />
                            Cypress
                          </span>
                        ) : (
                          <span className="muted">Manual</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card stack span-2" style={{ padding: 20, gap: 12 }}>
              <span style={{ fontWeight: 600 }}>Decisões da automação</span>
              <CheckList
                small
                items={[
                  <>
                    <b>Nenhum formulário é enviado de verdade.</b> Como o teste roda no site em produção, o Cypress
                    bloqueia o envio e só confere se o site tentou enviar. Assim, a loja não recebe mensagens falsas nem
                    tráfego gerado só para teste.
                  </>,
                  <>
                    <b>Testes dos bugs abertos falham de propósito:</b> eles checam o comportamento correto, então a
                    falha mostra que o bug continua lá.
                  </>,
                  <>
                    <b>Roda no GitHub Actions só quando eu disparo</b>, escolhendo smoke ou regressão, para não gerar
                    acessos automáticos ao site de uma empresa real.
                  </>,
                ]}
              />
            </div>
          </div>
          <div className="code">
            <div className="code__bar">
              <span>cypress/e2e/contato.cy.js</span>
              <span>CT-03 a CT-05</span>
            </div>
            <pre>{codigo}</pre>
          </div>
          <a href={casosDeTeste} className="link-accent" style={{ fontSize: 15, alignSelf: 'flex-start' }} target="_blank" rel="noreferrer">
            Ver os casos de teste completos →
          </a>
        </div>
      </section>

      {/* 05 Como */}
      <section id="como" className="wrap section-md stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="05 · Como eu testei" title="Missão, escopo e método" size="h2-sm" />
        <div className="grid g-3" style={{ gap: 16 }}>
          <MethodCard icon="target" title="Missão">
            Explorar as páginas públicas do site, no desktop e no celular, com dados inválidos e caminhos alternativos,
            para achar falhas de validação, navegação e integração.
          </MethodCard>
          <MethodCard icon="search" title="Método">
            Teste manual e exploratório, de caixa preta. Testei campos vazios e dados inválidos, a responsividade e os
            erros no console do DevTools.
          </MethodCard>
          <MethodCard icon="devtools" title="Escopo">
            9 páginas, como visitante. Fora do escopo: o portal de franquias, que é outro sistema. Usei só dados
            fictícios nos formulários.
          </MethodCard>
        </div>
        <div className="card grid g-2" style={{ padding: 24, gap: '12px 32px' }}>
          <span className="span-2" style={{ fontWeight: 600 }}>
            Limitações e próximos passos
          </span>
          <CheckList small items={['O celular foi simulado no navegador do computador.', 'Usei apenas o Microsoft Edge.']} />
          <CheckList
            small
            items={[
              'Retestar os 7 bugs após as correções.',
              'Testar num celular real, no Chrome e no Safari, e explorar o portal de franquias.',
            ]}
          />
        </div>
        <p className="muted" style={{ fontSize: 13 }}>
          Projeto independente, sem vínculo com a Milky Moo. Usei apenas a interface pública do site.
        </p>
      </section>

      <ProjectFooter label="Próximo projeto" to="/projetos/jmeter" title="Até onde este portfólio aguenta?" />
    </div>
  )
}
