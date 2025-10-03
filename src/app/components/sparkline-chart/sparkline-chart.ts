import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { Subscription, timer } from 'rxjs'; // Importamos o timer e a Subscription

@Component({
  selector: 'app-sparkline-chart',
  standalone: true,
  imports: [
    CommonModule,
    BaseChartDirective
  ],
  templateUrl: './sparkline-chart.html',
  styleUrl: './sparkline-chart.scss'
})
export class SparklineChartComponent implements OnInit, OnDestroy {
  // ViewChild para forçar a atualização do gráfico
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  // Propriedade para guardar a "assinatura" do nosso timer
  private dataSubscription: Subscription | undefined;

  public lineChartType: ChartType = 'line';
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [{ data: [] }], // Começa com dados vazios
    labels: []
  };
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    elements: { point: { radius: 0 }, line: { borderWidth: 2, borderColor: '#8a2be2', tension: 0.4 }},
    plugins: { legend: { display: false }, tooltip: { enabled: false }},
    scales: { x: { display: false }, y: { display: false }}
  };

  constructor() {
    Chart.register(...registerables);
  }

  // ngOnInit é chamado uma vez quando o componente é criado
  ngOnInit(): void {
    // Inicia um timer que roda imediatamente (0) e depois a cada 3 segundos (3000ms)
    this.dataSubscription = timer(0, 22000).subscribe(() => {
      this.updateChartData();
    });
  }

  // ngOnDestroy é chamado quando o componente é removido da tela
  ngOnDestroy(): void {
    // Cancela a assinatura do timer para evitar vazamento de memória
    this.dataSubscription?.unsubscribe();
  }

  // Função que gera novos dados e atualiza o gráfico
  private updateChartData(): void {
    const newData = this._generateRandomData(7, 10, 90);

    // Atualiza os dados do gráfico
    this.lineChartData = {
      datasets: [{ data: newData }],
      labels: newData.map(() => '') // Cria labels vazias correspondentes
    };

    // Força o gráfico a se redesenhar com os novos dados
    this.chart?.update();
  }

  // Função auxiliar para gerar um array de números aleatórios
  private _generateRandomData(length: number, min: number, max: number): number[] {
    return Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1) + min));
  }
}

