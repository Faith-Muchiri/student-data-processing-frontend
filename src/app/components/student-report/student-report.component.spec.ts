import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { StudentReportComponent } from './student-report.component';
import { DataService } from '../../services/data.service';
import { PagedStudentResponse } from '../../models/student.model';

describe('StudentReportComponent', () => {
  let component: StudentReportComponent;
  let fixture: ComponentFixture<StudentReportComponent>;
  let dataService: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    const dataServiceSpy = jasmine.createSpyObj('DataService', [
      'getStudents',
      'exportToExcel',
      'exportToCsv',
      'exportToPdf'
    ]);

    await TestBed.configureTestingModule({
      imports: [StudentReportComponent, FormsModule, HttpClientTestingModule],
      providers: [
        { provide: DataService, useValue: dataServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentReportComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load students on init', () => {
    const mockResponse: PagedStudentResponse = {
      content: [
        {
          studentId: 1,
          firstName: 'John',
          lastName: 'Doe',
          dob: '2000-01-01',
          class: 'Class1',
          score: 70
        }
      ],
      totalElements: 1,
      totalPages: 1,
      size: 10,
      number: 0
    };

    dataService.getStudents.and.returnValue(of(mockResponse));

    fixture.detectChanges(); // triggers ngOnInit

    expect(dataService.getStudents).toHaveBeenCalled();
    expect(component.students.length).toBe(1);
    expect(component.totalElements).toBe(1);
  });

  it('should handle load students error', () => {
    const mockError = { error: { message: 'Load failed' } };
    dataService.getStudents.and.returnValue(throwError(() => mockError));

    fixture.detectChanges();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBeTruthy();
  });

  it('should apply filters', () => {
    const mockResponse: PagedStudentResponse = {
      content: [],
      totalElements: 0,
      totalPages: 0,
      size: 10,
      number: 0
    };

    dataService.getStudents.and.returnValue(of(mockResponse));

    component.studentId = 123;
    component.selectedClass = 'Class1';
    component.applyFilters();

    expect(component.currentPage).toBe(0);
    expect(dataService.getStudents).toHaveBeenCalled();
  });

  it('should clear filters', () => {
    const mockResponse: PagedStudentResponse = {
      content: [],
      totalElements: 0,
      totalPages: 0,
      size: 10,
      number: 0
    };

    dataService.getStudents.and.returnValue(of(mockResponse));

    component.studentId = 123;
    component.selectedClass = 'Class1';
    component.clearFilters();

    expect(component.studentId).toBeUndefined();
    expect(component.selectedClass).toBe('');
    expect(component.currentPage).toBe(0);
  });

  it('should navigate to different page', () => {
    const mockResponse: PagedStudentResponse = {
      content: [],
      totalElements: 0,
      totalPages: 5,
      size: 10,
      number: 2
    };

    dataService.getStudents.and.returnValue(of(mockResponse));

    component.goToPage(2);

    expect(component.currentPage).toBe(2);
    expect(dataService.getStudents).toHaveBeenCalled();
  });

  it('should export to Excel', () => {
    const mockBlob = new Blob(['test'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    dataService.exportToExcel.and.returnValue(of(mockBlob));

    spyOn<any>(component, 'downloadFile');

    component.exportToExcel();

    expect(dataService.exportToExcel).toHaveBeenCalled();
    expect(component['downloadFile']).toHaveBeenCalledWith(mockBlob, 'student-report.xlsx');
  });

  it('should export to CSV', () => {
    const mockBlob = new Blob(['test'], { type: 'text/csv' });
    dataService.exportToCsv.and.returnValue(of(mockBlob));

    spyOn<any>(component, 'downloadFile');

    component.exportToCsv();

    expect(dataService.exportToCsv).toHaveBeenCalled();
    expect(component['downloadFile']).toHaveBeenCalledWith(mockBlob, 'student-report.csv');
  });

  it('should export to PDF', () => {
    const mockBlob = new Blob(['test'], { type: 'application/pdf' });
    dataService.exportToPdf.and.returnValue(of(mockBlob));

    spyOn<any>(component, 'downloadFile');

    component.exportToPdf();

    expect(dataService.exportToPdf).toHaveBeenCalled();
    expect(component['downloadFile']).toHaveBeenCalledWith(mockBlob, 'student-report.pdf');
  });
});