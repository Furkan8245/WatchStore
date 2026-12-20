import { IContactInfo } from './contact-info.model';

export interface IContactResponse {
  data: IContactInfo;
  success: boolean;
  message: string;
}