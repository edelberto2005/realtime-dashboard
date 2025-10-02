// src/app/components/stat-block/stat-block.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-block',
  standalone: true,
  imports: [],
  templateUrl: './stat-block.html',
  styleUrl: './stat-block.scss'
})
export class StatBlockComponent {
  // Nossas novas 'entradas' de dados
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() subtitle: string = '';
}