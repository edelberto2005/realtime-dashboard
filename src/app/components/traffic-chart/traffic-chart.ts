// src/app/components/traffic-chart/traffic-chart.ts
import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartArea, ChartConfiguration, ChartType, registerables, ScriptableContext, ScriptableLineSegmentContext } from 'chart.js';

// Função auxiliar (sem alterações)
function createGradient(ctx: CanvasRenderingContext2D, chartArea: ChartArea, color1: string, color2: string, stopPosition: number) {
  if (stopPosition < 0 || stopPosition > 1) { return color1; }
  const gradient = ctx.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
  gradient.addColorStop(0, color1);
  gradient.addColorStop(stopPosition, color1);
  gradient.addColorStop(stopPosition, color2);
  gradient.addColorStop(1, color2);
  return gradient;
}

@Component({
  selector: 'app-traffic-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './traffic-chart.html',
  styleUrl: './traffic-chart.scss'
})
export class TrafficChartComponent {
  constructor() { Chart.register(...registerables); }

  public lineChartType: ChartType = 'line';

  public lineChartData: ChartConfiguration['data'] = {
    labels: [ '00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00' ],
    datasets: [
      { // INTERNO
        data: [200, 200, 300, 400, 300, 500, 400, 600, 500, 700, 600, 800, 900, 850, 700, 750, 850, 950, 1000, 900, 800, 700, 600, 500],
        label: 'Interno',
        fill: true, tension: 0.4, pointRadius: 0,
        segment: { borderColor: (ctx: ScriptableLineSegmentContext) => ctx.p0.parsed.x < 8 ? '#8a2be2' : '#adb5bd' },
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) { return; }
          const stopPixel = context.chart.scales['x'].getPixelForValue(8);
          const stopPosition = (stopPixel - chartArea.left) / (chartArea.right - chartArea.left);
          // MUDANÇA: Usando cores sólidas (hex) em vez de rgba
          return createGradient(ctx, chartArea, '#8a2be2', '#adb5bd', stopPosition);
        },
      },
      { // BUSCA
        data: [500, 400, 600, 500, 700, 600, 800, 900, 700, 800, 900, 1000, 1100, 1200, 1000, 900, 1100, 1300, 1200, 1100, 1000, 900, 800, 700],
        label: 'Busca',
        fill: true, tension: 0.4, pointRadius: 0,
        segment: { borderColor: (ctx: ScriptableLineSegmentContext) => ctx.p0.parsed.x < 8 ? '#20c997' : '#c1c7cd' },
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) { return; }
          const stopPixel = context.chart.scales['x'].getPixelForValue(8);
          const stopPosition = (stopPixel - chartArea.left) / (chartArea.right - chartArea.left);
          // MUDANÇA: Usando cores sólidas (hex) em vez de rgba
          return createGradient(ctx, chartArea, '#20c997', '#c1c7cd', stopPosition);
        },
      },
      { // SOCIAL
        data: [1100, 1000, 1200, 1100, 1300, 1200, 1400, 1500, 2000, 1800, 1700, 1900, 2000, 1800, 1600, 1700, 1900, 2100, 2300, 2200, 2000, 1800, 1700, 1600],
        label: 'Social',
        fill: true, tension: 0.4, pointRadius: 0,
        segment: { borderColor: (ctx: ScriptableLineSegmentContext) => ctx.p0.parsed.x < 8 ? '#e83e8c' : '#d4d8db' },
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) { return; }
          const stopPixel = context.chart.scales['x'].getPixelForValue(8);
          const stopPosition = (stopPixel - chartArea.left) / (chartArea.right - chartArea.left);
          // MUDANÇA: Usando cores sólidas (hex) em vez de rgba
          return createGradient(ctx, chartArea, '#e83e8c', '#d4d8db', stopPosition);
        },
      },
      { // DIRETO
        data: [800, 900, 700, 1100, 1000, 1800, 1900, 2200, 1500, 3100, 3500, 6200, 3800, 3500, 3200, 3000, 2800, 3200, 4000, 3800, 3500, 3300, 3100, 2900],
        label: 'Direto',
        fill: true, tension: 0.4, pointRadius: 0,
        segment: { borderColor: (ctx: ScriptableLineSegmentContext) => ctx.p0.parsed.x < 8 ? '#f97921' : '#e9ecef' },
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) { return; }
          const stopPixel = context.chart.scales['x'].getPixelForValue(8);
          const stopPosition = (stopPixel - chartArea.left) / (chartArea.right - chartArea.left);
          // MUDANÇA: Usando cores sólidas (hex) em vez de rgba
          return createGradient(ctx, chartArea, '#f97921', '#e9ecef', stopPosition);
        },
      }
    ]
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      // GARANTINDO QUE A LEGENDA AUTOMÁTICA ESTEJA DESLIGADA
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        stacked: true,
        ticks: {
          callback: function (value: any) {
            if (value < 1000) { return value; }
            const formattedValue = (value / 1000).toFixed(1);
            if (formattedValue.endsWith('.0')) {
              return (value / 1000).toFixed(0) + '.0k';
            }
            return formattedValue + 'k';
          }
        },
      },
      x: {
        grid: {
          display: false,
        }
      }
    },
  };
}