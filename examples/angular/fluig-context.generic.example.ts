// Exemplo mínimo de referência — contexto da plataforma num projeto [genérico] (Angular 21/22).
// Demonstra: InjectionToken tipado com factory que lê os atributos do Custom Element
// escritos pelo view.ftl, de modo que cada instância da widget tem o próprio contexto.
// Sem window['_app_*'] (legado) e sem chamadas a WCMAPI espalhadas pelo código.
// Regras: context/frontend-angular.md §§ 4.2 e 4.3.
//
// A tag <acme-orders-app> com os atributos instanceid, locale, base-url,
// page-code e tenant-code é escrita pelo view.ftl, com escape ?html em todo valor.
// O trecho do view.ftl está em examples/angular/README.md, e não aqui, porque
// sintaxe FreeMarker não entra no código Angular, nem em comentário (§ 4.4).
//
// O base-url alimenta o APP_BASE_HREF dinâmico quando a app tem Router (§ 4.3).
//
// Projetos [plugin] já trazem isso como WIDGET_CONTEXT / APP_CONFIG em
// src/app/widget/ e src/app/app.config.ts. Use esses, e não este arquivo.
import { ElementRef, InjectionToken, inject } from '@angular/core';

export interface FluigContext {
  readonly instanceId: string;
  readonly locale: string;
  readonly baseUrl: string;
  readonly pageCode: string;
  readonly tenantCode: string;
}

/** Declarar nos providers do componente raiz, para ler o elemento host desse componente. */
export const FLUIG_CONTEXT = new InjectionToken<FluigContext>('FLUIG_CONTEXT');

export function provideFluigContext() {
  return {
    provide: FLUIG_CONTEXT,
    useFactory: (): FluigContext => {
      // Os valores dos atributos são entrada não confiável: ler só como texto puro.
      const host: HTMLElement = inject(ElementRef).nativeElement;
      return {
        get instanceId() { return host.getAttribute('instanceid') ?? ''; },
        get locale() { return host.getAttribute('locale') ?? ''; },
        get baseUrl() { return host.getAttribute('base-url') ?? ''; },
        get pageCode() { return host.getAttribute('page-code') ?? ''; },
        get tenantCode() { return host.getAttribute('tenant-code') ?? ''; },
      };
    },
  };
}
