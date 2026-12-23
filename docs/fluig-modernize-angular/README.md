# Exemplos de Uso — fluig-modernize-angular

Prompts prontos para acionar a skill `fluig-modernize-angular` com um agente de IA, em três níveis de complexidade.

## Simples

> Modernize este componente Angular da minha widget Fluig para o padrão atual da versão instalada.

## Intermediário

> Depois que atualizei a widget, a lista de pedidos parou de atualizar na tela. Modernize o `order-list.component.ts` para a tela voltar a atualizar, troque a injeção pelo construtor por `inject()` e limpe as subscriptions, sem mudar a arquitetura do projeto.

## Completo

> Acabei de rodar `ng update` de 21 para 22 numa widget Angular genérica (não foi criada pelo plugin). Modernize o arquivo `src/app/orders/order.service.ts` e o componente `src/app/orders/order-list.ts` para o padrão da v22: `@Service()` no serviço, leitura com `httpResource`, remoção de `OnPush` e `withFetch()` redundantes, e troca do `window['_app_page_code']` por contexto pela DI. Use os schematics oficiais quando existirem, preserve o comportamento e os textos, e me entregue o diff, a tabela de mudanças com a regra de cada uma e a lista do que ficou de fora.
