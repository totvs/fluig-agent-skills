# Regras de Pré-review de Código de Processo para Parceiro (Store)

> **Política operacional.** Este arquivo define o escopo e a execução do
> pré-review de códigos e scripts diretamente vinculados a processos de uma
> solução destinada à Store do TOTVS Fluig. As regras técnicas dos eventos e da
> Atividade de Serviço permanecem em [processo-bpm.md](processo-bpm.md), o runtime
> e as APIs públicas em [technologies.md](technologies.md), e as severidades,
> exceções e o contrato do relatório em
> [partner-store-review-rules.md](partner-store-review-rules.md). As skills apenas
> referenciam este contexto.

## Quando se aplica

Aplica-se somente à persona **Parceiro**, quando o destino da entrega é a Store.
A classificação segue [persona-routing.md](persona-routing.md). Para uma entrega
exclusiva de cliente, responder **"não se aplica"** e não gravar relatório de
pré-review da Store.

A revisão cobre somente os códigos e scripts de eventos server-side e de
Atividades de Serviço diretamente vinculados ao processo selecionado. Não avalia
BPM, diagrama BPMN, modelagem, etapas, transições, workflow ou desenho de
processo. Também não revisa widgets, layouts, formulários, datasets autônomos,
REST, descritores ou a estrutura Maven/EAR, exceto o recurso diretamente
necessário para comprovar um comportamento do script.

## Escopo, inventário e cobertura

Para cada processo no escopo, inventarie e leia integralmente:

- os scripts de eventos de processo aplicáveis, incluindo `beforeTaskSave`,
  `validateForm`, `displayFields` e `beforeStateEntry`, quando existirem;
- os scripts de Atividade de Serviço diretamente vinculados; e
- os recursos diretamente necessários para comprovar uma integração, credencial,
  configuração, parametrização, isolamento por empresa ou evidência de achado.

Não inventarie nem examine elementos de BPM para emitir parecer sobre eles. A
unidade de revisão e de relatório é **um processo**. A leitura segue a cobertura
integral e o Tracker de Cobertura do
[§ 32.2](partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura).
Qualquer arquivo aplicável não lido deve ser registrado como `❌` e impede uma
conclusão de cobertura completa.

## Matriz de revisão

| Camada | Fonte de verdade | Aplicação |
|--------|------------------|-----------|
| Eventos e Atividade de Serviço | [processo-bpm.md](processo-bpm.md) | Verificar o uso dos eventos, `form`, `customHTML`, `hAPI`, chaves `WK*`, idempotência de integração e relançamento de erro sem avaliar o fluxo. |
| Runtime e APIs públicas | [technologies.md](technologies.md) | Verificar Rhino/ES5, interoperabilidade com Java, ausência de APIs de navegador e uso do Cadastro de Serviços para integrações externas. |
| Código e segurança | [conventions.md](conventions.md) | Verificar credenciais, valores de ambiente, TLS, logs, parametrização e somente APIs públicas documentadas. |
| Store | [partner-store-conventions.md](partner-store-conventions.md) e [partner-store-review-rules.md](partner-store-review-rules.md) | Aplicar prefixo de Parceiro quando aplicável, LGPD, severidades, exceções, análise contextual e deduplicação. |

A lista de verificações e severidades para eventos de processo está em
[§ 25](partner-store-review-rules.md#25-eventos-de-processo-bpm-formulário-e-globais).
As regras de idempotência e de relançamento de erro em Atividade de Serviço estão
em [processo-bpm.md](processo-bpm.md#atividade-de-serviço-servicetask-idempotência-e-erro).

## Limites e exceções

- Use somente APIs e recursos públicos oficiais documentados no contexto.
- `hAPI.*`, `DatasetFactory.*`, `fluigAPI.*`, `ServiceManager.*`,
  `getValue("WK*")` e `log.*` são APIs públicas listadas no contexto; não as
  classifique como internas apenas pelo namespace.
- Não avalie nem emita achado sobre BPM, diagrama BPMN, modelagem, etapas,
  transições, workflow ou desenho de processo.
- Não conclua sobre código ou recurso fora do escopo por inferência. Solicite a
  evidência ou registre a limitação no relatório.
- Aplique as exceções, a análise contextual, a calibração de severidade e o
  portão de deduplicação de
  [§§ 22 e 32](partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo).

## Fallback e evidência insuficiente

| Condição | Conduta obrigatória |
|----------|---------------------|
| Caminho inválido ou ausente | Solicitar o caminho do processo ou da raiz da solução. Não inventar a estrutura. |
| Persona diferente de Parceiro | Informar **"não se aplica"** e encerrar sem relatório da Store. |
| Tipo de solução no App Review ausente | Prosseguir com as regras independentes da categoria e registrar a limitação; não inventar o tipo. |
| Nenhum script de processo localizado | Informar **"Nenhum artefato encontrado"** e encerrar sem relatório vazio. |
| Arquivo aplicável não lido | Registrar `❌` e marcar **"NÃO CONCLUÍDO — Cobertura Incompleta"**. |
| Regra, API ou dado crítico não documentado | Parar e solicitar fonte oficial ou inclusão no contexto. Não inventar achado, assinatura, exceção ou correção. |
| Evidência ambígua | Aplicar **"VERIFICAR MANUALMENTE"** na severidade definida pela regra transversal. |
| Pedido para validar BPM ou fluxo | Informar que está fora do escopo e encerrar essa parte sem parecer sobre o item. |

## Relatório por processo

A única escrita permitida no projeto revisado é
`pre-review-process-<process-code>-<AAAA-MM-DD>.md`, gravado na raiz do alvo.
Para cada processo concluído, o relatório segue integralmente
[§ 32](partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal).

O Resumo deve declarar que a análise cobre somente os códigos e scripts do
processo e seus recursos diretamente vinculados. Também deve declarar que não
substitui o App Review oficial e que não avaliou BPM, fluxos, modelagem, etapas,
transições, workflow ou desenho de processo.

Cada achado deve conter evidência real, localização, impacto, recomendação segura,
referência ao contexto e origem. Antes de fechar o relatório, aplique o portão de
deduplicação de
[§ 32.6](partner-store-review-rules.md#326-portão-de-deduplicação-base--delta).

## Procedimento de consolidação

1. Confirmar a persona Parceiro e o destino Store; registrar o tipo de solução quando informado, sem interromper a revisão quando ele estiver ausente.
2. Delimitar um processo por relatório e excluir explicitamente BPM e elementos
   de modelagem.
3. Inventariar os scripts de eventos, Atividades de Serviço e recursos diretamente
   vinculados.
4. Ler integralmente os arquivos aplicáveis e registrar o Tracker de Cobertura.
5. Aplicar as regras de Rhino/ES5, interoperabilidade com Java, APIs públicas,
   integração, segurança, parametrização e Store.
6. Rastrear evidências, aplicar exceções, calibrar severidades e deduplicar
   achados relacionados.
7. Montar, validar e gravar somente o relatório permitido.

## Referências cruzadas

- Eventos, Atividade de Serviço, `form`, `customHTML`, `hAPI`, chaves `WK*`,
  idempotência e erro: [processo-bpm.md](processo-bpm.md).
- Runtime Rhino e Cadastro de Serviços: [technologies.md](technologies.md).
- Convenções de segurança e integração: [conventions.md](conventions.md).
- Persona: [persona-routing.md](persona-routing.md).
- Prefixo e convenções da Store: [partner-store-conventions.md](partner-store-conventions.md).
- Severidades, exceções e relatório: [partner-store-review-rules.md](partner-store-review-rules.md).
