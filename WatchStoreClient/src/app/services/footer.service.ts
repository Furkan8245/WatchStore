import { Injectable } from '@angular/core';
import { IFooterColumn } from '../models/footer/footer-column.model';
import { IFooterBrandInfo } from '../models/footer/footer-brand.model';
import { ISocialLink } from '../models/footer/footer-social.model';
import { ILegalLink } from '../models/footer/legal-link.model';


@Injectable({
  providedIn: 'root'
})
export class FooterService {
  private readonly brandInfo: IFooterBrandInfo = {
    name: 'ENES SAAT',
    estText: 'Zamanın İmzası',
    description: 'Dünyanın seçkin saat markalarını, kaliteyi ve saatçilik tutkusunu bir araya getiren Enes Saat, uzmanlığı ve güvenilir hizmet anlayışıyla saat tutkunlarına ayrıcalıklı bir alışveriş deneyimi sunar.',
    followUsText: 'Bizi Takip Edin',
    copyright: '© 2026 Enes Saat. Tüm hakları saklıdır.'
  };

  private readonly columns: readonly IFooterColumn[] = [
    {
      title: 'KURUMSAL',
      links: [
        { label: 'Hakkımızda', route: '/about' },
        { label: 'Mağazalarımız', route: '/stores' },
        { label: 'İletişim', route: '/contact' },
        { label: 'Kariyer', route: '/career' },
        { label: 'Kurumsal Satış', route: '/corporate-sales' },
        { label: 'Blog', route: '/blog' }
      ]
    },
    {
      title: 'KATEGORİLER',
      links: [
        { label: 'Erkek Saatleri', route: '/watches' },
        { label: 'Kadın Saatleri', route: '/watches' },
        { label: 'Mekanizma', route: '/watches' },
        { label: 'Markalar', route: '/watches' },
        { label: 'Takılar', route: '/categories' },
        { label: 'Aksesuarlar', route: '/categories' }
      ]
    },
    {
      title: 'MARKALAR',
      links: [
        { label: 'Longines', route: '/watches' },
        { label: 'Rado', route: '/watches' },
        { label: 'Tissot', route: '/watches' },
        { label: 'Hamilton', route: '/watches' },
        { label: 'Citizen', route: '/watches' },
        { label: 'Casio', route: '/watches' }
      ]
    },
    {
      title: 'MÜŞTERİ İLİŞKİLERİ',
      links: [
        { label: 'Sıkça Sorulan Sorular', route: '/faq' },
        { label: 'Kargo & Teslimat', route: '/shipping' },
        { label: 'İade & Değişim', route: '/returns' },
        { label: 'Garanti & Servis Koşulları', route: '/warranty' },
        { label: 'Teknik Servis', route: '/technical-service' }
      ]
    }
  ];

  private readonly socialLinks: readonly ISocialLink[] = [
    { platform: 'Instagram', url: 'https://www.instagram.com/enes.saat.ankara/', iconKey: 'instagram' },
    { platform: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100065198905809', iconKey: 'facebook' }
  ];

  private readonly legalLinks: readonly ILegalLink[] = [
    { label: 'Üyelik Sözleşmesi', route: '/legal/membership' },
    { label: 'Mesafeli Satış Sözleşmesi', route: '/legal/distance-sales' },
    { label: 'Gizlilik Politikası', route: '/legal/privacy' },
    { label: 'KVKK Aydınlatma Metni', route: '/legal/kvkk' },
    { label: 'Çerez Politikası', route: '/legal/cookies' }
  ];

  public getBrandInfo(): IFooterBrandInfo {
    return this.brandInfo;
  }

  public getColumns(): readonly IFooterColumn[] {
    return this.columns;
  }

  public getSocialLinks(): readonly ISocialLink[] {
    return this.socialLinks;
  }

  public getLegalLinks(): readonly ILegalLink[] {
    return this.legalLinks;
  }
}