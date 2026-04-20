import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book2',
  templateUrl: './book2.page.html',
  styleUrls: ['./book2.page.scss'],
  standalone:false,
})
export class Book2Page implements OnInit {

  doctorName = '';
  doctorInitial = '';
  doctorColor = '';

  selectedDate = '';
  selectedTime = '';

  times = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "04:00 PM"
  ];

  constructor(private router: Router) {}

  ngOnInit()
  {
    this.doctorName =
      localStorage.getItem('doctorName') || '';

    this.doctorInitial =
      localStorage.getItem('doctorInitial') || '';

    this.doctorColor =
      localStorage.getItem('doctorColor') || '';
  }

  selectTime(time:string)
  {
    this.selectedTime = time;
  }

  continue()
  {
   localStorage.setItem('selectedDate', this.selectedDate);
  localStorage.setItem('selectedTime', this.selectedTime);

  this.router.navigate(['/book3']);
  }

  goBack()
  {
    this.router.navigate(['/book1']);
  }

}
