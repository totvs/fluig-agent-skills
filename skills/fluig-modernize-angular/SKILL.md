---
name: fluig-modernize-angular
description: Moderniza código de uma widget Angular do Fluig (Angular 21 ou 22) para o padrão atual da versão instalada, um arquivo por vez — inject(), signals, limpeza de subscriptions, tela que atualiza em zoneless, track em listas, bindings de class/style, HttpClient no lugar de fetch, contexto pela DI no lugar de window['_app_*'], tipagem e builder — usando os schematics oficiais quando existem e preservando o comportamento. Em projeto gerado pelo fluig-angular-plugin, mudanças de arquitetura (standalone, signal inputs, control flow) só com pedido explícito. NÃO cria funcionalidade nova nem gera relatório de revisão. Use quando o desenvolvedor pedir para atualizar, migrar ou modernizar um arquivo ou trecho Angular de uma widget Fluig.
argument-hint: 'o arquivo ou trecho Angular a modernizar e, se houver, o alvo da modernização (ex.: "migrar este componente para signals")'
---

# Modernização de Widget Angular no Fluig

Esta skill moderniza código Angular existente de uma widget Fluig; ela **não duplica** regras — [frontend-angular.md](../../context/frontend-angular.md) é a fonte de verdade, referenciada abaixo.

## Passo 0 — Persona

Classifique a persona seguindo a cascata em
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Se restar ambígua, pare e pergunte. A persona não muda as
regras de modernização. Para Parceiro, o resultado também precisa atender aos
pontos da Store em
[§ 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue).

## Passo 1 — Versão, perfil, variante, i18n e biblioteca de UI

