export interface Student {
  studentId: number;
  firstName: string;
  lastName: string;
  dob: string;
  class: string;
  score: number;
}

export interface GenerationRequest {
  numberOfRecords: number;
}

export interface GenerationResponse {
  message: string;
  fileName: string;
  recordsGenerated: number;
}

export interface ProcessingResponse {
  message: string;
  fileName: string;
  recordsProcessed: number;
}

export interface UploadResponse {
  message: string;
  recordsSaved: number;
}

export interface PagedStudentResponse {
  content: Student[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface StudentReportFilter {
  studentId?: number;
  className?: string;
  page: number;
  size: number;
}