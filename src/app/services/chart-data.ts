import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChartDataService {
  // Este Subject emitirá um array de arrays de números. Ex: [[10,20,30], [50,40,60], ...]
  private trendDataSubject = new BehaviorSubject<number[][] | null>(null);
  public trendData$ = this.trendDataSubject.asObservable();

  constructor() {
    // Inicia a atualização a cada 5 segundos
    timer(0, 5000).subscribe(() => {
      this.updateTrendData();
    });
  }

  private updateTrendData(): void {
    // Geramos 3 arrays de tendência, um para cada linha da tabela
    const newTrendData = [
      this._generateTrendArray(10, 10, 80),
      this._generateTrendArray(10, 20, 60),
      this._generateTrendArray(10, 40, 50)
    ];
    this.trendDataSubject.next(newTrendData);
  }

  // Funções auxiliares para gerar dados aleatórios
  private _generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  private _generateTrendArray(length: number, min: number, max: number): number[] {
    return Array.from({ length }, () => this._generateRandomNumber(min, max));
  }
}
