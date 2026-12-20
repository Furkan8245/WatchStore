import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Params } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { WatchService } from '../../services/watch.service';
import { FilterService } from '../../services/filter.service';
import { WatchCardComponent } from '../../components/watch-card/watch-card.component';
import { WatchFilterSidebarComponent } from '../../components/watch-filter-sidebar/watch-filter-sidebar.component';
import { IWatchFilter } from '../../models/watch-filter.model';

type WatchGender = NonNullable<IWatchFilter['gender']>;

@Component({
  selector: 'app-watches',
  standalone: true,
  imports: [
    CommonModule,
    WatchCardComponent,
    WatchFilterSidebarComponent
  ],
  templateUrl: './watches.component.html',
  styleUrl: './watches.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchesComponent implements OnInit {
  public readonly watchService = inject(WatchService);
  private readonly filterService = inject(FilterService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          const parsedFilter = this.mapQueryParamsToFilter(params);
          this.filterService.updateFilter(parsedFilter);
          return this.watchService.getFilteredWatches(this.filterService.appliedFilter());
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe();
  }

  private mapQueryParamsToFilter(params: Params): Partial<IWatchFilter> {
    const rawCategory = params['category'] ?? params['categoryId'];
    const categoryId = this.parsePositiveInt(rawCategory);
    const brandId = this.parsePositiveInt(params['brandId']);
    const brand = this.parseNonEmptyString(params['brand']);
    const gender = this.formatGender(params['gender']);

    return {
      gender,
      categoryId,
      brandId,
      brand
    };
  }

  private parsePositiveInt(value: unknown): number | null {
    if (value === null || value === undefined || value === '') {
      return null;
    }
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }

  private parseNonEmptyString(value: unknown): string | null {
    if (typeof value !== 'string') {
      return null;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  private formatGender(gender: unknown): WatchGender | null {
    const normalized = this.parseNonEmptyString(gender)?.toLowerCase();
    if (!normalized) {
      return null;
    }

    switch (normalized) {
      case 'erkek':
        return 'Erkek';
      case 'kadin':
      case 'kadın':
        return 'Kadın';
      case 'unisex':
        return 'Unisex';
      case 'diger':
      case 'diğer':
        return 'Diğer';
      default:
        return null;
    }
  }
}