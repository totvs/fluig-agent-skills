# Regras de Pré-review da Camada REST para Parceiro (Store)

> **Política operacional.** Este arquivo define o escopo e a execução do
> pré-review da camada REST JAX-RS de uma solução destinada à Store do TOTVS
> Fluig. O detalhe técnico permanece em
> [backend-java-maven.md](backend-java-maven.md). As classificações da Store, as
> severidades, as exceções transversais e o contrato do relatório permanecem em
> [partner-store-review-rules.md](partner-store-review-rules.md). As skills apenas
> referenciam este contexto.

## Quando se aplica

Aplica-se somente à persona **Parceiro**, quando o destino da entrega é a Store.
A classificação segue [persona-routing.md](persona-routing.md). Para uma entrega
exclusiva de cliente, responder **"não se aplica"** e não gravar relatório da
Store.

A revisão cobre o código e os descritores da camada REST JAX-RS. Não revisa a
estrutura Maven/EAR completa, a implementação interna dos módulos `service` e
`entity`, widgets, layouts, formulários, datasets ou processos. Um contrato de
serviço, DTO ou modelo de erro diretamente consumido pelo endpoint pode ser lido
somente para comprovar o comportamento da fronteira HTTP.

## Escopo, inventário e cobertura

Para cada módulo REST no escopo, inventariar e ler integralmente:

- o `pom.xml` do módulo;
- as classes JAX-RS e a classe de configuração da aplicação;
- filtros, interceptadores, DTOs e modelos de erro usados diretamente pelos endpoints;
- interfaces de serviço e constantes JNDI chamadas diretamente pela camada REST;
- `web.xml`, `jboss-web.xml`, `beans.xml` e outros descritores do módulo;
- `application.info`, quando existir no módulo;
- bundles `.properties` usados pela camada Java; e
- recursos locais diretamente carregados pelo módulo REST.

