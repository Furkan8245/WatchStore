import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { InformationPageService } from '../../services/information-page.service';
import { IInformationPage } from '../../shared/models/information-page.model';

interface PageState {
  readonly data: IInformationPage | null;
  readonly notFound: boolean;
}

@Component({
  selector: 'app-information-page',
  standalone: true,
  imports: [],
  templateUrl: './information-page.component.html',
  styleUrl: './information-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InformationPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly informationPageService = inject(InformationPageService);

  public readonly pageState = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('slug') ?? ''),
      distinctUntilChanged(),
      switchMap(slug => {
        if (!slug) {
          return of<PageState>({ data: null, notFound: true });
        }

        return this.informationPageService.getBySlug(slug).pipe(
          map(data => ({ data, notFound: false })),
          catchError(() => of<PageState>({ data: null, notFound: true }))
        );
      })
    ),
    { initialValue: { data: null, notFound: false } as PageState }
  );
}