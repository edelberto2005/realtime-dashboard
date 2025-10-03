import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberWithDots', // Nome que será usado no template: {{ value | numberWithDots }}
  standalone: true
})
export class NumberWithDotsPipe implements PipeTransform {
  transform(value: number | undefined | null): string {
    // Se o valor for null ou undefined, retorna string vazia
    if (value === null || value === undefined) {
      return '';
    }
    //Converte número para string formatada com separador de milhar pt-BR
    return value.toLocaleString('pt-BR');
  }

}
