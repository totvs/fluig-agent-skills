// Exemplo mínimo de referência — componente de página num projeto [plugin]
// (gerado pelo fluig-angular-plugin, variante `default`, Angular 21).
// Demonstra: a arquitetura do template (NgModule, standalone: false), inject(),
// signals dentro do componente (a tela atualiza em zoneless), limpeza da
// subscription, Transloco em todo texto visível e estados de carregando, vazio e erro.
// Regras: context/frontend-angular.md §§ 4.4, 4.8 e 5.1.
//
// Módulo lazy da página (mesma estrutura do pages/home do template):
//
//   const routes: Routes = [{ path: '', component: ColleagueListComponent }];
//
//   @NgModule({
//     declarations: [ColleagueListComponent],
//     imports: [CommonModule, TranslocoModule, PoButtonModule, RouterModule.forChild(routes)],
//   })
//   export class ColleaguesModule {}
//
// Rota registrada em app-routing.module.ts:
//
//   { path: 'colleagues', loadChildren: () =>
//       import('./pages/colleagues/colleagues.module').then(m => m.ColleaguesModule) },
//
// As chaves usadas aqui vão em src/i18n/pt.json, en.json e es.json
// (ver i18n.plugin.example.json).
//
// i18n: o Transloco é o padrão do template. Se a widget já usa outro mecanismo,
// usar esse mecanismo e nunca adicionar o Transloco
// (context/frontend-angular.md § 2.6).
//
// Componentes de UI: o PO UI aparece aqui só porque a variante `default` já o
// traz. Se a widget usa outra biblioteca de componentes, ou nenhuma, usar os
// componentes do projeto (ou HTML semântico) e nunca adicionar o PO UI
// (context/frontend-angular.md § 2.7).
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { PoNotificationService } from '@po-ui/ng-components';
import { Colleague, ColleagueService } from './colleague.service';

@Component({
  selector: 'app-colleague-list',
  standalone: false,
  templateUrl: './colleague-list.component.html',
  styleUrl: './colleague-list.component.scss',
})
export class ColleagueListComponent implements OnInit {
  private readonly colleagueService = inject(ColleagueService);
  private readonly notification = inject(PoNotificationService);
  private readonly transloco = inject(TranslocoService);
  private readonly destroyRef = inject(DestroyRef);

  // Signals: em zoneless, atribuir um campo comum dentro de subscribe()
  // não atualizaria a tela.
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
          this.notification.error(this.transloco.translate('colleagues.loadError'));
        },
      });
  }

  protected trackById(_index: number, colleague: Colleague): string {
    return colleague.colleagueId;
  }
}

/* colleague-list.component.html

<section class="colleague-list">
  <h2>{{ 'colleagues.title' | transloco }}</h2>

  <p *ngIf="isLoading()" role="status">{{ 'colleagues.loading' | transloco }}</p>

  <div *ngIf="hasError()" role="alert">
    <p>{{ 'colleagues.loadError' | transloco }}</p>
    <po-button [p-label]="'colleagues.retry' | transloco" (p-click)="loadColleagues()"></po-button>
  </div>

  <p *ngIf="!isLoading() && !hasError() && colleagues().length === 0">
    {{ 'colleagues.empty' | transloco }}
  </p>

  <ul *ngIf="colleagues().length > 0">
    <li *ngFor="let colleague of colleagues(); trackBy: trackById">{{ colleague.colleagueName }}</li>
  </ul>
</section>

*/
