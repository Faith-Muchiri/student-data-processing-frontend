import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Student, StudentReportFilter } from '../../models/student.model';

@Component({
  selector: 'app-student-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-report.component.html',
  styleUrls: ['./student-report.component.css']
})
export class StudentReportComponent implements OnInit {
  students: Student[] = [];
  loading = false;
  exporting = false;
  errorMessage = '';
  
  // Filter properties
  studentId: number | undefined;
  selectedClass = '';
  
  // Pagination properties
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  
  // Expose Math to template
  Math = Math;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    const filter: StudentReportFilter = {
      page: this.currentPage,
      size: this.pageSize
    };

    if (this.studentId) {
      filter.studentId = this.studentId;
    }

    if (this.selectedClass) {
      filter.className = this.selectedClass;
    }

    this.dataService.getStudents(filter).subscribe({
      next: (response) => {
        this.students = response.content;
        this.totalElements = response.totalElements;
        this.totalPages = response.totalPages;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Failed to load student data';
        console.error('Load students error:', error);
      }
    });
  }

  applyFilters(): void {
    this.currentPage = 0;
    this.loadStudents();
  }

  clearFilters(): void {
    this.studentId = undefined;
    this.selectedClass = '';
    this.currentPage = 0;
    this.loadStudents();
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadStudents();
  }

  exportToExcel(): void {
    this.exporting = true;
    
    const filter: StudentReportFilter = {
      page: 0,
      size: this.totalElements
    };

    if (this.studentId) {
      filter.studentId = this.studentId;
    }

    if (this.selectedClass) {
      filter.className = this.selectedClass;
    }

    this.dataService.exportToExcel(filter).subscribe({
      next: (blob) => {
        this.downloadFile(blob, 'student-report.xlsx');
        this.exporting = false;
      },
      error: (error) => {
        this.exporting = false;
        this.errorMessage = 'Failed to export Excel file';
        console.error('Export Excel error:', error);
      }
    });
  }

  exportToCsv(): void {
    this.exporting = true;
    
    const filter: StudentReportFilter = {
      page: 0,
      size: this.totalElements
    };

    if (this.studentId) {
      filter.studentId = this.studentId;
    }

    if (this.selectedClass) {
      filter.className = this.selectedClass;
    }

    this.dataService.exportToCsv(filter).subscribe({
      next: (blob) => {
        this.downloadFile(blob, 'student-report.csv');
        this.exporting = false;
      },
      error: (error) => {
        this.exporting = false;
        this.errorMessage = 'Failed to export CSV file';
        console.error('Export CSV error:', error);
      }
    });
  }

  exportToPdf(): void {
    this.exporting = true;
    
    const filter: StudentReportFilter = {
      page: 0,
      size: this.totalElements
    };

    if (this.studentId) {
      filter.studentId = this.studentId;
    }

    if (this.selectedClass) {
      filter.className = this.selectedClass;
    }

    this.dataService.exportToPdf(filter).subscribe({
      next: (blob) => {
        this.downloadFile(blob, 'student-report.pdf');
        this.exporting = false;
      },
      error: (error) => {
        this.exporting = false;
        this.errorMessage = 'Failed to export PDF file';
        console.error('Export PDF error:', error);
      }
    });
  }

  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}