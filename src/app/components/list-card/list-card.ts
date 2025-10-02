import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importe o CommonModule

// Definimos a "forma" que cada item da nossa lista deve ter
export interface ListItem {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-list-card',
  standalone: true,
  imports: [CommonModule], // Adicione CommonModule para ter acesso ao *ngFor
  templateUrl: './list-card.html',
  styleUrl: './list-card.scss'
})
export class ListCardComponent implements OnChanges {
  @Input() title: string = '';
  @Input() items: ListItem[] = [];
  @Input() valueUnit: string = '';
  @Input() showFilter: boolean = false;
  @Input() layoutStyle: 'default' | 'alternative' = 'default';

  maxValue: number = 0;

  // Este método é chamado sempre que um @Input muda
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items'] && this.items.length > 0) {
      // Calculamos o valor máximo da lista para a barra de progresso
      this.maxValue = Math.max(...this.items.map(item => item.value));
    }
  }

  // Calcula a largura da barra de progresso em porcentagem
  calculatePercentage(value: number): number {
    if (this.maxValue === 0) {
      return 0;
    }
    return (value / this.maxValue) * 100;
  }
}