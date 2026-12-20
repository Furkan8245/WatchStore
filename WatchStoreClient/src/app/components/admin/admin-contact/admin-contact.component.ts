import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../services/contact.service';
import { IUpdateContactInfoDto } from '../../../models/update-contact-info.dto';

@Component({
  selector: 'app-admin-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-contact.component.html'
})
export class AdminContactComponent implements OnInit {
  private readonly contactService = inject(ContactService);

  public formData = signal<IUpdateContactInfoDto>({
    id: 0,
    address: '',
    phoneNumber: '',
    email: '',
    workingHours: '',
    googleMapUrl: ''
  });

  public isSaving = signal<boolean>(false);
  public message = signal<{ text: string; success: boolean } | null>(null);

  ngOnInit(): void {
    this.loadContactData();
  }

  private loadContactData(): void {
    this.contactService.getContactInfo().subscribe({
      next: (data) => {
        this.formData.set({
          id: data.id,
          address: data.address,
          phoneNumber: data.phoneNumber,
          email: data.email,
          workingHours: data.workingHours,
          googleMapUrl: data.googleMapUrl
        });
      }
    });
  }

  public onSave(): void {
    this.isSaving.set(true);
    this.message.set(null);

    this.contactService.updateContactInfo(this.formData()).subscribe({
      next: (res) => {
        this.isSaving.set(false);
        if (res.success) {
          this.message.set({ text: 'İletişim bilgileri başarıyla güncellendi.', success: true });
        } else {
          this.message.set({ text: res.message ?? 'Güncelleme işlemi başarısız oldu.', success: false });
        }
      },
      error: (err) => {
        this.isSaving.set(false);
        this.message.set({ text: 'Sistemsel bir hata oluştu güncelleme başarısız.', success: false });
      }
    });
  }
}