// Exemplo mínimo de referência — componente num projeto [genérico] (Angular 21, standalone).
// Demonstra: componente standalone, OnPush declarado ([21]; na [22] é o padrão e
// não deve ser declarado), signals, limpeza da subscription, control flow nativo
// com track, estados de carregando, vazio e erro, e i18n pelo mecanismo do projeto.
// Regras: context/frontend-angular.md §§ 3, 5 e 6.
//
// i18n: este exemplo usa o pipe standalone do Transloco. Trocar pelo mecanismo
// que o projeto já usa (context/frontend-angular.md §§ 2.6 e 4.4).
//
// Componentes de UI: o exemplo usa HTML semântico. Com uma biblioteca no projeto,
// usar os componentes dela (context/frontend-angular.md § 2.7).
//
// Diferenças na [22]: remover `changeDetection` e preferir httpResource() para a
// leitura. httpResource() não é permitido na [21].
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { Colleague, ColleagueService } from './colleague.service';

@Component({
  selector: 'acme-colleague-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslocoPipe],
  template: `
    <section class="colleague-list">
      <h2>{{ 'colleagues.title' | transloco }}</h2>

      @if (isLoading()) {
        <p role="status">{{ 'colleagues.loading' | transloco }}</p>
      } @else if (hasError()) {
        <div role="alert">
          <p>{{ 'colleagues.loadError' | transloco }}</p>
          <button type="button" (click)="loadColleagues()">{{ 'colleagues.retry' | transloco }}</button>
        </div>
      } @else {
        <ul>
          @for (colleague of colleagues(); track colleague.colleagueId) {
            <li>{{ colleague.colleagueName }}</li>
          } @empty {
            <li>{{ 'colleagues.empty' | transloco }}</li>
          }
        </ul>
      }
    </section>
  `,
})
export class ColleagueList implements OnInit {
  private readonly colleagueService = inject(ColleagueService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly colleagues = signal<Colleague[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);

  ngOnInit(): void {
    this.loadColleagues();
  }

  protected loadColleagues(): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.colleagueService
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: colleagues => {
          this.colleagues.set(colleagues);
          this.isLoading.set(false);
        },
        error: () => {
          this.hasError.set(true);
          this.isLoading.set(false);
        },
      });
  }
}
