import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

// Vamos importar o futuro componente aqui para que a tabela o reconheça
import { SparklineChartComponent } from '../sparkline-chart/sparkline-chart';

// A interface é atualizada para incluir os dados do gráfico
export interface PageData {
  uv: number;
  pageTitle: string;
  pageUrl: string;
  engagedTime: string;
  scrolling: number;
  trendData: number[]; // Propriedade restaurada
}

@Component({
  selector: 'app-top-pages-table',
  standalone: true,
  // Adicionamos o SparklineChartComponent aos imports
  imports: [CommonModule, SparklineChartComponent], 
  templateUrl: './top-pages-table.html',
  styleUrl: './top-pages-table.scss'
})
export class TopPagesTableComponent {
  @Input() pages: PageData[] = [];
}

