---
name: fluig-develop-angular
description: Implementa funcionalidades numa widget Angular (Angular 21 ou 22) que JÁ EXISTE no Fluig — página ou rota, componente, serviço, chamada a dataset ou API REST pública, formulário, textos com i18n e estados de carregando, vazio e erro — seguindo o padrão do projeto detectado (projeto gerado pelo fluig-angular-plugin ou widget Angular genérica), a versão instalada e a biblioteca de componentes que o projeto já usa (PO UI só onde já existe). NÃO cria a widget nem o esqueleto do projeto, NÃO muda a arquitetura sem pedido e NÃO revisa código existente. Use quando o desenvolvedor pedir para criar ou alterar uma funcionalidade dentro de uma widget Angular do Fluig.
argument-hint: 'a funcionalidade a implementar (ex.: "página de lista de colaboradores com busca") e, se possível, o caminho da widget Angular'
---

# Desenvolvimento de Widget Angular no Fluig

Esta skill implementa funcionalidades numa widget Angular existente do Fluig; ela **não duplica** regras — [frontend-angular.md](../../context/frontend-angular.md) é a fonte de verdade, referenciada abaixo.

## Passo 0 — Persona

Classifique a persona seguindo a cascata em
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Se restar ambígua, pare e pergunte. A persona não muda o
código Angular. Ela só acrescenta, para Parceiro, os pontos da Store em
[§ 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue).

## Passo 1 — Versão, perfil, variante, i18n e biblioteca de UI

