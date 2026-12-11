---
name: fluig-code-review-partner-form
description: Revisa, em modo somente leitura, um formulário de uma solução de Parceiro destinada à Store do TOTVS Fluig e produz um relatório pre-review-form-<nome-formulario>-AAAA-MM-DD.md por formulário. Cobre o HTML, eventos, arquivos de locale e recursos diretamente vinculados, consolidando os achados das revisões base com o delta exclusivo de Parceiro sem duplicação. Não revisa a estrutura Maven/EAR, widgets, layouts, datasets autônomos ou REST. Exclusiva da persona Parceiro (Store). Use antes do App Review/submissão à Store, quando o desenvolvedor pedir auditoria de formulário sem reescrever o código.
argument-hint: caminho do formulário ou da raiz do componente Parceiro, com o escopo desejado
---

# Pré-review de Formulário Fluig para Parceiro

Esta skill não duplica regras técnicas; a fonte de verdade está em [`../../context/`](../../context/).

## Passo 0 — Estrutura e Persona

Antes de revisar, identifique a **estrutura do projeto** seguindo
[Detecção de estrutura do projeto](../../context/architecture.md#detecção-de-estrutura-do-projeto)
e emita `Estrutura: <Studio|Maven|Híbrida> (motivo)`. A estrutura **não** define a
persona.

Em seguida, classifique a persona pela cascata de
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Emita `Persona: <Parceiro|Consultor> (motivo)` antes de
continuar. Quando acionada por uma orquestração que já classificou a persona, use
a persona recebida e não a reclassifique.

- **Parceiro:** prossiga com o procedimento abaixo.
- **Consultor:** esta skill **não se aplica** — ela é exclusiva de formulários de
  soluções destinadas à Store. Responda **"não se aplica"**, informe que as regras
  genéricas estão em [conventions-form.md](../../context/conventions-form.md) e
  **não grave relatório**.
- **Ambíguo:** pare e pergunte antes de continuar.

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
| Persona | Não | Persona já classificada pela orquestração; se ausente, classificar no Passo 0. |
| Tipo de solução no App Review | Não | Flows / Aplicativo / Runner, quando disponível, para ajustar a classificação pertinente da Store. |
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
- Aplique o delta da Store conforme o tipo de solução, quando informado; sem esse dado, aplique as regras independentes da categoria e registre a limitação.
- Rastreie a origem da evidência, aplique as exceções e calibre a severidade sem inflar achados.
- Integre revisões base sem duplicação e preserve uma única origem por achado.
- Use somente recursos e APIs públicas oficiais documentados no contexto.

Consulte as regras completas, os limites, as exceções, as severidades e o contrato
do relatório em [partner-form-review-rules.md](../../context/partner-form-review-rules.md),
[conventions-form.md](../../context/conventions-form.md) e
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Política de Fallback

Se faltar o caminho, pare e solicite essa entrada. O tipo de solução é opcional:
quando não for informado, prossiga com as regras independentes da categoria,
registre a limitação e não invente o tipo. Para persona diferente de Parceiro,
caminho inválido, ausência de formulário, cobertura incompleta, revisão base
indisponível, evidência ambígua ou regra não documentada, aplique exatamente a
conduta de [partner-form-review-rules.md](../../context/partner-form-review-rules.md).
Não invente estrutura, API, exceção, severidade ou achado.

## Procedimento

1. Executar o Passo 0; registrar o tipo de solução quando informado.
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

- [ ] Estrutura e persona classificadas (Passo 0); persona herdada não foi reclassificada; se Consultor, a skill respondeu "não se aplica" e não gravou relatório.
- [ ] O tipo de solução foi registrado quando informado; sua ausência não interrompeu a revisão nem gerou categoria inventada.
- [ ] Cada relatório cobre somente um formulário e seus recursos diretamente vinculados.
- [ ] O inventário e o Tracker comprovam leitura integral de todos os arquivos aplicáveis.
- [ ] As convenções de Form, os limites de runtime e o delta da Store foram consultados no contexto.
- [ ] As exceções e a severidade foram aplicadas conforme a evidência real, sem falso positivo.
- [ ] Os achados base e delta foram deduplicados e mantêm uma única origem.
- [ ] O relatório segue o contrato transversal e declara que não substitui o App Review oficial.
- [ ] Nenhuma API interna, regra inventada ou alteração no artefato revisado foi introduzida.
