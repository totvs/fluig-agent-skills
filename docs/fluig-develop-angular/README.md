# Exemplos de Uso — fluig-develop-angular

Prompts prontos para acionar a skill `fluig-develop-angular` com um agente de IA, em três níveis de complexidade.

## Simples

> Na minha widget Angular do Fluig, crie uma página que lista os colaboradores do dataset `colleague` com nome e login.

## Intermediário

> Minha widget foi criada pelo `fluig-angular-plugin` (template `default`). Crie uma página "Pedidos" com rota lazy, que carrega os registros do dataset `ds_pedidos` (campos `numero`, `cliente`, `valor`) com paginação de 20 itens, mostra os estados de carregando, vazio e erro, e tem todos os textos em português, inglês e espanhol.

## Completo

> Segue a widget Angular em `wcm/widget/pedidos` (frontend em `src/main/static`). Detecte a versão do Angular e do PO UI e o perfil do projeto antes de começar. Implemente uma tela de cadastro de pedido com formulário (número, cliente, data e valor, todos obrigatórios), validação com mensagens acessíveis, busca de cliente no dataset `ds_clientes` com debounce, e gravação numa API REST pública do Fluig. Siga o padrão do projeto (sem mudar a arquitetura), leia o contexto da página pela DI, use o `HttpClient`, garanta que a tela atualize em zoneless, adicione as chaves de i18n nos três idiomas e não use nenhuma API que não exista na versão instalada. No final, liste os arquivos alterados, as chaves criadas e os passos manuais que faltam.
