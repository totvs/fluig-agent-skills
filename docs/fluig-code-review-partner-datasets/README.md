# Exemplos de Uso — fluig-code-review-partner-datasets

Prompts prontos para acionar a skill `fluig-code-review-partner-datasets` com um agente de IA, em três níveis de complexidade. A skill é exclusiva de soluções de Parceiro destinadas à Store do TOTVS Fluig.

## Simples

> Faça o pré-review dos datasets do meu componente Fluig para a Store. O projeto Maven está em `./meu-componente`.

## Intermediário

> Vou submeter meu componente à Store do TOTVS Fluig. Revise os datasets customizados do projeto Maven em `./meu-componente`, em `dependencyFiles/datasets/`: funções nomeadas, tratamento de `fields`, `constraints` e `sortFields`, segurança de SQL e prefixo de parceiro. Não revise os widgets nem a estrutura Maven. Grave o relatório de pré-review por severidade na raiz do projeto.

## Completo

> Meu componente já foi aprovado na Store e agora alterei e adicionei datasets. Faça o pré-review dos datasets do projeto Maven em `./meu-componente`, lendo 100% dos arquivos de dataset: funções nomeadas e tipo do dataset, tratamento de `fields`, `constraints` e `sortFields`, segurança de SQL (concatenação e parâmetros), classes internas proibidas, chamadas em laço (N+1), isolamento multiempresa, credenciais e valores fixos, sintaxe compatível com o Rhino (ES5), logs, prefixo de parceiro no nome, local do arquivo, registro como `<dependency>` no `component.xml` e uso de `FluigDS`/`FluigDSRO`. Marque como "VERIFICAR MANUALMENTE" o que tiver origem ambígua, não altere nenhum arquivo e grave o relatório `pre-review-dataset-<data>.md` na raiz.
