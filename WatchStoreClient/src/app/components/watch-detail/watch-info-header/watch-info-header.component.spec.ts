import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchInfoHeaderComponent } from './watch-info-header.component';

describe('WatchInfoHeaderComponent', () => {
  let component: WatchInfoHeaderComponent;
  let fixture: ComponentFixture<WatchInfoHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchInfoHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchInfoHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
