---
name: fluig-review-angular
description: Revisa uma widget Angular do Fluig (Angular 21 ou 22) sem alterar o código — integração com a plataforma (montagem, instâncias, contexto, rotas, i18n, HTTP, build), arquitetura e reatividade, segurança, performance, acessibilidade e testes — considerando a versão instalada e o perfil do projeto (gerado pelo fluig-angular-plugin ou genérico), e grava um relatório de achados por severidade, cada um ligado à regra do contexto. Vale para Consultor e Parceiro. NÃO reescreve o código nem cria funcionalidade. Use quando o desenvolvedor pedir revisão, auditoria ou checagem de boas práticas de uma widget, módulo ou arquivo Angular do Fluig antes de merge ou publicação.
argument-hint: 'a widget, pasta ou arquivo Angular a revisar e, se houver, o foco (ex.: "segurança", "pronto para a Store")'
---

# Revisão de Widget Angular no Fluig

Esta skill revisa código Angular de uma widget Fluig e grava um relatório; ela **não duplica** regras — [frontend-angular.md](../../context/frontend-angular.md) é a fonte de verdade, referenciada abaixo — e **não altera** o código.

## Passo 0 — Persona

Classifique a persona seguindo a cascata em
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Se restar ambígua, pare e pergunte. A persona define o
delta aplicado (§ 27 para Parceiro) e a forma de saída do relatório.

## Passo 1 — Versão, perfil, variante, i18n e biblioteca de UI

