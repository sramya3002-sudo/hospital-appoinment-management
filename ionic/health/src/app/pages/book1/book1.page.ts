import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book1',
  templateUrl: './book1.page.html',
  styleUrls: ['./book1.page.scss'],
  standalone:false,
})
export class Book1Page {

  selectedDoctor = '';

  doctors:any = {
    sarah: {
      name: 'Dr. Sarah Johnson',
      initial: 'SJ',
      color: 'red'
    },
    michael: {
      name: 'Dr. Michael Chen',
      initial: 'MC',
      color: 'purple'
    },
    emily: {
      name: 'Dr. Emily Williams',
      initial: 'EW',
      color: 'pink'
    },
    james: {
      name: 'Dr. James Anderson',
      initial: 'JA',
      color: 'blue'
    }
  };

  constructor(private router: Router) {}

  selectDoctor(key:string)
  {
    this.selectedDoctor = key;

    const doctor = this.doctors[key];

    // ✅ Store everything
    localStorage.setItem('doctorName', doctor.name);
    localStorage.setItem('doctorInitial', doctor.initial);
    localStorage.setItem('doctorColor', doctor.color);

    // Navigate
    setTimeout(()=>{
      this.router.navigate(['/book2']);
    },500);
  }

  goBack()
  {
    this.router.navigate(['/book']);
  }

}
