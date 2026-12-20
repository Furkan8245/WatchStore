import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { AboutUsAdminTableComponent } from './components/about-us-admin-table/about-us-admin-table.component';
import { AboutUsAdminFormComponent } from './components/about-us-admin-form/about-us-admin-form.component';
import { AboutUsAdminFacade } from './services/about-us-admin.facade';
import { AboutUs } from '../../../models/about-us.model';

@Component({
  selector: 'app-about-us-admin',
  standalone: true,
  imports: [AboutUsAdminTableComponent, AboutUsAdminFormComponent],
  providers: [AboutUsAdminFacade],
  templateUrl: './about-us-admin.component.html',
  styleUrl: './about-us-admin.component.scss'
})
export class AboutUsAdminComponent implements OnInit {
  public readonly facade = inject(AboutUsAdminFacade);

  @ViewChild(AboutUsAdminFormComponent) private formComponent!: AboutUsAdminFormComponent;

  public ngOnInit(): void {
    this.facade.loadAboutData();
  }

  public onSave(eventData: { formValue: any; file: File | null }): void {
    this.facade.save(eventData.formValue, eventData.file, () => {
      this.formComponent.clearForm();
    });
  }

  public onEdit(item: AboutUs): void {
    this.facade.edit(item);
  }

  public onDelete(id: number): void {
    if (confirm('Bu içeriği silmek istediğinize emin misiniz?')) {
      this.facade.delete(id, () => {
        this.formComponent.clearForm();
      });
    }
  }
}