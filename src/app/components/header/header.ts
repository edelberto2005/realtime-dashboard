import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Search, ChevronDown, X, SlidersHorizontal } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  //exporta cada ícone como propriedade para uso no html
  readonly SearchIcon = Search;
  readonly ChevronDownIcon = ChevronDown;
  readonly XIcon = X;
  readonly SlidersHorizontalIcon = SlidersHorizontal;

  //array que mantém os filtros ativos, inicializado com valores padrões
  activeFilters: string[] = ['Visitante', 'Assinante'];

  //remove um filtro do array pelo índice
  removeFilter(indexToRemove: number): void {
    this.activeFilters.splice(indexToRemove, 1);
  }

  //adiciona um novo filtro ao array se o input não estiver vazio
  addFilter(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const newFilterText = inputElement.value.trim();

    if (newFilterText) {
      this.activeFilters.push(newFilterText);
      inputElement.value = ''; //limpa o input após adicionar o filtro
    }
  }
}
