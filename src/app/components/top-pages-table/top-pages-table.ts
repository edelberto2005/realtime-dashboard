import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Paperclip } from 'lucide-angular';

// Importamos apenas o componente do minigráfico que é autossuficiente
import { SparklineChartComponent } from '../sparkline-chart/sparkline-chart';

export interface PageData {
  uv: number;
  pageTitle: string;
  pageUrl: string;
  engagedTime: string;
  scrolling: number;
  tags: string[];
}

@Component({
  selector: 'app-top-pages-table',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    SparklineChartComponent
  ],
  templateUrl: './top-pages-table.html',
  styleUrl: './top-pages-table.scss'
})
export class TopPagesTableComponent {
  @Input() pages: PageData[] = [];
  
  readonly PaperclipIcon = Paperclip;
}

