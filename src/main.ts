import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // ← sửa ở đây: app.component (có .component)
import * as pdfjsLib from 'pdfjs-dist';

bootstrapApplication(AppComponent, appConfig) // ← dùng AppComponent thay vì App
  .catch((err) => console.error(err));

pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
