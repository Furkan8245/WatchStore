import { IMegaMenuItem } from '../../models/mega-menu.model';

export const MEGA_MENU_ITEMS: ReadonlyArray<IMegaMenuItem> = [
  {
    title: 'ERKEK SAATLERİ',
    imageUrl: 'assets/images/mega-menu/erkek-saatleri.png',
    routerLink: '/watches',
    queryParams: { gender: 'erkek' }
  },
  {
    title: 'KADIN SAATLERİ',
    imageUrl: 'assets/images/mega-menu/kadin-saatleri.png',
    routerLink: '/watches',
    queryParams: { gender: 'kadin' }
  },
  {
    title: 'DİĞER ÜRÜNLER',
    imageUrl: 'assets/images/mega-menu/digerurunler.png',
    routerLink: '/watches',
    queryParams: { category: 'diger' }
  }
];