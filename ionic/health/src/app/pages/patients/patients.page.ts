import { Component } from '@angular/core';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.page.html',
  styleUrls: ['./patients.page.scss'],
  standalone:false,
})
export class PatientsPage {

  patients = [
    { id: 1, name: 'sri', email: 'sri@email.com', phone: '9876543210' },
    { id: 2, name: 'Karthik', email: 'karthik@email.com', phone: '9123456780' },
    { id: 3, name: 'Anitha', email: 'anitha@email.com', phone: '9988776655' },
    { id: 4, name: 'Ramesh', email: 'ramesh@email.com', phone: '9876501234' }
  ];

}
