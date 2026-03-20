import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfPageComponent } from './pdf-page.component';
import * as pdfjsLib from 'pdfjs-dist';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PdfPageComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  pdfDoc: any;
  pages: any[] = [];

  async onFile(event: Event) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'node_modules/pdfjs-dist/build/pdf.worker.min.js',
      import.meta.url,
    ).toString();
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const buffer = await file.arrayBuffer();

    this.pdfDoc = await pdfjsLib.getDocument({ data: buffer }).promise;

    this.pages = Array.from({ length: this.pdfDoc.numPages }).map((_, i) => ({
      index: i + 1,
    }));
  }
}
