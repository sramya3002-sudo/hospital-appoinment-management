import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-book3',
  templateUrl: './book3.page.html',
  styleUrls: ['./book3.page.scss'],
  standalone:false,
})
export class Book3Page {

  doctorName='';
  doctorInitial='';
  doctorColor='';
  selectedDate='';
  selectedTime='';
  bookingId='';

  constructor(private router:Router,
     private api:ApiService
  ){}

  ionViewWillEnter()
  {
    this.doctorName =
      localStorage.getItem('doctorName') || '';

    this.doctorInitial =
      localStorage.getItem('doctorInitial') || '';

    this.doctorColor =
      localStorage.getItem('doctorColor') || '';

    this.selectedDate =
      localStorage.getItem('selectedDate') || '';

    this.selectedTime =
      localStorage.getItem('selectedTime') || '';

    this.bookingId =
      'MED-'+Math.floor(Math.random()*100000);

    localStorage.setItem('bookingId', this.bookingId);

    // ✅ CREATE appointment with Pending
    const appointment = {

  bookingId: this.bookingId,

  patient: localStorage.getItem('fullName') || '',

  doctorName: this.doctorName,  // ✅ CORRECT FIELD NAME

  date: this.selectedDate,

  time: this.selectedTime,

  status: 'Pending',

  amount: 0
};
     this.api.createAppointment(appointment)
    .subscribe(res=>{
      console.log("Saved in DB", res);
    });
    let appointments =
      JSON.parse(localStorage.getItem('appointments') || '[]');

    appointments.push(appointment);

    localStorage.setItem(
      'appointments',
      JSON.stringify(appointments)
    );
  }

  goPayment()
  {
    this.router.navigate(['/book4']);
  }

}
