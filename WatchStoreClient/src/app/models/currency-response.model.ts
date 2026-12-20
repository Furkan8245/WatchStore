import { ICurrency } from "./currency.model";
export interface ICurrencyResponse {
  data: ICurrency[];
  success: boolean;
  message: string;
}