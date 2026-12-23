# fluig-agent-skills

Pacote de **Agent Skills** para desenvolvimento de customizações da plataforma **Fluig**. Reúne, em um único lugar autocontido, o **conhecimento permanente** ("o que é") e os **procedimentos especializados** ("como fazer") que um agente de IA (Kiro, Claude Code, ChatGPT, Gemini CLI e similares) precisa para ajudar desenvolvedores externos a **criar, modernizar e revisar** código Fluig com qualidade.

Todo o conteúdo é baseado em **APIs, convenções e recursos públicos e oficiais** do Fluig, voltados à customização externa.

## Versão do Fluig

As skills foram **testadas com o Fluig 2.0.0 (Voyager) ou superior**. Para versões anteriores, APIs, convenções e recursos do Style Guide podem divergir — nesses casos, **considere revisão redobrada** do código gerado e valide sempre contra a documentação oficial da sua versão.

## ⚠️ Aviso legal

> **A TOTVS NÃO PODERÁ SER RESPONSABILIZADA EM QUALQUER CASO DE MAL FUNCIONAMENTO DE SEUS PRODUTOS, SERVIÇOS OU SOLUÇÕES DECORRENTE DA UTILIZAÇÃO DE CÓDIGO GERADO POR FERRAMENTAS DE INTELIGÊNCIA ARTIFICIAL. TODO CÓDIGO GERADO DEVERÁ SER ANALISADO, REVISADO, VALIDADO E TESTADO PELO USUÁRIO ANTES DE SUA UTILIZAÇÃO. AS INFORMAÇÕES E MATERIAIS DISPONIBILIZADOS TÊM CARÁTER ORIENTATIVO E NÃO SUBSTITUEM A DOCUMENTAÇÃO OFICIAL NEM AS DIRETRIZES ADQUIRIDAS DIRETAMENTE DOS CANAIS OFICIAIS DE SUPORTE DA TOTVS.**

## Propósito

O objetivo não é documentar o Fluig por completo, e sim oferecer um conjunto enxuto e especializado que:

- Concentra o conhecimento permanente da plataforma em `context/` (fonte única de verdade).
- Oferece skills focadas em `skills/`, cada uma com responsabilidade única.
- Aponta para exemplos mínimos de referência em `examples/`.

A filosofia central que organiza o pacote:

- **Contexto** responde **"o que é"** — conhecimento permanente sobre a plataforma. Vive em `context/` e é a fonte única de verdade.
- **Skills** respondem **"como fazer"** — procedimentos passo a passo para uma tarefa específica. Vivem em `skills/<nome>/SKILL.md` e são selecionadas pela `description` do seu frontmatter.
- **Exemplos** mostram **"como se parece"** — trechos de código mínimos de referência em `examples/`.

As skills **não duplicam** o conteúdo do contexto: elas o **referenciam** como fonte de verdade e mantêm apenas um resumo executivo do necessário para a tarefa. Para layouts, a política de `application.info`, incluindo `application.uilayout` e propriedades `slot.*`, está em [context/architecture.md](context/architecture.md); o delta da Store está em [context/partner-store-conventions.md](context/partner-store-conventions.md) e [context/partner-store-review-rules.md](context/partner-store-review-rules.md).

## Personas

O agente que consome este pacote atua como o Agente Especialista em Desenvolvimento Fluig (TOTVS) e atende dois perfis de desenvolvedor. Antes de criar, modernizar ou revisar qualquer artefato, ele classifica a persona pela cascata descrita em [`context/persona-routing.md`](context/persona-routing.md) e aplica sempre as regras técnicas base de [`context/platform-constitution.md`](context/platform-constitution.md). As regras da Store **nunca** são misturadas no código de um Consultor.

- **Consultor (Cliente):** solução exclusiva para uma empresa (empregador ou cliente), sem publicar na Store — usa o core de `context/` + `platform-constitution.md` (e `backend-java-maven.md` quando a estrutura for Maven/Java).
- **Parceiro (Store):** produto publicado na Store do TOTVS Fluig (App Review) — usa o core + os arquivos `partner-store-*.md`, com prefixo obrigatório e relatório de pré-review persistido.

## Estrutura

