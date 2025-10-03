import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberWithDots',
  standalone: true
})
export class NumberWithDotsPipe implements PipeTransform {

  transform(value: number | undefined | null): string {
    if (value === null || value === undefined) {
      return '';
    }
    return value.toLocaleString('pt-BR');
  }

}
