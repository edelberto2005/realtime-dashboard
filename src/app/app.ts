// src/app/app.ts

import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { DashboardComponent } from '../pages/dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    // E CORREÇÃO AQUI TAMBÉM 👇
    DashboardComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'realtime-dashboard';
}