```text
fluig-agent-skills/
├── README.md, AGENTS.md, CLAUDE.md   # arquivos de entrada — "por onde começar"
├── context/                          # conhecimento permanente — "o que é" (fonte única de verdade)
│   ├── architecture.md               # artefatos, pontos de extensão, estrutura de pastas
│   ├── technologies.md               # tecnologias públicas (ES6+, libs client-side, runtime)
│   ├── conventions.md                # padrões de código, i18n, segurança, REST público
│   ├── conventions-form.md           # convenções de Form: estrutura, campos, Pai x Filho, i18n de forms
│   ├── style-guide.md                # componentes, grid, helpers e variáveis CSS do Style Guide
│   ├── business-components.md        # Componentes de Negócio nativos a reusar
│   ├── datasets-nativos.md           # datasets nativos do Fluig a reusar
│   ├── processo-bpm.md               # processos BPM, formulários e ciclo de vida de workflow
│   ├── writing-style-guide.md        # estilo de escrita para a documentação do pacote
│   ├── backend-java-maven.md         # backend Java e projeto Maven multi-módulo — genérico para qualquer persona
│   ├── frontend-angular.md           # widgets Angular 21/22 — genérico para qualquer persona
│   ├── platform-constitution.md      # as 3 regras técnicas base, válidas para toda persona
│   ├── persona-routing.md            # cascata de classificação Parceiro × Consultor
│   ├── partner-store-architecture.md       # arquitetura/provisionamento exclusivo de Parceiro (Store)
│   ├── partner-store-conventions.md        # convenções exclusivas de Parceiro (prefixo, application.info, versionamento)
│   ├── partner-store-review-rules.md       # regras de revisão de Parceiro para o App Review da Store
│   ├── partner-form-review-rules.md        # política de pré-review de formulários de Parceiro
│   ├── partner-rest-review-rules.md        # política de pré-review da camada REST de Parceiro
│   ├── partner-process-review-rules.md     # política de pré-review de código de processo de Parceiro
│   └── references/                   # tabelas de referência (ícones, slots de layouts nativos, etc.)
├── skills/                           # procedimentos especializados — "como fazer"
│   └── <nome>/SKILL.md               # cada skill é um diretório com um SKILL.md
├── examples/                         # referências concretas mínimas — "como se parece"
│   ├── activation/
│   ├── angular/
│   ├── component/
│   ├── dataset/
│   ├── form/
│   ├── layout/
│   ├── widget/
│   └── wizard/
└── docs/                             # prompts de uso por skill — "como acionar"
    └── <nome>/README.md              # prompts de exemplo para acionar a skill
```

## Como usar

Fluxo de consumo por um agente de IA:

1. **Comece pela entrada.** Leia este `README.md` (ou `AGENTS.md` / `CLAUDE.md`, conforme o agente) para entender o propósito e a navegação do pacote.
2. **Selecione a skill.** Identifique a tarefa do desenvolvedor e escolha a skill cuja `description` (no frontmatter do `SKILL.md`) corresponde ao que fazer e quando usar.
3. **Leia o contexto.** A skill referencia os arquivos de `context/` relevantes como fonte de verdade — consulte-os para convenções, tecnologias e regras.
4. **Consulte os exemplos.** Use `examples/` como referência concreta mínima do artefato em questão.
5. **Produza o código** seguindo as convenções oficiais descritas no contexto.

> **Método: investigar → planejar → gerar.** Antes de gerar, não vá pelo instinto. Confirme na fonte (`context/` e documentação oficial) os **nomes exatos** de API, método e campo — não assuma assinaturas (ex.: `FLUIGC.message.prompt` não existe), nem que o nome de um `field` pedido é a chave do objeto retornado, nem qual método traz o dado certo (ex.: código × nome do usuário). Planeje de onde vêm os dados e com que nomes chegam; só então gere. Na dúvida, **confirme ou pergunte — nunca invente.**

## Compatível com várias ferramentas de IA

Este pacote **não é exclusivo de uma única ferramenta de IA**. Ele foi escrito no padrão aberto **Agent Skills** (pastas com `SKILL.md` + contexto e exemplos referenciados por caminho relativo), então funciona com qualquer agente de IA capaz de consumir esse tipo de material — GitHub Copilot, Claude Code, Kiro, ChatGPT, Gemini CLI e similares.

