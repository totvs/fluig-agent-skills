# Exemplos de Uso — fluig-code-review-partner-process

Prompts prontos para acionar a skill `fluig-code-review-partner-process` com um
agente de IA. A skill é exclusiva de soluções de Parceiro destinadas à Store do
TOTVS Fluig e revisa somente códigos e scripts de processo.

## Simples

> Faça o pré-review dos scripts de processo da minha solução Fluig para a Store. O processo está em `./meu-processo`.

## Intermediário

> Vou submeter minha solução à Store do TOTVS Fluig. Revise, em modo somente leitura, os scripts de eventos de processo e de atividades de serviço em `./meu-processo`: compatibilidade com Rhino/ES5, APIs públicas, integrações, credenciais, logs e isolamento por empresa. Não valide BPM, fluxo, modelagem, etapas ou transições. Não altere o projeto. Grave o relatório de pré-review na raiz do alvo.

## Completo

> Faça o pré-review dos códigos e scripts do processo da solução Parceiro em `./meu-componente`, lendo integralmente os eventos server-side e scripts de atividades de serviço diretamente vinculados. Verifique Rhino/ES5, interoperabilidade com Java, uso de `form`, `hAPI`, `getValue` e Cadastro de Serviços conforme as APIs públicas documentadas, idempotência de integrações, relançamento de erros, credenciais, isolamento por empresa, valores de ambiente, TLS, logs, parametrização e prefixo de Parceiro quando aplicável. Se o tipo da solução for informado, aplique a classificação correspondente; caso contrário, prossiga com as regras independentes da categoria e registre a limitação. Marque evidência ambígua como "VERIFICAR MANUALMENTE" e não altere código, configuração, diagramas ou descritores. Não revise BPM, fluxos, modelagem, etapas, transições, workflow ou desenho de processo. Grave somente `pre-review-process-<process-code>-<AAAA-MM-DD>.md` na raiz do alvo.

Leia o procedimento e as fontes de verdade em
[`../../skills/fluig-code-review-partner-process/SKILL.md`](../../skills/fluig-code-review-partner-process/SKILL.md).
