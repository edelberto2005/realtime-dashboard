import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  standalone: true,
  imports: [],
  templateUrl: './info-card.html',
  styleUrl: './info-card.scss'
})
export class InfoCardComponent {
  @Input() title: string = '';
  @Input() value: string = '';
}