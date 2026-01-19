import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { DataGenerationComponent } from './data-generation.component';
import { DataService } from '../../services/data.service';
import { GenerationResponse } from '../../models/student.model';

describe('DataGenerationComponent', () => {
  let component: DataGenerationComponent;
  let fixture: ComponentFixture<DataGenerationComponent>;
  let dataService: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    const dataServiceSpy = jasmine.createSpyObj('DataService', ['generateData']);

    await TestBed.configureTestingModule({
      imports: [DataGenerationComponent, ReactiveFormsModule, HttpClientTestingModule],
      providers: [
        { provide: DataService, useValue: dataServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DataGenerationComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.generationForm.get('numberOfRecords')?.value).toBe('');
  });

  it('should validate required number of records', () => {
    const control = component.generationForm.get('numberOfRecords');
    control?.setValue('');
    expect(control?.hasError('required')).toBe(true);
  });

  it('should validate minimum number of records', () => {
    const control = component.generationForm.get('numberOfRecords');
    control?.setValue(0);
    expect(control?.hasError('min')).toBe(true);
  });

  it('should call generateData on form submit', () => {
    const mockResponse: GenerationResponse = {
      message: 'Success',
      fileName: 'test.xlsx',
      recordsGenerated: 1000
    };

    dataService.generateData.and.returnValue(of(mockResponse));

    component.generationForm.patchValue({ numberOfRecords: 1000 });
    component.onGenerate();

    expect(dataService.generateData).toHaveBeenCalledWith({ numberOfRecords: 1000 });
  });

  it('should handle successful generation', () => {
    const mockResponse: GenerationResponse = {
      message: 'Generated successfully',
      fileName: 'students_1000.xlsx',
      recordsGenerated: 1000
    };

    dataService.generateData.and.returnValue(of(mockResponse));

    component.generationForm.patchValue({ numberOfRecords: 1000 });
    component.onGenerate();

    expect(component.loading).toBe(false);
    expect(component.successMessage).toBe('Generated successfully');
    expect(component.generationResult).toEqual(mockResponse);
  });

  it('should handle generation error', () => {
    const mockError = { error: { message: 'Generation failed' } };
    dataService.generateData.and.returnValue(throwError(() => mockError));

    component.generationForm.patchValue({ numberOfRecords: 1000 });
    component.onGenerate();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Generation failed');
  });

  it('should not submit if form is invalid', () => {
    component.generationForm.patchValue({ numberOfRecords: '' });
    component.onGenerate();

    expect(dataService.generateData).not.toHaveBeenCalled();
  });
});