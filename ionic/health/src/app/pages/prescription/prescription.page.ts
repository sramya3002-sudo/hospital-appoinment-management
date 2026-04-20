import { Component, AfterViewInit } from '@angular/core';
import * as html2pdf from 'html2pdf.js';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-prescription',
  templateUrl: './prescription.page.html',
  styleUrls: ['./prescription.page.scss'],
  standalone: false,
})
export class PrescriptionPage implements AfterViewInit {

  prescriptionId: string = 'RX-' + Math.floor(Math.random() * 100000);
  date: string = new Date().toLocaleDateString();

  qrImage: string = '';

  patient = {
    name: 'Sri',
    age: 24,
    bloodGroup: 'B+'
  };

  medicines = [
    { name: 'Paracetamol', dose: '500mg', duration: '5 days' },
    { name: 'Amoxicillin', dose: '250mg', duration: '3 days' }
  ];

  ngAfterViewInit() {
    this.generateQR();
  }

generateQR() {
  // Mobile scanKUopen aagum link
 const data = `http://192.168.1.6:8100/verify/${this.prescriptionId}`;

  QRCode.toDataURL(data)
    .then((url: string) => this.qrImage = url)
    .catch((err: any) => console.error(err));
}

  downloadPDF() {

    const element = document.getElementById('pdfContent');

    if (!element) {
      console.log('PDF element not found');
      return;
    }

    const options:any={
      margin: 5,
      filename: 'prescription.pdf',

      image: {
        type: 'jpeg',
        quality: 1
      },

      html2canvas: {
        scale: 3
      },

      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      }
    };

    html2pdf.default().set(options).from(element).save();

  }

}
