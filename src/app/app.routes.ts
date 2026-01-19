import { Routes } from '@angular/router';
import { DataGenerationComponent } from './components/data-generation/data-generation.component';
import { DataProcessingComponent } from './components/data-processing/data-processing.component';
import { DataUploadComponent } from './components/data-upload/data-upload.component';
import { StudentReportComponent } from './components/student-report/student-report.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/generate',
    pathMatch: 'full'
  },
  {
    path: 'generate',
    component: DataGenerationComponent,
    title: 'Data Generation'
  },
  {
    path: 'process',
    component: DataProcessingComponent,
    title: 'Data Processing'
  },
  {
    path: 'upload',
    component: DataUploadComponent,
    title: 'Data Upload'
  },
  {
    path: 'report',
    component: StudentReportComponent,
    title: 'Student Report'
  },
  {
    path: '**',
    redirectTo: '/generate'
  }
];