A única exigência é **adaptar a disposição das pastas à estrutura que cada ferramenta espera**. Os princípios que valem para todas:

- Mantenha `skills/`, `context/` e `examples/` **lado a lado**, preservando os **caminhos relativos** que as skills usam (ex.: `../../context/conventions.md`). Se os caminhos quebrarem, as skills não encontram a fonte de verdade.
- Posicione o `AGENTS.md` (ou o arquivo de instrução equivalente da ferramenta, como `CLAUDE.md`) no local que o agente lê primeiro — normalmente a **raiz do projeto** — e ajuste as referências de caminho conforme onde você colocou as pastas.
- Cada ferramenta descobre skills em locais próprios (veja a documentação do seu agente). Copie ou aponte o pacote para esse local mantendo a estrutura acima.

A seção a seguir detalha o exemplo do GitHub Copilot no VS Code; use-a como modelo e ajuste os caminhos para a sua ferramenta.

## Modelos de IA recomendados

A qualidade do resultado depende **diretamente** do modelo de IA usado pelo agente. Estas skills envolvem raciocínio sobre múltiplos arquivos, seguir convenções e gerar código correto — tarefas em que **modelos "básicos", pequenos ou econômicos tendem a entregar resultados ruins** (ignoram convenções, inventam APIs, quebram caminhos relativos).

**Critério (o que importa, independentemente da geração):** prefira o **modelo de raciocínio mais capaz** disponível no seu agente — um que lide bem com **contexto de múltiplos arquivos**, **siga convenções à risca** e **não invente APIs**. Use sempre a **versão de topo mais recente** de cada família (evite as variantes econômicas descritas abaixo).

> **Exemplos ilustrativos (vigentes em outubro de 2026 — a lista envelhece; valem como referência, não como requisito):** Anthropic Claude Opus/Sonnet da geração mais recente; OpenAI GPT de topo / linha de raciocínio (o-series); Google Gemini Pro mais recente. Ao ler isto no futuro, troque mentalmente por **o modelo de ponta equivalente da data** — o que vale é o critério acima, não o nome da versão.

Evite variantes "mini", "nano", "flash-lite", "instant" ou modelos antigos para estas tarefas — elas priorizam custo/velocidade em detrimento da precisão de que as skills dependem. Se o orçamento exigir um modelo menor, **revise o resultado com atenção redobrada** e valide sempre contra os arquivos de `context/`.

> A disponibilidade de cada modelo varia por ferramenta e plano. Consulte a documentação do seu agente para saber quais modelos ele oferece e como selecioná-los.

## Uso com VS Code + GitHub Copilot

O GitHub Copilot no VS Code suporta o padrão aberto **Agent Skills**: cada skill é uma pasta com um `SKILL.md`, descoberta automaticamente em locais fixos. Como o pacote já segue esse formato, basta posicioná-lo onde o Copilot procura.

O Copilot descobre **skills de projeto** em `.github/skills/` (também aceita `.claude/skills/` e `.agents/skills/`). Como as nossas skills referenciam os arquivos de `context/` e `examples/` por **caminho relativo** (ex.: `../../context/conventions.md`), o `context/` e o `examples/` precisam ficar em uma posição que preserve esses caminhos. A forma mais segura é replicar a estrutura `skills/` + `context/` + `examples/` lado a lado dentro de `.github/`.

Já o **`AGENTS.md`** é uma instrução de repositório (não é uma skill) e **deve ficar na raiz do projeto** (`seu-projeto/AGENTS.md`) — o Copilot usa o `AGENTS.md` mais próximo na árvore de diretórios, e a raiz é o local canônico e mais previsível:

