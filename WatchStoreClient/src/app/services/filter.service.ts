import { Injectable, signal, Signal } from '@angular/core';
import { IWatchFilter } from '../models/watch-filter.model';
import { INITIAL_WATCH_FILTER } from '../constants/filter.constants';

@Injectable({ providedIn: 'root' })
export class FilterService {
  private readonly _filterState = signal<IWatchFilter>({ ...INITIAL_WATCH_FILTER });
  private readonly _appliedFilterState = signal<IWatchFilter>({ ...INITIAL_WATCH_FILTER });

  public readonly filter: Signal<IWatchFilter> = this._filterState.asReadonly();
  public readonly appliedFilter: Signal<IWatchFilter> = this._appliedFilterState.asReadonly();

  public updateFilter(partial: Partial<IWatchFilter>): void;
  public updateFilter<K extends keyof IWatchFilter>(key: K, value: IWatchFilter[K]): void;
  public updateFilter<K extends keyof IWatchFilter>(
    keyOrPartial: K | Partial<IWatchFilter>,
    value?: IWatchFilter[K]
  ): void {
    if (typeof keyOrPartial === 'string') {
      this._filterState.update((current) => ({ ...current, [keyOrPartial]: value }));
    } else {
      this._filterState.update((current) => ({ ...current, ...keyOrPartial }));
    }
    this.applyFilters();
  }

  public applyFilters(): void {
    this._appliedFilterState.set({ ...this._filterState() });
  }

  public resetFilters(): void {
    const emptyState = { ...INITIAL_WATCH_FILTER };
    this._filterState.set(emptyState);
    this._appliedFilterState.set(emptyState);
  }
}