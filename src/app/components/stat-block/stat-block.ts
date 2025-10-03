import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
// 1. Importamos nosso novo pipe
import { NumberWithDotsPipe } from '../../pipes/number-with-dots';

@Component({
  selector: 'app-stat-block',
  standalone: true,
  // 2. Adicionamos o pipe aos imports para que o HTML possa usá-lo
  imports: [CommonModule, NumberWithDotsPipe],
  templateUrl: './stat-block.html',
  styleUrl: './stat-block.scss'
})
export class StatBlockComponent {
  @Input() title: string = '';
  // 3. O valor agora é um número, não mais uma string
  @Input() value: number = 0;
  @Input() subtitle: string = '';
}
