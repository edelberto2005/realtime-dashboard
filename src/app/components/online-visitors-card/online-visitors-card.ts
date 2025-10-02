// src/app/components/online-visitors-card/online-visitors-card.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-online-visitors-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './online-visitors-card.html',
  styleUrl: './online-visitors-card.scss'
})
export class OnlineVisitorsCardComponent {
  @Input() count: number = 0;
}