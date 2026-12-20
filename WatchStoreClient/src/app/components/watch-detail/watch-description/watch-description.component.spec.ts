import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchDescriptionComponent } from './watch-description.component';

describe('WatchDescriptionComponent', () => {
  let component: WatchDescriptionComponent;
  let fixture: ComponentFixture<WatchDescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchDescriptionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchDescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
