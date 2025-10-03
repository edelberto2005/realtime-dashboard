import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LucideAngularModule, Info } from 'lucide-angular';

@Component({
  selector: 'app-online-visitors-card',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './online-visitors-card.html',
  styleUrl: './online-visitors-card.scss'
})
export class OnlineVisitorsCardComponent {
  @Input() count: number = 0;

  readonly InfoIcon = Info;
}
