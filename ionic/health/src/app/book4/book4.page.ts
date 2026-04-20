import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-book4',
  templateUrl: './book4.page.html',
  styleUrls: ['./book4.page.scss'],
  standalone: false,
})
export class Book4Page implements OnInit {

  // Booking Details
  doctorName = '';
  doctorInitial = '';
  doctorColor = '';
  selectedDate = '';
  selectedTime = '';
  bookingId = '';

  // Payment Fields
  cardNumber: string = '';
  cardName: string = '';
  expiry: string = '';
  cvv: string = '';

  constructor(private router: Router,
    private api:ApiService
  ) {}

  ngOnInit()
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
      localStorage.getItem('bookingId') || '';
  }


  // ✅ PAYMENT FUNCTION
 async payNow()
{
  const card = this.cardNumber.replace(/\s/g, '');

  // validation
  if (
    card.length !== 16 ||
    this.cardName.trim() === '' ||
    !this.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/) ||
    this.cvv.length !== 3
  )
  {
    Swal.fire({
      icon:'error',
      title:'Payment Failed',
      text:'Enter valid card details',

      // ✅ IMPORTANT FIX
      target: document.querySelector('ion-app'),
      heightAuto: false
    });
    return;
  }

  let appointments =
    JSON.parse(localStorage.getItem('appointments') || '[]');

  const index =
    appointments.findIndex(
      (a:any)=>a.bookingId==this.bookingId
    );

if(index !== -1)
{
  appointments[index].status = "Confirmed";
  appointments[index].amount = 120;
}

localStorage.setItem(
  'appointments',
  JSON.stringify(appointments)
);


// API update
this.api.updateAppointment({
  bookingId:this.bookingId,
  status:"Confirmed",
  amount:120
}).subscribe();

  Swal.fire({
    icon:'success',
    title:'Payment Successful',
    text:'Appointment Confirmed',

    // ✅ IMPORTANT FIX
    target: document.querySelector('ion-app'),
    heightAuto: false

  }).then(()=>{
    this.router.navigate(['/dashboard']);
  });
}


  // ✅ CANCEL FUNCTION
  cancelAppointment()
  {

    let appointments =
      JSON.parse(localStorage.getItem('appointments') || '[]');

    const index =
      appointments.findIndex(
        (a:any)=>a.bookingId==this.bookingId
      );

    if(index !== -1)
    {
      appointments[index].status = "Cancelled";
    }

    localStorage.setItem(
      'appointments',
      JSON.stringify(appointments)
    );

    Swal.fire({
  icon:'info',
  title:'Appointment Cancelled',
  target: document.querySelector('ion-app'),
  heightAuto: false
})

  }

}
