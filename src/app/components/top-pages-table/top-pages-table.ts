import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PageData {
  uv: number;
  pageTitle: string;
  pageUrl: string;
  engagedTime: string;
  scrolling: number;
}

@Component({
  selector: 'app-top-pages-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-pages-table.html',
  styleUrl: './top-pages-table.scss'
})
export class TopPagesTableComponent {
  @Input() pages: PageData[] = [];
}