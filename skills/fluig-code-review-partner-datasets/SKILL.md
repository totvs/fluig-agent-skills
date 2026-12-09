---
name: fluig-code-review-partner-datasets
description: Revisa em modo somente leitura os datasets customizados (Rhino/ES5) de uma solução de Parceiro destinada à Store do TOTVS Fluig e grava um relatório pre-review-dataset-AAAA-MM-DD.md por severidade (Crítico → Baixo), com cobertura de 100% dos arquivos lidos — funções nomeadas e tipo do dataset, tratamento de fields/constraints/sortFields, segurança de SQL, classes internas proibidas, chamadas em laço (N+1), multi-empresa, credenciais e valores fixos, sintaxe do Rhino, logs, prefixo de parceiro, local e registro no component.xml e datasource interno da plataforma. NÃO revisa widgets (skill fluig-code-review-partner-widgets) nem a estrutura Maven/EAR, a sincronia de versão entre descritores e os demais campos do component.xml (skill fluig-code-review-partner-component). Exclusiva da persona Parceiro (Store). Use antes do App Review/submissão à Store, quando o desenvolvedor pedir auditoria dos datasets sem reescrever o código.
argument-hint: o caminho raiz do componente Maven (pasta que contém o POM raiz com <packaging>pom</packaging>)
---

# Revisão de Datasets de Parceiro Fluig

Skill de **como fazer** a revisão dos datasets customizados de uma solução de
Parceiro. Ela **não duplica** regra técnica: o detalhe ("o que é") vive em
`context/` e é apenas **referenciado** por caminho relativo. A skill é **somente
leitura** — diagnostica e recomenda, nunca altera o projeto revisado.

## Passo 0 — Estrutura e Persona

