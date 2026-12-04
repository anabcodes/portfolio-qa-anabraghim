import Icon from '../components/Icon.jsx'
import {
  SectionHead,
  StatusChip,
  SeverityBar,
  SeverityBadge,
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

const repo = links.repoMilkMoo
const relatorio = `${repo}/blob/main/docs/relatorio.md`
const casosDeTeste = `${repo}/blob/main/docs/casos-de-teste.md`

const bugs = [
  ['BUG-01', 'O mapa de Encontrar loja carrega com erro e não responde aos cliques', 'Alta'],
  ['BUG-02', 'Lojas aparecem com “null, 0, null, null” no lugar do endereço', 'Média'],
  ['BUG-03', 'Formulário de contato aceita e-mail sem domínio (ex.: a@j)', 'Média'],
  ['BUG-04', 'Formulário de contato aceita WhatsApp inexistente', 'Média'],
  ['BUG-05', 'Formulário de contato aceita nome só com números', 'Baixa'],
  ['BUG-06', 'No celular, voltar de um milkshake leva ao topo da lista', 'Baixa'],
  ['BUG-07', 'Janela do milkshake não fecha ao clicar fora dela', 'Baixa'],
]

const codigo = `dadosInvalidos.forEach(({ ct, bug, campo, valor, descricao }) => {
  it(\`\${ct}: recusa \${descricao} (\${bug})\`, () => {
    preencherFormulario(dadosValidos)
    cy.get(\`[name="\${campo}"]\`).clear().type(valor)
    clicarEmEnviar()
    cy.validacaoDeveAparecer(campo)
    cy.formularioNaoDeveTerSidoEnviado()
  })
})`

const achados = [
  {
    img: 'img/bug-mapa-lojas.png',
    alt: 'Página Encontrar loja com alerta de erro do Google Maps e o console mostrando os erros',
    id: 'BUG-01',
    nivel: 'Alta',
    titulo: 'O mapa de lojas não funciona',
    impacto: 'O cliente não consegue encontrar a loja mais próxima. Pelo console, a causa provável é de configuração, não de código.',
  },
  {
    img: 'img/bug-formulario-contato.png',
    alt: 'Formulário de contato preenchido com nome 111, e-mail a@j e WhatsApp (00) 00000-0000',
    id: 'BUG-03 a 05',
    nivel: 'Média',
    titulo: 'O formulário de contato aceita dados inválidos',
    impacto: 'A empresa recebe contatos que não consegue responder. Uma única revisão na validação corrige os três bugs.',
  },
]

export default function ProjetoMilkMoo() {
  return (
    <div>
      <ProjectHeader repoUrl={repo} />

      {/* Hero */}
      <section className="p-hero" style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap stack" style={{ paddingTop: 56, paddingBottom: 48, gap: 22 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip">Teste exploratório</span>
            <span className="chip">Automação com Cypress</span>
            <StatusChip done />
          </div>
          <h1>
            Teste exploratório no site da <span className="hi">Milky Moo</span>
          </h1>
          <p className="lead" style={{ maxWidth: 760 }}>
            Testei o site como um cliente usaria, encontrei 7 bugs, defini o que corrigir primeiro e automatizei os
            testes para conferir as correções.
          </p>
          <div className="kpis">
            <Kpi value="7" label="bugs encontrados, 1 de gravidade alta" />
            <Kpi value="1 h" label="de teste exploratório em 9 páginas" />
            <Kpi value="7" label="casos de teste escritos" />
            <Kpi value="6" label="testes automatizados com Cypress" />
          </div>
          <div className="row" style={{ gap: 12 }}>
            <a href={relatorio} className="btn btn--primary" target="_blank" rel="noreferrer">
              <Icon name="file" />
              Relatório completo
            </a>
            <a href={repo} className="btn btn--outline" target="_blank" rel="noreferrer">
              <Icon name="github" />
              Código no GitHub
            </a>
          </div>
          <p className="muted" style={{ fontSize: 13 }}>
            Projeto independente, sem vínculo com a Milky Moo. Usei só a parte pública do site e dados fictícios.
          </p>
        </div>
        <Tabs
          items={[
            { id: 'resumo', label: 'Resumo' },
            { id: 'processo', label: 'Processo' },
            { id: 'achados', label: 'Achados' },
            { id: 'automacao', label: 'Automação' },
          ]}
        />
      </section>

      {/* 01 Resumo */}
      <section id="resumo" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="01 · Em resumo" title="O projeto em 30 segundos" size="h2-sm" />
        <Resumo
          itens={[
            ['target', 'O desafio', 'Avaliar a qualidade do site de uma rede de milkshakes do ponto de vista do cliente, no computador e no celular.'],
            ['search', 'O que eu fiz', 'Explorei o site, documentei cada falha com evidência, priorizei pelo impacto no negócio e automatizei a regressão.'],
            ['check', 'O resultado', 'Uma lista clara do que corrigir primeiro e uma suíte de testes pronta para confirmar cada correção.'],
          ]}
        />
      </section>

      {/* 02 Processo */}
      <section id="processo" className="band">
        <div className="wrap section-md stack" style={{ gap: 28 }}>
          <SectionHead eyebrow="02 · Processo" title="Da exploração ao teste automático" size="h2-sm" />
          <Processo
            passos={[
              ['Explorar', '1 hora em 9 páginas, no computador e no celular, com dados inválidos e o console aberto.'],
              ['Documentar', '7 bugs com passos, resultado esperado × obtido e evidência.'],
              ['Priorizar', 'Ordem de correção pelo impacto no negócio, não só pela gravidade técnica.'],
              ['Escrever casos', 'Cada bug virou um caso de teste, separado em smoke e regressão.'],
              ['Automatizar', '6 casos em Cypress, rodando no GitHub Actions quando eu disparo.'],
            ]}
          />
        </div>
      </section>

      {/* 03 Achados */}
      <section id="achados" className="wrap section-sm stack" style={{ gap: 24 }}>
        <SectionHead eyebrow="03 · Principais achados" title="O que mais afeta o negócio" size="h2-sm" />
        <div className="grid g-2" style={{ gap: 16, alignItems: 'start' }}>
          {achados.map((a) => (
            <article key={a.id} className="card finding" style={{ overflow: 'hidden' }}>
              <img src={`${import.meta.env.BASE_URL}${a.img}`} alt={a.alt} />
              <div className="stack" style={{ padding: 22, gap: 10 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="lbl">{a.id}</span>
                  <SeverityBadge level={a.nivel} />
                </div>
                <h3 style={{ fontSize: 19, lineHeight: 1.3 }}>{a.titulo}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>{a.impacto}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="card stack" style={{ padding: 22, gap: 14 }}>
          <div className="row" style={{ justifyContent: 'space-between', gap: 12 }}>
            <b>Os 7 bugs por gravidade</b>
            <span className="lbl">Prioridade recomendada: mapa de lojas → formulário → cardápio</span>
          </div>
          <SeverityBar counts={{ alta: 1, media: 3, baixa: 3 }} height={14} />
        </div>
        <Detalhes titulo="Ver a lista dos 7 bugs">
          <div className="table-box">
            <table className="table" style={{ minWidth: 560 }}>
              <tbody>
                {bugs.map(([id, desc, nivel]) => (
                  <tr key={id}>
                    <td className="muted nowrap">{id}</td>
                    <td>{desc}</td>
                    <td>
                      <SeverityBadge level={nivel} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Detalhes>
      </section>

      {/* 04 Automação */}
      <section id="automacao" className="band">
        <div className="wrap section-md stack" style={{ gap: 24 }}>
          <SectionHead eyebrow="04 · Automação" title="Testes que confirmam cada correção" size="h2-sm" />
          <div className="grid g-2" style={{ gap: 20, alignItems: 'start' }}>
            <div className="stack" style={{ gap: 14 }}>
              <div className="grid g-3 keep-3" style={{ gap: 12 }}>
                <Kpi value="2" label="no smoke" />
                <Kpi value="4" label="na regressão" />
                <Kpi value="1" label="reteste manual" />
              </div>
              <ul className="clean stack" style={{ gap: 12, fontSize: 15, lineHeight: 1.55 }}>
                <li>
                  <b>Seguro para a empresa:</b> o Cypress bloqueia o envio do formulário. A loja não recebe mensagens
                  falsas.
                </li>
                <li>
                  <b>Falha de propósito:</b> enquanto o bug existir, o teste falha. Quando passar, o bug foi corrigido.
                </li>
                <li>
                  <b>Sob demanda:</b> roda no GitHub Actions só quando eu disparo, sem acessos automáticos ao site.
                </li>
              </ul>
            </div>
            <div className="code">
              <div className="code__bar">
                <span>cypress/e2e/contato.cy.js</span>
                <span>CT-03 a CT-05</span>
              </div>
              <pre>{codigo}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada para o repositório */}
      <section className="wrap section-sm">
        <ChamadaRepo
          titulo="Quer ver os detalhes?"
          texto="No repositório estão o relatório com passo a passo e evidências de cada bug, os casos de teste completos e o código da automação."
        >
          <a href={relatorio} className="btn btn--primary" target="_blank" rel="noreferrer">
            <Icon name="file" />
            Relatório
          </a>
          <a href={casosDeTeste} className="btn btn--outline" target="_blank" rel="noreferrer">
            <Icon name="clipboard" />
            Casos de teste
          </a>
          <a href={repo} className="btn btn--outline" target="_blank" rel="noreferrer">
            <Icon name="github" />
            Código
          </a>
        </ChamadaRepo>
      </section>

      <ProjectFooter label="Próximo projeto" to="/projetos/jmeter" title="Até onde este portfólio aguenta?" />
    </div>
  )
}
