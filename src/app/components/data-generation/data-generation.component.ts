import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { GenerationResponse } from '../../models/student.model';

@Component({
  selector: 'app-data-generation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './data-generation.component.html',
  styleUrls: ['./data-generation.component.css']
})
export class DataGenerationComponent implements OnInit {
  generationForm!: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';
  generationResult: GenerationResponse | null = null;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.generationForm = this.fb.group({
      numberOfRecords: ['', [Validators.required, Validators.min(1)]]
    });
  }

  get numberOfRecords() {
    return this.generationForm.get('numberOfRecords');
  }

  onGenerate(): void {
    if (this.generationForm.invalid) {
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.generationResult = null;

    const request = {
      numberOfRecords: this.generationForm.value.numberOfRecords
    };

    this.dataService.generateData(request).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message;
        this.generationResult = response;
        this.generationForm.reset();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'An error occurred while generating data';
        console.error('Generation error:', error);
      }
    });
  }
}