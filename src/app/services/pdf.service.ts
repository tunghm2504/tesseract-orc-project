import { Injectable } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist';

@Injectable({ providedIn: 'root' })
export class PdfService {
  async loadPdf(buffer: ArrayBuffer) {
    return await pdfjsLib.getDocument({ data: buffer }).promise;
  }

  async renderPage(page: any, canvas: HTMLCanvasElement, scale: number) {
    const viewport = page.getViewport({ scale });

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({
      canvasContext: canvas.getContext('2d')!,
      viewport,
    }).promise;

    return viewport;
  }
}
