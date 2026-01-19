import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  GenerationRequest,
  GenerationResponse,
  ProcessingResponse,
  UploadResponse,
  PagedStudentResponse,
  StudentReportFilter
} from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Data Generation
  generateData(request: GenerationRequest): Observable<GenerationResponse> {
    return this.http.post<GenerationResponse>(`${this.apiUrl}/generate`, request);
  }

  // Data Processing (Excel to CSV)
  processExcelToCsv(file: File): Observable<ProcessingResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ProcessingResponse>(`${this.apiUrl}/process`, formData);
  }

  // Data Upload (CSV to Database)
  uploadCsvToDatabase(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<UploadResponse>(`${this.apiUrl}/upload`, formData);
  }

  // Get Students with Pagination and Filters
  getStudents(filter: StudentReportFilter): Observable<PagedStudentResponse> {
    let params = new HttpParams()
      .set('page', filter.page.toString())
      .set('size', filter.size.toString());

    if (filter.studentId) {
      params = params.set('studentId', filter.studentId.toString());
    }

    if (filter.className) {
      params = params.set('class', filter.className);
    }

    return this.http.get<PagedStudentResponse>(`${this.apiUrl}/students`, { params });
  }

  // Export to Excel
  exportToExcel(filter: StudentReportFilter): Observable<Blob> {
    let params = new HttpParams();

    if (filter.studentId) {
      params = params.set('studentId', filter.studentId.toString());
    }

    if (filter.className) {
      params = params.set('class', filter.className);
    }

    return this.http.get(`${this.apiUrl}/students/export/excel`, {
      params,
      responseType: 'blob'
    });
  }

  // Export to CSV
  exportToCsv(filter: StudentReportFilter): Observable<Blob> {
    let params = new HttpParams();

    if (filter.studentId) {
      params = params.set('studentId', filter.studentId.toString());
    }

    if (filter.className) {
      params = params.set('class', filter.className);
    }

    return this.http.get(`${this.apiUrl}/students/export/csv`, {
      params,
      responseType: 'blob'
    });
  }

  // Export to PDF
  exportToPdf(filter: StudentReportFilter): Observable<Blob> {
    let params = new HttpParams();

    if (filter.studentId) {
      params = params.set('studentId', filter.studentId.toString());
    }

    if (filter.className) {
      params = params.set('class', filter.className);
    }

    return this.http.get(`${this.apiUrl}/students/export/pdf`, {
      params,
      responseType: 'blob'
    });
  }
}