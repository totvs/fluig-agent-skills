---
name: fluig-code-review-partner-process
description: Revise, em modo somente leitura, os códigos e scripts diretamente vinculados a processos de uma solução Parceiro para a Store do TOTVS Fluig e produza um relatório de pré-review por processo, sem avaliar BPM ou fluxos.
argument-hint: caminho do processo ou da raiz da solução Parceiro, com o escopo desejado
---

# Pré-review de Código de Processo Fluig para Parceiro

Esta skill não duplica o contexto; as regras detalhadas vivem nos arquivos de
[`../../context/`](../../context/).

## Objetivo

Produzir um relatório de pré-review por processo para os códigos e scripts de
eventos server-side e Atividades de Serviço diretamente vinculados ao processo.
A revisão não avalia BPM, diagrama BPMN, modelagem, etapas, transições, workflow
ou desenho de processo.

## Quando Usar

- Antes do App Review ou de atualização que altere scripts de processo.
- Para revisar scripts de eventos server-side e de Atividades de Serviço de uma
  solução Parceiro destinada à Store.
- Para verificar integração, segurança e aderência às APIs públicas no código do
  processo, sem revisar seu fluxo ou modelagem.

## Entradas Esperadas

| Parâmetro | Obrigatoriedade | Descrição |
|-----------|-----------------|-----------|
| Caminho alvo | Sim | Diretório do processo ou raiz da solução Parceiro. |
| Destino da entrega | Sim | Evidência de publicação na Store ou persona Parceiro já classificada. |
| Tipo de solução no App Review | Sim | Categoria usada para aplicar a classificação pertinente da Store. |
| Escopo | Não | Um processo específico ou os processos identificados no alvo. |
| Contexto de publicação | Não | Versão-alvo, histórico de publicação e evidências aplicáveis. |
| Resultados de revisões relacionadas | Não | Achados já produzidos para os mesmos scripts ou recursos vinculados. |

## Contexto de Referência

- [Política de pré-review de código de processo](../../context/partner-process-review-rules.md)
- [Eventos e Atividade de Serviço](../../context/processo-bpm.md)
- [Runtime Rhino e APIs públicas](../../context/technologies.md)
- [Convenções de código, integração e segurança](../../context/conventions.md)
- [Roteamento de persona](../../context/persona-routing.md)
- [Convenções da Store](../../context/partner-store-conventions.md)
- [Regras, severidades e relatório da Store](../../context/partner-store-review-rules.md)

## Estrutura de Saída

Produza `pre-review-process-<process-code>-<YYYY-MM-DD>.md` na raiz do alvo,
um por processo. A ordem das seções, o Tracker de Cobertura, o contrato de
achado, as severidades e o parecer final seguem
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Regras Aplicáveis

- Delimite a revisão a scripts e recursos diretamente vinculados ao processo;
  aplique a fronteira, o inventário e as exceções da
  [política de processo](../../context/partner-process-review-rules.md).
- Aplique as regras técnicas de eventos, Atividade de Serviço, idempotência e
  tratamento de erro em [processo-bpm.md](../../context/processo-bpm.md).
- Aplique Rhino/ES5, interoperabilidade com Java e Cadastro de Serviços conforme
  [technologies.md](../../context/technologies.md).
- Aplique segurança, parametrização, regras de Store, severidades e deduplicação
  nos contextos [conventions.md](../../context/conventions.md),
  [partner-store-conventions.md](../../context/partner-store-conventions.md) e
  [partner-store-review-rules.md](../../context/partner-store-review-rules.md).
- Exclua BPM, diagrama BPMN, modelagem, etapas, transições, workflow e desenho de
  processo conforme a [política de processo](../../context/partner-process-review-rules.md).

## Política de Fallback

Solicite entrada obrigatória, evidência ou fonte oficial ausente. Para persona
diferente de Parceiro, caminho inválido, ausência de scripts, cobertura
incompleta, evidência ambígua ou pedido de validação de BPM ou fluxo, aplique a
[política de fallback](../../context/partner-process-review-rules.md) sem
inventar API, assinatura, estrutura, exceção, severidade ou achado.

## Procedimento

1. Confirmar persona, destino Store, tipo de solução e escopo.
2. Delimitar um processo por relatório, excluindo BPM e elementos de modelagem.
3. Inventariar e ler integralmente os scripts e recursos diretamente vinculados.
4. Aplicar as regras referenciadas, com evidências, exceções, severidade e
   deduplicação.
5. Validar e gravar somente o relatório permitido pela
   [política de processo](../../context/partner-process-review-rules.md).

## Saída Esperada

Um relatório Markdown por processo com cobertura registrada, achados
verificáveis, referências ao contexto, limitações explícitas e parecer de
pré-review. A revisão não altera código, configuração, diagramas ou descritores
nem emite parecer sobre BPM, fluxos, modelagem, etapas, transições, workflow ou
desenho de processo.

## Exemplo de Uso

Consulte o [exemplo de dataset server-side em Rhino](../../examples/dataset/) como
referência de sintaxe de scripting server-side. O exemplo não substitui as regras
de processo e Store do contexto.

## Checklist de Validação

- [ ] A persona é Parceiro, o destino é a Store e o tipo de solução foi informado.
- [ ] Cada relatório cobre um processo, seus scripts e recursos diretamente vinculados.
- [ ] O escopo exclui BPM, modelagem, etapas, transições, workflow e desenho de processo.
- [ ] O inventário e o Tracker comprovam leitura integral dos arquivos aplicáveis.
- [ ] As regras técnicas, de Store, exceções, severidades e deduplicação foram consultadas no contexto.
- [ ] O relatório declara que não substitui o App Review oficial.
- [ ] Nenhuma API não documentada, regra inventada ou alteração no artefato revisado foi introduzida.