Aplique a detecção de [frontend-angular.md § 2](../../context/frontend-angular.md#2-detecção-obrigatória-antes-de-gerar-modernizar-ou-revisar)
(versão pela § 2.1, perfil pela § 2.2, variante pela § 2.3, mecanismo de i18n pela § 2.6, biblioteca de componentes pela § 2.7) e emita o cabeçalho
da § 2.4. A versão detectada é o **alvo** da modernização: nunca use uma API de
versão mais nova que a instalada. Se a versão for anterior à 21, pare e informe
que está fora do escopo (§ 2.5).

## Objetivo

Reescrever, com responsabilidade única, **um arquivo por vez** para o padrão atual
da versão e do perfil detectados, **preservando o comportamento observável**, e
informar o que foi mudado, por qual regra, e o que ficou de fora.

## Quando Usar

- Atualizar um componente, serviço ou módulo antigo para o padrão atual da versão instalada.
- Corrigir uma tela que não atualiza depois da adoção do zoneless (§ 4.8).
- Trocar `fetch`/XHR por `HttpClient`.
- Trocar `window['_app_*']` por contexto pela DI, **quando pedido** (envolve vários arquivos).
- Aplicar os ganhos da v22 depois de um `ng update` (ex.: remover `OnPush` redundante e `withFetch()` obsoleto, e, quando pedido, `@Injectable` → `@Service()` em [genérico]).
- Migrar para standalone, signal inputs ou control flow, **quando pedido**.

**Quando NÃO usar:** para criar uma funcionalidade nova ou para revisar sem alterar.

## Entradas Esperadas

| Entrada | Descrição | Obrigatória |
|---------|-----------|-------------|
| Código alvo | Arquivo ou trecho Angular da widget | sim |
| Alvo da modernização | O que modernizar (ex.: "signals", "remover window['_app_*']"). Sem alvo, aplicar o conjunto seguro da § 12 | não |
| Autorização de mudança de arquitetura | Pedido explícito para standalone, signal inputs ou control flow ([plugin]) | só para essas mudanças |

## Contexto de Referência (Fonte de Verdade)

Leia antes de executar — não reproduza o conteúdo aqui:

### Core (sempre)

- [frontend-angular.md](../../context/frontend-angular.md) — detecção (§ 2), matriz v21 × v22 (§ 3), integração com o Fluig (§ 4), arquitetura por perfil (§ 5), reatividade (§ 6), formulários (§ 7), schematics e limites da modernização (§ 12) e anti-padrões (§ 13).
- [platform-constitution.md](../../context/platform-constitution.md) — exceção para bundles de framework (i18n e HTTP do projeto, sem credencial no cliente).

### Parceiro (somente se persona = Parceiro)

- [partner-store-review-rules.md § 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue) — pontos que a Store classifica numa widget com framework.

## Regras Aplicáveis (Resumo Executivo)

Somente o mínimo para orientar a modernização; o detalhe está no contexto.

- **Comportamento preservado.** Mesma saída na tela, mesmas chamadas, mesmos textos e chaves de i18n. Ao trocar `fetch`/XHR por `HttpClient`, manter o tratamento de status: o `HttpClient` emite erro em resposta fora de 2xx, onde o `fetch` resolvia normalmente, e já devolve o JSON parseado.
- **Mecanismo de i18n intocado.** Modernizar não inclui trocar o mecanismo de i18n (ex.: ngx-translate → Transloco, qualquer um → `@angular/localize`), nem com schematic. Sem pedido explícito, isso não entra nem como modernização opcional sugerida → § 2.6.
- **Alvo = versão instalada.** Nada fora da matriz da § 3. Na v21, Signal Forms, `resource`/`httpResource` e `@angular/aria` continuam proibidos.
- **Schematic oficial primeiro.** Quando a mudança tem schematic (§ 12), recomendar o comando (`ng generate @angular/core:<nome>`) e revisar o diff. A edição manual fica para o que não tem schematic.
- **Conjunto seguro (sem pedido), nos dois perfis:**
  - `inject()` no lugar da injeção pelo construtor;
  - dado assíncrono em signal, `toSignal()` ou `async`, e limpeza com `takeUntilDestroyed()` (§§ 4.8 e 6);
  - `trackBy`/`track` estável em listas;
  - `[class.x]`/`[style.x]` no lugar de `ngClass`/`ngStyle`;
  - `HttpClient` no lugar de `fetch`/XHR (§ 4.5);
  - tipagem (`any` → tipos), textos fixos → mecanismo de i18n que o projeto já usa (§§ 2.6 e 4.4);
  - correções de segurança da § 9.
- **Os dois perfis — só com pedido explícito:** trocar `window['_app_*']` por contexto pela DI. A troca atravessa vários arquivos (todos os consumidores do global) e, no [plugin], também o `view.ftl`, então não cabe no "um arquivo por vez". Com pedido, listar antes todos os consumidores e os descritores afetados, migrar os consumidores e só depois remover o global (§ 4.2). Sem pedido, informar como modernização opcional.
- **[plugin] — só com pedido explícito:** standalone, `input()`/`output()`, signal queries, control flow, `common-to-standalone`. Sem pedido, informar como modernização opcional.
- **[plugin] — nunca sem pedido:** adaptador de runtime (`widget-element.ts`, `widget-context.ts`), `view.ftl`, `application.info`, `pom.xml` e a configuração de Zone dos polyfills (§ 4.8).
- **[genérico] — entram sem pedido, limitadas ao arquivo alvo:** signal inputs, outputs, signal queries e control flow, com o schematic correspondente executado com `--path` apontando para o arquivo ou a pasta do componente. `OnPush` explícito na v21 só quando todo o estado do template já é reativo.
- **[genérico] — só com pedido explícito:** NgModule → standalone, `@Injectable` → `@Service()` (v22) e troca do builder para `application`. Essas mudanças atingem o projeto inteiro ou o build. Sem pedido, informar como modernização opcional.
- **Biblioteca de componentes intocada.** Modernizar não inclui adicionar, trocar ou migrar a biblioteca de UI do projeto (§ 2.7).
- **[22] depois do `ng update`:** remover `OnPush` redundante e o `withFetch()` obsoleto, e usar `withXhr()` onde houver upload com progresso. O `ChangeDetectionStrategy.Eager` gravado pelo `ng update` só sai quando todo o estado do template já é reativo (signal, `computed()`, `async`, input ou evento). Se houver campo comum alterado em `subscribe()`/`setTimeout()`, migrar esse estado para signal antes, ou manter o `Eager` e registrar → § 12.
- **Um arquivo por vez.** Em pedido de muitos arquivos, fatiar e consolidar o resultado ao final, como define o `AGENTS.md`.

## Política de Fallback

- **Versão não detectável:** perguntar antes de alterar.
- **Perfil ambíguo:** perguntar se o projeto foi gerado pelo `fluig-angular-plugin` antes de qualquer mudança de arquitetura.
- **Mudança que altera comportamento** (ex.: troca de estratégia de navegação): não aplicar. Descrever o impacto e pedir confirmação.
- **Schematic indisponível no projeto** (ex.: CLI de outra versão): fazer a mudança manual equivalente e registrar.
- **Item [confirmar] no contexto:** não aplicar como mudança obrigatória. Registrar como recomendação com ressalva.

## Procedimento

1. Executar os Passos 0 e 1 e emitir o cabeçalho.
2. Ler o arquivo alvo por inteiro e os arquivos ligados a ele (template, módulo, serviço, i18n).
3. Listar as mudanças possíveis e separar em: conjunto seguro, mudanças que exigem pedido e mudanças fora da versão.
4. Aplicar o conjunto seguro e as mudanças autorizadas, usando o schematic quando existir.
5. Conferir que o comportamento, os textos e as chaves de i18n continuam os mesmos.
6. Conferir a § 13 para garantir que nenhum anti-padrão foi introduzido.
7. Validar com o checklist e entregar o diff com as notas.

## Saída Esperada

- O cabeçalho da detecção (§ 2.4).
- O diff do arquivo modernizado.
- Uma tabela com cada mudança, o motivo e a regra do contexto (seção do `frontend-angular.md`).
- Os comandos de schematic recomendados, quando aplicáveis.
- A lista do que ficou de fora: mudanças que exigem pedido, que dependem de versão mais nova ou que estão marcadas [confirmar].

## Exemplo de Uso

Trecho ilustrativo: tela que não atualiza em zoneless ([plugin], v21).

```typescript
// Antes — o dado chega, mas a tela não muda em zoneless
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  constructor(private orderService: OrderService) {}
  ngOnInit(): void {
    this.orderService.list().subscribe(orders => { this.orders = orders; });
  }
}
```

```typescript
// Depois — inject(), signal e limpeza da subscription (arquitetura NgModule mantida)
export class OrderListComponent implements OnInit {
  private readonly orderService = inject(OrderService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly orders = signal<Order[]>([]);

  ngOnInit(): void {
    this.orderService.list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(orders => this.orders.set(orders));
  }

  protected trackById(_index: number, order: Order): string {
    return order.id;
  }
}
// No template: *ngFor="let order of orders(); trackBy: trackById"
```

Mais referências em [examples/angular/](../../examples/angular/README.md).

## Checklist de Validação

- [ ] Persona, versão, perfil, variante, mecanismo de i18n e biblioteca de componentes emitidos no cabeçalho.
- [ ] Comportamento, textos e chaves de i18n preservados.
- [ ] Nenhuma API fora da versão detectada (§ 3).
- [ ] [plugin]: nenhuma mudança de arquitetura, adaptador, descritor ou Zone sem pedido explícito.
- [ ] Schematic oficial recomendado quando existe (§ 12).
- [ ] Dado assíncrono em signal, `toSignal()` ou `async`, com subscription limpa.
- [ ] Nenhum anti-padrão da § 13 introduzido.
- [ ] Tabela de mudanças com a regra de cada uma, e lista do que ficou de fora.
