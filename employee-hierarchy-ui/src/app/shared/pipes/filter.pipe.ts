import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true,
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], field: string, searchTerm: string): any[] {
    if (!items || !searchTerm) return items;

    const term = searchTerm.toLowerCase();
    return items.filter((item) => {
      const value = item[field];
      return value && value.toString().toLowerCase().includes(term);
    });
  }
}
