---
name: fluig-code-review-partner-rest
description: Revisa, em modo somente leitura, a camada REST JAX-RS de uma solução Parceiro destinada à Store do TOTVS Fluig e grava pre-review-rest-AAAA-MM-DD.md. Cobre endpoints, autenticação e autorização, isolamento multiempresa, contratos HTTP, respostas UTF-8, tratamento de erros, logs, i18n Java, dependências e uso de APIs públicas oficiais. Não revisa a estrutura Maven/EAR completa nem a implementação interna de service, entity ou outros artefatos. Use antes do App Review/submissão à Store.
argument-hint: caminho do módulo REST ou da raiz do componente Parceiro, com o escopo desejado
---

# Pré-review da Camada REST Fluig para Parceiro

Esta skill não duplica regras técnicas; a fonte de verdade está em [`../../context/`](../../context/).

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
| Destino da entrega | Sim | Evidência de publicação na Store ou persona Parceiro já classificada. |
| Tipo de solução no App Review | Sim | Categoria usada para aplicar a classificação pertinente da Store. |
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
- Aplique o delta da Store conforme o tipo de solução informado.
- Use somente APIs e recursos públicos oficiais documentados no contexto.
- Aplique exceções, calibre severidades e deduplique achados pela evidência real.
- Não presuma conformidade de módulos `service`, `entity` ou de outros artefatos não lidos.

Consulte as regras completas, os limites e os fallbacks em
[partner-rest-review-rules.md](../../context/partner-rest-review-rules.md). As
severidades, exceções transversais e regras do relatório estão em
[partner-store-review-rules.md](../../context/partner-store-review-rules.md).

## Política de Fallback

Se faltarem caminho, destino da entrega ou tipo de solução, pare e solicite a
entrada ausente. Para persona diferente de Parceiro, caminho inválido, ausência
de endpoint REST, cobertura incompleta, evidência fora do escopo, ambiguidade ou
regra não documentada, aplique exatamente a conduta de
[partner-rest-review-rules.md](../../context/partner-rest-review-rules.md). Não
invente API, assinatura, estrutura, exceção, severidade ou achado.

## Procedimento

1. Confirmar a persona Parceiro, o destino Store e o tipo de solução no App Review.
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

- [ ] A persona é Parceiro, o destino é a Store e o tipo de solução foi informado.
- [ ] O escopo contém somente a camada REST e seus recursos diretamente vinculados.
- [ ] O inventário e o Tracker comprovam leitura integral dos arquivos aplicáveis.
- [ ] JAX-RS, autenticação, autorização, tenant, respostas, i18n, logs e dependências foram verificados.
- [ ] Código fora do escopo não foi considerado conforme sem evidência lida.
- [ ] Somente APIs e recursos públicos oficiais documentados foram aceitos.
- [ ] Exceções, severidades e deduplicação seguem a evidência real e o contexto.
- [ ] O relatório declara que não substitui o App Review oficial.
- [ ] Apenas `pre-review-rest-<AAAA-MM-DD>.md` foi gravado no alvo revisado.
