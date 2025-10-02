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
  @Input() title: string = '';
  @Input() items: SimpleListItem[] = [];
}