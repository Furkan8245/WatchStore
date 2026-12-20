import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWatchFormComponent } from './admin-watch-form.component';

describe('AdminWatchFormComponent', () => {
  let component: AdminWatchFormComponent;
  let fixture: ComponentFixture<AdminWatchFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminWatchFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminWatchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
