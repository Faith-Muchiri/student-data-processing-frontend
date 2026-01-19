import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { DataProcessingComponent } from './data-processing.component';
import { DataService } from '../../services/data.service';
import { ProcessingResponse } from '../../models/student.model';

describe('DataProcessingComponent', () => {
  let component: DataProcessingComponent;
  let fixture: ComponentFixture<DataProcessingComponent>;
  let dataService: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    const dataServiceSpy = jasmine.createSpyObj('DataService', ['processExcelToCsv']);

    await TestBed.configureTestingModule({
      imports: [DataProcessingComponent, HttpClientTestingModule],
      providers: [
        { provide: DataService, useValue: dataServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DataProcessingComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle file selection', () => {
    const file = new File([''], 'test.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const event = {
      target: {
        files: [file]
      }
    } as any;

    component.onFileSelected(event);

    expect(component.selectedFile).toBe(file);
  });

  it('should reject invalid file types', () => {
    const file = new File([''], 'test.txt', { type: 'text/plain' });
    const event = {
      target: {
        files: [file]
      }
    } as any;

    component.onFileSelected(event);

    expect(component.selectedFile).toBeNull();
    expect(component.errorMessage).toContain('valid Excel file');
  });

  it('should process Excel file successfully', () => {
    const mockResponse: ProcessingResponse = {
      message: 'Processed successfully',
      fileName: 'test.csv',
      recordsProcessed: 1000
    };

    dataService.processExcelToCsv.and.returnValue(of(mockResponse));

    const file = new File([''], 'test.xlsx');
    component.selectedFile = file;
    component.onProcess();

    expect(dataService.processExcelToCsv).toHaveBeenCalledWith(file);
    expect(component.loading).toBe(false);
    expect(component.successMessage).toBe('Processed successfully');
    expect(component.processingResult).toEqual(mockResponse);
  });

  it('should handle processing error', () => {
    const mockError = { error: { message: 'Processing failed' } };
    dataService.processExcelToCsv.and.returnValue(throwError(() => mockError));

    const file = new File([''], 'test.xlsx');
    component.selectedFile = file;
    component.onProcess();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Processing failed');
  });

  it('should not process if no file selected', () => {
    component.selectedFile = null;
    component.onProcess();

    expect(dataService.processExcelToCsv).not.toHaveBeenCalled();
  });
});