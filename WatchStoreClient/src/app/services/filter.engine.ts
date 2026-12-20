import { IWatch } from '../models/watch.model';
import { IWatchFilter } from '../models/watch-filter.model';

export class FilterEngine {
  static apply(watches: IWatch[], filter: IWatchFilter): IWatch[] {
    return watches.filter(w => {
      const search = (filter.search ?? '').toLowerCase();
      
      const matchSearch = w.model.toLowerCase().includes(search) || 
                          (w.brand ?? '').toLowerCase().includes(search);
      
      const matchCategory = !filter.categoryId || w.categoryId === filter.categoryId;
      
      const matchPrice = (!filter.minPrice || w.price >= filter.minPrice) &&
                         (!filter.maxPrice || w.price <= filter.maxPrice);
      
      return matchSearch && matchCategory && matchPrice;
    });
  }
}