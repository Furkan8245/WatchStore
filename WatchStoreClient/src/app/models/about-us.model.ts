import { LayoutType } from "../types/about-us.layout-types";
import { MediaType } from "../types/about-us.media-types";

export interface AboutUs {
  id?: number;
  title: string;
  content: string;
  mediaUrl?: string;
  mediaType: MediaType;
  layoutType: LayoutType;
  displayOrder: number;
}