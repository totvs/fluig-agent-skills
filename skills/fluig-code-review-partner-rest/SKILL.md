---
name: fluig-code-review-partner-rest
description: Revisa, em modo somente leitura, a camada REST JAX-RS de uma solução Parceiro destinada à Store do TOTVS Fluig e grava pre-review-rest-AAAA-MM-DD.md. Cobre endpoints, autenticação e autorização, isolamento multiempresa, contratos HTTP, respostas UTF-8, tratamento de erros, logs, i18n Java, dependências e uso de APIs públicas oficiais. Não revisa a estrutura Maven/EAR completa nem a implementação interna de service, entity ou outros artefatos. Use antes do App Review/submissão à Store.
argument-hint: caminho do módulo REST ou da raiz do componente Parceiro, com o escopo desejado
---

# Pré-review da Camada REST Fluig para Parceiro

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
- **Consultor:** esta skill **não se aplica** — ela é exclusiva da camada REST de
  soluções destinadas à Store. Responda **"não se aplica"**, informe que as regras
  genéricas estão em [backend-java-maven.md](../../context/backend-java-maven.md)
  e **não grave relatório**.
- **Ambíguo:** pare e pergunte antes de continuar.

## Objetivo

Revisar a fronteira REST JAX-RS de uma solução de Parceiro, sem alterar o
artefato, e produzir um relatório com cobertura integral, evidências verificáveis
e parecer preparatório para o App Review.

## Quando Usar

- Antes do App Review ou da atualização de um módulo REST de Parceiro.
- Para revisar endpoints JAX-RS, contratos HTTP e recursos diretamente vinculados.
- Para aplicar o delta da Store sobre as regras públicas de backend Fluig.

## Entradas Esperadas

| Parâmetro | Obrigatoriedade | Descrição |
|---|---|---|
| Caminho alvo | Sim | Diretório do módulo REST ou raiz do componente Parceiro. |
| Persona | Não | Persona já classificada pela orquestração; se ausente, classificar no Passo 0. |
| Tipo de solução no App Review | Não | Flows / Aplicativo / Runner, quando disponível, para ajustar a classificação pertinente da Store. |
| Escopo | Não | Módulo ou conjunto de endpoints REST a revisar. |
| Contexto de publicação | Não | Versão-alvo, histórico de publicação e evidências aplicáveis. |
| Resultados de revisões relacionadas | Não | Achados já produzidos para os mesmos arquivos ou contratos. |

## Contexto de Referência

- [partner-rest-review-rules.md](../../context/partner-rest-review-rules.md)
- [backend-java-maven.md](../../context/backend-java-maven.md)
- [partner-store-review-rules.md](../../context/partner-store-review-rules.md)
- [partner-store-conventions.md](../../context/partner-store-conventions.md)
- [partner-store-architecture.md](../../context/partner-store-architecture.md)
- [persona-routing.md](../../context/persona-routing.md)
- [architecture.md](../../context/architecture.md)
- [technologies.md](../../context/technologies.md)
- [conventions.md](../../context/conventions.md)
- [writing-style-guide.md](../../context/writing-style-guide.md)

## Estrutura de Saída

Produza `pre-review-rest-<AAAA-MM-DD>.md` na raiz do alvo. Siga a ordem fixa, o
Tracker de Cobertura, o contrato de achado e o parecer final definidos em
[partner-rest-review-rules.md](../../context/partner-rest-review-rules.md) e
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Regras Aplicáveis

- Restrinja a revisão à fronteira REST e aos recursos diretamente vinculados.
- Exija leitura integral do escopo e registre a cobertura antes do parecer.
- Verifique JAX-RS, autenticação, autorização, tenant, contratos HTTP, erros, logs, i18n e dependências.
- Aplique o delta da Store conforme o tipo de solução, quando informado; sem esse dado, aplique as regras independentes da categoria e registre a limitação.
- Use somente APIs e recursos públicos oficiais documentados no contexto.
- Aplique exceções, calibre severidades e deduplique achados pela evidência real.
- Não presuma conformidade de módulos `service`, `entity` ou de outros artefatos não lidos.

Consulte as regras completas, os limites e os fallbacks em
[partner-rest-review-rules.md](../../context/partner-rest-review-rules.md). As
severidades, exceções transversais e regras do relatório estão em
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Política de Fallback

Se faltar o caminho, pare e solicite essa entrada. O tipo de solução é opcional:
quando não for informado, prossiga com as regras independentes da categoria,
registre a limitação e não invente o tipo. Para persona diferente de Parceiro,
caminho inválido, ausência de endpoint REST, cobertura incompleta, evidência fora
do escopo, ambiguidade ou regra não documentada, aplique exatamente a conduta de
[partner-rest-review-rules.md](../../context/partner-rest-review-rules.md). Não
invente API, assinatura, estrutura, exceção, severidade ou achado.

## Procedimento

1. Executar o Passo 0; registrar o tipo de solução quando informado.
2. Validar o caminho e delimitar os módulos e endpoints REST do escopo.
3. Inventariar os recursos diretamente vinculados e ler cada arquivo integralmente.
4. Registrar o Tracker de Cobertura e sinalizar qualquer leitura incompleta.
5. Aplicar as regras de JAX-RS, segurança, tenant, resposta, i18n, log e dependências.
6. Aplicar o delta da Store e solicitar evidência quando a conclusão depender de código fora do escopo.
7. Rastrear evidências, aplicar exceções, calibrar severidades e deduplicar achados.
8. Montar, validar e gravar somente o relatório permitido.

## Saída Esperada

Um relatório Markdown da camada REST, com cobertura registrada, achados
verificáveis, referências ao contexto, limitações explícitas e parecer de
pré-review. Nenhum código, configuração ou descritor do projeto é alterado.

## Exemplo de Uso

Consulte o [exemplo de REST com APIs públicas](../../examples/activation/) como
referência de uma fronteira JAX-RS. O exemplo não substitui as regras de contexto.

## Checklist de Validação

- [ ] Estrutura e persona classificadas (Passo 0); persona herdada não foi reclassificada; se Consultor, a skill respondeu "não se aplica" e não gravou relatório.
- [ ] O tipo de solução foi registrado quando informado; sua ausência não interrompeu a revisão nem gerou categoria inventada.
- [ ] O escopo contém somente a camada REST e seus recursos diretamente vinculados.
- [ ] O inventário e o Tracker comprovam leitura integral dos arquivos aplicáveis.
- [ ] JAX-RS, autenticação, autorização, tenant, respostas, i18n, logs e dependências foram verificados.
- [ ] Código fora do escopo não foi considerado conforme sem evidência lida.
- [ ] Somente APIs e recursos públicos oficiais documentados foram aceitos.
- [ ] Exceções, severidades e deduplicação seguem a evidência real e o contexto.
- [ ] O relatório declara que não substitui o App Review oficial.
- [ ] Apenas `pre-review-rest-<AAAA-MM-DD>.md` foi gravado no alvo revisado.
