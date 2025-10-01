import { Component } from '@angular/core';
import { OnlineVisitorsCard } from '../../app/components/online-visitors-card/online-visitors-card';
import { InfoCardComponent } from '../../app/components/info-card/info-card'; 


@Component({
  selector: 'app-dashboard',
  imports: [
    OnlineVisitorsCard,
    InfoCardComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

}
