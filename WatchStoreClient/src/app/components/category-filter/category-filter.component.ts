import { Component, inject } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { FilterService } from '../../services/filter.service';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  templateUrl: './category-filter.component.html',
  styleUrls: ['./category-filter.component.scss']
})
export class CategoryFilterComponent {
  public adminService = inject(AdminService);
  public filterService = inject(FilterService);

  selectCategory(id: number | null) {
    this.filterService.updateFilter('categoryId', id);
  }
}