Aplique a detecção de [frontend-angular.md § 2](../../context/frontend-angular.md#2-detecção-obrigatória-antes-de-gerar-modernizar-ou-revisar):

1. **Versão** do Angular e do PO UI pela cascata da § 2.1.
2. **Perfil**: [plugin] com pelo menos dois sinais da § 2.2. Caso contrário, [genérico].
3. **Variante** [plugin] (`default`, `blank`, `blank-poui`) pela § 2.3.
4. **Mecanismo de i18n** já usado pelo projeto pela § 2.6 (biblioteca, arquivos de idioma, formato de chave e forma de uso). Ele prevalece sobre o perfil: mesmo num projeto [plugin], se a widget não usa Transloco, siga o que ela usa.
5. **Biblioteca de componentes** já usada pelo projeto pela § 2.7 (PO UI, Angular Material, PrimeNG, Fluig Style Guide, componentes próprios ou nenhuma). Ela também prevalece sobre o perfil e sobre os exemplos: PO UI só entra se o projeto já usa PO UI.

Emita o cabeçalho da § 2.4 antes de gerar código. Se a versão for anterior à 21,
pare e informe que está fora do escopo (§ 2.5).

## Objetivo

Entregar, com responsabilidade única, **código novo ou alterado** dentro de uma
widget Angular existente, no padrão do perfil, da variante e da versão
detectados, com i18n, HTTP pelo `HttpClient`, tela que atualiza em zoneless e
estados de carregando, vazio e erro.

## Quando Usar

- Criar uma página, rota, componente, diretiva, pipe ou serviço numa widget Angular.
- Consumir um dataset ou uma API REST pública do Fluig a partir da widget.
- Criar um formulário, uma listagem ou um fluxo de tela.
- Adicionar ou traduzir textos visíveis.
- Ler o contexto da plataforma (instância, página, tenant, idioma) dentro da app.

**Quando NÃO usar:** para criar a widget do zero (use `fluig-scaffolding-angular`,
que executa o `fluig widget create` do CLI do Fluig); para reescrever código
existente no padrão atual; ou para revisar sem alterar.

## Entradas Esperadas

| Entrada | Descrição | Obrigatória |
|---------|-----------|-------------|
| Funcionalidade | O que implementar e o comportamento esperado | sim |
| Widget alvo | Caminho da widget ou do frontend (`src/main/static` no [plugin]) | sim, se houver mais de uma no projeto |
| Fonte de dados | Dataset, API pública ou dado local, com os campos necessários | quando houver dados |
| Textos | Textos visíveis nos idiomas desejados | não |

## Contexto de Referência (Fonte de Verdade)

Leia antes de executar — não reproduza o conteúdo aqui:

### Core (sempre)

- [frontend-angular.md](../../context/frontend-angular.md) — detecção (§ 2), matriz v21 × v22 (§ 3), integração com o Fluig (§ 4), arquitetura por perfil (§ 5), reatividade (§ 6), formulários (§ 7), performance (§ 8), segurança (§ 9), acessibilidade (§ 10), testes (§ 11) e anti-padrões (§ 13).
- [platform-constitution.md](../../context/platform-constitution.md) — exceção para bundles de framework: i18n e HTTP seguem o padrão do projeto, e nenhuma credencial de terceiro vai para o cliente.
- [datasets-nativos.md](../../context/datasets-nativos.md) — API de dataset v2, campos, PK e `companyId`.
- [technologies.md](../../context/technologies.md) — Cadastro de Serviços para integrações autenticadas com terceiros (server-side).

### Parceiro (somente se persona = Parceiro)

- [partner-store-review-rules.md § 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue) — o que a Store classifica como violação ou alerta numa widget com framework.

## Regras Aplicáveis (Resumo Executivo)

Somente o mínimo para orientar a geração; o detalhe está no contexto.

- **Padrão do projeto primeiro.** Gere no padrão do perfil, da variante e da versão detectados. No [plugin]: NgModule com `standalone: false`, `@Input`, `CommonModule` e `*ngIf` são o padrão e devem ser seguidos → § 5.1.
- **Sem mudança de arquitetura sem pedido.** Não migre para standalone, signal inputs ou control flow, não altere o adaptador de runtime (`widget-element.ts`, `widget-context.ts`), o `view.ftl` ou o `application.info` sem pedido explícito → §§ 4.1 e 12.
- **API dentro da versão.** Nada fora da matriz da § 3. Na **v21**, proibido usar Signal Forms, `resource`/`httpResource` e `@angular/aria`. Na **v22**, não declarar `OnPush`, e preferir `@Service()` e Signal Forms em código novo [genérico].
- **Tela que atualiza.** Dado assíncrono vai para signal, `toSignal()` ou pipe `async`. Nunca atribuir campo comum dentro de `subscribe()`/`setTimeout()` → § 4.8.
- **Contexto da plataforma pela DI.** [plugin]: `inject(APP_CONFIG)` ou `inject(WIDGET_CONTEXT)`. [genérico]: `InjectionToken` tipado. Nunca `window['_app_*']` nem estado em `window` ou variável de módulo → §§ 4.1 e 4.2.
- **Atributo novo na tag** ([plugin]): mudar juntos o `view.ftl` (com `?html`), o `inputs` do `main.ts` e o `@Input` → § 4.1. É alteração de descritor e exige confirmação do desenvolvedor.
- **i18n do projeto, sempre.** Use o mecanismo detectado no Passo 1, com os mesmos arquivos, o mesmo formato de chave e a mesma forma de uso do código vizinho. **Nunca** troque o mecanismo, nunca adicione outra biblioteca de i18n (Transloco, ngx-translate, `@angular/localize`…) e nunca migre o existente sem pedido explícito → § 2.6. Chave nova entra em todos os arquivos de idioma do projeto. Só sem mecanismo nenhum vale o padrão do perfil ([plugin]: Transloco do template) → § 4.4. Nenhum texto visível fixo, inclusive `aria-label` e mensagens.
- **Biblioteca de componentes do projeto, sempre.** Use a biblioteca detectada no Passo 1 e os componentes que as telas vizinhas já usam. **PO UI só em projeto que já usa PO UI**: sem ele, nada de `@po-ui/*`, tags `po-*` ou `PoNotificationService`. Projeto sem biblioteca: implemente o que foi pedido com HTML semântico e o CSS do projeto (e o Fluig Style Guide, se o projeto já o usa). Nunca adicione, troque ou migre biblioteca sem pedido explícito → § 2.7.
- **HTTP.** `HttpClient` com `inject()`. Caminho público a partir da raiz do servidor (`/dataset/api/v2/...`), nunca o `BASE_URL` da página. Somente APIs públicas. Credencial de terceiro só no server-side → § 4.5.
- **Rotas** ([plugin] `default`): página nova como módulo lazy registrado com `loadChildren`. Não remover o `router.initialNavigation()` → § 4.3. Nas variantes sem Router, não adicionar Router sem pedido.
- **Estilo.** Respeitar o encapsulamento da variante (`ShadowDom` no `blank`) → § 4.6.
- **Página pública.** Sem dataset nem API interna do Fluig; os dados vêm de uma API intermediária server-side. Confirmar se a página é pública antes de implementar acesso a dados → § 4.5.
- **Só no navegador.** Sem SSR, prerender, hidratação ou API do Node. Lógica de servidor vai para dataset, evento, API REST ou API intermediária → § 1.
- **Segurança.** Sem `bypassSecurityTrust*` com dado do usuário, sem `innerHTML` direto, sem segredo no bundle (inclui `consumerKey`, `consumerSecret`, `accessToken` e `tokenSecret` do OAuth 1.0, mesmo a pedido) → § 9.
- **Pastas e build.** Não ler nem editar `node_modules/`, `.angular/`, `node/`, `src/main/webapp/dist/` e `target/`. Não executar `npm install` nem build sem pedido → § 4.7.
- **FTL gerado.** Ler antes de editar e preservar o Custom Element, o `instanceid` e os blocos gerados pelo CLI → § 4.9.
- **Acessibilidade.** HTML semântico, componentes da biblioteca do projeto quando existirem, rótulos traduzidos → § 10.
- **Testes** ([plugin]): não gerar `*.spec.ts` sem antes avisar sobre a limitação do template e indicar os ajustes → § 11.

## Política de Fallback

- **Versão não detectável:** perguntar antes de gerar.
- **Perfil ambíguo** (um único sinal da § 2.2): perguntar se o projeto foi gerado pelo `fluig-angular-plugin`.
- **Campos do dataset desconhecidos:** perguntar ou pedir uma resposta real da API. Nunca inventar nomes de coluna.
- **Tradução `en`/`es` ausente:** usar o texto em português e listar as chaves como pendência.
- **Mecanismo de i18n não identificado com certeza:** perguntar antes de escrever texto. Projeto sem nenhum mecanismo: propor o padrão do perfil e pedir confirmação antes de instalar qualquer biblioteca.
- **Biblioteca de componentes não identificada com certeza:** perguntar antes de escrever o template.
- **Pedido explícito de uma biblioteca que o projeto não tem** (ex.: "use PO UI" num projeto sem PO UI): seguir o pedido, explicando antes o impacto (dependência nova, bundle, tema global, major do Angular) e pedindo confirmação para instalar.
- **Pedido que exige mudança de arquitetura ou de descritor:** explicar o impacto e pedir confirmação antes de fazer.
- **Pedido que exige API fora da versão** (ex.: Signal Forms na v21): oferecer a alternativa da versão e informar que a API fica disponível na v22.
- **Item marcado [confirmar] no contexto:** aplicar como recomendação com ressalva.

## Procedimento

1. Executar os Passos 0 e 1 e emitir o cabeçalho.
2. Ler os arquivos relevantes da widget (módulo ou componente vizinho, `app-routing.module.ts`, arquivos de i18n, serviço de dados existente, componentes compartilhados) para copiar o padrão local, incluindo como os textos são traduzidos e quais componentes de UI as telas usam hoje.
3. Planejar a mudança: arquivos a criar ou alterar, origem e nomes reais dos dados, chaves de i18n e estados de tela.
4. Gerar o código no padrão do perfil e da versão (§§ 4–8), um arquivo por vez.
5. Adicionar as chaves de i18n em todos os arquivos de idioma do projeto, no mecanismo e no formato que ele já usa.
6. Registrar rotas, declarações e imports necessários no módulo ou componente correto.
7. Conferir a lista de anti-padrões da § 13 e corrigir o que o código novo introduziu.
8. Validar com o checklist abaixo e entregar.

## Saída Esperada

- O cabeçalho da detecção (§ 2.4).
- Os arquivos criados ou alterados, com o caminho de cada um.
- As chaves de i18n adicionadas, por idioma, e as pendências de tradução.
- Os passos manuais restantes (ex.: build com `npm run fluig:export`, conferir "Habilitar subpáginas" na página) e as ressalvas de itens [confirmar].

## Exemplo de Uso

Referências mínimas em [examples/angular/](../../examples/angular/README.md):

- serviço de dados com `HttpClient` e dataset v2: `colleague.service.example.ts`;
- página no padrão [plugin], com signals, Transloco e estados de tela: `colleague-list.plugin.example.ts` e `i18n.plugin.example.json`;
- componente standalone [genérico] v21: `colleague-list.standalone.example.ts`;
- contexto da plataforma [genérico]: `fluig-context.generic.example.ts`.

## Checklist de Validação

- [ ] Persona, versão, perfil, variante, mecanismo de i18n e biblioteca de componentes emitidos no cabeçalho.
- [ ] Biblioteca de componentes do projeto mantida: nenhuma biblioteca de UI nova no `package.json` sem pedido, e nenhum `@po-ui/*`, tag `po-*` ou `PoNotificationService` em projeto que não usa PO UI.
- [ ] Nenhuma API fora da versão detectada (§ 3).
- [ ] Padrão do perfil e da variante respeitado. Nenhuma mudança de arquitetura, adaptador ou descritor sem pedido.
- [ ] Contexto da plataforma lido pela DI, sem `window['_app_*']` e sem estado em `window` ou variável de módulo.
- [ ] Dado assíncrono em signal, `toSignal()` ou `async`, com subscription limpa.
- [ ] Mecanismo de i18n do projeto mantido: nenhuma biblioteca de i18n nova no `package.json`, nenhum módulo ou pipe de outro mecanismo, nenhum arquivo de tradução fora da estrutura existente.
- [ ] Todo texto visível no mecanismo de i18n do projeto, com as chaves em todos os idiomas.
- [ ] HTTP pelo `HttpClient`, só APIs públicas, sem credencial no cliente.
- [ ] Página pública sem dataset nem API interna do Fluig.
- [ ] Nenhum `npm install`/build executado sem pedido e nenhuma pasta gerada editada.
- [ ] Estados de carregando, vazio e erro presentes nas telas com dado remoto.
- [ ] Nenhum anti-padrão Crítico ou Alto da § 13 no código entregue.
- [ ] Parceiro: pontos da § 27 atendidos (sem CDN, sem `.map`, bundles no `application.info`).
