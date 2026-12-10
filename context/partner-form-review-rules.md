# Regras de Pré-review de Formulários para Parceiro (Store)

> **Delta sobre a base.** Este arquivo concentra a política operacional da
> pré-review de formulários de uma solução destinada à Store do TOTVS Fluig. As
> convenções técnicas do Form permanecem em
> [conventions-form.md](conventions-form.md); as regras transversais da Store e o
> contrato do relatório permanecem em
> [partner-store-review-rules.md](partner-store-review-rules.md). As skills
> apenas referenciam este contexto.

## Quando se aplica

Aplica-se somente à persona **Parceiro**, quando o destino da entrega é a Store
(veja [persona-routing.md](persona-routing.md)). A revisão é limitada ao
formulário selecionado e aos recursos diretamente vinculados a ele. Não revisa a
estrutura Maven/EAR, widgets, layouts, datasets autônomos, REST ou outros
formulários.

Para uma entrega destinada a um único cliente, responda **"não se aplica"** e
use somente os contextos genéricos de formulário. Não grave relatório de
pré-review da Store nesse caso.

## Escopo, inventário e cobertura

Para cada formulário no escopo, inventarie e leia integralmente:

- o HTML do formulário;
- os eventos de formulário diretamente vinculados;
- os três arquivos de locale do formulário;
- os recursos locais referenciados pelo formulário; e
- as evidências de provisionamento, parametrização ou integração que forem
  diretamente necessárias para entender o comportamento do formulário.

A unidade de revisão e de relatório é **um formulário**. A leitura segue a
cobertura de 100% e o Tracker de Cobertura do
[§ 32.2](partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura).
O relatório deve identificar explicitamente qualquer recurso aplicável que não
pôde ser lido.

## Regras de revisão por camada

A pré-review combina as camadas abaixo, sem alterar o formulário ou seus
recursos:

| Camada | Aplicação |
|--------|-----------|
| Formulário | Aplicar estrutura, campos, Pai x Filho, eventos, zoom, i18n e codificação conforme [conventions-form.md](conventions-form.md). |
| Runtime e APIs públicas | Distinguir JavaScript client-side de eventos Rhino/ES5 e aceitar somente APIs públicas descritas em [technologies.md](technologies.md), [architecture.md](architecture.md) e [conventions.md](conventions.md). |
| Store | Aplicar LGPD, credenciais, URLs externas, parametrização, dependências e a classificação pertinente de [partner-store-review-rules.md](partner-store-review-rules.md) e [partner-store-conventions.md](partner-store-conventions.md). |
| Componentes nativos | Priorizar o componente de negócio público quando o formulário reimplementa uma capacidade já catalogada em [business-components.md](business-components.md). |

Se houver achados de revisões base fornecidos para o mesmo formulário, integre-os
com o delta de Parceiro pelo portão de deduplicação do
[§ 32.6](partner-store-review-rules.md#326-portão-de-deduplicação-base--delta).
Cada achado consolidado conserva uma única origem (`base` ou `delta`).

## Fallback e evidência insuficiente

| Condição | Conduta obrigatória |
|----------|---------------------|
| Caminho inválido ou ausente | Informar o problema e solicitar um caminho de formulário ou raiz válido. Não inventar a estrutura. |
| Tipo de solução no App Review ausente | Prosseguir com as regras independentes da categoria e registrar a limitação; não inventar o tipo. |
| Nenhum formulário localizado no escopo | Informar **"Nenhum formulário encontrado"** e encerrar sem relatório vazio. |
| Recurso aplicável não lido | Registrar `❌` no Tracker e marcar o relatório como **"NÃO CONCLUÍDO — Cobertura Incompleta"**. |
| Resultado de revisão base indisponível | Solicitar o resultado ou registrar que a cobertura consolidada não foi comprovada; não presumir conformidade da camada base. |
| Regra, API ou dado crítico não documentado | Parar e pedir a fonte oficial ou sua inclusão no contexto. Não inventar achado, assinatura ou exceção. |
| Evidência ambígua | Aplicar a análise contextual e usar **"VERIFICAR MANUALMENTE"** na severidade definida pela regra transversal. |

## Relatório por formulário

A única escrita permitida no projeto revisado é o relatório Markdown. Para cada
formulário concluído, gravar na raiz do alvo o arquivo
`pre-review-form-<nome-formulario>-<AAAA-MM-DD>.md`, seguindo o contrato de
[§ 32](partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal).
O Resumo declara que a análise cobre somente o formulário e seus recursos
vinculados, e que não substitui o App Review oficial.

Cada achado deve cumprir o contrato de evidência, referência, recomendação segura
e origem do [§ 32.4](partner-store-review-rules.md#324-contrato-de-conteúdo-de-cada-achado).
A ordem das seções, a escala de severidade e o parecer final são os definidos no
mesmo contexto.

## Procedimento de consolidação

1. Confirmar a persona recebida ou classificá-la conforme
   [persona-routing.md](persona-routing.md); registrar o tipo de solução quando
   informado, sem interromper a revisão quando ele estiver ausente.
2. Delimitar um formulário e seus recursos diretamente vinculados.
3. Inventariar e ler integralmente os itens aplicáveis, atualizando o Tracker.
4. Obter os resultados das revisões base quando existirem.
5. Aplicar as regras do formulário e o delta de Store ao conjunto de evidências.
6. Rastrear origem, aplicar exceções, calibrar a severidade e deduplicar achados.
7. Montar, validar e gravar o relatório daquele formulário.

## Referências cruzadas

- Convenções de Form: [conventions-form.md](conventions-form.md).
- Estrutura e APIs públicas: [architecture.md](architecture.md),
  [conventions.md](conventions.md) e [technologies.md](technologies.md).
- Persona e camada Store: [persona-routing.md](persona-routing.md),
  [partner-store-conventions.md](partner-store-conventions.md) e
  [partner-store-review-rules.md](partner-store-review-rules.md).
- Componentes de negócio públicos: [business-components.md](business-components.md).
