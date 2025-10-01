import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from '../components/header/header';
import { Dashboard } from '../pages/dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Dashboard
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'realtime-dashboard';
}