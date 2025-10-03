import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { DataService, DashboardData } from '../../app/services/data';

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
  public dashboardData: DashboardData | null = null;
  private dataSubscription: Subscription | undefined;
  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    // quando o componente carrega, começa a escutar os dados
    this.dataSubscription = this.dataService.data$.subscribe(data => {
      this.dashboardData = data;
    });
  }

  ngOnDestroy(): void {
    // antes de destruir o componente, para de escutar os dados
    this.dataSubscription?.unsubscribe();
  }
}
