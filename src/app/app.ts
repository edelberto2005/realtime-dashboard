import { Component } from '@angular/core';
import { DashboardComponent } from '../pages/dashboard/dashboard';
// A CORREÇÃO ESTÁ AQUI 👇
import { HeaderComponent } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    // E AQUI TAMBÉM 👇
    HeaderComponent,
    DashboardComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'realtime-dashboard';
}