```text
seu-projeto/
├── AGENTS.md                   # instrução de repositório — fica na RAIZ do projeto
└── .github/
    ├── copilot-instructions.md # instrução para o copilot 
    ├── skills/                 # copie o skills/ deste pacote
    │   └── <nome>/SKILL.md
    ├── context/                # copie o context/ deste pacote (os 19 .md + references/)
    │   ├── architecture.md
    │   ├── technologies.md
    │   ├── conventions.md
    │   ├── conventions-form.md
    │   ├── style-guide.md
    │   ├── ...                  # business-components, datasets-nativos, processo-bpm,
    │   │                        # writing-style-guide, backend-java-maven,
    │   │                        # frontend-angular,
    │   │                        # platform-constitution, persona-routing,
    │   │                        # partner-form-review-rules, partner-rest-review-rules,
    │   │                        # partner-process-review-rules
    │   ├── partner-store-*.md   # camada Parceiro/Store (architecture/conventions/review-rules)
    │   └── references/
    └── examples/               # copie o examples/ deste pacote
        ├── widget/
        ├── layout/
        ├── form/
        ├── dataset/
        ├── angular/
        ├── activation/
        ├── component/
        └── wizard/
```

Com essa disposição os links relativos das skills resolvem corretamente:

- De `.github/skills/<skill>/SKILL.md`, o caminho `../../context/conventions.md` resolve para `.github/context/conventions.md`.
- De um asset em `.github/skills/<skill>/assets/`, o caminho `../../../context/conventions.md` resolve para `.github/context/conventions.md`.

> **Atenção aos caminhos do `AGENTS.md`:** o `AGENTS.md` deste pacote referencia `context/`, `skills/` e `examples/` por caminho relativo. Ao colocá-lo na raiz com as pastas em `.github/`, ajuste essas referências para apontar para `.github/context/...`, `.github/skills/...` e `.github/examples/...`.

> **Sobre o `copilot-instructions.md` — dois locais, não confunda:** **neste pacote** ele é um **arquivo de entrada** e fica na **raiz** (ao lado de `AGENTS.md`, `CLAUDE.md`, `README.md`, `CONTRIBUTING.md`), com links `context/...` que resolvem a partir da raiz. Já o **GitHub Copilot** lê o arquivo de instruções do seu projeto em **`.github/copilot-instructions.md`** — então, ao instalar, **copie-o para `.github/`** (como na árvore acima) e ajuste os caminhos `context/...` para `.github/context/...`, do mesmo modo que o `AGENTS.md`.

> **Importante:** o campo `name` no frontmatter de cada `SKILL.md` **deve ser igual ao nome da pasta** da skill (já é o caso neste pacote). Nomes divergentes fazem a skill falhar silenciosamente ao carregar.

### Passo a passo

1. Crie a pasta `.github/` no seu projeto (se ainda não existir).
2. Copie as pastas `skills/`, `context/` e `examples/` deste pacote para dentro de `.github/`.
3. No VS Code, abra o chat do Copilot e digite `/` — as skills aparecem como slash commands (ex.: `/fluig-scaffolding-widget`, `/fluig-code-review`). Você também pode rodar **Chat: Open Customizations** na paleta de comandos para visualizar e gerenciar as skills.
4. Invoque uma skill com contexto adicional, por exemplo: `/fluig-scaffolding-widget widget de notificações`.

> **Escopo de projeto vs. pessoal:** `.github/skills/` deixa as skills versionadas e isoladas no projeto — ideal para testes e para o time. Para reusar as skills em vários projetos, há também os locais pessoais (`~/.copilot/skills/`, `~/.claude/skills/`, `~/.agents/skills/`); nesse caso, o `context/` e o `examples/` também precisam ficar em uma posição que preserve os caminhos relativos. Alternativamente, o setting `chat.agentSkillsLocations` permite apontar outras pastas de skills, mas ele não altera a resolução dos links para `context/` — por isso a estrutura lado a lado continua sendo o caminho mais seguro.

## Arquivos de contexto disponíveis

