import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FooterService } from '../../../services/footer.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  private readonly footerService = inject(FooterService);

  public readonly brandInfo = this.footerService.getBrandInfo();
  public readonly columns = this.footerService.getColumns();
  public readonly socialLinks = this.footerService.getSocialLinks();
  public readonly legalLinks = this.footerService.getLegalLinks();

  public scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}