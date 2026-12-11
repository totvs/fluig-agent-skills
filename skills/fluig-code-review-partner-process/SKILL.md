---
name: fluig-code-review-partner-process
description: Revisa, em modo somente leitura, os códigos e scripts diretamente vinculados a processos de uma solução de Parceiro destinada à Store do TOTVS Fluig e grava um relatório pre-review-process-<process-code>-AAAA-MM-DD.md por processo. Cobre eventos server-side, Atividades de Serviço, runtime Rhino/ES5, integrações, segurança, parametrização e uso de APIs públicas oficiais, sem avaliar BPM, diagrama BPMN, modelagem, etapas, transições, workflow ou desenho de processo. Não revisa widgets, layouts, formulários, datasets autônomos, REST, descritores ou a estrutura Maven/EAR. Exclusiva da persona Parceiro (Store). Use antes do App Review/submissão à Store, quando o desenvolvedor pedir auditoria dos scripts de processo sem reescrever o código.
argument-hint: caminho do processo ou da raiz da solução Parceiro, com o escopo desejado
---

# Pré-review de Código de Processo Fluig para Parceiro

Esta skill não duplica o contexto; as regras detalhadas vivem nos arquivos de
[`../../context/`](../../context/).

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
- **Consultor:** esta skill **não se aplica** — ela é exclusiva dos scripts de
  processo de soluções destinadas à Store. Responda **"não se aplica"**, informe
  que as regras genéricas estão em [processo-bpm.md](../../context/processo-bpm.md)
  e **não grave relatório**.
- **Ambíguo:** pare e pergunte antes de continuar.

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
| Persona | Não | Persona já classificada pela orquestração; se ausente, classificar no Passo 0. |
| Tipo de solução no App Review | Não | Flows / Aplicativo / Runner, quando disponível, para ajustar a classificação pertinente da Store. |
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

Produza `pre-review-process-<process-code>-<AAAA-MM-DD>.md` na raiz do alvo,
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

Solicite entrada obrigatória, evidência ou fonte oficial ausente. O tipo de
solução é opcional: quando não for informado, prossiga com as regras
independentes da categoria, registre a limitação e não invente o tipo. Para
persona diferente de Parceiro, caminho inválido, ausência de scripts, cobertura
incompleta, evidência ambígua ou pedido de validação de BPM ou fluxo, aplique a
[política de fallback](../../context/partner-process-review-rules.md) sem
inventar API, assinatura, estrutura, exceção, severidade ou achado.

## Procedimento

1. Executar o Passo 0; registrar o tipo de solução quando informado e delimitar o escopo.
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

```text
fluig-code-review-partner-process ./meu-componente-fluig/processes/aprovacao
```

Consulte [processo-bpm.md](../../context/processo-bpm.md) para as regras de
eventos e Atividades de Serviço. O exemplo de uso não substitui as regras de
processo e Store do contexto.

## Checklist de Validação

- [ ] Estrutura e persona classificadas (Passo 0); persona herdada não foi reclassificada; se Consultor, a skill respondeu "não se aplica" e não gravou relatório.
- [ ] O tipo de solução foi registrado quando informado; sua ausência não interrompeu a revisão nem gerou categoria inventada.
- [ ] Cada relatório cobre um processo, seus scripts e recursos diretamente vinculados.
- [ ] O escopo exclui BPM, modelagem, etapas, transições, workflow e desenho de processo.
- [ ] O inventário e o Tracker comprovam leitura integral dos arquivos aplicáveis.
- [ ] As regras técnicas, de Store, exceções, severidades e deduplicação foram consultadas no contexto.
- [ ] O relatório declara que não substitui o App Review oficial.
- [ ] Nenhuma API não documentada, regra inventada ou alteração no artefato revisado foi introduzida.
