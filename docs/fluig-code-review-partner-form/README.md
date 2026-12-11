# fluig-code-review-partner-form

Use esta skill para revisar, em modo somente leitura, um formulário de uma
solução Parceiro destinada à Store do TOTVS Fluig. Ela produz um relatório por
formulário com achados por severidade e parecer de pré-review.

## Como acionar

```text
/fluig-code-review-partner-form <caminho do formulário ou da raiz do componente Parceiro>
```

Informe opcionalmente o formulário específico, o contexto de publicação e os
resultados de revisões base já executadas. A skill não altera o formulário; a
única escrita permitida é `pre-review-form-<nome-formulario>-<AAAA-MM-DD>.md` na raiz do alvo.

Leia o procedimento e os links de contexto em
[`../../skills/fluig-code-review-partner-form/SKILL.md`](../../skills/fluig-code-review-partner-form/SKILL.md).
