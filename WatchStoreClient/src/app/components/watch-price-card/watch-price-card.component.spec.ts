import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchPriceCardComponent } from './watch-price-card.component';

describe('WatchPriceCardComponent', () => {
  let component: WatchPriceCardComponent;
  let fixture: ComponentFixture<WatchPriceCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchPriceCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchPriceCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
