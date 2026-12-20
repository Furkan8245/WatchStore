import { IWatchCreateDto } from '../../../../models/dtos/watch-create.dto';
import { IWatchUpdateDto } from '../../../../models/dtos/watch-update.dto';

export interface IWatchFormSaveEvent {
  formValue: IWatchCreateDto | IWatchUpdateDto;
  rawFile: File | null;
}

export interface IStockChangeEvent {
  id: number;
  currentStock: number;
  change: number;
}