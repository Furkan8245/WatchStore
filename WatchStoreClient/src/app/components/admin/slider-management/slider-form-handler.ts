import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class SliderFormHandler {
  private readonly _form: FormGroup;

  constructor(private readonly _formBuilder: FormBuilder) {
    this._form = this.createForm();
  }

  get form(): FormGroup {
    return this._form;
  }

  get isInvalid(): boolean {
    return this._form.invalid;
  }

  get rawValue() {
    return this._form.value;
  }

  private createForm(): FormGroup {
    return this._formBuilder.group({
      displayOrder: [0, [Validators.required, Validators.min(0)]],
      isActive: [true, [Validators.required]]
    });
  }

  public setFormValues(displayOrder: number, isActive: boolean): void {
    this._form.patchValue({ displayOrder, isActive });
  }

  public reset(): void {
    this._form.reset({ displayOrder: 0, isActive: true });
  }
}