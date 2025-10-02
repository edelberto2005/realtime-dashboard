import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

// Importamos o serviço e as interfaces de dados
import { DataService, DashboardData } from '../../app/services/data';

// Importamos todos os componentes filhos
import { OnlineVisitorsCardComponent } from '../../app/components/online-visitors-card/online-visitors-card';
import { StatBlockComponent } from '../../app/components/stat-block/stat-block';
import { TrafficChartComponent } from '../../app/components/traffic-chart/traffic-chart';
import { ListCardComponent } from '../../app/components/list-card/list-card';
import { InfoCardComponent } from '../../app/components/info-card/info-card';
import { SimpleListCardComponent } from '../../app/components/simple-list-card/simple-list-card';
import { TopPagesTableComponent } from '../../app/components/top-pages-table/top-pages-table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    OnlineVisitorsCardComponent,
    StatBlockComponent,
    TrafficChartComponent,
    ListCardComponent,
    InfoCardComponent,
    SimpleListCardComponent,
    TopPagesTableComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  // Propriedade para guardar todos os dados do dashboard
  public dashboardData: DashboardData | null = null;
  // Propriedade para guardar nossa "assinatura" do serviço
  private dataSubscription: Subscription | undefined;

  // Injetamos o DataService no construtor
  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    // Quando o componente inicia, assinamos o observable de dados do serviço
    this.dataSubscription = this.dataService.data$.subscribe(data => {
      this.dashboardData = data;
    });
  }

  ngOnDestroy(): void {
    // Quando o componente é destruído, cancelamos a assinatura
    this.dataSubscription?.unsubscribe();
  }
}

