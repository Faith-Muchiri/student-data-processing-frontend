import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { DataUploadComponent } from './data-upload.component';
import { DataService } from '../../services/data.service';
import { UploadResponse } from '../../models/student.model';

describe('DataUploadComponent', () => {
  let component: DataUploadComponent;
  let fixture: ComponentFixture<DataUploadComponent>;
  let dataService: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    const dataServiceSpy = jasmine.createSpyObj('DataService', ['uploadCsvToDatabase']);

    await TestBed.configureTestingModule({
      imports: [DataUploadComponent, HttpClientTestingModule],
      providers: [
        { provide: DataService, useValue: dataServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DataUploadComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle file selection', () => {
    const file = new File([''], 'test.csv', { type: 'text/csv' });
    const event = {
      target: {
        files: [file]
      }
    } as any;

    component.onFileSelected(event);

    expect(component.selectedFile).toBe(file);
  });

  it('should reject non-CSV files', () => {
    const file = new File([''], 'test.txt', { type: 'text/plain' });
    const event = {
      target: {
        files: [file]
      }
    } as any;

    component.onFileSelected(event);

    expect(component.selectedFile).toBeNull();
    expect(component.errorMessage).toContain('valid CSV file');
  });

  it('should upload CSV file successfully', () => {
    const mockResponse: UploadResponse = {
      message: 'Uploaded successfully',
      recordsSaved: 1000
    };

    dataService.uploadCsvToDatabase.and.returnValue(of(mockResponse));

    const file = new File([''], 'test.csv');
    component.selectedFile = file;
    component.onUpload();

    expect(dataService.uploadCsvToDatabase).toHaveBeenCalledWith(file);
    expect(component.loading).toBe(false);
    expect(component.successMessage).toBe('Uploaded successfully');
    expect(component.uploadResult).toEqual(mockResponse);
  });

  it('should handle upload error', () => {
    const mockError = { error: { message: 'Upload failed' } };
    dataService.uploadCsvToDatabase.and.returnValue(throwError(() => mockError));

    const file = new File([''], 'test.csv');
    component.selectedFile = file;
    component.onUpload();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Upload failed');
  });

  it('should not upload if no file selected', () => {
    component.selectedFile = null;
    component.onUpload();

    expect(dataService.uploadCsvToDatabase).not.toHaveBeenCalled();
  });
});