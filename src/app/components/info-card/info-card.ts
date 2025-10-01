import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  standalone: true,
  imports: [],
  templateUrl: './info-card.html',
  styleUrl: './info-card.scss'
})
export class InfoCardComponent {
  // @Input() permite que essas propriedades sejam passadas pelo componente pai
  @Input() title: string = ''; // Valor padrão para evitar erros
  @Input() value: string = '';
}