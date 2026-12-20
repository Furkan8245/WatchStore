import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IMegaMenuItem } from '../../models/mega-menu.model';
import { MEGA_MENU_ITEMS } from '../../core/data/mega-menu.data';
import { ImageUrlPipe } from '../../shared/pipes/image-url.pipe';
import { ImageFallbackDirective } from '../../directives/image-fallback.directive';

@Component({
  selector: 'app-nav-mega-menu',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    ImageUrlPipe, 
    ImageFallbackDirective
  ],
  templateUrl: './nav-mega-menu.component.html',
  styleUrl: './nav-mega-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavMegaMenuComponent {
  public readonly items = input<readonly IMegaMenuItem[]>(MEGA_MENU_ITEMS);
}