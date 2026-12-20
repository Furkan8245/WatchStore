import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PATHS } from '../../shared/constants/paths.constant';

interface IAdminNavItem {
  readonly label: string;
  readonly route: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminComponent {
  private readonly baseRoute = `/${PATHS.adminRoot}/${PATHS.admin}`;

  public readonly navItems: readonly IAdminNavItem[] = [
    { label: 'Saat Yönetimi', route: `${this.baseRoute}/${PATHS.watches}` },
    { label: 'Marka Yönetimi', route: `${this.baseRoute}/brands` },
    { label: 'Slider Yönetimi', route: `${this.baseRoute}/${PATHS.sliders}` },
    { label: 'Hakkımızda Yönetimi', route: `${this.baseRoute}/${PATHS.aboutUsAdmin}` },
    { label: 'İletişim Yönetimi', route: `${this.baseRoute}/contact-management` },
    { label: 'Bilgi Sayfaları', route: `${this.baseRoute}/information-pages` }
  ];
}