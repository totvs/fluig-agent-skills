---
name: fluig-code-review-partner-form
description: Revise, em modo somente leitura, um formulário de uma solução Parceiro Fluig destinada à Store e produza o relatório de pré-review por severidade.
argument-hint: caminho do formulário ou da raiz do componente Parceiro, com o escopo desejado
---

# Pré-review de Formulário Fluig para Parceiro

Esta skill não duplica regras técnicas; a fonte de verdade está em [`../../context/`](../../context/).

## Objetivo

Revisar, sem alterar o artefato, um formulário de Parceiro e produzir um relatório
de pré-review com cobertura integral, evidências verificáveis, achados deduplicados
e parecer preparatório para o App Review.

## Quando Usar

- Antes do App Review ou da atualização de um formulário de Parceiro.
- Para revisar um formulário isolado ou cada formulário identificado no alvo.
- Para consolidar achados das revisões base com o delta exclusivo da Store.

## Entradas Esperadas

| Parâmetro | Obrigatoriedade | Descrição |
|---|---|---|
| Caminho alvo | Sim | Diretório do formulário ou raiz do componente Parceiro. |
| Destino da entrega | Sim | Evidência de publicação na Store ou persona Parceiro já classificada. |
| Tipo de solução no App Review | Sim | Categoria usada para aplicar a classificação pertinente da Store. |
| Escopo | Não | Um formulário específico ou todos os formulários localizados. |
| Resultados das revisões base | Não | Achados já produzidos para o mesmo formulário. |
| Contexto de publicação | Não | Versão-alvo, histórico de publicação e demais evidências aplicáveis. |

## Contexto de Referência

- [partner-form-review-rules.md](../../context/partner-form-review-rules.md)
- [conventions-form.md](../../context/conventions-form.md)
- [partner-store-review-rules.md](../../context/partner-store-review-rules.md)
- [partner-store-conventions.md](../../context/partner-store-conventions.md)
- [persona-routing.md](../../context/persona-routing.md)
- [platform-constitution.md](../../context/platform-constitution.md)
- [architecture.md](../../context/architecture.md)
- [technologies.md](../../context/technologies.md)
- [conventions.md](../../context/conventions.md)
- [style-guide.md](../../context/style-guide.md)
- [writing-style-guide.md](../../context/writing-style-guide.md)
- [datasets-nativos.md](../../context/datasets-nativos.md)
- [business-components.md](../../context/business-components.md)

## Estrutura de Saída

Produza um relatório Markdown por formulário em
`pre-review-form-<nome-formulario>-<AAAA-MM-DD>.md`, na raiz do alvo. Siga a ordem fixa, o Tracker
de Cobertura, o contrato de achado e o parecer final definidos em
[partner-form-review-rules.md](../../context/partner-form-review-rules.md).

## Regras Aplicáveis

- Restrinja cada relatório a um formulário e aos recursos diretamente vinculados.
- Exija leitura integral do escopo e registre a cobertura antes de concluir o parecer.
- Aplique as convenções do Form conforme o runtime de cada arquivo.
- Aplique o delta da Store conforme o tipo de solução informado.
- Rastreie a origem da evidência, aplique as exceções e calibre a severidade sem inflar achados.
- Integre revisões base sem duplicação e preserve uma única origem por achado.
- Use somente recursos e APIs públicas oficiais documentados no contexto.

Consulte as regras completas, os limites, as exceções, as severidades e o contrato
do relatório em [partner-form-review-rules.md](../../context/partner-form-review-rules.md),
[conventions-form.md](../../context/conventions-form.md) e
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Política de Fallback

Se faltarem caminho, destino da entrega ou tipo de solução, pare e solicite a
entrada ausente. Para persona diferente de Parceiro, caminho inválido, ausência
de formulário, cobertura incompleta, revisão base indisponível, evidência ambígua
ou regra não documentada, aplique exatamente a conduta de
[partner-form-review-rules.md](../../context/partner-form-review-rules.md). Não
invente estrutura, API, exceção, severidade ou achado.

## Procedimento

1. Confirmar a persona Parceiro, o destino Store e o tipo de solução no App Review.
2. Validar o caminho alvo e delimitar um formulário por relatório.
3. Inventariar os recursos diretamente vinculados e ler cada arquivo integralmente.
4. Registrar o Tracker de Cobertura e interromper a conclusão se houver leitura incompleta.
5. Obter os resultados das revisões base ou registrar que a cobertura consolidada não foi comprovada.
6. Aplicar as regras de formulário, runtime, APIs públicas e o delta da Store.
7. Rastrear evidências, aplicar exceções, calibrar severidades e deduplicar achados.
8. Montar, validar e gravar somente o relatório permitido.

## Saída Esperada

Um relatório Markdown por formulário, com cobertura registrada, achados
verificáveis, referências ao contexto e parecer de pré-review. A revisão não
altera código, configuração ou descritores; apenas grava o relatório permitido.

## Exemplo de Uso

Consulte os [exemplos de formulários](../../examples/form/) como referência do
artefato a revisar.

## Checklist de Validação

- [ ] A persona é Parceiro, o destino é a Store e o tipo de solução foi informado.
- [ ] Cada relatório cobre somente um formulário e seus recursos diretamente vinculados.
- [ ] O inventário e o Tracker comprovam leitura integral de todos os arquivos aplicáveis.
- [ ] As convenções de Form, os limites de runtime e o delta da Store foram consultados no contexto.
- [ ] As exceções e a severidade foram aplicadas conforme a evidência real, sem falso positivo.
- [ ] Os achados base e delta foram deduplicados e mantêm uma única origem.
- [ ] O relatório segue o contrato transversal e declara que não substitui o App Review oficial.
- [ ] Nenhuma API interna, regra inventada ou alteração no artefato revisado foi introduzida.
