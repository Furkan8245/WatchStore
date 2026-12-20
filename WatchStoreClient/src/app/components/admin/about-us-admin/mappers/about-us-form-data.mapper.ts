import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AboutUsFormDataMapper {
  public toFormData(formValues: any, file: File | null): FormData {
    const formData = new FormData();
    
    formData.append('id', formValues.id.toString());
    formData.append('title', formValues.title);
    formData.append('content', formValues.content);
    formData.append('mediaType', formValues.mediaType);
    formData.append('layoutType', formValues.layoutType);
    formData.append('displayOrder', formValues.displayOrder.toString());

    if (formValues.mediaUrl) {
      formData.append('mediaUrl', formValues.mediaUrl);
    }
    
    if (file) {
      formData.append('file', file, file.name);
    }

    return formData;
  }
}