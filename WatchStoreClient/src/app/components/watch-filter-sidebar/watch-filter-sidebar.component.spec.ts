import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchFilterSidebarComponent } from './watch-filter-sidebar.component';

describe('WatchFilterSidebarComponent', () => {
  let component: WatchFilterSidebarComponent;
  let fixture: ComponentFixture<WatchFilterSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchFilterSidebarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchFilterSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
