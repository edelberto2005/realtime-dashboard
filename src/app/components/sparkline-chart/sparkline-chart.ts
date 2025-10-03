import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { Subscription, timer } from 'rxjs';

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
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  private dataSubscription: Subscription | undefined;

  //tipo do gráfico
  public lineChartType: ChartType = 'line';

  // dados iniciais do gráfico
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [{ data: [] }], //começa vazio
    labels: []
  };

  //opções do gráfico
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    elements: { 
      point: { radius: 0 },                    //remove os pontos do gráfico
      line: { borderWidth: 2, borderColor: '#8a2be2', tension: 0.4 } //estilo da linha
    },
    plugins: { 
      legend: { display: false },              //sem legenda
      tooltip: { enabled: false }              //sem tooltip
    },
    scales: { 
      x: { display: false },                   //eixo X escondido
      y: { display: false }                    //eixo Y escondido
    }
  };

  constructor() {
    Chart.register(...registerables);
  }

  //executa quando o componente é criado
  ngOnInit(): void {
    //timer que atualiza os dados imediatamente e depois a cada 22s
    this.dataSubscription = timer(0, 22000).subscribe(() => {
      this.updateChartData();
    });
  }
  //executa quando o componente é destruído
  ngOnDestroy(): void {
    //cancela a assinatura do timer para evitar vazamento de memória
    this.dataSubscription?.unsubscribe();
  }

  //função que gera novos dados aleatórios e atualiza o gráfico
  private updateChartData(): void {
    const newData = this._generateRandomData(7, 10, 90); //chama a função pra gerar numero aleatorio

    //atualiza os dados do grafico
    this.lineChartData = {
      datasets: [{ data: newData }],
      labels: newData.map(() => '')
    };

    //força atualização do gráfico
    this.chart?.update();
  }

  //função para gerar array de números aleatórios
  private _generateRandomData(length: number, min: number, max: number): number[] {
    return Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1) + min));
  }
}