Aplique a detecção de [frontend-angular.md § 2](../../context/frontend-angular.md#2-detecção-obrigatória-antes-de-gerar-modernizar-ou-revisar)
(versão pela § 2.1, perfil pela § 2.2, variante pela § 2.3, mecanismo de i18n pela § 2.6, biblioteca de componentes pela § 2.7) e emita o cabeçalho
da § 2.4. Os achados da própria detecção (§ 2.5) entram no relatório. Se a versão
for anterior à 21, registre que está fora do escopo e não aplique as demais regras.

## Objetivo

Avaliar, com responsabilidade única, a widget Angular contra as regras do
contexto **para a versão e o perfil detectados**, e produzir um **relatório de
achados por severidade**, cada um com localização, regra e recomendação, sem
alterar o código.

## Quando Usar

- Antes de um merge, de uma entrega ao cliente ou de uma publicação na Store.
- Depois de um `ng update` (ex.: 21 → 22), para encontrar o que mudou de comportamento.
- Para auditar a integração com o Fluig (instâncias, contexto, rotas, i18n, build).
- Para checar segurança, performance ou acessibilidade de uma widget Angular.

**Quando NÃO usar:** para corrigir ou reescrever o código, ou para criar uma funcionalidade.

## Entradas Esperadas

| Entrada | Descrição | Obrigatória |
|---------|-----------|-------------|
| Alvo | Widget, pasta do frontend ou arquivo Angular | sim |
| Foco | Eixo prioritário (segurança, performance, i18n, Store…). Sem foco, revisar todos os eixos | não |
| Descritores | `view.ftl`, `application.info`, `angular.json`, `package.json` e lockfile, quando o alvo for a widget inteira | recomendado |

## Contexto de Referência (Fonte de Verdade)

Leia antes de executar — não reproduza o conteúdo aqui:

### Core (sempre)

- [frontend-angular.md](../../context/frontend-angular.md) — detecção (§ 2), matriz v21 × v22 (§ 3), integração (§ 4), arquitetura (§ 5), reatividade (§ 6), formulários (§ 7), performance (§ 8), segurança (§ 9), acessibilidade (§ 10), testes (§ 11) e **anti-padrões com severidade (§ 13)**.
- [platform-constitution.md](../../context/platform-constitution.md) — exceção para bundles de framework.
- [datasets-nativos.md](../../context/datasets-nativos.md) — API pública de dataset v2.
- [conventions.md › Saída do review por persona](../../context/conventions.md#saída-do-review-por-persona) — nome e forma do arquivo de relatório.

### Parceiro (somente se persona = Parceiro)

- [partner-store-review-rules.md § 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue) — classificação da Store para widgets com framework.
- [partner-store-review-rules.md § 32](../../context/partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal) — contrato do relatório de pré-review (somente leitura, cobertura, ordem das seções, cabeçalho e persistência).

## Regras Aplicáveis (Resumo Executivo)

Somente o mínimo para orientar a revisão; o detalhe e a severidade estão no contexto.

- **Severidade vem da § 13.** Usar a tabela de anti-padrões com as colunas de versão e perfil. Não inflar nem rebaixar.
- **Perfil decide o que é achado.** No [plugin], NgModule, `@Input`, `*ngIf`, `CommonModule`, a ausência de specs, o Jest quebrado do template e o `zone.js` nos polyfills **não são achados** (§§ 5.1, 11 e 4.8). No [genérico], esses padrões são achado Baixo de modernização.
- **i18n é avaliado contra o mecanismo do projeto** (§ 2.6), e não contra uma biblioteca preferida. Usar ngx-translate, i18n do PO UI, `@angular/localize` ou um mecanismo próprio **não é achado**, e a recomendação nunca é trocar de mecanismo. É achado: texto fixo, chave ausente em algum idioma, ou um segundo mecanismo introduzido no projeto (§ 13).
- **Versão decide o que é achado.** Ex.: componente sem `OnPush` é Médio na v21 [genérico]; `OnPush` declarado é Baixo na v22; Signal Forms ou `httpResource` na v21 são Alto (§ 3). Na v22, o `Eager` gravado pelo `ng update` em componente existente **não é achado**. Só o `Eager` em componente novo, sem justificativa, é Médio (§ 13). Sem como distinguir os dois casos (ex.: sem histórico do git), registrar como observação.
- **Eixos a cobrir:**
  - integração: montagem e instâncias, estado por instância, contexto, rotas, i18n, HTTP, estilo, build (§ 4);
  - arquitetura e TypeScript (§ 5);
  - reatividade, com atenção a atribuição em `subscribe` sem signal (§§ 4.8 e 6);
  - formulários (§ 7), performance (§ 8), segurança (§ 9), acessibilidade (§ 10) e testes (§ 11).
- **Itens [confirmar]** do contexto (§ 14) entram como observação, nunca como achado.
- **Parceiro:** aplicar também a classificação da § 27 e o contrato da § 32, sem contar duas vezes o mesmo problema.
- **Acionada pela `fluig-code-review-partner-widgets`:** usar a persona recebida, devolver os achados com `origem = base`, **não** aplicar a § 27 (o delta fica com a skill que acionou) e **não** gravar arquivo. Para o pré-review de uma solução de Parceiro inteira, o ponto de entrada é a `fluig-code-review-partner-widgets`.

## Escala de Severidade

| Severidade | Critério |
|------------|----------|
| **Crítico** | Vulnerabilidade explorável ou segredo exposto (XSS por bypass, token no bundle, CDN externo) |
| **Alto** | Quebra de funcionamento no Fluig ou de build (estado compartilhado entre instâncias, `<base href>` fixo, versões incompatíveis, API fora da versão, rota interna) |
| **Médio** | Bug provável ou desvio de convenção com risco (tela que não atualiza, texto sem i18n, subscription sem limpeza, `fetch` direto) |
| **Baixo** | Modernização ou ajuste de consistência sem risco imediato |

Quando o padrão estiver na § 13, vale a severidade de lá (a tabela usa as formas
Crítica, Alta, Média e Baixa, equivalentes aos níveis acima). Os nomes dos níveis
são os mesmos das demais skills de revisão e da § 32.

## Política de Fallback

- **Versão não detectável:** revisar o que independe de versão e registrar a limitação no relatório.
- **Perfil ambíguo:** perguntar. Sem resposta, revisar como [genérico] e registrar a suposição.
- **Arquivo não lido por inteiro:** registrar a limitação. Não emitir achado sobre o que não foi lido.
- **Padrão fora do contexto:** não inventar regra. Registrar como observação, se for relevante.

## Procedimento

1. Executar os Passos 0 e 1 e emitir o cabeçalho.
2. Inventariar os arquivos do alvo (frontend, `view.ftl`, `application.info`, `angular.json`, `package.json`, lockfile) e ler cada um por inteiro.
3. Registrar os achados da detecção (§ 2.5).
4. Percorrer os eixos da § 4 à § 11, comparando com a § 13, considerando versão e perfil.
5. Para cada achado: localização (arquivo e linha), descrição, severidade, regra (seção do `frontend-angular.md`) e recomendação objetiva.
6. Parceiro: aplicar a § 27 e o contrato da § 32, deduplicando com os achados base.
7. Ordenar do mais grave ao menos grave e gravar o relatório.

## Saída Esperada

A forma de entrega segue a persona
([conventions.md › Saída do review por persona](../../context/conventions.md#saída-do-review-por-persona)):

- **Consultor:** gravado em `review-<artefato>-<AAAA-MM-DD>.md` na raiz do alvo, sem cabeçalho de pré-review e sem menção à Store ou ao App Review. Seções: **Cabeçalho** (detecção da § 2.4), **Resumo** (contagem por severidade e avaliação geral), **Achados** agrupados por severidade, **Observações** (itens [confirmar] e limitações) e **Recomendações**.
- **Parceiro:** pré-review preparatório gravado em `pre-review-<artefato>-<AAAA-MM-DD>.md` na raiz do alvo, com o cabeçalho de pré-review ([§ 32.9](../../context/partner-store-review-rules.md#329-natureza-de-pré-review-não-é-aprovação), [§ 32.10](../../context/partner-store-review-rules.md#3210-persistência-do-relatório-em-arquivo-md)) seguido da detecção da § 2.4. As seções seguem a ordem fixa da [§ 32.3](../../context/partner-store-review-rules.md#323-ordem-fixa-das-seções-do-relatório): Resumo (com o aviso de escopo da [§ 32.7](../../context/partner-store-review-rules.md#327-aviso-de-escopo-pré-review-não-substitui-o-app-review)), Tracker de Cobertura ([§ 32.2](../../context/partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura)), Achados por Severidade, Pontos Positivos, Plano de Ação Priorizado e Parecer Final ([§ 32.5](../../context/partner-store-review-rules.md#325-parecer-final)). Cada achado traz os campos da [§ 32.4](../../context/partner-store-review-rules.md#324-contrato-de-conteúdo-de-cada-achado), inclusive `evidência` de 3 a 15 linhas e `origem` (`base` para as regras do `frontend-angular.md`, `delta` para a § 27). Itens [confirmar] e limitações entram no Resumo.
- **Acionada pela `fluig-code-review-partner-widgets`:** não grava arquivo. Devolve os achados à skill que acionou.

O arquivo de relatório é a **única escrita** permitida. Nenhum arquivo do projeto é alterado.

## Exemplo de Uso

```markdown
Persona: Consultor (projeto de cliente) · Angular: 21.2.26 (package-lock.json) · PO UI: 21.38.0 · Perfil: plugin (variante default, runtime v2) · i18n: Transloco (@jsverse/transloco no package.json, src/i18n/*.json) · UI: PO UI (@po-ui/ng-components no package.json, PoModule no app.module.ts)

## Achados

### 🟠 Alto
- **Estado compartilhado entre instâncias — `src/app/pages/orders/order-store.ts:3`:** `let cache: Order[] = []` no escopo do módulo é compartilhado por todas as instâncias da widget na página.
  - Regra: `frontend-angular.md` § 4.1 (Montagem e instâncias).
  - Recomendação: mover o estado para um serviço `providedIn: 'root'`, que vale por instância.

### 🟡 Médio
- **Tela não atualiza em zoneless — `src/app/pages/orders/order-list.component.ts:18`:** `this.orders = orders` dentro de `subscribe()`.
  - Regra: `frontend-angular.md` § 4.8.
  - Recomendação: usar `signal` e `this.orders.set(orders)`, ou `toSignal()`.

## Observações
- NgModule com `standalone: false` e `*ngIf`: padrão do projeto do plugin, não é achado (§ 5.1).
```

Referências de código correto em [examples/angular/](../../examples/angular/README.md).

## Checklist de Validação

- [ ] Persona, versão, perfil, variante, mecanismo de i18n e biblioteca de componentes emitidos no cabeçalho.
- [ ] Achados da detecção (§ 2.5) incluídos.
- [ ] Todos os eixos das §§ 4–11 avaliados (ou o foco pedido, registrado no relatório).
- [ ] Severidade de cada achado conforme a § 13, considerando versão e perfil.
- [ ] Padrões do [plugin] que não são achado não foram reportados.
- [ ] Cada achado tem localização, regra do contexto e recomendação.
- [ ] Itens [confirmar] registrados como observação.
- [ ] Relatório gravado com o nome da persona. Nenhum outro arquivo alterado.
- [ ] Parceiro: § 27 aplicada, sem duplicar achados, e relatório na ordem da § 32.3, com Tracker de Cobertura, campos da § 32.4 em cada achado e Parecer Final.