| Arquivo | Responde |
|---------|----------|
| `context/architecture.md` | O modelo conceitual dos artefatos (widget, layout, form, dataset), seus pontos de extensão públicos, o ciclo de vida visível ao código e a estrutura oficial de pastas/arquivos (incluindo o projeto Fluig Studio). |
| `context/technologies.md` | As tecnologias públicas de customização: ES6+, bibliotecas client-side (jQuery, Kendo UI, Bootstrap), Fluig Style Guide e o runtime de scripting server-side. |
| `context/conventions.md` | Padrões de código, convenções de widget, i18n, segurança via APIs públicas e chamadas REST públicas. |
| `context/conventions-form.md` | Convenções de Form: estrutura base, campos, tabela Pai x Filho e i18n de formulários (`i18n.translate`). |
| `context/style-guide.md` | Componentes, grid, helpers e utilitários do Fluig Style Guide, além das variáveis CSS de tema (`var(--fs-color-*)`). |
| `context/processo-bpm.md` | Processos BPM: formulários de processo, eventos server-side e ciclo de vida de workflow. |
| `context/writing-style-guide.md` | Terminologia e estilo de escrita oficiais TOTVS para textos visíveis ao usuário e documentação. |
| `context/business-components.md` | Componentes de Negócio nativos do Fluig a reusar em vez de recriar. |
| `context/datasets-nativos.md` | Datasets nativos do Fluig disponíveis para reuso. |
| `context/backend-java-maven.md` | Backend Java e projeto Maven multi-módulo (empacotamento EAR, dependências/plugins Maven, Nexus, JNDI, `ServiceLocator`, DAO, persistência, multi-tenant, respostas REST e i18n na camada Java). Genérico para qualquer persona. |
| `context/frontend-angular.md` | Widgets Angular 21 e 22: detecção de versão e perfil do projeto (gerado pelo `fluig-angular-plugin` ou genérico), integração com o Fluig (instâncias, contexto, rotas, i18n, HTTP, build), arquitetura, segurança, performance, acessibilidade, testes, modernização e anti-padrões. Genérico para qualquer persona. |
| `context/platform-constitution.md` | As 3 regras técnicas base válidas para toda persona: i18n em `.js`, chamadas REST via `fetch`, sintaxe do `SuperWidget.extend`, com a exceção para bundles de framework (Angular). |
| `context/persona-routing.md` | A cascata de classificação da persona do desenvolvedor (Parceiro × Consultor). |
| `context/partner-store-architecture.md`, `context/partner-store-conventions.md`, `context/partner-store-review-rules.md`, `context/partner-form-review-rules.md`, `context/partner-rest-review-rules.md`, `context/partner-process-review-rules.md` | Camada exclusiva da persona Parceiro (Store): arquitetura e provisionamento do módulo de configuração, convenções e prefixo de parceiro, regras de App Review e políticas de pré-review de formulários, REST e código de processo. |

## Skills disponíveis

27 skills agrupadas por intenção (6 geração, 8 modernização, 13 revisão). Cada uma vive em `skills/<nome>/SKILL.md` e é selecionada pela sua `description`.

### Geração — "criar código novo"

| Skill | O que faz |
|-------|-----------|
| `fluig-scaffolding-widget` | Gera o esqueleto de um Widget WCM com `SuperWidget.extend`. |
| `fluig-scaffolding-layout` | Gera o esqueleto de um Layout WCM com declaração de slots/regiões. |
| `fluig-scaffolding-form` | Gera o esqueleto de um Form (campos, view e eventos). |
| `fluig-scaffolding-dataset` | Gera o esqueleto de um Dataset via API pública de Dataset. |
| `fluig-scaffolding-angular` | Cria uma widget Angular pelo CLI do Fluig (`fluig widget create --type angular`), com os imports do bundle conforme a versão da plataforma. Só quando o pedido menciona Angular. |
| `fluig-develop-angular` | Implementa funcionalidades (páginas, componentes, serviços, dados, formulários, i18n) numa widget Angular 21/22 que já existe, no padrão do projeto e da versão detectados. Não cria a widget. |

### Modernização — "melhorar o que existe"

| Skill | O que faz |
|-------|-----------|
| `fluig-migrate-jquery-es6` | Migra código jQuery para JavaScript ES6+. |
| `fluig-optimize-performance` | Otimiza a performance de código frontend. |
| `fluig-improve-accessibility` | Melhora a acessibilidade de markup/UI. |
| `fluig-validate-security` | Sanitiza entradas e previne vulnerabilidades (XSS e afins). |
| `fluig-dark-mode` | Adapta estilos ao modo escuro com variáveis CSS de tema. |
| `fluig-internationalization` | Aplica i18n, externalizando texto visível. |
| `fluig-style-guide-helpers` | Substitui CSS customizado por helpers do Style Guide. |
| `fluig-modernize-angular` | Moderniza código de uma widget Angular para o padrão atual da versão instalada, um arquivo por vez, com os schematics oficiais e sem mudar a arquitetura de projetos do plugin sem pedido. |