Antes de revisar, identifique a **estrutura do projeto** seguindo
[Detecção de estrutura do projeto](../../context/architecture.md#detecção-de-estrutura-do-projeto)
e emita `Estrutura: <Studio|Maven|Híbrida> (motivo)`. A estrutura **não** define a
persona.

Em seguida, classifique a persona pela cascata de
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Emita `Persona: <Parceiro|Consultor> (motivo)` antes de
continuar. Quando acionada por uma orquestração que já classificou a persona, use
a persona recebida e não a reclassifique.

- **Parceiro:** prossiga com o procedimento abaixo.
- **Consultor:** esta skill **não se aplica** — ela é exclusiva de soluções
  destinadas à Store (prefixo de parceiro, registro no `component.xml`, datasource
  interno da plataforma). Responda **"não se
  aplica"**, informe que a skill é exclusiva da Store e **não grave relatório**.
- **Ambíguo:** pare e pergunte antes de continuar.

## Objetivo

Revisar, em modo **somente leitura**, os datasets customizados de uma solução de
Parceiro para a Store e produzir um **relatório único** por severidade
(Crítico → Baixo), com **cobertura de 100% dos arquivos lidos** e um parecer final
de publicação. A skill localiza o POM raiz, mapeia os módulos que contêm datasets,
monta um inventário e aplica diretamente as regras Core (qualquer dataset Rhino) e
as regras Delta Store (exclusivas da Store), sempre referenciadas de `context/`.

## Escopo e Fronteira (o que NÃO é desta skill)

| Dentro do escopo | Fora do escopo — encaminhar para |
|------------------|-----------------------------------|
| `.js` de dataset em `{artifactId}-config/src/main/resources/dependencyFiles/datasets/` e `.js` de dataset fora desse local (ex.: `datasets/` na raiz) | — |
| Leitura do `component.xml` apenas para verificar o registro do dataset | — |
| JS/FTL/CSS e `application.info` de widget | skill `fluig-code-review-partner-widgets` |
| POMs, módulos, empacotamento EAR, demais campos do `component.xml`, `pages.xml`, integridade de cada `<dependency>` com o arquivo físico, sincronia de versão entre descritores | skill `fluig-code-review-partner-component` |
| Layouts, formulários, eventos, REST e wizard | revisão do artefato correspondente, com as skills de revisão aplicáveis |
| Revisão do **projeto inteiro** (estrutura + conteúdo numa passada) | composição manual: as revisões por artefato, uma por vez, consolidadas ao final (fatiamento de operações em massa do `AGENTS.md`) |

Esta skill aplica as regras diretamente de `context/` e **não delega** às skills de
revisão de frontend (`fluig-code-review`, `fluig-review-security`,
`fluig-review-performance`), que tratam código de navegador e não cobrem o Rhino.
Quando o pedido for revisar widget, componente ou o projeto inteiro, informe que
está fora do escopo e indique a skill correspondente.

## Quando Usar

- Antes do **App Review** / submissão do componente à Store.
- Quando o desenvolvedor pedir **auditoria dos datasets** de uma solução de
  Parceiro sem reescrever o código.
- Para diagnosticar segurança de SQL, uso de classes internas, chamadas em laço,
  isolamento por empresa e conformidade de prefixo e registro dos datasets.
- Para conferir se cada dataset está no local esperado e é instalado na ativação
  do componente.

Para revisar widgets, use `fluig-code-review-partner-widgets`; para a montagem do
projeto Maven, use `fluig-code-review-partner-component`.

## Entradas Esperadas

| Entrada | Obrigatoriedade | Descrição |
|---------|-----------------|-----------|
| Caminho raiz do componente Maven | **Obrigatória** | Pasta que contém o POM raiz com `<packaging>pom</packaging>`. |
| Foco / sintoma | Opcional | Área observada que orienta a priorização, sem reduzir a cobertura de 100% dos arquivos. |

Dado crítico ausente ou ambíguo (ex.: prefixo de parceiro vigente) → a skill
**interrompe e pergunta**, sem inventar valores. Se o POM raiz não for encontrado,
informe que o caminho não é um componente Maven Fluig válido e encerre. Se nenhum
dataset for encontrado, informe "Nenhum artefato encontrado" e encerre sem gravar
relatório vazio.

## Contexto de Referência (Fonte de Verdade)

Ler antes de executar — **não reproduzir** o conteúdo; a regra vive em `context/`:

| Domínio | Referência |
|---------|------------|
| Regras Core de dataset (C01 a C28), Decisão de volume do N+1, Mapa de Dependências e o que não gera achado | [conventions.md](../../context/conventions.md) — [Classificação de dataset server-side (review)](../../context/conventions.md#classificação-de-dataset-server-side-review), [Decisão de volume (N+1)](../../context/conventions.md#decisão-de-volume-n1), [Mapa de Dependências](../../context/conventions.md#mapa-de-dependências), [O que não gera achado](../../context/conventions.md#o-que-não-gera-achado) |
| Nomenclatura, cadeia de datasets, valores fixos de ambiente e SSL/TLS | [conventions.md](../../context/conventions.md) — [Nomenclatura de Dataset](../../context/conventions.md#nomenclatura-de-dataset), [Anti-padrão "Dataset chamando Dataset"](../../context/conventions.md#anti-padrão-dataset-chamando-dataset), [Sem valores fixos de ambiente](../../context/conventions.md#sem-valores-fixos-de-ambiente), [URLs externas com SSL/TLS](../../context/conventions.md#urls-externas-com-ssltls) |
| Contrato do dataset (funções nomeadas, `fields`/`constraints`/`sortFields`, constraints de controle, quem aplica o filtro) | [architecture.md](../../context/architecture.md) — [Dataset](../../context/architecture.md#dataset) |
| Sintaxe do Rhino e interoperabilidade com Java | [technologies.md](../../context/technologies.md) — [Runtime Rhino](../../context/technologies.md#runtime-rhino-sintaxe-rígida-não-é-es6), [Interoperabilidade com Java](../../context/technologies.md#interoperabilidade-com-java-rhino) |
| Isolamento por empresa (multi-tenant) | [backend-java-maven.md](../../context/backend-java-maven.md) — [Multi-Empresa](../../context/backend-java-maven.md#multi-empresa-securityservice) |
| Datasets nativos e filtro pela PK e por `companyId` | [datasets-nativos.md](../../context/datasets-nativos.md) — [Performance](../../context/datasets-nativos.md#performance-filtrar-pela-chave-primária-pk-e-pela-empresa-companyid) |
| Local e registro do dataset no `component.xml` (`dependencyFiles/datasets/`) | [partner-store-architecture.md](../../context/partner-store-architecture.md) — [Datasets do componente](../../context/partner-store-architecture.md#datasets-do-componente-dependencyfilesdatasets) |
| Prefixo de parceiro e persistência do prefixo | [partner-store-conventions.md](../../context/partner-store-conventions.md) — [§ 6.2](../../context/partner-store-conventions.md#62-aplicação-por-tipo-de-artefato), [§ 6.4](../../context/partner-store-conventions.md#64-persistência-este-arquivo-é-a-memória-permanente-do-prefixo) |
| Delta Store de dataset (S01 a S09), credenciais, valores fixos, SSL/TLS, recomendações seguras, anti-falso-positivo, volumetria, empacotamento e metodologia do relatório | [partner-store-review-rules.md](../../context/partner-store-review-rules.md) — [§ 2](../../context/partner-store-review-rules.md#2-credenciais-e-tokens-expostos), [§ 10](../../context/partner-store-review-rules.md#10-classificação-de-achados--app-review), [§ 14](../../context/partner-store-review-rules.md#14-recomendações-de-correção-seguras), [§ 16](../../context/partner-store-review-rules.md#16-valores-fixos-de-ambiente-hardcode-proibido), [§ 18](../../context/partner-store-review-rules.md#18-ssltls-obrigatório-em-serviços-externos), [§ 22](../../context/partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo), [§ 23](../../context/partner-store-review-rules.md#23-contagem-e-classificação-de-chamadas-síncronas-volumetria), [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências), [§ 28](../../context/partner-store-review-rules.md#28-java-build-e-empacotamento--exigências-da-store), [§ 32](../../context/partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal) |

Esta skill produz **apenas achados `origem = delta`** e **não delega** a skills base:
a análise de widgets e da estrutura Maven pertence às revisões listadas em
"Escopo e Fronteira".

## Estrutura de Saída

Um **relatório Markdown único** que segue o contrato transversal de pré-review em
[§ 32](../../context/partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal):

- **Cabeçalho de pré-review** ([§ 32.9](../../context/partner-store-review-rules.md#329-natureza-de-pré-review-não-é-aprovação) / [§ 32.10](../../context/partner-store-review-rules.md#3210-persistência-do-relatório-em-arquivo-md)): marca de pré-review (não significa aprovação e não substitui o App Review oficial), escopo, Parecer e contagem por severidade.
- **Ordem fixa** ([§ 32.3](../../context/partner-store-review-rules.md#323-ordem-fixa-das-seções-do-relatório)): Resumo → Tracker de Cobertura → Achados por Severidade (Crítico → Baixo) → Pontos Positivos → Plano de Ação Priorizado → Parecer Final.
- **Inventário e Mapa de Dependências:** o relatório inclui o inventário (por dataset: localização, total de linhas, tipo e funções nomeadas presentes) e o [Mapa de Dependências](../../context/conventions.md#mapa-de-dependências).
- **Contrato de cada achado** ([§ 32.4](../../context/partner-store-review-rules.md#324-contrato-de-conteúdo-de-cada-achado)): `categoria`, `arquivo:linha`, `severidade`, `impacto`, `evidência` (3 a 15 linhas reais), `recomendação` segura ([§ 14](../../context/partner-store-review-rules.md#14-recomendações-de-correção-seguras)), `referência` a `context/` e `origem` — aqui sempre `delta`.
- **Tracker de Cobertura** ([§ 32.2](../../context/partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura)): `arquivo` × `linhas` × `lido100` (`✅`/`❌`); qualquer `❌` marca **"NÃO CONCLUÍDO — Cobertura Incompleta"** e lista os arquivos não lidos.
- **Parecer Final** ([§ 32.5](../../context/partner-store-review-rules.md#325-parecer-final)): exatamente um de **Provável Aprovação** \| **Atenção** \| **Correções Obrigatórias**.
- **Aviso de escopo** ([§ 32.7](../../context/partner-store-review-rules.md#327-aviso-de-escopo-pré-review-não-substitui-o-app-review)): o Resumo declara que a análise cobre **apenas datasets** e **não garante aprovação na Store**.
- **Severidade calibrada** ([§ 32.8](../../context/partner-store-review-rules.md#328-calibração-de-severidade-não-inflar-além-do-que-reprova)): Crítico só para o que impede aprovação ou instalação; na dúvida, severidade menor com "VERIFICAR MANUALMENTE".
- **Tom colaborativo** ("Identificamos...", "Sugerimos...") e nome do arquivo `pre-review-dataset-<AAAA-MM-DD>.md`, gravado na raiz do alvo.

## Regras Aplicáveis

Índice de links. Cada verificação tem **uma única seção dona** em `context/`; esta
skill só indica o ID, o nome curto e o link. Para severidade, critério e
recomendação, abra a seção indicada. Ordem fixa: **Core primeiro (C01 a C28),
Delta Store depois (S01 a S09)**.

### Core — qualquer dataset Rhino (C01 a C28)

Tabela de origem: [conventions.md › Classificação de dataset server-side (review)](../../context/conventions.md#classificação-de-dataset-server-side-review).

| ID | Verificação (nome curto) | Seção dona |
|----|--------------------------|------------|
| C01 | Funções nomeadas presentes | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C02 | Tipo do dataset (REST, SOAP, Utilitário, Lista/Consulta) | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C03 | `fields`/`constraints`/`sortFields` sem tratamento de `null` | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C04 | Constraint de controle tratada como filtro de coluna | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C05 | Constraint com `fieldName` que não é coluna | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C06 | `likeSearch` ignorado | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C07 | Dataset avançado ignora `fields`/`constraints`/`sortFields` | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C08 | Proxy SQL aberto | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C09 | Injeção de SQL por concatenação | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C10 | `com.totvs.technology.*` com `new` | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C11 | `java.util.Base64`, `Thread.sleep`, `java.lang.Thread` | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C12 | `java.net.*`/`java.io.*` para conexão externa | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |
| C13 | Multi-empresa sem filtro por empresa | [backend-java-maven.md § Multi-Empresa](../../context/backend-java-maven.md#multi-empresa-securityservice) |
| C14 | Multi-empresa indeterminável (VERIFICAR MANUALMENTE) | [partner-store-review-rules.md § 22](../../context/partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo) |
| C15 | Dataset nativo sem filtro por PK/`companyId` | [datasets-nativos.md § Performance](../../context/datasets-nativos.md#performance-filtrar-pela-chave-primária-pk-e-pela-empresa-companyid) |
| C16 | `getDataset` em laço sobre lista fixa e pequena | [Decisão de volume (N+1)](../../context/conventions.md#decisão-de-volume-n1) |
| C17 | `getDataset` em laço sobre volume dependente de dados (N+1) | [Decisão de volume (N+1)](../../context/conventions.md#decisão-de-volume-n1) |
| C18 | `getDataset` em laço com volume indeterminável | [Decisão de volume (N+1)](../../context/conventions.md#decisão-de-volume-n1) |
| C19 | Cadeia de datasets com 3 ou mais níveis | [Dataset chamando Dataset](../../context/conventions.md#anti-padrão-dataset-chamando-dataset) |
| C20 | Dataset consumido por 5 ou mais artefatos | [Mapa de Dependências](../../context/conventions.md#mapa-de-dependências) |
| C21 | Credencial literal no código | [partner-store-review-rules.md § 2](../../context/partner-store-review-rules.md#2-credenciais-e-tokens-expostos) |
| C22 | Valor fixo dependente do ambiente | [Sem valores fixos de ambiente](../../context/conventions.md#sem-valores-fixos-de-ambiente) |
| C23 | Serviço externo por `http://` | [URLs externas com SSL/TLS](../../context/conventions.md#urls-externas-com-ssltls) |
| C24 | Sintaxe ES6+ no Rhino | [technologies.md › Runtime Rhino](../../context/technologies.md#runtime-rhino-sintaxe-rígida-não-é-es6) |
| C25 | Valor Java com `===` / `.replace`/`.split` sem `String(...)` | [technologies.md › Interoperabilidade com Java](../../context/technologies.md#interoperabilidade-com-java-rhino) |
| C26 | Exceção sem dataset de erro | [architecture.md § Dataset](../../context/architecture.md#dataset) |
| C27 | Dataset que replica dataset nativo | [datasets-nativos.md](../../context/datasets-nativos.md) |
| C28 | Variável global sem uso | [Classificação de dataset](../../context/conventions.md#classificação-de-dataset-server-side-review) |

O que **não** gera achado (`var`, `==`, stub de `ServiceManager`, SDK público,
`InitialContext` de datasource próprio, cache global, ausência de função nomeada):
[O que não gera achado](../../context/conventions.md#o-que-não-gera-achado).

### Delta Store (S01 a S09)

Tabela de origem: [partner-store-review-rules.md § 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências).

| ID | Verificação (nome curto) | Seção dona |
|----|--------------------------|------------|
| S01 | Dataset sem prefixo de parceiro | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) · [conventions § 6.2](../../context/partner-store-conventions.md#62-aplicação-por-tipo-de-artefato) |
| S02 | Dois prefixos de parceiro no projeto | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) · [conventions § 6.4](../../context/partner-store-conventions.md#64-persistência-este-arquivo-é-a-memória-permanente-do-prefixo) |
| S03 | JNDI de `FluigDS`/`FluigDSRO` | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) |
| S04 | `.js` sem `<dependency>` no `component.xml` | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) · [Datasets do componente](../../context/partner-store-architecture.md#datasets-do-componente-dependencyfilesdatasets) |
| S05 | `<code>` diferente do nome do arquivo | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) · [Datasets do componente](../../context/partner-store-architecture.md#datasets-do-componente-dependencyfilesdatasets) |
| S06 | Dataset fora de `dependencyFiles/datasets/` sem wizard | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) · [§ 28](../../context/partner-store-review-rules.md#28-java-build-e-empacotamento--exigências-da-store) |
| S07 | Log de token ou senha | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) |
| S08 | Log sem prefixo `@NomeSolucao` | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) |
| S09 | Log `[DEBUG]` para produção | [§ 24](../../context/partner-store-review-rules.md#24-datasets--estrutura-classificação-e-mapa-de-dependências) |

### Anti-falso-positivo e calibração

Procedimento do portão, sem copiar a regra
([§ 22](../../context/partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo),
[§ 32.6](../../context/partner-store-review-rules.md#326-portão-de-deduplicação-base--delta),
[§ 32.8](../../context/partner-store-review-rules.md#328-calibração-de-severidade-não-inflar-além-do-que-reprova)):

- Leia o **arquivo real** antes de afirmar; nunca conclua só por nome ou padrão.
- **Rastreie a origem do valor** (próprio código, constraint, outro dataset, serviço
  externo) antes de fixar a severidade.
- Precedência em conflito: **exceção > segurança > domínio > genérica**.
- Origem ambígua → **Médio com "VERIFICAR MANUALMENTE"**.
- **Crítico** só para o que impede aprovação ou instalação.

## Política de Fallback

Na dúvida, **investigar mais**; sem dado ou padrão confirmado, **parar e perguntar** —
nunca inventar estrutura, valor ou achado.

| Condição | Resposta |
|----------|----------|
| Persona Consultor | Responder **"não se aplica"** (ver Passo 0) e encerrar sem relatório. |
| POM raiz não encontrado / caminho inválido | Informar que o caminho não é um componente Maven Fluig válido e **encerrar sem inventar estrutura**. |
| Nenhum dataset encontrado | Informar **"Nenhum artefato encontrado"** e encerrar, sem gravar relatório vazio. |
| Falha ao ler um arquivo do escopo | Registrar **❌** no Tracker, marcar **"NÃO CONCLUÍDO — Cobertura Incompleta"** e listar os arquivos não lidos ([§ 32.2](../../context/partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura)). |
| Dado crítico ausente (ex.: `groupId`/`artifactId`) | **Interromper**, listar o que falta e **perguntar**; nunca inventar valor. |
| Prefixo de parceiro vigente indeterminável | **Perguntar** ao desenvolvedor, sem inventar sigla ([§ 6.4](../../context/partner-store-conventions.md#64-persistência-este-arquivo-é-a-memória-permanente-do-prefixo)). |
| Origem ambígua (valor externo ou literal, filtro por empresa, `<code>` × arquivo) | Reportar como **Médio / "VERIFICAR MANUALMENTE"** com o trecho exato ([§ 22](../../context/partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo)). |
| Volume da coleção percorrida no laço indeterminável | Aplicar **C18** ([Decisão de volume (N+1)](../../context/conventions.md#decisão-de-volume-n1)). |
| Padrão exigido não documentado em `context/` | **Parar** e pedir que o padrão oficial seja documentado em `context/` antes de prosseguir; não extrapolar por analogia. |
| Pedido para revisar widget, componente, sincronia de versão ou o projeto inteiro | Informar que está **fora do escopo** e indicar a skill correspondente conforme "Escopo e Fronteira". |
| Recomendação potencialmente perigosa (ex.: consultar dataset de alto volume sem `constraints`, remover consulta sem substituição) | Nunca sugerir correção que introduza risco; propor a alternativa segura ([§ 14](../../context/partner-store-review-rules.md#14-recomendações-de-correção-seguras)). |

## Procedimento

Execução **somente leitura**, com leitura **integral, sem amostragem**
([§ 32.2](../../context/partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura))
de cada dataset do escopo.

1. **Passo 0.** Emitir `Estrutura` e `Persona`. Consultor → Fallback; ambíguo → perguntar.
2. **Inventário e escopo.** Localizar o POM raiz (`<packaging>pom</packaging>`), mapear os módulos com datasets e listar os `.js` de dataset do escopo, incluindo os fora de `dependencyFiles/datasets/`. Registrar por dataset: localização, total de linhas, tipo (C02) e funções nomeadas presentes (C01). POM raiz ou datasets ausentes → Fallback.
3. **Leitura 100% e Tracker de Cobertura.** Ler por inteiro cada dataset e o `component.xml` (apenas para o registro do dataset), registrando uma linha por arquivo no Tracker. Não usar frases de leitura parcial.
4. **Verificações Core (C03 a C28).** Aplicar as regras da tabela Core, rastreando a origem dos valores e contando cada chamada de `DatasetFactory.getDataset` por dataset, sem agrupá-las.
5. **Verificações Delta Store (S01 a S09).** Ler o prefixo vigente antes de avaliar nomes e aplicar a tabela Delta Store.
6. **Portão anti-falso-positivo.** Aplicar as exceções de "O que não gera achado", a precedência de regras e a calibração de severidade; origem ambígua → "VERIFICAR MANUALMENTE" ([§ 22](../../context/partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo), [§ 32.8](../../context/partner-store-review-rules.md#328-calibração-de-severidade-não-inflar-além-do-que-reprova)).
7. **Consolidação e gravação.** Montar o relatório único na ordem de [§ 32.3](../../context/partner-store-review-rules.md#323-ordem-fixa-das-seções-do-relatório), com o inventário e o [Mapa de Dependências](../../context/conventions.md#mapa-de-dependências), sem achado duplicado ([§ 32.6](../../context/partner-store-review-rules.md#326-portão-de-deduplicação-base--delta)) e com o aviso de escopo no Resumo. Emitir o Parecer ([§ 32.5](../../context/partner-store-review-rules.md#325-parecer-final)) e gravar o arquivo (ver "Saída Esperada").

## Saída Esperada

Um arquivo Markdown **gravado na raiz do alvo**, nomeado
`pre-review-dataset-<AAAA-MM-DD>.md` — a **única escrita permitida** no repositório
do parceiro ([§ 32.1](../../context/partner-store-review-rules.md#321-modo-somente-leitura) /
[§ 32.10](../../context/partner-store-review-rules.md#3210-persistência-do-relatório-em-arquivo-md)).

O arquivo abre por um **cabeçalho de pré-review** que declara que o resultado é um
**pré-review preparatório** — passar nele **não** significa aprovação e **não**
substitui o App Review oficial ([§ 32.9](../../context/partner-store-review-rules.md#329-natureza-de-pré-review-não-é-aprovação)) —
resumindo escopo, Parecer Final e contagem por severidade. Em seguida vem o relatório
completo na ordem fixa. Nenhum outro arquivo do projeto é criado, alterado ou removido.

## Exemplo de Uso

```
fluig-code-review-partner-datasets ./meu-componente-fluig
```

Esqueleto do relatório (arquivo `pre-review-dataset-<AAAA-MM-DD>.md`):

```markdown
# Pré-Review de Datasets — <componente>

> ⚠ **Pré-review preparatório.** Este resultado é um passo interno de higiene e
> **não** significa aprovação: **não substitui o App Review oficial** da Store.
> - **Escopo:** datasets customizados (Rhino).
> - **Parecer:** Provável Aprovação | Atenção | Correções Obrigatórias
> - **Achados:** Crítico <n> · Alto <n> · Médio <n> · Baixo <n>

## Resumo
- Datasets inventariados: <n>
- Aviso de escopo: esta revisão cobre apenas datasets e não garante aprovação na Store.

| Dataset | Localização | Linhas | Tipo | Funções nomeadas |
|---------|-------------|--------|------|------------------|
| <PREFIXO>_<nome> | <caminho> | <n> | <tipo> | createDataset |

## Tracker de Cobertura
| Arquivo | Linhas | Lido 100% |
|---------|--------|-----------|
| <caminho>/<PREFIXO>_<nome>.js | <n> | ✅ |

## Achados por Severidade
### Crítico
- **[Segurança SQL]** `<caminho>/<PREFIXO>_<nome>.js:<linha>` — <impacto>
  - Evidência (3–15 linhas): <trecho real>
  - Recomendação: <correção segura>
  - Referência: context/conventions.md § Classificação de dataset server-side (review)
  - Origem: delta

## Pontos Positivos
- <o que já está em conformidade>

## Plano de Ação Priorizado
1. <correção mais urgente>

## Mapa de Dependências
| Dataset | Chama | É chamado por |
|---------|-------|---------------|
| <PREFIXO>_<nome> | <datasets> | <artefatos> |

## Parecer Final
Correções Obrigatórias
```

Como referência concreta, consulte
[`../../examples/dataset/`](../../examples/dataset/) (dataset server-side em
sintaxe Rhino) e [`../../examples/component/`](../../examples/component/) (registro
do dataset em `<dependencies>` do `component.xml`). Os exemplos são moldes para
cruzar desvios; não substituem a fonte de verdade em `context/`.

## Checklist de Validação

- [ ] Estrutura e persona classificadas (Passo 0); persona herdada não foi reclassificada; se Consultor, a skill respondeu "não se aplica" e não gravou relatório (Req. 4).
- [ ] POM raiz localizado, datasets do escopo inventariados (localização, linhas, tipo, funções nomeadas) e `component.xml` lido; caminho inválido ou nenhum dataset encerrou sem relatório (Req. 5).
- [ ] Tracker de Cobertura com todos os arquivos `✅`, ou "NÃO CONCLUÍDO — Cobertura Incompleta" com a lista dos não lidos; sem frases de leitura parcial (Req. 6).
- [ ] Funções nomeadas e tipo registrados no inventário; ausência de função nomeada não gerou achado (Req. 7).
- [ ] Tratamento de `fields`/`constraints`/`sortFields` avaliado (C03 a C07), sem sugerir consulta a dataset de alto volume sem `constraints` (Req. 8).
- [ ] Segurança de SQL avaliada pela origem da query: externa vs. interna (C08, C09) (Req. 9).
- [ ] Acesso a dados e multi-empresa avaliados; `InitialContext` de datasource próprio não reportado (C13 a C15) (Req. 10).
- [ ] Classes internas e APIs proibidas avaliadas; stub de `ServiceManager` e SDK público não reportados (C10 a C12) (Req. 11).
- [ ] Chamadas `getDataset` contadas por dataset e classificadas pelo volume do laço; cadeias e consumo avaliados; Mapa de Dependências no relatório (C16 a C20) (Req. 12).
- [ ] Credenciais, valores fixos de ambiente e URLs `http://` avaliados (C21 a C23) (Req. 13).
- [ ] Sintaxe do Rhino, interoperabilidade com Java, erro como dado, reuso de nativos e variáveis globais avaliados (C24 a C28) (Req. 14).
- [ ] Logs avaliados: token/senha, prefixo `@NomeSolucao` e `[DEBUG]` (S07 a S09) (Req. 15).
- [ ] Prefixo vigente lido antes de avaliar nomes; prefixo indeterminável gerou pergunta, sem sigla inventada (S01, S02) (Req. 16).
- [ ] Local e registro no `component.xml` avaliados, com busca de wizard antes de classificar dataset fora do local (S04 a S06) (Req. 17).
- [ ] Datasource interno da plataforma (`FluigDS`/`FluigDSRO`) avaliado, com recomendação pela API pública de Dataset ou datasource próprio (S03) (Req. 18).
- [ ] Sincronia de versão entre descritores não verificada e incremento não sugerido; pedido sobre versão encaminhado à skill `fluig-code-review-partner-component` (Req. 19).
- [ ] Arquivo real lido por inteiro e origem do valor rastreada antes de cada achado; precedência aplicada; origem ambígua em Médio "VERIFICAR MANUALMENTE"; Crítico só para o que impede aprovação (Req. 20).
- [ ] Relatório gravado em `pre-review-dataset-<AAAA-MM-DD>.md` na raiz do alvo, com cabeçalho de pré-review, ordem fixa, aviso de escopo, achados com os oito campos, tom colaborativo, Parecer Final com um dos três rótulos, e nenhum outro arquivo alterado (Req. 21).
- [ ] Todos os achados com `origem = delta`, consolidados sem duplicidade e sem delegação a outras skills; integridade de cada `<dependency>` e demais campos do `component.xml` deixados à skill `fluig-code-review-partner-component`; pedidos de widget, componente ou projeto inteiro encaminhados (Req. 22).
- [ ] Nenhuma regra técnica foi copiada para a skill — apenas referenciada.
