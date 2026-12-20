import { Pipe, PipeTransform } from '@angular/core';
import { IWatch } from '../models/watch.model';

@Pipe({
  name: 'watchTitle',
  standalone: true
})
export class WatchTitlePipe implements PipeTransform {
  transform(watch: IWatch | null | undefined): string {
    if (!watch) return '';
    if (watch.title && watch.title.trim()) {
      return watch.title;
    }
    return `${watch.brand} ${watch.model}`.trim();
  }
}