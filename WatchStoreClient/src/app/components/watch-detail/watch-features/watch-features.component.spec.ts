import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchFeaturesComponent } from './watch-features.component';

describe('WatchFeaturesComponent', () => {
  let component: WatchFeaturesComponent;
  let fixture: ComponentFixture<WatchFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchFeaturesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
