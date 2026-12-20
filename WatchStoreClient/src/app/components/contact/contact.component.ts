import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ContactService } from '../../services/contact.service';
import { IContactInfo } from '../../models/contact-info.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html'
})
export class ContactComponent implements OnInit {
  private readonly contactService = inject(ContactService);
  private readonly sanitizer = inject(DomSanitizer);

  public contactInfo = signal<IContactInfo | null>(null);

  public safeMapUrl = computed<SafeResourceUrl | null>(() => {
    const info = this.contactInfo();
    return info ? this.sanitizer.bypassSecurityTrustResourceUrl(info.googleMapUrl) : null;
  });

  ngOnInit(): void {
    this.contactService.getContactInfo().subscribe({
      next: (data) => this.contactInfo.set(data),
      error: (err) => console.error('İletişim verisi yüklenemedi:', err)
    });
  }
}