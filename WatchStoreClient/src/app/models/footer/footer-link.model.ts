export interface IFooterLink {
  readonly label: string;
  readonly route: string;
  readonly queryParams?: Record<string, string | number>;
}