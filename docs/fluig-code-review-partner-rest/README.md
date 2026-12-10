# Exemplos de Uso — fluig-code-review-partner-rest

Prompts prontos para acionar a skill `fluig-code-review-partner-rest` com um agente de IA, em três níveis de complexidade. A skill é exclusiva de soluções de Parceiro destinadas à Store do TOTVS Fluig.

## Simples

> Faça o pré-review da camada REST da minha solução Fluig para a Store. O módulo está em `./meu-componente-rest`.

## Intermediário

> Vou submeter minha solução à Store do TOTVS Fluig. Revise, em modo somente leitura, a camada REST JAX-RS em `./meu-componente-rest`: endpoints, autenticação e autorização, isolamento multiempresa, contratos HTTP, respostas UTF-8, tratamento de erros, logs, i18n Java e dependências. Não altere o projeto. Grave o relatório de pré-review na raiz do alvo.

## Completo

> Faça o pré-review da camada REST JAX-RS da solução Parceiro em `./meu-componente`, lendo integralmente os módulos REST e seus recursos diretamente vinculados. Verifique rotas e verbos HTTP, parâmetros e paginação, validação de entrada, autenticação, autorização, isolamento por tenant, `ServiceLocator` e JNDI, códigos de resposta, JSON UTF-8, ausência de stack trace ou segredo nas respostas, logs, `Accept-Language` e `ResourceBundle`, descritores web, dependências Maven e uso exclusivo de APIs públicas oficiais. Se o tipo da solução for informado, aplique a classificação correspondente; caso contrário, prossiga com as regras independentes da categoria e registre a limitação. Marque evidência ambígua como "VERIFICAR MANUALMENTE" e não presuma conformidade de `service` ou `entity` sem ler a evidência necessária. Não altere código, configuração ou descritores. Grave somente `pre-review-rest-<AAAA-MM-DD>.md` na raiz do alvo.

Leia o procedimento e as fontes de verdade em
[`../../skills/fluig-code-review-partner-rest/SKILL.md`](../../skills/fluig-code-review-partner-rest/SKILL.md).
