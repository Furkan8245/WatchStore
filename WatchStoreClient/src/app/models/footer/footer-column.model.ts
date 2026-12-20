import { IFooterLink } from "./footer-link.model";

export interface IFooterColumn {
  readonly title: string;
  readonly links: readonly IFooterLink[];
}