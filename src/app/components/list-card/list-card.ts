import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ListItem {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-list-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-card.html',
  styleUrl: './list-card.scss'
})
export class ListCardComponent implements OnChanges {
  //os inputs servem para receber os dados passados pelo data.ts
  @Input() title: string = '';
  @Input() items: ListItem[] = [];
  @Input() valueUnit: string = '';
  @Input() showFilter: boolean = false;
  @Input() layoutStyle: 'default' | 'alternative' = 'default';
  maxValue: number = 0;

  //metodo chamado sempre que um Input muda
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items'] && this.items.length > 0) {
      //calcula o valor máximo dos itens da lista, usado na barra de progresso
      this.maxValue = Math.max(...this.items.map(item => item.value));
    }
  }

  //calcula a largura da barra de progresso em porcentagem
  calculatePercentage(value: number): number {
    if (this.maxValue === 0) {
      return 0;
    }
    return (value / this.maxValue) * 100; //retorna a largura em %
  }
}
