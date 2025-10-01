import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineVisitorsCard } from './online-visitors-card';

describe('OnlineVisitorsCard', () => {
  let component: OnlineVisitorsCard;
  let fixture: ComponentFixture<OnlineVisitorsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnlineVisitorsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineVisitorsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
