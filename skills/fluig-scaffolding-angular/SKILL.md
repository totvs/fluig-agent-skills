---
name: fluig-scaffolding-angular
description: Cria uma widget Angular do Fluig pelo CLI do Fluig com o plugin do Angular (@fluig/angular) — confere o CLI e o plugin, coleta código, descrição e versão da plataforma, executa o fluig widget create, ajusta os imports do bundle conforme a versão da plataforma e os metadados. NÃO monta a estrutura à mão, NÃO instala o CLI nem o plugin e NÃO implementa funcionalidades (isso é da fluig-develop-angular). Use somente quando o desenvolvedor pedir EXPRESSAMENTE uma widget Angular nova; pedido de widget sem menção a Angular vai para a fluig-scaffolding-widget (SuperWidget).
argument-hint: 'código e descrição da widget Angular e a versão da plataforma Fluig (ex.: "lista_pedidos, lista de pedidos do cliente, Fluig 3.0")'
---

# Scaffolding de Widget Angular (CLI do Fluig)

Esta skill cria a estrutura de uma widget Angular pelo CLI do Fluig; ela **não duplica** regras — [frontend-angular.md](../../context/frontend-angular.md) é a fonte de verdade, referenciada abaixo.

## Passo 0a — Estrutura

Identifique a estrutura do projeto pela
[Detecção de estrutura do projeto](../../context/architecture.md#detecção-de-estrutura-do-projeto)
e emita `Estrutura: <Studio|Maven|Híbrida> (motivo)`. A estrutura é independente
da persona.

- **Studio** ou **Híbrida:** o CLI cria a widget em `wcm/widget/<codigo>` do caminho do projeto.
- **Maven** (`pom.xml` na raiz): a widget vira um módulo `war` que precisa constar no POM raiz e no módulo `pack` (EAR). Perguntar em qual pasta o CLI deve criar `wcm/widget/<codigo>`. Depois da criação, **propor** os registros que faltam, sem aplicá-los sozinho: o `<module>` no POM raiz na ordem canônica ([Ordenação Canônica](../../context/backend-java-maven.md#ordenação-canônica-dos-módulos-no-pom-raiz)), o `<webModule>` e a dependência `war` no `pack` ([Empacotamento EAR](../../context/backend-java-maven.md#empacotamento-ear-módulo-pack), [Coerência entre as três listas](../../context/backend-java-maven.md#coerência-entre-as-três-listas-de-módulos-cruzamento-obrigatório)) e o `<parent>` do `pom.xml` gerado ([Herança de POM](../../context/backend-java-maven.md#herança-de-pom-nos-módulos)). Cada alteração em POM existente só com confirmação.

## Passo 0b — Persona

Classifique a persona seguindo a cascata em
[persona-routing.md](../../context/persona-routing.md): conversa > marcador de
arquivo > marcador técnico de Store (`component.xml` ou API de slot) > estrutura
do projeto > pergunta. Se restar ambígua, pare e pergunte. Emita
`Persona: <Parceiro|Consultor> (motivo)`. Para Parceiro, o código da widget já
leva o prefixo de parceiro
([partner-store-conventions.md § 6](../../context/partner-store-conventions.md#6-namespacing-e-isolamento-de-artefatos-prefixo-de-parceiro))
e valem os pontos da Store em
[§ 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue).

## Objetivo

Entregar, com responsabilidade única, uma **widget Angular recém-criada pelo CLI
do Fluig**, com os imports do bundle no lugar certo para a versão da plataforma e
os metadados ajustados, pronta para receber funcionalidades pela
`fluig-develop-angular`.

## Quando Usar

- O desenvolvedor pediu **expressamente** uma widget **Angular** nova.

**Quando NÃO usar:**

- Pedido de widget sem menção a Angular: usar `fluig-scaffolding-widget` (SuperWidget).
- A widget já existe (há `wcm/widget/<codigo>/src/main/static/angular.json`): usar `fluig-develop-angular`, `fluig-modernize-angular` ou `fluig-review-angular`.
- Pedido de SSR, prerender, hidratação, `@angular/ssr` ou backend Node: fora do escopo ([§ 1](../../context/frontend-angular.md#1-escopo)). Informar e parar.

## Entradas Esperadas

| Entrada | Descrição | Obrigatória |
|---------|-----------|-------------|
| Código da widget | Sem espaços nem caracteres especiais. Consultor: `lower_case_com_underlines` por padrão, `camelCase` só a pedido. Parceiro: `<prefixoparceiro>` + nome, tudo minúsculo e **sem `_`** (ex.: `acmelistapedidos`), porque vira o `application.code` ([partner-store-conventions.md § 6.1](../../context/partner-store-conventions.md#61-regra-todo-artefato-carrega-o-prefixo-oficial-do-parceiro)) | sim |
| Descrição | Texto livre. Vira `application.title` e `application.description` | sim |
| Versão da plataforma Fluig | 3.0 ou superior, ou anterior. É a versão da plataforma, não a do CLI | sim |
| Caminho do projeto | Raiz do projeto Fluig (onde fica `wcm/`) | não (padrão: workspace) |

## Contexto de Referência (Fonte de Verdade)

Leia antes de executar — não reproduza o conteúdo aqui:

### Core (sempre)

- [frontend-angular.md](../../context/frontend-angular.md) — criação pelo CLI, estrutura gerada, imports por versão e `view.ftl`/`edit.ftl` gerados (§ 4.9), escopo client-side (§ 1), perfil (§ 2.2), build e pastas que não se tocam (§ 4.7), página privada × pública (§ 4.5) e segurança (§ 9).
- [architecture.md](../../context/architecture.md) — detecção da estrutura (Studio, Maven, Híbrida), estrutura de um projeto Fluig (`wcm/widget/`, `wcm/layout/`) e campos do `application.info`.
- [backend-java-maven.md](../../context/backend-java-maven.md) — **quando a estrutura é Maven**: registro do módulo `war` no POM raiz e no `pack` (EAR) e herança de POM. É estrutural e vale para qualquer persona.

### Parceiro (somente se persona = Parceiro)

- [partner-store-conventions.md § 6](../../context/partner-store-conventions.md#6-namespacing-e-isolamento-de-artefatos-prefixo-de-parceiro) — prefixo de parceiro no código da widget.
- [partner-store-review-rules.md § 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue) — como a Store classifica uma widget com framework.

## Regras Aplicáveis (Resumo Executivo)

Somente o mínimo para orientar a execução; o detalhe está no contexto.

- **Só pelo CLI.** A estrutura é criada pelo `fluig widget create`. Nunca montar à mão, copiar outra widget ou usar template próprio → § 4.9.
- **Não instalar nada.** CLI ou plugin ausente encerra a skill com a mensagem da Política de Fallback → § 4.9.
- **Sem flags inventadas.** Usar o comando da § 4.9. Em caso de erro, consultar `fluig widget create --help` e mostrar a saída, sem trocar flags por conta própria.
- **Um lugar para os imports, com confirmação.** `application.info` na plataforma 3.0 ou superior, `view.ftl` antes disso. A regra é [confirmar], então a remoção é proposta e só aplicada depois do "sim" do desenvolvedor. Valores gerados mantidos exatamente, demais linhas intactas → § 4.9.
- **FTL preservado.** Custom Element, `instanceid` e blocos gerados pelo CLI ficam como vieram → § 4.9.
- **Pastas geradas fora do alcance.** Não ler, editar nem listar `node_modules/`, `.angular/`, `node/`, `src/main/webapp/dist/` e `target/` → § 4.7.
- **Sem build.** Não executar `npm install`, `npm ci` nem `npm run build-prod` sem pedido. O `pom.xml` faz isso no build da plataforma → § 4.7.
- **Sem regra de negócio aqui.** Funcionalidades vêm depois, pela `fluig-develop-angular`.

## Política de Fallback

- **`fluig --version` falha:** responder e parar:
  > O CLI do Fluig não foi encontrado neste ambiente. Para criar widgets Angular é necessário instalar o CLI do Fluig e o plugin do Angular (`@fluig/angular`) e solicitar novamente.
- **`fluig plugin list` sem linha `@fluig/angular@`:** responder e parar:
  > O plugin do Angular (`@fluig/angular`) não está instalado no CLI do Fluig. É necessário instalá-lo para criar widgets Angular.
- **Código ou descrição ausentes:** sugerir valores a partir do pedido e pedir confirmação.
- **Versão da plataforma ausente:** sempre perguntar. Não assumir.
- **Código já usado** em `wcm/widget/` ou `wcm/layout/`: pedir outro código.
- **Projeto sem `wcm/`** (ex.: Maven multi-módulo com `pom.xml` na raiz): perguntar onde a widget deve ficar antes de executar o CLI e seguir o Passo 0a.
- **Parceiro com Fluig anterior à 3.0:** os entrypoints ficam no `view.ftl`, o que a Store classifica como alerta ([§ 27](../../context/partner-store-review-rules.md#27-integração-de-frameworks-front-end-angular--react--vue)). Informar ao desenvolvedor na entrega.
- **Comando falha ou `angular.json` não aparece:** mostrar a saída do CLI ao desenvolvedor e parar.

## Procedimento

Executar os passos na ordem. Cada "parar" encerra a skill sem gerar arquivos.

1. **Pré-requisitos.** Executar `fluig --version` e `fluig plugin list` e conferir a linha `@fluig/angular@`. Outros plugins são ignorados.
2. **Entradas.** Coletar numa **única pergunta** o que faltar: código, descrição e versão da plataforma. Para Parceiro, montar o código como `<prefixoparceiro>` + nome, minúsculo e sem `_` nem outros separadores, e mostrar o código final antes de executar o CLI.
3. **Unicidade.** Conferir que não existe pasta com o código em `wcm/widget/` nem em `wcm/layout/`.
4. **Criar.** Executar `fluig widget create --widgetName <codigo> --type angular --projectPath <caminho_absoluto>` e validar que `wcm/widget/<codigo>/src/main/static/angular.json` existe.
5. **Imports.** Ler o `application.info` e o `view.ftl` gerados e, pela tabela da § 4.9, mostrar as linhas que seriam removidas e de qual arquivo, com a ressalva de que a regra ainda é [confirmar]. Remover só com a confirmação do desenvolvedor. Sem confirmação, manter os dois arquivos como o CLI gerou e registrar a duplicidade como pendência.
6. **Metadados.** Se `application.title` e `application.description` diferirem da descrição informada, ajustá-los.
7. **Maven.** Só na estrutura Maven: propor os registros do Passo 0a (POM raiz, `pack` e `<parent>`) e aplicar cada um apenas com confirmação.
8. **Detecção.** Emitir o cabeçalho da [§ 2.4](../../context/frontend-angular.md#24-cabeçalho-obrigatório), com a versão do Angular lida do `package.json` de `src/main/static` (ainda sem `node_modules`).
9. **Entregar** e indicar a `fluig-develop-angular` para as funcionalidades pedidas.

## Saída Esperada

- `Estrutura`, `Persona` e o cabeçalho da detecção (§ 2.4).
- Na estrutura Maven: os registros propostos e os aplicados no POM raiz, no `pack` e no `pom.xml` da widget.
- O comando executado e o caminho da widget criada.
- O que foi mantido e removido nos imports, com a versão da plataforma usada.
- Os metadados ajustados.
- Passos manuais: build pelo `pom.xml` (ou `npm run fluig:export`) e, se a página for pública, a necessidade de uma API intermediária para os dados (§ 4.5).
- As ressalvas dos itens [confirmar] aplicados.

## Exemplo de Uso

Pedido: *"Crie uma widget Angular `lista_pedidos`, descrição 'Lista de pedidos', para o Fluig 3.0."*

```text
fluig widget create --widgetName lista_pedidos --type angular --projectPath /caminho/do/projeto
```

Resultado: a skill propõe manter os imports no `application.info` e remover o
`<link>` e os dois `<script>` do `view.ftl`, com a ressalva [confirmar]. Com o
"sim" do desenvolvedor, aplica a remoção. `application.title` fica igual a
"Lista de pedidos". Depois da criação, as referências
de código estão em [examples/angular/](../../examples/angular/README.md).

## Checklist de Validação

- [ ] Estrutura e persona emitidas (Passos 0a e 0b).
- [ ] CLI e plugin `@fluig/angular` conferidos antes de qualquer arquivo.
- [ ] Maven: módulo proposto no POM raiz, no `pack` e no `<parent>`, e nenhum POM existente alterado sem confirmação.
- [ ] Código, descrição e versão da plataforma confirmados.
- [ ] Código único em `wcm/widget/` e `wcm/layout/`. Parceiro: com o prefixo aglutinado, minúsculo e sem `_`.
- [ ] Estrutura criada pelo `fluig widget create`, com `src/main/static/angular.json` presente.
- [ ] Remoção dos imports duplicados proposta com a ressalva [confirmar] e aplicada só com confirmação, com os valores gerados intactos.
- [ ] Custom Element, `instanceid` e blocos gerados do `view.ftl`/`edit.ftl` preservados.
- [ ] `application.title` e `application.description` iguais à descrição.
- [ ] Nenhum `npm install`/build executado e nenhuma pasta gerada lida ou editada.
- [ ] Nenhuma funcionalidade ou regra de negócio implementada nesta skill.
