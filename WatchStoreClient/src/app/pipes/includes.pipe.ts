import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'includes',
  standalone: true
})
export class IncludesPipe implements PipeTransform {
  transform(value: unknown, option: string): boolean {
    if (!Array.isArray(value)) {
      return false;
    }
    return value.includes(option);
  }
}