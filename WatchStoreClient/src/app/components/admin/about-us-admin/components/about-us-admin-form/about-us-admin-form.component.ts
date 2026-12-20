import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AboutUs } from '../../../../../models/about-us.model';
import { UI_MESSAGES } from '../../../../../shared/constants/ui-messages.constant';

@Component({
  selector: 'app-about-us-admin-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './about-us-admin-form.component.html'
})
export class AboutUsAdminFormComponent implements OnChanges {
  @Input() editItem: AboutUs | null = null;
  @Input() isFormLoading: boolean = false;
  @Output() save = new EventEmitter<{ formValue: any; file: File | null }>();

  public aboutForm!: FormGroup;
  private selectedFile: File | null = null;
  public readonly messages = UI_MESSAGES;

  constructor(private fb: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editItem'] && this.editItem) {
      this.aboutForm.patchValue(this.editItem);
    }
  }

  private initForm(): void {
    this.aboutForm = this.fb.group({
      id: [0],
      title: ['', Validators.required],
      content: ['', Validators.required],
      displayOrder: [0, Validators.required],
      mediaType: ['image'],
      layoutType: ['left'],
      mediaUrl: ['']
    });
  }

  public onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  public onSave(): void {
    if (this.aboutForm.valid) {
      this.save.emit({
        formValue: this.aboutForm.value,
        file: this.selectedFile
      });
    }
  }

  public clearForm(): void {
    this.aboutForm.reset({ id: 0, displayOrder: 0, mediaType: 'image', layoutType: 'left' });
    this.selectedFile = null;
  }
}