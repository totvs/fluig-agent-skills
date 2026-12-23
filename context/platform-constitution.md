# Constituição da Plataforma Fluig

> Regras técnicas **invioláveis** que se aplicam a **todas as personas**
> (Parceiro e Consultor) e a todo artefato de frontend (widget, layout, Web
> Component, wizard). Elas existem por limitações da própria plataforma — não são
> preferência de estilo nem regra da Store. A persona é resolvida em
> [persona-routing.md](persona-routing.md); o detalhe de cada regra vive em
> [conventions.md](conventions.md), que este arquivo apenas resume.

## Visão Geral

| # | Regra | Detalhe (fonte de verdade) |
|---|-------|----------------------------|
| 1 | i18n via FreeMarker: em `.js`, preferir `[=i18n.getTranslation('key')]` (sem colidir com template literals ES6); `.ftl` mantém a sintaxe FreeMarker do arquivo | [conventions.md — i18n — Widgets e Layouts](conventions.md#internacionalização-i18n--widgets-e-layouts) |
| 2 | HTTP = `fetch()` + `async/await` + `try/catch` para qualquer endpoint; nunca síncrono | [conventions.md — Chamadas REST e Integrações](conventions.md#chamadas-rest-e-integrações) |
| 3 | Dentro de `SuperWidget.extend({})`, métodos sempre como `nome: function() {}` | [conventions.md — Sintaxe de métodos dentro de `.extend({})`](conventions.md#sintaxe-de-métodos-dentro-de-extend) |

Quando uma skill, um exemplo ou um pedido do desenvolvedor conflitar com estas
três regras, **a constituição prevalece**.

### Exceção: bundles de framework (Angular)

O código-fonte de uma aplicação Angular (TypeScript compilado num bundle pelo
build) **não** é um `.js` escrito à mão para o FreeMarker nem um
`SuperWidget.extend({})`. Para ele:

| Regra | Como se aplica ao código Angular |
|-------|----------------------------------|
| 1. i18n via FreeMarker em `.js` | **Não se aplica.** O texto visível segue o mecanismo de i18n que o projeto **já usa** (ex.: Transloco no template do `fluig-angular-plugin`, ou ngx-translate, ou um mecanismo próprio), com o idioma vindo do Fluig. Trocar ou acrescentar outro mecanismo só com pedido explícito ([frontend-angular.md § 2.6](frontend-angular.md#26-mecanismo-de-i18n-do-projeto)). Os `.ftl` e `.properties` da widget continuam com a sintaxe FreeMarker. |
| 2. HTTP = `fetch()` assíncrono | **Atendida pelo `HttpClient`** do Angular (assíncrono, com tratamento de erro). `fetch`/XHR direto não é usado. A parte de segurança continua obrigatória: credencial de terceiro **nunca** no cliente, sempre pelo Cadastro de Serviços no server-side. |
| 3. Sintaxe do `SuperWidget.extend({})` | **Não se aplica** ao código Angular. Vale só para um eventual `.js` de widget escrito com `SuperWidget`. |

O detalhe está em [frontend-angular.md](frontend-angular.md) (§ 4.4 e § 4.5).

## 1. Internacionalização em arquivos `.js`

- Todo texto visível em widgets e layouts vem de i18n, resolvido server-side pelo
  FreeMarker antes de o `.js` chegar ao navegador. Em `.js`, **prefira**
  `[=i18n.getTranslation('key')]`: a sintaxe `${...}` colide com template literals
  do ES6, e os colchetes evitam esse conflito — com `[=...]`, template literals
  ficam liberados no mesmo arquivo, inclusive na minificação pelo Closure Compiler.
  Respeite o padrão do arquivo: um `.js` legado que já usa `${i18n...}` mantém essa
  sintaxe (a troca para `[=...]` só quando explicitamente solicitada); **não
  misture** as duas no mesmo arquivo. Nunca acesse `i18n` como objeto (`i18n.key`)
  e coloque a expressão entre aspas ao atribuí-la a uma variável. Somente em `.js`
  **legado** com `${i18n...}` minificado pelo Closure Compiler, evite template
  literals (backticks) — prefira concatenação clássica (`+`) para evitar conflitos
  confirmados pela TOTVS (TDN "Closure Compiler Maven Plugin"). Formulários/
  processos usam mecanismo próprio (`i18n.translate("chave")`) e **não** seguem
  esta regra.
- Detalhe completo, incluindo exemplos `✅`/`❌` e a cautela da TOTVS:
  [conventions.md — i18n — Widgets e Layouts](conventions.md#internacionalização-i18n--widgets-e-layouts).

## 2. Integrações HTTP

- Para **qualquer** chamada no **cliente** (navegador) — ao próprio domínio do
  Fluig ou a terceiros — use `fetch()` com `async/await` e `try/catch`. **Nunca**
  use `async: false` nem requisição síncrona. A decisão correta não é "interno
  vs externo", mas sim: (1) quem recebe a chamada e (2) a chamada exige
  credencial? Resumo:
  - **Domínio do próprio Fluig**: `fetch()` client-side com URL via
    `WCMAPI.getServerURL()` — sessão do usuário autentica automaticamente.
  - **Terceiro sem autenticação**: `fetch()` client-side direto é seguro.
  - **Terceiro que exige credencial**: **NUNCA** client-side. Centralizar via
    **Cadastro de Serviços** (`fluigAPI.getAuthorizeClientService()` +
    `invoke(...)`), chamado de código **server-side** (dataset ou servicetask).
- Detalhe completo, incluindo exemplos `✅`/`❌`:
  [conventions.md — Chamadas REST e Integrações](conventions.md#chamadas-rest-e-integrações).

## 3. Sintaxe de métodos no `SuperWidget.extend({})`

- Dentro do objeto passado a `SuperWidget.extend({})`, declare os métodos
  **sempre** como `nomeDoMetodo: function() {}` (ou
  `nomeDoMetodo: async function() {}`), usando `this` direto — **sem** cache de
  escopo (`var ctx = this;` / `var that = this;` são proibidos) — e Arrow Functions
  `() => {}` em todos os callbacks (success, fail, eventos) para manter o `this`.
  **Nunca** use method shorthand do ES6 (`nomeDoMetodo() {}`) nem arrow function
  como método (`nomeDoMetodo: () => {}`). Nos `.js` de widgets e layouts, `var` é
  proibido (use `const`/`let`); a única exceção é a variável raiz que recebe
  `SuperWidget.extend(...)`. Fora do `.extend({})`, o ES6+ segue como padrão.
- Detalhe completo, incluindo exemplos `✅`/`❌`:
  [conventions.md — Sintaxe de métodos dentro de `.extend({})`](conventions.md#sintaxe-de-métodos-dentro-de-extend).

## Referências Cruzadas

- Detalhe das regras: [conventions.md](conventions.md).
- Tecnologias públicas (ES6+, FreeMarker, Rhino): [technologies.md](technologies.md).
- Widgets Angular (exceção acima): [frontend-angular.md](frontend-angular.md).
- Classificação da persona antes de gerar, modernizar ou revisar:
  [persona-routing.md](persona-routing.md).
