import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SimpleListItem {
  label: string;
  value: number | string;
}

@Component({
  selector: 'app-simple-list-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simple-list-card.html',
  styleUrl: './simple-list-card.scss'
})
export class SimpleListCardComponent {
  //título do card passado pelo componente pai
  @Input() title: string = '';

  //recebe o nome e um valor do objeto
  @Input() items: SimpleListItem[] = [];
}
