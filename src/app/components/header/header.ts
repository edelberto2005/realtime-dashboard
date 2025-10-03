import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para usar *ngFor

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule], // Adicionamos o CommonModule aqui
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  // Nosso array que guarda os filtros ativos
  activeFilters: string[] = ['Visitante', 'Assinante'];

  // Função para remover um filtro pelo seu índice no array
  removeFilter(indexToRemove: number): void {
    this.activeFilters.splice(indexToRemove, 1);
  }

  // A CORREÇÃO ESTÁ AQUI: Mudamos o tipo de 'KeyboardEvent' para 'Event'
  // Isso resolve o conflito de tipos com o template HTML.
  addFilter(event: Event): void {
    // O resto da função continua igual e seguro, pois 'target' existe em 'Event'
    const inputElement = event.target as HTMLInputElement;
    const newFilterText = inputElement.value.trim();

    // Adiciona o filtro apenas se o texto não estiver vazio
    if (newFilterText) {
      this.activeFilters.push(newFilterText);
      inputElement.value = ''; // Limpa o campo de texto após adicionar
    }
  }
}

