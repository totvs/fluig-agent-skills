// Exemplo mínimo de referência — serviço de dados de uma widget Angular no Fluig (Angular 21/22).
// Vale para os dois perfis ([plugin] e [genérico]).
// Demonstra: HttpClient (nunca fetch/XHR direto), API pública de dataset v2 na
// origem do portal, campos explícitos, paginação e resposta tipada.
// Regras: context/frontend-angular.md § 4.5 (HTTP e dados do Fluig).
//
// Observações:
// - O caminho parte da raiz do servidor (mesma origem do portal). Em projetos
//   [plugin], APP_CONFIG.BASE_URL é a base da página usada pelo Router, e não a
//   base das APIs.
// - O nome da coluna pode vir qualificado em datasets com PK composta. Conferir a
//   resposta real antes de tipar (context/datasets-nativos.md).
// - [22] Serviço singleton novo em projeto [genérico] pode usar @Service().
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

interface DatasetResponse<T> {
  values: T[];
}

export interface Colleague {
  colleagueId: string;
  colleagueName: string;
}

const DATASET_SEARCH_PATH = '/dataset/api/v2/dataset-handle/search';

@Injectable({ providedIn: 'root' })
export class ColleagueService {
  private readonly http = inject(HttpClient);

  list(limit = 50, offset = 0): Observable<Colleague[]> {
    const params = new HttpParams()
      .set('datasetId', 'colleague')
      .append('field', 'colleagueId')
      .append('field', 'colleagueName')
      .set('limit', limit)
      .set('offset', offset);

    return this.http
      .get<DatasetResponse<Colleague>>(DATASET_SEARCH_PATH, { params })
      .pipe(map(response => response.values ?? []));
  }
}
