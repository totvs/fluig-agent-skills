# Frontend Angular no Fluig (Angular 21 e 22)

> Fonte única de verdade do pacote para **widgets Angular** no Fluig: detecção de
> versão e perfil do projeto, integração com a plataforma, arquitetura de código,
> segurança, performance, acessibilidade, testes, modernização e anti-padrões.
> Vale para **as duas personas** (Consultor e Parceiro). O delta exigido pela Store
> fica em [partner-store-review-rules.md § 27](partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue).
> As skills `fluig-scaffolding-angular`, `fluig-develop-angular`,
> `fluig-modernize-angular` e `fluig-review-angular` referenciam este arquivo e
> não duplicam as regras.

## 1. Escopo

| Item | Valor |
|------|-------|
| Versões cobertas | Angular **21** e **22**, com o PO UI de mesma major (`@po-ui/ng-components` 21.x e 22.x) |
| Artefato | Widget WCM cujo frontend é uma aplicação Angular carregada pelo `view.ftl` |
| Fora do escopo | SSR, hidratação, prerender, `@angular/ssr` (Angular Universal), servidor Node, `allowedHosts`, cache de SSR e WebMCP (não se aplicam a uma app hospedada como widget) |
| Modelo de execução | Só no navegador. No servidor (WildFly do Fluig), apenas o FreeMarker renderiza o `view.ftl` e o `edit.ftl`. O Node serve só para build e desenvolvimento local, e a saída é um bundle estático |
| Fontes | Documentação oficial do Angular (angular.dev: style guide, security, guia para LLMs), notas de lançamento das versões 21 e 22, registro npm dos pacotes `@angular/*` e `@po-ui/*`, e o padrão dos templates do `fluig-angular-plugin` (plugin do Fluig Studio CLI) |

**Consequências do modelo de execução:**

- Pedido de SSR, prerender, hidratação ou backend Node na widget está fora do escopo: informar e não implementar.
- Código que roda no navegador não depende de APIs do Node (`fs`, `path`, `process`, …).
- Lógica de servidor não pertence ao Angular. Ela vai para dataset, evento, API REST pública do Fluig ou API intermediária, conforme a necessidade.

**Marcadores usados neste arquivo:**

- **[21]**, **[22]**, **[21+22]**: versão em que a regra vale.
- **[plugin]**: projeto gerado pelo `fluig-angular-plugin` (§ 2.2).
- **[genérico]**: widget Angular criada de outra forma.
- Regra sem marcador de perfil vale para os dois perfis.
- **[confirmar]**: depende de validação prática. Aplicar como recomendação com ressalva, nunca como regra. Quando aplicar o item remove ou altera um arquivo, pedir confirmação ao desenvolvedor antes. Na revisão, o item entra como observação, e não como achado.

> **Regra de ouro.** O código segue **o padrão do projeto detectado** (perfil,
> variante e versão). Uma boa prática genérica do Angular **não** se sobrepõe ao
> padrão de um projeto [plugin]. Mudança de arquitetura só acontece com pedido
> explícito do desenvolvedor.

## 2. Detecção (obrigatória antes de gerar, modernizar ou revisar)

### 2.1 Versão do Angular e do PO UI

Aplicar a cascata e parar na primeira fonte que responder:

