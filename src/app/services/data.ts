import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';
import { ListItem } from '../components/list-card/list-card';
import { PageData } from '../components/top-pages-table/top-pages-table';
import { SimpleListItem } from '../components/simple-list-card/simple-list-card';

// Interface que define a estrutura completa dos dados do dashboard
export interface DashboardData {
  onlineVisitors: number;
  recirculation: number;
  engagedTime: string;
  avgScroll: number;
  avgRfv: number;
  userTypes: ListItem[];
  rfvData: ListItem[];
  trafficOriginData: ListItem[];
  referralsData: SimpleListItem[];
  topPagesData: PageData[];
  pageCategoriesData: SimpleListItem[];
  pageviews: number;
  uv: number;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private dataSubject = new BehaviorSubject<DashboardData | null>(null);
  public data$ = this.dataSubject.asObservable();

  constructor() {
    //atualiza os dados a cada 10 segundos
    timer(0, 10000).subscribe(() => this.updateData());
  }

  //função que gera um novo objeto de dados e envia para os observadores
  private updateData(): void {
    const newData: DashboardData = {
      onlineVisitors: this._generateRandomNumber(800, 1500),
      recirculation: this._generateRandomNumber(5, 15),
      engagedTime: `0:${this._generateRandomNumber(15, 59)}`,
      avgScroll: this._generateRandomNumber(60, 90),
      avgRfv: parseFloat(this._generateRandomNumber(15, 25, 1).toFixed(1)),
      
      userTypes: [
        { label: 'Novo', value: this._generateRandomNumber(200, 300) },
        { label: 'Retornando', value: this._generateRandomNumber(400, 500) },
        { label: 'Fiel', value: this._generateRandomNumber(350, 450) },
        { label: 'Não classificado', value: this._generateRandomNumber(5, 15) }
      ],
      rfvData: [
        { label: '0-5', value: this._generateRandomNumber(200, 300) },
        { label: '6-10', value: this._generateRandomNumber(150, 250) },
        { label: '11-15', value: this._generateRandomNumber(100, 200) },
        { label: '16-20', value: this._generateRandomNumber(80, 150) },
        { label: '21-25', value: this._generateRandomNumber(50, 100) },
        { label: '26-30', value: this._generateRandomNumber(30, 80) }
      ],
      trafficOriginData: [
        { label: 'Interno', value: 44, color: '#8a2be2' },
        { label: 'Busca', value: 35, color: '#e83e8c' },
        { label: 'Social', value: 14, color: '#20c997' },
        { label: 'Direto', value: 6, color: '#f97921' },
        { label: 'Links', value: 2, color: '#8a2be2' }
      ],
      referralsData: [
        { label: 'Google Discover', value: this._generateRandomNumber(280, 350) },
        { label: 'Facebook', value: this._generateRandomNumber(80, 120) },
        { label: 'Google Search', value: this._generateRandomNumber(60, 90) },
        { label: 'Email, apps, IM', value: this._generateRandomNumber(40, 60) },
        { label: 'Google News', value: this._generateRandomNumber(10, 20) },
        { label: 'Taboola', value: this._generateRandomNumber(2, 8) },
        { label: 'Twitter', value: this._generateRandomNumber(2, 8) },
        { label: 'T7.com', value: this._generateRandomNumber(1, 5) },
        { label: 'Bing', value: this._generateRandomNumber(1, 5) },
        { label: 'Instagram', value: this._generateRandomNumber(1, 5) }
      ],
      topPagesData: [
        { uv: this._generateRandomNumber(50, 100), pageTitle: 'Correio do Povo', pageUrl: 'tamba.com.br/', engagedTime: `0:${this._generateRandomNumber(10, 50)}`, scrolling: this._generateRandomNumber(70, 95), tags: ['Cidade', 'Brasil Urgente'] },
        { uv: this._generateRandomNumber(20, 50), pageTitle: 'Adolescente mata pais e irmão...', pageUrl: 'tamba.com.br/', engagedTime: `0:${this._generateRandomNumber(10, 50)}`, scrolling: this._generateRandomNumber(70, 95), tags: ['Cidade', 'Brasil Urgente'] },
        { uv: this._generateRandomNumber(10, 30), pageTitle: 'Acúmulo de água alaga ruas...', pageUrl: 'tamba.com.br/', engagedTime: `0:${this._generateRandomNumber(10, 50)}`, scrolling: this._generateRandomNumber(70, 95), tags: ['Cidade', 'Brasil Urgente'] },
        { uv: this._generateRandomNumber(8, 20), pageTitle: 'Kannemann está entre as vítimas de...', pageUrl: 'tamba.com.br/', engagedTime: `0:${this._generateRandomNumber(10, 50)}`, scrolling: this._generateRandomNumber(60, 80), tags: ['Cidade', 'Brasil Urgente'] },
        { uv: this._generateRandomNumber(5, 15), pageTitle: 'Água invade bairro Rio Branco, em...', pageUrl: 'tamba.com.br/', engagedTime: `0:${this._generateRandomNumber(10, 50)}`, scrolling: this._generateRandomNumber(75, 95), tags: ['Cidade', 'Brasil Urgente'] }
      ],

      pageCategoriesData: [
        { label: 'Política', value: this._generateRandomNumber(15000, 20000) },
        { label: 'Esportes', value: this._generateRandomNumber(10000, 14000) }
      ],

      pageviews: this._generateRandomNumber(70000, 80000),
      uv: this._generateRandomNumber(35000, 45000)
    };

    // Envia os dados para todos os assinantes do Observable
    this.dataSubject.next(newData);
  }

  //Função para gerar números aleatórios
  private _generateRandomNumber(min: number, max: number, decimals: number = 0): number {
    return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
  }
}
