import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ProcessingResponse } from '../../models/student.model';

@Component({
  selector: 'app-data-processing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-processing.component.html',
  styleUrls: ['./data-processing.component.css']
})
export class DataProcessingComponent {
  selectedFile: File | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';
  processingResult: ProcessingResponse | null = null;

  constructor(private dataService: DataService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      
      // Validate file type
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        this.errorMessage = 'Please select a valid Excel file (.xlsx or .xls)';
        this.selectedFile = null;
        return;
      }

      this.selectedFile = file;
      this.errorMessage = '';
      this.successMessage = '';
      this.processingResult = null;
    }
  }

  onProcess(): void {
    if (!this.selectedFile) {
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.processingResult = null;

    this.dataService.processExcelToCsv(this.selectedFile).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message;
        this.processingResult = response;
        this.selectedFile = null;
        
        // Reset file input
        const fileInput = document.getElementById('excelFile') as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'An error occurred while processing the file';
        console.error('Processing error:', error);
      }
    });
  }
}