| Ordem | Fonte | Confiabilidade |
|-------|-------|----------------|
| 1 | `node_modules/@angular/core/package.json` ou a entrada `node_modules/@angular/core` do lockfile (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`) | Versão real instalada |
| 2 | `@angular/core` no `package.json` do frontend | Intervalo declarado: basta para a major |
| 3 | Major do `@po-ui/ng-components` | O PO UI 21 exige `@angular/* ^21`, e o PO UI 22 exige `^22` |
| 4 | `typeVersion` do `.fluigwidget.json` ([plugin]) | Major do template |
| 5 | Indícios no código: `@Service()`, `ChangeDetectionStrategy.Eager`, `debounced()`, `injectAsync()`, `withXhr()` | Indicam v22. A ausência deles não indica nada |
| 6 | Perguntar ao desenvolvedor | — |

No [plugin], o frontend fica em `src/main/static/` da widget.

### 2.2 Perfil do projeto

O perfil é **[plugin]** quando há **pelo menos dois** destes sinais:

| Sinal | Onde |
|-------|------|
| `.fluigwidget.json` com `"type": "angular"` | Raiz da widget |
| `angular.json` | `src/main/static/` da widget |
| `"fluigWidgetRuntimeVersion"` | `package.json` do frontend |
| `defineWidgetElement` | `src/app/widget/widget-element.ts` |
| Custom Element `<nome>-app` com os atributos `instanceid`, `locale`, `base-url`, `page-code` e `tenant-code` | `view.ftl` |

Sem esses sinais, o perfil é **[genérico]**.

### 2.3 Variante [plugin]

| Variante | Como reconhecer | Navegação | CSS |
|----------|-----------------|-----------|-----|
| `default` | `AppRoutingModule` + `PoModule` | Router com páginas lazy (`loadChildren`) | Tema PO UI global, `ViewEncapsulation.Emulated` |
| `blank` | `ViewEncapsulation.ShadowDom` no `AppComponent`, sem PO UI | Sem Router | Shadow DOM: o estilo fica no `.scss` do componente |
| `blank-poui` | `PoModule` sem `AppRoutingModule` | Sem Router | Tema PO UI global, `Emulated` |

### 2.4 Cabeçalho obrigatório

Toda skill emite, antes do resultado:

```text
Persona: <Parceiro|Consultor> (motivo) · Angular: <versão> (<fonte>) · PO UI: <versão|ausente> · Perfil: <plugin (variante <x>, runtime v<n>)|genérico> · i18n: <mecanismo (evidência)|nenhum> · UI: <biblioteca (evidência)|nenhuma>
```

O campo `i18n` vem da detecção da § 2.6 e é preenchido com a evidência encontrada
(ex.: `ngx-translate (@ngx-translate/core no package.json, src/assets/i18n/*.json)`).
O campo `UI` vem da detecção da § 2.7, também com a evidência
(ex.: `Angular Material (@angular/material no package.json, mat-* nos templates)`).

### 2.5 Achados gerados pela própria detecção

| Situação | Severidade |
|----------|------------|
| Major do PO UI diferente da major do Angular | Alta (combinação não homologada) |
| Node ou TypeScript fora do exigido pela major (§ 3) | Alta (o build quebra) |
| Angular < 21 | Fora do escopo: parar e recomendar `ng update` |
| Angular ≥ 23 | Aplicar as regras da v22 com a ressalva "versão ainda não coberta" |
| Sem lockfile versionado, ou intervalo declarado diferente do instalado | Média (build não reproduzível) |
| Dois mecanismos de i18n convivendo no mesmo frontend | Média (traduções em duas fontes) |
| Duas bibliotecas de componentes convivendo no mesmo frontend | Média (bundle maior e tema inconsistente) |

### 2.6 Mecanismo de i18n do projeto

O mecanismo de i18n **já usado pelo projeto** é detectado antes de escrever
qualquer texto e **prevalece sobre o perfil**. Ele vale também para projeto
[plugin]: se a widget trocou o Transloco do template por outro mecanismo, segue-se
o mecanismo da widget.

Procurar, nesta ordem, no `package.json` do frontend, nos módulos e componentes
e nos templates:

| Mecanismo | Sinais |
|-----------|--------|
| Transloco | `@jsverse/transloco` (ou o nome antigo `@ngneat/transloco`) no `package.json`, `TranslocoModule`/`TranslocoService`, pipe `transloco` |
| ngx-translate | `@ngx-translate/core` no `package.json`, `TranslateModule`/`TranslateService`, pipe `translate` |
| i18n do PO UI | `PoI18nModule`/`PoI18nService` configurados com os literais do projeto |
| `@angular/localize` | `@angular/localize` no `package.json`, `$localize` no TS, atributo `i18n` nos templates, bloco `i18n` no `angular.json`, arquivos `.xlf`/`.xlif` |
| Mecanismo próprio | Serviço ou pipe de tradução do próprio projeto, dicionários em `.json`/`.ts`, ou textos entregues pelo Fluig (atributos da tag escritos pelo `view.ftl` a partir dos `.properties`) |

Além do mecanismo, copiar do código vizinho:

- onde ficam os arquivos de tradução e quais idiomas existem;
- o formato das chaves (aninhadas ou planas, prefixo por área, caixa);
- a forma de uso no HTML e no TS (pipe, diretiva, serviço, função).

**Regras:**

- Código novo usa **o mesmo mecanismo**, os mesmos arquivos e o mesmo formato de chave.
- **Proibido** trocar o mecanismo, adicionar uma segunda biblioteca de i18n ou migrar o existente para outro (ex.: ngx-translate → Transloco, Transloco → `@angular/localize`, mecanismo próprio → biblioteca) sem pedido explícito do desenvolvedor. Isso vale mesmo quando outro mecanismo for "a boa prática".
- Se o projeto já tiver dois mecanismos, usar o predominante no módulo ou componente alterado e registrar a duplicidade como observação.
- Só quando **nenhum** mecanismo for encontrado vale o padrão do perfil (§ 4.4). Instalar uma biblioteca nova é mudança de arquitetura e exige confirmação.

### 2.7 Biblioteca de componentes do projeto

A biblioteca de componentes de UI **já usada pelo projeto** é detectada antes de
escrever qualquer template e **prevalece sobre o perfil e sobre os exemplos**. O
PO UI é a biblioteca das variantes `default` e `blank-poui` do [plugin], mas
**não** é um padrão a impor: a variante `blank` e muitos projetos [genérico] não
usam PO UI.

Procurar no `package.json` do frontend, nos módulos ou `imports` dos componentes e
nos templates:

| Biblioteca | Sinais |
|------------|--------|
| PO UI | `@po-ui/ng-components` no `package.json`, `PoModule` ou módulos `Po*Module`, tags `po-*` |
| Angular Material / CDK | `@angular/material` no `package.json`, módulos ou componentes `Mat*`, tags `mat-*` |
| PrimeNG | `primeng` no `package.json`, módulos ou componentes do PrimeNG, tags `p-*` |
| ng-bootstrap / ngx-bootstrap | `@ng-bootstrap/ng-bootstrap` ou `ngx-bootstrap` no `package.json`, tags `ngb-*` ou diretivas do ngx-bootstrap |
| Fluig Style Guide | Classes do Style Guide (`btn`, `panel`, `form-group`, …) e variáveis CSS do tema nos templates e estilos (ver [style-guide.md](style-guide.md)) |
| Componentes próprios | Pasta de componentes compartilhados do projeto (`shared/`, `ui/`, `components/`) reutilizada pelas telas |
| Nenhuma | HTML semântico com o CSS do próprio projeto |

**Regras:**

- Código novo usa **a mesma biblioteca** e os mesmos componentes que as telas vizinhas já usam. Componente compartilhado do projeto que já resolve o caso é reutilizado.
- **PO UI só em projeto que já usa PO UI.** Em projeto sem PO UI, não importar `@po-ui/*`, não usar tags `po-*`, `PoNotificationService` nem o tema do PO UI.
- **Proibido** adicionar uma biblioteca de componentes, trocar a existente ou migrar telas para outra sem pedido explícito do desenvolvedor. Isso vale mesmo quando outra biblioteca for "a boa prática".
- **Projeto sem biblioteca:** implementar o que foi pedido com HTML semântico, o CSS do projeto e, quando o projeto já usa, as classes e variáveis do Fluig Style Guide. Sem pedido, não instalar biblioteca para resolver a tela.
- **Pedido explícito de uma biblioteca** que o projeto não tem: seguir o pedido, explicando antes o impacto (dependência nova, bundle, tema global, compatibilidade com a major do Angular). Instalar é mudança de arquitetura e exige confirmação.
- Se o projeto já tiver duas bibliotecas, usar a predominante no módulo ou componente alterado e registrar a duplicidade como observação.
- As regras desta seção que citam PO UI (§§ 4.5, 4.6, 7, 8 e 10) valem **só** quando o projeto usa PO UI. Com outra biblioteca, aplicar o equivalente dela. Sem biblioteca, o equivalente em HTML semântico.

## 3. Matriz v21 × v22

| Tema | v21 | v22 |
|------|-----|-----|
| TypeScript | `>=5.9 <6.1` | `>=6.0 <6.1` |
| Node (`engines` do `@angular/compiler-cli`) | `^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0` | `^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0` (na 22.3.4) |
| Change detection global | Zoneless por padrão em `bootstrapApplication` e `createApplication`. Zone só com `provideZoneChangeDetection()` | Igual |
| Estratégia padrão dos componentes | `Default`. Em código novo [genérico], declarar `OnPush` | **`OnPush`** (não declarar). O antigo `Default` passou a se chamar `ChangeDetectionStrategy.Eager`, e o `ng update` grava `Eager` nos componentes existentes que não declaravam estratégia, para manter o comportamento |
| Signal Forms (`@angular/forms/signals`) | **Não usar** (experimental) | Estável, preferir em formulário novo |
| `resource` / `rxResource` / `httpResource` | **Não usar** (experimental) | Estável, para leitura de dados |
| `@angular/aria` | Dev preview: não usar | Estável |
| Decorator de serviço singleton | `@Injectable({ providedIn: 'root' })` | `@Service()` em código novo ([genérico]). Proíbe injeção pelo construtor |
| Backend do `HttpClient` | XHR por padrão (`withFetch()` opcional) | Fetch por padrão. `withFetch()` está obsoleto. Upload com `reportProgress` exige `provideHttpClient(withXhr())` |
| `provideHttpClient()` | Só para customizar: o `HttpClient` já vem no injector raiz | Igual |
| `strictTemplates` | Precisa estar ligado no `tsconfig` | Ligado por padrão |
| Builder Webpack (`@angular-devkit/build-angular:browser`) | Funciona, mas usar o builder `application` | Obsoleto |
| Debounce de signal | RxJS (`toObservable` + `debounceTime` + `toSignal`) | `debounced()` (experimental: usar com ressalva) ou RxJS |
| Serviço carregado sob demanda | `import()` + `Injector` | `injectAsync()` |
| Testes em app nova | Vitest (`@angular/build:unit-test`). Sem `fakeAsync` | Igual, mais o schematic `fake-async-to-vitest-fake-timers` |
| PO UI | 21.x: peer deps incluem `@angular/animations` e `zone.js ~0.15.0` | 22.x: peer deps incluem `zone.js ~0.15.0`, sem `@angular/animations` |

> **Atenção:** o guia oficial de boas práticas para LLMs em angular.dev já segue a
> v22. Em projeto v21, filtrar pela matriz acima antes de aplicar.

## 4. Integração com o Fluig

### 4.1 Montagem e instâncias

**[plugin]**

- Custom Element `<nome>-app` (registrado por `defineWidgetElement` no `main.ts`). O bundle carrega uma vez por página, e **cada tag cria uma aplicação Angular própria** com `createApplication()`.
- Serviços `providedIn: 'root'` valem **por instância** da widget.
- **Proibido:** estado em variável de módulo, em `window` ou em singleton de página. Duas instâncias na mesma página não podem compartilhar estado.
- Os atributos da tag chegam ao `AppComponent` como `@Input` listados em `inputs` no `main.ts` (`instanceid`, `edit-title`).
- **Atributo novo na tag exige mudar três pontos juntos:** o `view.ftl`, o array `inputs` do `main.ts` e o `@Input` do `AppComponent`.
- O **adaptador de runtime** (`src/app/widget/widget-element.ts` e `widget-context.ts`) é compartilhado entre as variantes e versionado por `fluigWidgetRuntimeVersion`. Não alterar sem necessidade e sem pedido explícito.

**[genérico]**

- Seletor raiz **único, com prefixo próprio**. Um `app-root` genérico conflita quando duas widgets Angular estão na mesma página.
- Se a widget puder aparecer mais de uma vez na página, recomendar o modelo Custom Element com uma aplicação por instância.

**Os dois perfis**

- Em produção, a app carrega pelo `view.ftl`. O `index.html` do Angular **não** vai para produção.
- Os bundles JS/CSS são declarados no `application.info`, e não por `<script src>` no FTL. **[confirmar]** Exceção para Fluig anterior à 3.0, em que os entrypoints ficam no `view.ftl` (§ 4.9).
- Sem CDN externo: todo asset vai empacotado.

### 4.2 Contexto da plataforma

**[plugin]**

- O contexto vem dos **atributos da tag**, escritos pelo `view.ftl` com escape `?html`: `instanceid`, `locale`, `base-url`, `page-code`, `tenant-code` e `edit-title`.
- Em componente ou serviço, ler com `inject(APP_CONFIG)` (`BASE_URL`, `PAGE_CODE`, `TENANT_CODE`) ou `inject(WIDGET_CONTEXT)` (inclui `host` e `instanceId`). Nunca importar um objeto estático de configuração.

```typescript
// ✅ [plugin] contexto pela DI, por instância
import { inject } from '@angular/core';
import { APP_CONFIG } from '../app.config';

export class OrderListComponent {
  private readonly config = inject(APP_CONFIG);
  protected readonly pageCode = this.config.PAGE_CODE;
}
```

**[genérico]**

- Expor o contexto por um `InjectionToken` tipado com factory, e não ler `window` espalhado pelo código.
- Encapsular o `WCMAPI.*` num serviço dedicado, o que também facilita o mock nos testes.
- Tipar globais com `declare global { interface Window { … } }`, sem `(window as any)`.

**Legado: `window['_app_*']`**

- O padrão anterior gravava `_app_route`, `_app_page_code` e `_app_tenant` em `window` pelo FTL. Ele **não é mais o padrão**: quebra com várias instâncias e mistura o estado da página com o da widget.
- Em código novo, é achado (§ 13).
- Em projeto existente, recomendar a migração para atributos da tag + DI, migrando antes os outros consumidores desses globais.

### 4.3 Roteamento

**[plugin] `default`**

- `PathLocationStrategy` com `APP_BASE_HREF` calculado a partir de `base-url` e `page-code`: `<base-url>/<page-code>/` no Fluig e `/` no desenvolvimento local.
- O atributo `navigation="local"` na tag mantém as rotas em memória (`WidgetLocationStrategy`), sem alterar a URL. Usar quando várias instâncias precisam navegar de forma independente.
- O `AppComponent` chama `router.initialNavigation()`, porque `createComponent` não dispara a navegação inicial. Não remover.
- **Página nova:** um módulo lazy com `declarations`, `CommonModule`, `TranslocoModule` e `RouterModule.forChild([{ path: '', component: … }])`, registrado com `loadChildren` em `app-routing.module.ts`.

**[plugin] `blank` e `blank-poui`**

- Sem Router. Adicionar roteamento é mudança de arquitetura e só acontece com pedido.

**[genérico]**

- `APP_BASE_HREF` dinâmico vindo do contexto da plataforma. `<base href>` fixo no FTL é achado.
- Lazy loading (`loadComponent`/`loadChildren`) em toda rota de feature.

**Os dois perfis**

- "Habilitar subpáginas" deve ficar **desligado** na página Fluig quando a app tem roteamento próprio. Ligado, ele causa 404 nas rotas.
- Não usar `withHashLocation()`, porque não é o padrão oficial.
- Guards e resolvers são UX, não segurança (§ 9).

### 4.4 Internacionalização

O i18n segue **o mecanismo que o projeto já usa**, detectado pela § 2.6. Esse
mecanismo prevalece sobre o padrão do perfil descrito abaixo: o código novo não
troca, não substitui e não acrescenta outro mecanismo sem pedido explícito. A regra 1 da
[constituição](platform-constitution.md) (FreeMarker em `.js`) **não se aplica**
ao código Angular, porque o bundle é gerado por build.

**[plugin]: padrão do template, Transloco (`@jsverse/transloco`), em tempo de execução**

Vale quando a widget mantém o Transloco do template (o caso comum). Se a § 2.6
encontrou outro mecanismo, seguir esse mecanismo, com seus arquivos e formato de chave.

- HTML: `{{ 'home.title' | transloco }}`. Com parâmetro: `{{ 'app.welcome' | transloco: { name } }}`. Em input de componente PO UI: `[p-label]="'app.save' | transloco"`.
- TS: `inject(TranslocoService).translate('app.notification')`.
- Chaves aninhadas por área (`nav.*`, `home.*`, `app.*`) em `src/i18n/pt.json`, `en.json` e `es.json`. O `pt` é o idioma padrão e o fallback. Não reaproveitar uma chave com outro sentido.
- Toda chave nova entra **em todos os arquivos de idioma do projeto** (no template, os três). Faltando a tradução, usar o texto em português e marcar o item como pendência.
- Módulo lazy importa `TranslocoModule`.
- O idioma vem do atributo `locale` da tag, normalizado (`pt_BR` vira `pt-BR`), e vira o `LOCALE_ID` da instância. Nas variantes com PO UI, ele também define o `PoLanguageService`.
- Idioma novo: criar `src/i18n/<idioma>.json`, incluir em `AVAILABLE_LANGS` (`app.module.ts`) e, para datas e números, em `LOCALE_DATA` (`widget-element.ts`, adaptador).
- No template, os `.properties` de `src/main/resources` traduzem **só** o FTL e o `application.info`. Texto do Angular não vai para lá, salvo quando o próprio projeto já entrega os textos por esse caminho (§ 2.6).

**[genérico]**

- Seguir o mecanismo que o projeto já usa (§ 2.6), qualquer que seja: Transloco, ngx-translate, i18n do PO UI, `@angular/localize` ou mecanismo próprio.
- Sem mecanismo, recomendar i18n em tempo de execução, com o idioma do usuário vindo do Fluig pelo FTL (atributo da tag) e `LOCALE_ID` para os pipes `date`, `number` e `currency`. Instalar a biblioteca exige confirmação do desenvolvedor.
- `@angular/localize` gera um build por idioma, o que não combina com uma widget que atende vários idiomas com o mesmo bundle. Por isso não é recomendado em projeto **sem** mecanismo. Em projeto que já usa `@angular/localize`, ele continua sendo seguido, e a limitação pode ser citada como observação.

**Os dois perfis**

- Nunca trocar o mecanismo existente, adicionar uma segunda biblioteca de i18n ou mover textos para outra estrutura de arquivos sem pedido explícito (§ 2.6).
- Nenhum texto visível fixo no HTML ou no TS, incluindo `aria-label`, `placeholder`, mensagens de erro e notificações.
- `registerLocaleData` para `pt` e `es` (o `en` já vem no Angular).
- **[confirmar]** Se o Fluig processa os `.js` do bundle pelo FreeMarker. Enquanto não houver confirmação, não escrever sintaxe FreeMarker (`${...}` ou `[=...]`) no código Angular, nem mesmo em comentário.

### 4.5 HTTP e dados do Fluig

A regra 2 da [constituição](platform-constitution.md) (`fetch()`) é atendida no
Angular pelo **`HttpClient`**: ele dá interceptors, proteção XSRF e testabilidade,
e na v22 já usa fetch por padrão. Continua valendo a parte de segurança da regra:
**credencial de terceiro nunca no cliente**.

**[plugin]**

- `HttpClient` injetado com `inject(HttpClient)`. Nunca `fetch` ou XHR direto.
- As variantes `default` e `blank-poui` já têm `provideHttpClient(withInterceptorsFromDi())`. Na `blank`, o `HttpClient` já está disponível pelo injector raiz (v21+, § 3) e nenhum provider precisa ser adicionado. `provideHttpClient(...)` no `AppModule` só entra para customizar (interceptors, `withXhr()`), e isso é alteração do módulo raiz que exige confirmação.

**[genérico]**

- `HttpClient`, já disponível pelo injector raiz. `provideHttpClient(...)` só para customizar. Na [21], o backend padrão é XHR e `withFetch()` é opcional (não usar com upload que reporta progresso). Na [22], o fetch já é o padrão e `withFetch()` não deve ser usado.

**Os dois perfis**

- **URL das APIs do Fluig:** caminho a partir da raiz do servidor (`/dataset/api/v2/...`, `/api/public/...`), na mesma origem do portal, ou `WCMAPI.getServerURL()` encapsulado num serviço. O `BASE_URL` do [plugin] é a **base da página** (para rotas), e não a base das APIs.
- Somente APIs públicas. Datasets via `/dataset/api/v2/dataset-handle/search` com `field`, `limit` e `offset` (ver [datasets-nativos.md](datasets-nativos.md)).
- A sessão do usuário autentica as chamadas ao Fluig. Nenhum token vai no bundle.
- Integração com terceiro que exige credencial só no server-side, pelo Cadastro de Serviços (ver [technologies.md](technologies.md)).
- Respostas tipadas (`http.get<DatasetResponse<Colleague>>`) e mapeadas para o modelo de UI.
- Erro tratado num ponto central (interceptor ou serviço) com feedback ao usuário, pelo componente de notificação da biblioteca do projeto (§ 2.7). Com PO UI, `PoNotificationService`. Sem biblioteca, uma mensagem no próprio template, anunciada com `role="alert"` ou `aria-live`.
- **[22]** Upload de documento com barra de progresso (`reportProgress: true`) exige `provideHttpClient(withXhr())`.

**Página privada × pública**

| Página | Usuário | O que a widget pode chamar |
|--------|---------|----------------------------|
| Privada | Autenticado | Datasets (API v2) e APIs REST públicas do Fluig, na mesma origem, autenticadas pela sessão |
| Pública | Não autenticado | Nenhum dataset e nenhuma API interna do Fluig. Os dados vêm de uma **API intermediária** server-side, que guarda a credencial e expõe só o necessário |

- Confirmar com o desenvolvedor se a página é pública antes de implementar acesso a dados.
- Numa página pública, colocar a credencial do Fluig no bundle para "fazer funcionar" é **Crítica** (§ 9), mesmo a pedido do desenvolvedor.

```typescript
// ✅ serviço de dados: HttpClient, caminho público, campos explícitos, paginação
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

interface DatasetResponse<T> { values: T[] }
export interface Colleague { colleagueId: string; colleagueName: string }

@Injectable({ providedIn: 'root' })
export class ColleagueService {
  private readonly http = inject(HttpClient);

  list(limit = 50, offset = 0): Observable<Colleague[]> {
    const params = new HttpParams()
      .set('datasetId', 'colleague')
      .append('field', 'colleagueId')
      .append('field', 'colleagueName')
      .set('limit', limit)
      .set('offset', offset);
    return this.http
      .get<DatasetResponse<Colleague>>('/dataset/api/v2/dataset-handle/search', { params })
      .pipe(map(response => response.values ?? []));
  }
}
```

> O nome da coluna devolvida pode ser qualificado em datasets com PK composta.
> Conferir a resposta real antes de tipar (ver [datasets-nativos.md](datasets-nativos.md)).

### 4.6 Estilo e isolamento

- **[plugin] `default` e `blank-poui`:** `ViewEncapsulation.Emulated`, porque o tema PO UI é CSS global. O tema **não** isola uma widget da outra. Conferir tema e overlays ao lado dos componentes do portal.
- **[plugin] `blank`:** `ViewEncapsulation.ShadowDom`. O `styles.scss` global não alcança o componente, então o estilo vai no `.scss` do componente.
- **[genérico]:** `Emulated`. CSS global escopado sob o seletor raiz.
- **Os dois perfis:** sem `::ng-deep` ou `ViewEncapsulation.None` sem justificativa. Sem CSS inline. Budget de estilo por componente respeitado.
- `ExperimentalIsolatedShadowDom` é experimental: não usar em produção.
- **Fluig Style Guide:** pode ser usado junto com a biblioteca do projeto (§ 2.7). As classes do Style Guide só valem dentro de um elemento com a classe `fluig-style-guide`, então o template raiz que as usa fica envolvido por esse elemento. Na variante `blank` (`ShadowDom`), o CSS global do Style Guide não alcança o componente.
- **[confirmar]** Como conciliar o tema PO UI com as variáveis CSS do Fluig Style Guide e com o dark mode (ver [style-guide.md](style-guide.md)).
- **[22] [confirmar]** O bootstrap dentro de shadow root como forma de isolar a widget.

### 4.7 Build e empacotamento

**[plugin]**

- `npm run fluig:export` chama `build-prod` (`ng build --output-hashing none`). A saída vai para `src/main/webapp/dist`, com `deployUrl` igual a `/<nome>/dist/`.
- Os entrypoints (`polyfills`, `main`, `styles`) são declarados no `application.info`. Os chunks lazy não precisam constar no `application.info`, mas precisam estar no WAR.
- Versionar o lockfile do frontend junto com o `package.json` e instalar com `npm ci --no-audit`.
- Os `overrides` do `package.json` fixam versões corrigidas de dependências transitivas. Não remover.
- No fluxo Maven independente (`mvn package`), o `frontend-maven-plugin` instala o Node configurado no `pom.xml`. Essa versão precisa atender à major do Angular (§ 3).
- O `pom.xml` da widget já instala as dependências e gera o bundle no build da plataforma. O agente não executa `npm install`, `npm ci` nem `npm run build-prod` sem pedido do desenvolvedor.

**[genérico]**

- Builder `@angular/build:application` (esbuild), com saída em `resources/` da widget e build integrado ao Maven pelo `frontend-maven-plugin`.
- **[22]** Builder Webpack é achado de modernização (`ng update @angular/cli --name use-application-builder`).

**Os dois perfis**

- Produção minificada, **sem `.map`**, sem `node_modules/` e sem `.angular/` no entregável.
- Pastas geradas ou de dependências não são lidas, editadas nem listadas pelo agente, e ficam fora das buscas: `node_modules/`, `.angular/`, `node/` (Node baixado pelo Maven), `src/main/webapp/dist/` (saída do build) e `target/`.
- Budgets no `angular.json`. Referência: 2 MB de aviso e 4 MB de erro no bundle inicial.
- **[22] [confirmar]** O import map com hashes SRI gerado para chunks lazy, quando servidos pelos recursos da widget.

### 4.8 Detecção de mudanças e Zone.js na página Fluig

- As duas versões rodam **zoneless** por padrão. O `createApplication()` registra o modo zoneless antes dos providers da aplicação, e só `provideZoneChangeDetection()` volta para Zone.
- **[plugin] hoje:** o `zone.js` está nos polyfills, sem `provideZoneChangeDetection()`. A aplicação já roda zoneless, e o `zone.js` não tem efeito sobre o Angular (em build de desenvolvimento, o Angular avisa com NG0914). Não remover nem adicionar Zone por conta própria: é uma decisão do template.
- **Consequência para o código, em qualquer perfil:** atribuir valor a um campo comum dentro de `subscribe()`, `setTimeout()` ou callback de terceiro **não atualiza a tela**. A tela atualiza por signal lido no template, pipe `async`, evento de template, `markForCheck()` ou input definido pelo Angular.
- **[plugin]:** usar signals dentro de um componente NgModule **não** muda a arquitetura. É a forma recomendada de resolver o caso acima.
- **[confirmar]** PO UI em zoneless em todos os componentes. A peer dependency do PO UI ainda declara `zone.js`.

```typescript
// ❌ zoneless: o dado chega e a tela não muda
this.orderService.list().subscribe(orders => { this.orders = orders; });

// ✅ signal: a tela atualiza quando o valor muda
protected readonly orders = signal<Order[]>([]);
// ...
this.orderService.list()
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe(orders => this.orders.set(orders));

// ✅ alternativa sem subscribe manual
protected readonly orders = toSignal(this.orderService.list(), { initialValue: [] });
```

### 4.9 Criação pelo CLI do Fluig [plugin]

A widget Angular [plugin] é criada **somente** pelo CLI do Fluig com o plugin do
Angular. A estrutura não é montada à mão nem a partir de cópia de outra widget.
Não há documentação oficial publicada do CLI: valem os comandos abaixo e a ajuda
do próprio CLI (`fluig widget create --help`). Flags e subcomandos fora disso não
são inventados.

| Item | Valor |
|------|-------|
| CLI instalado | `fluig --version` responde |
| Plugin do Angular instalado | `fluig plugin list` tem uma linha iniciada por `@fluig/angular@` (ex.: `@fluig/angular@0.3.0 (origin: local)`). `Nenhum plugin instalado` indica ausência |
| Comando de criação | `fluig widget create --widgetName <codigo> --type angular --projectPath <caminho_absoluto_do_projeto>` |
| Prova de sucesso | Existe `wcm/widget/<codigo>/src/main/static/angular.json` |
| Código da widget | Sem espaços e sem caracteres especiais. Único entre `wcm/widget/` e `wcm/layout/`. Consultor: `lower_case_com_underlines` por padrão, `camelCase` só a pedido. Parceiro: prefixo aglutinado + nome, minúsculo e sem `_`, como exige o `application.code` da Store ([partner-store-conventions.md § 6.1](partner-store-conventions.md#61-regra-todo-artefato-carrega-o-prefixo-oficial-do-parceiro)) |

Instalar o CLI ou o plugin é tarefa do desenvolvedor, e não do agente.

**Estrutura gerada**

```text
wcm/widget/<codigo>/
├── pom.xml
└── src/main/
    ├── resources/   application.info, view.ftl, edit.ftl, *.properties
    ├── static/      projeto Angular (angular.json, package.json, src/)
    └── webapp/      WEB-INF, resources e dist (saída do build)
```

**Imports dos entrypoints por versão da plataforma [confirmar]**

O CLI gera os mesmos imports (`styles.css`, `polyfills.js` e `main.js`) em dois
lugares: nas linhas `application.resource.style.1`, `application.resource.script.1`
e `application.resource.script.2` do `application.info`, e nas tags `<link>` e
`<script>` do `view.ftl`. Fica **um** dos dois, conforme a versão da **plataforma**
Fluig (não a do CLI):

| Plataforma | Mantém | Remove |
|------------|--------|--------|
| 3.0 ou superior | As três linhas do `application.info` | O `<link>` de `styles.css` e os dois `<script>` (`polyfills.js`, `main.js`) do `view.ftl` |
| Anterior a 3.0 | O `<link>` e os dois `<script>` do `view.ftl` | As três linhas do `application.info` |

- Os valores gerados são mantidos exatamente como vieram, inclusive atributos como `"media":"print"`.
- As demais linhas do `application.info` (`application.resource.js.*`, `application.resource.css.*`, `hash=`, …) e o restante do `view.ftl` não mudam.
- Imports duplicados nos dois lugares carregam o bundle duas vezes.

**`view.ftl` e `edit.ftl` gerados**

- Ler o arquivo antes de editar.
- Preservar o Custom Element da widget, o atributo `instanceid` e os demais atributos e blocos gerados pelo CLI. **[confirmar]** Algumas versões do CLI também geram um bloco que define `window._app_baseUrl`, `window._app_pageCode` e `window._app_tenantCode`. Esse bloco é preservado, mas o código Angular novo continua lendo o contexto pela DI (§ 4.2).
- `application.title` e `application.description` refletem a descrição informada pelo desenvolvedor.

## 5. Arquitetura de código

### 5.1 Por perfil

| Tema | [plugin] | [genérico] |
|------|----------|------------|
| Componentes | NgModule com `standalone: false`, declarado no módulo da página (é o padrão dos schematics do `angular.json` do template) | Standalone, sem escrever `standalone: true` |
| Inputs e outputs | `@Input`/`@Output` (padrão do template). `input()` só com pedido | `input()`, `input.required()`, `output()`, `model()` |
| Queries | Seguir o arquivo | `viewChild()` / `contentChild()` |
| Template | Seguir o arquivo: `*ngIf`/`*ngFor` aceitos. Control flow só com pedido | `@if`, `@for` com `track`, `@switch`, `@let` |
| `CommonModule` | Aceito nos módulos de página | Importar só as diretivas e pipes usados |
| Injeção de dependência | `inject()` (o template já usa) | `inject()`. **[22]** `@Service()` em serviço novo |
| Estado local | Signals aceitos dentro do componente, sem mudar a arquitetura | Signals, `computed()`, `linkedSignal()` |
| Estratégia de change detection | `OnPush` opcional. Com dado assíncrono, usar signal ou `async` (§ 4.8) | **[21]** `OnPush` explícito. **[22]** padrão |

> **[plugin]:** migrar para standalone, signal inputs ou control flow é **mudança
> de arquitetura** e só acontece com pedido explícito. Sem esse pedido, esses
> padrões **não** são achado de revisão.

### 5.2 Comum aos dois perfis

- **Organização por feature** (`orders/list`, `orders/detail`), e não por tipo (`components/`, `services/`).
- Nomes de arquivo em kebab-case, iguais ao identificador. Seguir o estilo de sufixo já usado no projeto (`home.component.ts` no [plugin]). Um conceito por arquivo, sem `utils.ts`, `helpers.ts` ou `common.ts`. Teste ao lado do código.
- Prefixo de seletor da aplicação em componentes e diretivas.
- Propriedades do Angular (inject, inputs, outputs, queries) antes dos métodos. `protected` nos membros usados só pelo template. `readonly` nos campos inicializados pelo Angular.
- `host: {}` no decorator em vez de `@HostBinding`/`@HostListener` em código novo.
- Lifecycle hooks enxutos, que delegam para métodos com nome, e com as interfaces implementadas (`OnInit`, …).
- Componente focado em apresentação. Regra de negócio, validação e transformação ficam em serviço ou função pura.
- Sem manipulação direta do DOM. Quando for inevitável, usar `afterNextRender`/`afterRenderEffect` + `Renderer2`.
- Bindings `[class.x]`/`[style.x]` em vez de `ngClass`/`ngStyle` em código novo.
- Handlers nomeados pela ação (`saveOrder()`), e não pelo evento (`handleClick()`).
- Lógica complexa sai do template para `computed()` ou para o componente. Sem chamada de método cara no template.
- Estados de **carregando, vazio e erro** explícitos em toda tela com dado remoto.

### 5.3 TypeScript

- `strict: true`, com `strictTemplates`, `strictInjectionParameters` e `strictInputAccessModifiers` no `angularCompilerOptions`. O template do [plugin] já liga todos. **[22]** `strictTemplates` é implícito.
- Sem `any`: usar `unknown` com narrowing. Inferir quando o tipo é óbvio.
- DTO da API separado do modelo de UI, com mapeamento explícito.
- `readonly`, `as const` e union types no lugar de `enum` quando fizer sentido.

## 6. Reatividade e RxJS

- Signals para estado local e de UI, `computed()` para derivados e `linkedSignal()` para derivado que também pode ser escrito.
- `effect()` só para efeito colateral (log, sincronizar com API externa). **Nunca** para propagar estado entre signals.
- `untracked()` quando for preciso ler um signal sem criar dependência.
- `set`/`update` com dados imutáveis.
- Limpeza de subscription com `takeUntilDestroyed()` ou `DestroyRef`, ou pipe `async` / `toSignal()`.
- Operador de achatamento conforme o caso: `switchMap` para busca, `concatMap` para gravações em ordem e `exhaustMap` para submit.
- Estado compartilhado num serviço com signal privado, exposto por `asReadonly()` ou `computed()`. No [plugin], esse estado é **por instância** (§ 4.1).
- **[21]** `resource`/`rxResource`/`httpResource` são proibidos. Usar `HttpClient` + `toSignal()`.
- **[22]** `httpResource`/`resource`/`rxResource` são o caminho recomendado para leitura, com os estados `isLoading()`, `error()` e `value()`. Gravação continua com `HttpClient`.
- **[22]** `debounced()` é experimental: usar com ressalva ou manter o RxJS.

## 7. Formulários

- **[21]** Reactive Forms tipados (`FormGroup<{…}>`, `nonNullable: true`). Signal Forms são proibidos.
- **[22]** Signal Forms (`form()`, `schema()`, `[formField]`, validadores `required`/`minLength`/`validate` e `debounce()` em validação assíncrona) em formulário novo. Reactive Forms existentes migram aos poucos com `@angular/forms/signals/compat`.
- **[22] [confirmar]** Campos PO UI (`po-input`, `po-select`, …) com `[formField]`.
- Validadores em funções puras. Mensagens de erro associadas ao campo com `aria-describedby`.
- A validação no cliente é só UX. O backend sempre revalida.

## 8. Performance

- Lazy loading de rotas. `@defer` (`on viewport`, `on idle`, `on interaction`, com `@placeholder`/`@loading`) para blocos pesados quando o template usa control flow.
- **[plugin]:** o template importa `PoModule` inteiro. Para reduzir o bundle, trocar por módulos individuais (`PoButtonModule`, `PoTableModule`, …), como o comentário do próprio template sugere.
- `NgOptimizedImage` (`ngSrc`, `width`/`height`, `priority` na imagem principal) para imagens estáticas. Não funciona com base64 inline.
- `track` por identidade estável em `@for` (ou `trackBy` em `*ngFor`), pipes puros e virtual scroll do CDK em listas grandes.
- Paginação no servidor, debounce em busca, cancelamento de requisição obsoleta (`switchMap`) e cache em serviço.
- **[22]** `injectAsync()` para dependências pesadas (gráficos, PDF, editor).
- **Fluig:** instâncias da mesma widget compartilham o bundle ([plugin]). Widgets Angular **diferentes** carregam cada uma o próprio runtime, e várias na mesma página somam esse custo.
- Medir com Angular DevTools, Lighthouse e Web Vitals (LCP, INP, CLS).

## 9. Segurança

**XSS e sanitização**

- O Angular trata todo valor como não confiável e sanitiza por contexto (HTML, style, URL, resource URL). Interpolação `{{ }}` é segura.
- `[innerHTML]` só com conteúdo controlado. Conteúdo vindo do usuário: avaliar `DOMPurify` antes.
- `bypassSecurityTrustHtml/Style/Script/Url/ResourceUrl` com dado do usuário é **Crítica**. Quando inevitável com dado confiável, isolar num único ponto e justificar.
- Proibido: `nativeElement.innerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` e template montado com input do usuário. Sempre AOT.
- Código compatível com CSP estrita e Trusted Types (políticas `angular`, `angular#unsafe-bypass`, `angular#bundler`). No Fluig, o header CSP é da plataforma, então `autoCsp` e `ngCspNonce` não se aplicam ao `view.ftl`.

**Dados sensíveis e autenticação**

- Nada sensível no bundle nem em `environment.ts`: o bundle é público. JWT ou chave hardcoded é **Crítica**.
- Isso inclui os arquivos de configuração do Angular e do build (`angular.json`, `proxy.conf.*`, `.env`) e, em especial, a assinatura OAuth 1.0 do Fluig (`consumerKey`, `consumerSecret`, `accessToken`, `tokenSecret`). O agente recusa mesmo a pedido do desenvolvedor e orienta a criar uma API server-side (§ 4.5, página pública).
- Não guardar token em `localStorage` ou `sessionStorage`. A sessão do Fluig é por cookie da plataforma.
- Credencial de terceiro só no server-side (Cadastro de Serviços).
- XSRF do `HttpClient` (`X-XSRF-TOKEN` em requisição mutável para a mesma origem): não desligar com `withNoXsrfProtection` sem justificativa. **[confirmar]** O mecanismo anti-CSRF do REST do Fluig.
- Autorização sempre no backend: guard de rota e botão escondido não protegem nada.

**Outros**

- **[plugin]** Os atributos da tag são escapados no FTL (`?html`). Um atributo novo deve seguir o mesmo escape, e o valor lido no Angular é tratado como não confiável.
- Validar destino de redirecionamento e de `window.open`. Checar `event.origin` em `postMessage`. Links externos com `rel="noopener noreferrer"`.
- Sem dado pessoal ou token no console. Sem stack trace exibido ao usuário.

**Cadeia de suprimentos**

- Lockfile versionado + `npm ci`, `npm audit` no CI, dependências de produção enxutas e patches da mesma major via `ng update`.
- Nada carregado de CDN.

## 10. Acessibilidade

- Passar no AXE e cumprir WCAG 2.1/2.2 AA: contraste, foco visível, navegação por teclado e rótulos. Ver também as regras gerais aplicadas pela `fluig-review-accessibility`.
- HTML semântico primeiro (`button`, `nav`, `main`, `label`). ARIA só quando necessário.
- Componentes da biblioteca que o projeto já usa (§ 2.7) no lugar de controles próprios quando existirem. Projeto sem biblioteca: HTML semântico, sem instalar uma para isso. CDK a11y (`FocusTrap`, `LiveAnnouncer`, `FocusMonitor`) para comportamento próprio.
- **[21]** `@angular/aria` é proibido (dev preview). **[22]** Permitido para padrões que a biblioteca do projeto não cobre (combobox, tree, grid, menu).
- Com Router: título por rota e foco movido para o conteúdo após a navegação.
- Textos de acessibilidade (`aria-label`, mensagens de erro) também passam pelo i18n (§ 4.4).

## 11. Testes

**[plugin]**

- Os templates trazem Jest (`@angular-builders/jest`, `jest.config.ts`, `setup-jest.ts`), mas nenhum `*.spec.ts`.
- **Limitação conhecida do template:** um `*.spec.ts` quebra o `ng build` (o `tsconfig.app.json` inclui `src/**/*.ts` sem excluir specs), e o `npm test` falha com as versões do lockfile atual. Antes de gerar specs, informar o desenvolvedor e indicar os ajustes (excluir `**/*.spec.ts` no `tsconfig.app.json` e alinhar a configuração do Jest à versão instalada). Isso **não** é achado contra o código do desenvolvedor.

**[genérico]**

- Vitest (`@angular/build:unit-test`). Em zoneless, `await fixture.whenStable()` e fake timers do Vitest no lugar de `fakeAsync`. Karma/Jasmine só em legado (`ng g refactor-jasmine-vitest` para migrar).

**Os dois perfis**

- HTTP: `provideHttpClientTesting()` + `HttpTestingController`.
- Mock do contexto da plataforma (`APP_CONFIG`/`WIDGET_CONTEXT` ou o serviço que encapsula o `WCMAPI`).
- Component harnesses do CDK. E2E com Playwright.

## 12. Modernização: schematics oficiais e limites

Usar o schematic oficial quando existir (`ng generate @angular/core:<nome>`) e
revisar o diff. A coleção é a mesma nas versões 21 e 22, salvo o indicado:

| Mudança | Schematic | Perfil |
|---------|-----------|--------|
| Injeção pelo construtor → `inject()` | `inject` | ambos |
| `*ngIf`/`*ngFor`/`*ngSwitch` → control flow | `control-flow` | [genérico]; [plugin] só com pedido |
| `@Input` → `input()` | `signal-input` | [genérico]; [plugin] só com pedido |
| `@Output` → `output()` | `outputs` | [genérico]; [plugin] só com pedido |
| `@ViewChild`/`@ContentChild` → signal queries | `signal-queries` | [genérico]; [plugin] só com pedido |
| Todas as migrações de signals de uma vez | `signals` | [genérico]; [plugin] só com pedido |
| NgModule → standalone | `standalone` | [genérico]; [plugin] só com pedido |
| `CommonModule` → imports individuais | `common-to-standalone` | [genérico]; [plugin] só com pedido |
| `ngClass` → `[class]` | `ngclass-to-class` | ambos |
| `ngStyle` → `[style]` | `ngstyle-to-style` | ambos |
| Tags self-closing | `self-closing-tag` | ambos |
| Rotas com componente direto → lazy | `route-lazy-loading` | [genérico] |
| Imports não usados em standalone | `cleanup-unused-imports` | [genérico] |
| `RouterTestingModule` obsoleto | `router-testing-module-migration` | ambos |
| **[22]** `@Injectable` → `@Service` | `service` | [genérico] |
| **[22]** Builder Webpack → `application` | `ng update @angular/cli --name use-application-builder` | [genérico] |
| **[22]** `fakeAsync` → fake timers do Vitest | `ng generate @schematics/angular:fake-async-to-vitest-fake-timers` | [genérico] |

**Limites da modernização**

- Um arquivo por vez, preservando o comportamento observável.
- Nunca usar API fora da versão detectada (§ 3).
- Nunca trocar o mecanismo de i18n do projeto (§ 2.6). Texto fixo é corrigido para o mecanismo que já existe.
- **[plugin]** Sem pedido explícito, não mudar a arquitetura, o adaptador de runtime (`widget-element.ts`, `widget-context.ts`) nem os descritores (`view.ftl`, `application.info`). Também não alterar a configuração de Zone dos polyfills (§ 4.8).
- **[genérico]** Signal inputs, outputs, signal queries e control flow podem entrar sem pedido, com o schematic limitado ao arquivo ou à pasta alvo (`--path`). NgModule → standalone, `@Injectable` → `@Service()` e troca de builder atingem o projeto inteiro ou o build, e só acontecem com pedido explícito.
- Trocar `window['_app_*']` por contexto pela DI atravessa vários arquivos (e, no [plugin], o `view.ftl`). Só com pedido explícito, migrando antes todos os consumidores do global (§ 4.2).
- **[22]** Remover o `ChangeDetectionStrategy.Eager` gravado pelo `ng update` só quando todo o estado que o template lê vem de signal, `computed()`, pipe `async`, input ou evento do template. Com campo comum alterado em `subscribe()`, `setTimeout()` ou callback, migrar esse estado para signal antes (§ 4.8). Caso contrário, manter o `Eager`, porque a tela congela com o `OnPush` padrão.
- O que ficar de fora é informado como modernização opcional.

## 13. Anti-padrões e severidade

| Anti-padrão | Versão | Perfil | Severidade |
|-------------|--------|--------|------------|
| `bypassSecurityTrust*` com dado do usuário, `nativeElement.innerHTML`, `eval` | 21+22 | ambos | Crítica |
| Token, segredo ou credencial no bundle ou em `environment.ts` | 21+22 | ambos | Crítica |
| Recurso carregado de CDN externo | 21+22 | ambos | Crítica |
| Credencial OAuth 1.0 do Fluig (`consumerKey`, `consumerSecret`, `accessToken`, `tokenSecret`) no bundle ou na configuração do build | 21+22 | ambos | Crítica |
| Dataset ou API interna do Fluig chamado de uma página pública | 21+22 | ambos | Alta |
| SSR, prerender, hidratação ou dependência de API do Node no código do navegador | 21+22 | ambos | Alta |
| Estrutura [plugin] montada à mão ou copiada, sem o `fluig widget create` | 21+22 | plugin | Alta |
| Entrypoints do bundle importados no `application.info` e no `view.ftl` ao mesmo tempo (§ 4.9) [confirmar] | 21+22 | plugin | **Observação** (item [confirmar]: não vira achado até a validação, § 14) |
| Estado em variável de módulo, `window` ou singleton de página | 21+22 | ambos ([genérico]: quando a widget pode aparecer mais de uma vez na página, § 4.1) | Alta |
| Atributo novo da tag sem mudar junto o `view.ftl`, o `inputs` do `main.ts` e o `@Input` | 21+22 | plugin | Alta |
| Alteração do adaptador de runtime sem necessidade | 21+22 | plugin | Alta |
| `index.html` em produção ou `.map` no entregável | 21+22 | ambos | Alta |
| `<base href>` fixo no FTL ou seletor raiz genérico (`app-root`) | 21+22 | genérico | Alta |
| Major do PO UI ≠ major do Angular, ou Node/TypeScript incompatível | 21+22 | ambos | Alta |
| Upload com `reportProgress` sem `withXhr()` | 22 | ambos | Alta |
| Signal Forms, `resource`/`httpResource` ou `@angular/aria` | 21 | ambos | Alta |
| Rota interna não documentada do Fluig (fora das APIs públicas, como `/api/public` e `/dataset/api/v2`) | 21+22 | ambos | Alta |
| Mecanismo de i18n trocado, migrado ou duplicado (segunda biblioteca) sem pedido explícito (§ 2.6) | 21+22 | ambos | Alta |
| Biblioteca de componentes adicionada, trocada ou migrada sem pedido explícito, como PO UI num projeto que não usa PO UI (§ 2.7) | 21+22 | ambos | Alta |
| Atribuição em `subscribe`/`setTimeout` sem signal, `async` ou `markForCheck()` | 21+22 | ambos | Média (a tela não atualiza) |
| `fetch`/XHR direto no lugar do `HttpClient` | 21+22 | ambos | Média |
| Texto visível fixo, ou fora do mecanismo de i18n do projeto | 21+22 | ambos | Média |
| Chave i18n ausente em algum dos arquivos de idioma do projeto | 21+22 | ambos | Média |
| `window['_app_*']` em código novo | 21+22 | ambos | Média |
| Subscription sem limpeza, ou `effect()` propagando estado | 21+22 | ambos | Média |
| `@for` sem `track` estável, ou método caro no template | 21+22 | ambos | Média |
| `any`, ou `strictTemplates` desligado | 21+22 | ambos | Média |
| Rotas de feature sem lazy loading | 21+22 | ambos | Média |
| Componente novo sem `OnPush` | 21 | genérico | Média |
| `ChangeDetectionStrategy.Eager` declarado em componente **novo**, sem justificativa | 22 | ambos | Média |
| `ChangeDetectionStrategy.Eager` gravado pelo `ng update` em componente existente | 22 | ambos | **Não é achado** (preserva o comportamento da v21). Remover é modernização opcional (§ 12) |
| Builder Webpack | 22 | genérico | Média |
| Tela com dado remoto sem estado de carregando, vazio ou erro | 21+22 | ambos | Baixa |
| `PoModule` inteiro importado | 21+22 | ambos | Baixa |
| `OnPush` declarado (redundante) | 22 | genérico | Baixa |
| `withFetch()` (obsoleto) | 22 | ambos | Baixa |
| NgModule, `@Input`, `*ngIf`, `CommonModule`, injeção pelo construtor | 21+22 | genérico | Baixa (modernização) |
| NgModule, `@Input`, `*ngIf`, `CommonModule` | 21+22 | plugin | **Não é achado** |
| Ausência de `*.spec.ts` ou Jest quebrado no template | 21+22 | plugin | **Não é achado** (limitação do template, § 11) |
| `zone.js` nos polyfills sem `provideZoneChangeDetection()` | 21+22 | plugin | **Não é achado** (decisão do template, § 4.8) |

## 14. Pendências de validação

| Pendência | Onde afeta |
|-----------|------------|
| PO UI em zoneless em todos os componentes | § 4.8 |
| Campos PO UI com `[formField]` dos Signal Forms (v22) | § 7 |
| Tema PO UI × variáveis do Fluig Style Guide × dark mode | § 4.6 |
| Mecanismo anti-CSRF do REST do Fluig | § 9 |
| FreeMarker sobre os `.js` de bundle | § 4.4 |
| SRI/import map e bootstrap em shadow root (v22) dentro do Fluig | §§ 4.6 e 4.7 |
| Local dos imports dos entrypoints por versão da plataforma (`application.info` na 3.0+, `view.ftl` antes) | §§ 4.1 e 4.9 |
| Bloco `window._app_baseUrl`/`_app_pageCode`/`_app_tenantCode` no `view.ftl` gerado: quais versões do CLI o geram e se o adaptador ainda o lê | §§ 4.2 e 4.9 |
| Se o plugin `@fluig/angular` do CLI é o mesmo pacote do `fluig-angular-plugin` citado neste arquivo | §§ 1 e 4.9 |
| Classificação do `window['_app_*']` pela Store: o texto anterior da § 27 o tratava como padrão oficial, e o pacote agora o trata como legado | § 4.2 e [partner-store-review-rules.md § 27](partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue) |
| Nomes das variáveis do modelo FreeMarker da widget (`instanceId`, `locale`, `pageCode`, `tenantCode`, base da página) usadas para escrever os atributos da tag | § 4.2 e `examples/angular/fluig-context.generic.example.ts` |

## Referências Cruzadas

- Regras base válidas para toda persona e as exceções para bundles de framework: [platform-constitution.md](platform-constitution.md).
- Delta da Store para frameworks front-end: [partner-store-review-rules.md § 27](partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue).
- Tecnologias públicas e versões: [technologies.md](technologies.md).
- Datasets nativos e API v2: [datasets-nativos.md](datasets-nativos.md).
- Saída das revisões por persona: [conventions.md › Saída do review por persona](conventions.md#saída-do-review-por-persona).
- Classificação da persona: [persona-routing.md](persona-routing.md).
