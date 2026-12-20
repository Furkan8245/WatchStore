import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostListener, Output, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IBrand } from '../../../models/brand.model';

@Component({
  selector: 'app-brand-selector-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-selector-dropdown.component.html',
  styleUrl: './brand-selector-dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandSelectorDropdownComponent {
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  public readonly brands = input<IBrand[]>([]);
  public readonly selectedBrandId = input<number | null>(null);
  public readonly invalid = input<boolean>(false);

  @Output() public readonly brandSelected = new EventEmitter<IBrand>();
  @Output() public readonly addNewBrandClicked = new EventEmitter<void>();

  public readonly isOpen = signal<boolean>(false);

  @HostListener('document:click', ['$event'])
  public onDocumentClick(event: MouseEvent): void {
    if (!this.hostRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }

  public toggleDropdown(): void {
    this.isOpen.update((open) => !open);
  }

  public selectedBrandName(): string | null {
    const id = this.selectedBrandId();
    if (!id) return null;
    return this.brands().find((b) => b.id === id)?.name ?? null;
  }

  public selectBrand(brand: IBrand): void {
    this.brandSelected.emit(brand);
    this.isOpen.set(false);
  }

  public triggerAddNewBrand(): void {
    this.isOpen.set(false);
    this.addNewBrandClicked.emit();
  }
}