A leitura segue a cobertura de 100% e o Tracker de Cobertura de
[§ 32.2](partner-store-review-rules.md#322-cobertura-100-e-tracker-de-cobertura).
Arquivo aplicável não lido deve aparecer com `❌`. Não afirmar conformidade sobre
a implementação interna de `service` ou `entity` quando ela estiver fora do
escopo.

## Matriz de revisão

| Camada | Fonte de verdade | Aplicação |
|--------|------------------|-----------|
| JAX-RS e resposta HTTP | [Respostas REST](backend-java-maven.md#respostas-rest) | Verificar rotas, verbos, parâmetros, paginação, códigos HTTP, `Response`, JSON UTF-8 e ausência de detalhes internos na resposta. |
| Integração com serviço | [ServiceLocator](backend-java-maven.md#servicelocator) e [JNDI Pattern](backend-java-maven.md#jndi-pattern) | Verificar o lookup pelo contrato público documentado, o cast para a interface e o tratamento de `NamingException`. |
| Autenticação e autorização | [§ 19](partner-store-review-rules.md#19-falhas-de-segurança-de-acesso) e [Segurança TOTVSTech](backend-java-maven.md#segurança-totvstech-security-domain) | Confirmar sessão ou mecanismo oficial aplicável, autorização antes de operação sensível e descritores de segurança do módulo. |
| Isolamento multiempresa | [Multi-Empresa](backend-java-maven.md#multi-empresa-securityservice) | Confirmar que o tenant vem do contexto autenticado e que a fronteira não confia em tenant fornecido pelo cliente. A implementação de persistência exige revisão própria quando não puder ser comprovada pelo contrato lido. |
| Entrada, erro e log | [Respostas REST](backend-java-maven.md#respostas-rest) e [Log SLF4J com Prefixo](backend-java-maven.md#log-slf4j-com-prefixo) | Verificar validação de entrada, mensagem segura ao cliente, detalhe somente no log e ausência de credenciais ou dados pessoais desnecessários. |
| i18n Java | [i18n em Camada REST/Java](backend-java-maven.md#i18n-em-camada-restjava-resourcebundle) | Verificar `Accept-Language`, `ResourceBundle`, fallback e correspondência de chaves entre bundles. |
| Credenciais e integrações | [§ 2](partner-store-review-rules.md#2-credenciais-e-tokens-expostos), [§ 18](partner-store-review-rules.md#18-ssltls-obrigatório-em-serviços-externos) e [partner-store-architecture.md](partner-store-architecture.md) | Proibir segredo literal, exigir canal seguro e aceitar somente o mecanismo público oficial documentado para a integração. |
| Dependências e empacotamento do módulo | [Dependências Maven](backend-java-maven.md#dependências-maven--escopos-corretos), [Context-root](backend-java-maven.md#context-root-por-tipo-de-módulo) e [§ 28](partner-store-review-rules.md#28-java-build-e-empacotamento--exigências-da-store) | Verificar somente o POM, os descritores e o empacotamento diretamente pertencentes ao módulo REST. A montagem global do EAR pertence à revisão de componente. |
| Store | [partner-store-conventions.md](partner-store-conventions.md) e [partner-store-review-rules.md](partner-store-review-rules.md) | Aplicar LGPD, parametrização, APIs públicas, dependências, severidades e exceções da Store sem duplicar achados. |

## Limites e exceções

- Use apenas APIs e recursos públicos oficiais documentados no contexto.
- Não classifique `ServiceLocator`, `AbstractDAO`, exceções Foundation ou classes
  do Fluig SDK documentadas em [backend-java-maven.md](backend-java-maven.md) como
  APIs internas.
- Não classifique o identificador `APP_KEY` do Keyring como segredo. Credenciais
  retornadas pelo Keyring continuam sensíveis e não podem chegar ao cliente ou ao
  log. Consulte [partner-store-architecture.md](partner-store-architecture.md).
- Não atribua ao parceiro vulnerabilidade de dependência `provided` entregue pela
  plataforma. Avalie separadamente dependências `compile`, conforme
  [§ 28](partner-store-review-rules.md#28-java-build-e-empacotamento--exigências-da-store).
- Não revisar a lógica interna de `service` ou `entity` por inferência. Quando a
  segurança, autorização ou filtragem por tenant depender dessa lógica, solicitar
  a evidência ou encaminhar para a revisão correspondente.
- Aplicar a análise contextual, as exceções e a calibração de severidade de
  [§ 22](partner-store-review-rules.md#22-análise-contextual-e-heurísticas-anti-falso-positivo)
  e [§ 32.8](partner-store-review-rules.md#328-calibração-de-severidade-não-inflar-além-do-que-reprova).

## Fallback e evidência insuficiente

| Condição | Conduta obrigatória |
|----------|---------------------|
| Caminho inválido ou ausente | Solicitar o caminho do módulo REST ou da raiz do componente. Não inventar a estrutura. |
| Persona diferente de Parceiro | Informar **"não se aplica"** e encerrar sem relatório da Store. |
| Tipo de solução no App Review ausente | Prosseguir com as regras independentes da categoria e registrar a limitação; não inventar o tipo. |
| Nenhum módulo ou endpoint REST localizado | Informar **"Nenhum artefato encontrado"** e encerrar sem relatório vazio. |
| Arquivo aplicável não lido | Registrar `❌` e marcar **"NÃO CONCLUÍDO — Cobertura Incompleta"**. |
| Autenticação, autorização ou tenant dependente de código fora do escopo | Solicitar a evidência ou registrar a limitação. Não presumir conformidade. |
| Evidência ambígua | Aplicar **"VERIFICAR MANUALMENTE"** na severidade definida pela regra transversal. |
| API, assinatura ou regra não documentada | Parar e solicitar fonte oficial ou inclusão no contexto. Não inventar achado ou correção. |

## Relatório da camada REST

A única escrita permitida no projeto revisado é
`pre-review-rest-<AAAA-MM-DD>.md`, gravado na raiz do alvo. O relatório segue
integralmente [§ 32](partner-store-review-rules.md#32-metodologia-do-relatório-de-pré-review-contrato-transversal).

O Resumo deve declarar que a análise cobre somente a fronteira REST e os recursos
diretamente vinculados. O relatório não substitui o App Review oficial nem afirma
conformidade das implementações de `service`, `entity` ou de outros artefatos não
lidos.

Cada achado deve conter evidência real, localização, impacto, recomendação segura,
referência ao contexto e origem. Antes de fechar o relatório, aplicar o portão de
deduplicação de
[§ 32.6](partner-store-review-rules.md#326-portão-de-deduplicação-base--delta).

## Procedimento de consolidação

1. Confirmar a persona Parceiro e o destino Store; registrar o tipo de solução quando informado, sem interromper a revisão quando ele estiver ausente.
2. Validar o caminho e localizar os módulos e endpoints REST do escopo.
3. Inventariar os arquivos aplicáveis e lê-los integralmente.
4. Registrar o Tracker de Cobertura.
5. Aplicar as regras de JAX-RS, segurança, tenant, resposta, i18n, log e dependências.
6. Aplicar o delta da Store, as exceções e a calibração de severidade.
7. Rastrear evidências, deduplicar achados e registrar limitações de escopo.
8. Montar, validar e gravar somente o relatório permitido.

## Referências cruzadas

- Backend Java, JAX-RS, JNDI, segurança, tenant, respostas e i18n:
  [backend-java-maven.md](backend-java-maven.md).
- Persona: [persona-routing.md](persona-routing.md).
- Convenções da Store: [partner-store-conventions.md](partner-store-conventions.md).
- Arquitetura da Store e Keyring:
  [partner-store-architecture.md](partner-store-architecture.md).
- Severidades, exceções e relatório:
  [partner-store-review-rules.md](partner-store-review-rules.md).
