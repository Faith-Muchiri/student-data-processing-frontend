import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DataService } from './data.service';
import { GenerationRequest, GenerationResponse, StudentReportFilter } from '../models/student.model';

describe('DataService', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DataService]
    });
    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate data', () => {
    const mockRequest: GenerationRequest = { numberOfRecords: 1000 };
    const mockResponse: GenerationResponse = {
      message: 'Success',
      fileName: 'test.xlsx',
      recordsGenerated: 1000
    };

    service.generateData(mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/generate');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should process Excel to CSV', () => {
    const mockFile = new File([''], 'test.xlsx');
    const mockResponse = {
      message: 'Processed',
      fileName: 'test.csv',
      recordsProcessed: 1000
    };

    service.processExcelToCsv(mockFile).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/process');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should upload CSV to database', () => {
    const mockFile = new File([''], 'test.csv');
    const mockResponse = {
      message: 'Uploaded',
      recordsSaved: 1000
    };

    service.uploadCsvToDatabase(mockFile).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/upload');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get students with pagination', () => {
    const filter: StudentReportFilter = {
      page: 0,
      size: 10
    };

    const mockResponse = {
      content: [],
      totalElements: 100,
      totalPages: 10,
      size: 10,
      number: 0
    };

    service.getStudents(filter).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(
      'http://localhost:8080/api/students?page=0&size=10'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should export to Excel', () => {
    const filter: StudentReportFilter = {
      page: 0,
      size: 10
    };

    service.exportToExcel(filter).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8080/api/students/export/excel');
    expect(req.request.method).toBe('GET');
    req.flush(new Blob());
  });
});
