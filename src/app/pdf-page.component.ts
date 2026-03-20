import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Canvas, Rect } from 'fabric';
import { createWorker } from 'tesseract.js';
import { PdfService } from './services/pdf.service';

@Component({
  selector: 'app-pdf-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdf-page.component.html',
})
export class PdfPageComponent implements AfterViewInit {
  @Input() page: any;
  @Input() pageIndex!: number;

  @ViewChild('pdfCanvas') pdfRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('fabricCanvas') fabricRef!: ElementRef<HTMLCanvasElement>;

  fabric!: Canvas;

  scale = 1.5;
  worker: any;

  constructor(private pdfService: PdfService) {}

  async ngAfterViewInit() {
    this.fabric = new Canvas(this.fabricRef.nativeElement, {
      selection: true,
    });

    if (!this.worker) {
      this.worker = await createWorker('vie');
    }

    const pdfDoc = (window as any).pdfDocGlobal;
    if (pdfDoc) {
      const p = await pdfDoc.getPage(this.pageIndex + 1);

      const viewport = await this.pdfService.renderPage(p, this.pdfRef.nativeElement, this.scale);

      this.fabric.setDimensions({
        width: viewport.width,
        height: viewport.height,
      });
    }
  }

  addBBox() {
    const rect = new Rect({
      left: 100,
      top: 100,
      width: 200,
      height: 120,

      fill: 'rgba(255,0,0,0.2)',
      stroke: 'red',
      strokeWidth: 2,

      hasControls: true,
    });

    this.fabric.add(rect);
    this.fabric.setActiveObject(rect);
    this.fabric.renderAll();
  }

  async runOCR() {
    const objects = this.fabric.getObjects('rect') as Rect[];

    for (const box of objects) {
      const crop = document.createElement('canvas');

      crop.width = box.getScaledWidth();
      crop.height = box.getScaledHeight();

      const ctx = crop.getContext('2d')!;

      ctx.drawImage(
        this.pdfRef.nativeElement,
        box.left!,
        box.top!,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height,
      );

      const {
        data: { text },
      } = await this.worker.recognize(crop.toDataURL());

      console.log('OCR:', text);
    }
  }
}
