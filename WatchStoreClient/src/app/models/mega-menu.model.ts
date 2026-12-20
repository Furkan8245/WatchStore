export interface IMegaMenuItem {
  title: string;
  imageUrl: string;
  routerLink: string;
  queryParams?: Record<string, string | number>;
}