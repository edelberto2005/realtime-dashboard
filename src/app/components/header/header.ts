import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Importamos o Módulo e os ícones que vamos usar
import { LucideAngularModule, Search, ChevronDown, X, SlidersHorizontal } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule // 2. Adicionamos o Módulo principal aos imports
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  // 3. Expomos cada ícone como uma propriedade para ser usada no HTML
  readonly SearchIcon = Search;
  readonly ChevronDownIcon = ChevronDown;
  readonly XIcon = X;
  readonly SlidersHorizontalIcon = SlidersHorizontal;

  activeFilters: string[] = ['Visitante', 'Assinante'];

  removeFilter(indexToRemove: number): void {
    this.activeFilters.splice(indexToRemove, 1);
  }

  addFilter(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const newFilterText = inputElement.value.trim();

    if (newFilterText) {
      this.activeFilters.push(newFilterText);
      inputElement.value = '';
    }
  }
}

