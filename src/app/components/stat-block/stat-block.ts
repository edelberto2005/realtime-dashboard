import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumberWithDotsPipe } from '../../pipes/number-with-dots';

@Component({
  selector: 'app-stat-block',
  standalone: true,
  imports: [CommonModule, NumberWithDotsPipe],
  templateUrl: './stat-block.html',
  styleUrl: './stat-block.scss'
})
export class StatBlockComponent {
  @Input() title: string = '';
  //valor numérico exibido, usa pipe no HTML para formatar
  @Input() value: number = 0;
  @Input() subtitle: string = '';
}
