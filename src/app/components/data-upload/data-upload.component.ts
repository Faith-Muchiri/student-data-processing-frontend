import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { UploadResponse } from '../../models/student.model';

@Component({
  selector: 'app-data-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-upload.component.html',
  styleUrls: ['./data-upload.component.css']
})
export class DataUploadComponent {
  selectedFile: File | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';
  uploadResult: UploadResponse | null = null;

  constructor(private dataService: DataService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      
      // Validate file type
      if (!file.name.endsWith('.csv')) {
        this.errorMessage = 'Please select a valid CSV file (.csv)';
        this.selectedFile = null;
        return;
      }

      this.selectedFile = file;
      this.errorMessage = '';
      this.successMessage = '';
      this.uploadResult = null;
    }
  }

  onUpload(): void {
    if (!this.selectedFile) {
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.uploadResult = null;

    this.dataService.uploadCsvToDatabase(this.selectedFile).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message;
        this.uploadResult = response;
        this.selectedFile = null;
        
        // Reset file input
        const fileInput = document.getElementById('csvFile') as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'An error occurred while uploading the file';
        console.error('Upload error:', error);
      }
    });
  }
}