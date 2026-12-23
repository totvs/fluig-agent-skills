# Exemplos de Uso — fluig-review-angular

Prompts prontos para acionar a skill `fluig-review-angular` com um agente de IA, em três níveis de complexidade.

## Simples

> Revise este componente Angular da minha widget Fluig e liste os problemas por severidade.

## Intermediário

> Revise a widget Angular em `wcm/widget/pedidos` antes do merge. Ela foi criada pelo `fluig-angular-plugin`. Quero achados sobre integração com o Fluig (instâncias, contexto, rotas, i18n, HTTP e build), segurança e performance, cada um com a regra do contexto, sem alterar o código.

## Completo

> Faça o pré-review da widget Angular do nosso produto para a Store do Fluig. Detecte a versão do Angular e do PO UI e o perfil do projeto, leia por inteiro o frontend, o `view.ftl`, o `application.info`, o `angular.json`, o `package.json` e o lockfile, e avalie todos os eixos: integração com a plataforma, arquitetura e reatividade (incluindo telas que não atualizam em zoneless), formulários, performance, segurança, acessibilidade e testes. Aplique também a classificação da Store para widgets com framework, sem contar o mesmo problema duas vezes. Grave o relatório com cabeçalho de pré-review, achados por severidade com arquivo e linha, observações sobre itens ainda não confirmados e recomendações.