### Revisão — "avaliar antes do merge"

| Skill | O que faz |
|-------|-----------|
| `fluig-code-review` | Revisão geral de qualidade de código Fluig. |
| `fluig-review-performance` | Revisão focada em performance. |
| `fluig-review-security` | Revisão de segurança conforme OWASP Top 10. |
| `fluig-review-accessibility` | Revisão de acessibilidade alinhada às WCAG. |
| `fluig-best-practices` | Revisão de **manutenibilidade/arquitetura** (modularização, responsabilidade única, nomenclatura, organização, reuso) — não cobre segurança/performance/acessibilidade. |
| `fluig-review-angular` | Revisão de uma widget **Angular 21/22** (integração com o Fluig, arquitetura, reatividade, segurança, performance, acessibilidade e testes), considerando a versão e o perfil do projeto. Vale para Consultor e Parceiro. |
| `fluig-code-review-partner-component` | Pré-review da **estrutura** do projeto Maven de uma solução de Parceiro para a Store (POMs, EAR, `component.xml`, `pages.xml`, versionamento, prefixo). Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-widgets` | Pré-review dos **widgets** de uma solução de Parceiro para a Store (`application.info` da Store, JS/FTL/CSS, segurança e performance frontend, ícones, Componentes de Negócio). Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-layout` | Pré-review dos **layouts WCM** de uma solução de Parceiro para a Store (`application.info`, `layout.ftl`, slots, CSS, i18n e descritores web), com inventário de escopo e Tracker de Cobertura. Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-form` | Pré-review de cada **formulário** de uma solução de Parceiro para a Store (HTML, eventos, arquivos de locale e recursos diretamente vinculados), com relatório por formulário e deduplicação dos achados base e delta. Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-rest` | Pré-review da **camada REST JAX-RS** de uma solução de Parceiro para a Store (endpoints, autenticação e autorização, tenant, contratos HTTP, erros, logs, i18n Java, dependências e APIs públicas), sem revisar a implementação interna de `service` ou `entity`. Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-datasets` | Pré-review dos datasets customizados (Rhino/ES5) de uma solução de Parceiro (Store): grava o relatório `pre-review-dataset-AAAA-MM-DD.md` por severidade, sem reescrever o código. Exclusiva da persona Parceiro. |
| `fluig-code-review-partner-process` | Pré-review dos códigos e scripts diretamente vinculados a processos de uma solução de Parceiro (Store): grava um relatório por processo, revisando eventos server-side e Atividades de Serviço. Não avalia BPM, diagrama BPMN, modelagem, etapas, transições, workflow ou desenho de processo. Exclusiva da persona Parceiro. |


As skills de revisão classificam os achados por severidade e referenciam a regra correspondente nos arquivos de `context/`.

## Exemplos disponíveis

`examples/` contém referências mínimas por tipo de artefato. Cada exemplo é um trecho de código curto que reflete as APIs e convenções descritas em `context/`.

- **Com skill de geração (scaffolding) hoje:** `widget/`, `layout/`, `form/`, `dataset/` — os quatro artefatos cobertos pelas skills `fluig-scaffolding-*`.
- **Widgets Angular:** `angular/` — trechos usados pelas skills `fluig-develop-angular`, `fluig-modernize-angular` e `fluig-review-angular` (serviço de dados, página no padrão do `fluig-angular-plugin`, componente standalone e contexto da plataforma).
- **Referência de contexto (sem skill de geração própria ainda):** `activation/`, `component/` e `wizard/` — artefatos da camada de **Parceiro (Store)** que existem como exemplo/fonte de verdade, mas cuja skill de *geração* dedicada **ainda será criada** (roadmap). Enquanto isso, use o exemplo como molde e o `context/` como regra.

## Feedback da comunidade

Este pacote evolui com quem o usa. **Tem feedback? Envie para nós.** Sugestões, correções, novos casos de uso ou relatos do que funcionou (ou não) com determinada ferramenta ou modelo são muito bem-vindos.

- Abra uma **issue** ou um **pull request** no repositório.
- Descreva, quando possível, a ferramenta de IA e o modelo utilizados, o resultado obtido e o esperado.

Seu retorno ajuda a manter as skills úteis, precisas e alinhadas às práticas oficiais do Fluig.
