import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ListPlus, Link, FilePlus2 } from 'lucide-angular';
import { SparklineChartComponent } from '../sparkline-chart/sparkline-chart';

export interface PageData {
  uv: number;           //número de usuários únicos
  pageTitle: string;    //título da página
  pageUrl: string;      //URL da página
  engagedTime: string;  //tempo médio de engajamento
  scrolling: number;    //percentual médio de scroll
  tags: string[];       //tags associadas à página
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
  //lista de páginas recebida do componente pai
  @Input() pages: PageData[] = [];
  
  //ícones que serão usados
  readonly ListPlusIcon = ListPlus;
  readonly Link = Link;
  readonly FilePlus2Icon = FilePlus2;
}
