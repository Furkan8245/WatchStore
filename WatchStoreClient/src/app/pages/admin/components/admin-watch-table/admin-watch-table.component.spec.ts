import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWatchTableComponent } from './admin-watch-table.component';

describe('AdminWatchTableComponent', () => {
  let component: AdminWatchTableComponent;
  let fixture: ComponentFixture<AdminWatchTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminWatchTableComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminWatchTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
