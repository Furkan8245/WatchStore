import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchImageViewerComponent } from './watch-image-viewer.component';

describe('WatchImageViewerComponent', () => {
  let component: WatchImageViewerComponent;
  let fixture: ComponentFixture<WatchImageViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchImageViewerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WatchImageViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
