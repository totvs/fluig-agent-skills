# Exemplos — Widget Angular (Angular 21/22)

Trechos mínimos de referência para widgets Angular no Fluig. Não são um projeto
completo: a widget já existe (criada, por exemplo, pelo `fluig-angular-plugin`), e
os exemplos mostram como escrever código novo dentro dela. As regras estão em
[context/frontend-angular.md](../../context/frontend-angular.md).

| Arquivo | Perfil | O que mostra |
|---------|--------|--------------|
| `colleague.service.example.ts` | ambos | Serviço de dados com `HttpClient`, API pública de dataset v2, campos explícitos, paginação e resposta tipada |
| `colleague-list.plugin.example.ts` | [plugin] | Página lazy no padrão do template (NgModule, `standalone: false`), signals para a tela atualizar em zoneless, Transloco e estados de carregando, vazio e erro. O HTML e o módulo estão nos comentários do arquivo |
| `i18n.plugin.example.json` | [plugin] | Chaves usadas pela página, no formato de `src/i18n/pt.json`. As mesmas chaves vão em `en.json` e `es.json` |
| `colleague-list.standalone.example.ts` | [genérico] | Componente standalone v21 com `OnPush`, signals, control flow com `track` e os mesmos estados |
| `fluig-context.generic.example.ts` | [genérico] | Contexto da plataforma por `InjectionToken`, lido dos atributos da tag escritos pelo `view.ftl` |

**Tag da widget no `view.ftl` ([genérico])**, lida pelo `fluig-context.generic.example.ts`.
Todo valor é escapado com `?html`:

```html
<acme-orders-app
  instanceid="${(instanceId!'')?html}"
  locale="${(locale!'')?html}"
  base-url="${(baseUrl!'')?html}"
  page-code="${(pageCode!'')?html}"
  tenant-code="${(tenantCode!'')?html}">
</acme-orders-app>
```

> **[confirmar]** Os nomes das variáveis do modelo FreeMarker (`instanceId`,
> `locale`, `baseUrl`, `pageCode`, `tenantCode`) são ilustrativos. Antes de usar,
> conferir no `view.ftl` gerado pelo CLI do Fluig ou na documentação oficial quais
> variáveis a plataforma entrega à widget
> ([frontend-angular.md § 14](../../context/frontend-angular.md#14-pendências-de-validação)).

Os perfis [plugin] e [genérico] e a detecção da versão estão em
[frontend-angular.md § 2](../../context/frontend-angular.md#2-detecção-obrigatória-antes-de-gerar-modernizar-ou-revisar).

**i18n:** os exemplos usam Transloco porque é o padrão do template. Se a widget já
usa outro mecanismo (ngx-translate, i18n do PO UI, `@angular/localize` ou um
mecanismo próprio), troque o pipe e o serviço dos exemplos pelos do projeto, nos
arquivos e no formato de chave que ele já usa. Nunca instale o Transloco num
projeto que traduz de outra forma ([frontend-angular.md § 2.6](../../context/frontend-angular.md#26-mecanismo-de-i18n-do-projeto)).

**Componentes de UI:** o `colleague-list.plugin.example.ts` usa PO UI
(`PoNotificationService`) porque é a biblioteca das variantes `default` e
`blank-poui` do template. Se a widget usa outra biblioteca (Angular Material,
PrimeNG, Fluig Style Guide, componentes próprios) ou nenhuma, troque os componentes
e o serviço de notificação pelos do projeto, ou por HTML semântico quando não houver
biblioteca. Nunca instale o PO UI num projeto que não o usa sem pedido explícito
([frontend-angular.md § 2.7](../../context/frontend-angular.md#27-biblioteca-de-componentes-do-projeto)).
