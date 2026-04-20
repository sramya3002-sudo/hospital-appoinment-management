import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-doctors',
  templateUrl: './doctors.page.html',
  styleUrls: ['./doctors.page.scss'],
  standalone:false,
})
export class DoctorsPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

searchTerm = '';
selectedSpecialization = '';

doctors = [

  {
    name: 'Dr. Ram Kumar',
    specialization: 'Cardiologist',
    experience: '10 Years',
    fee: 500,
    image: 'assets/doctor1.jpg'
  },

  {
    name: 'Dr. Priya Sharma',
    specialization: 'Dermatologist',
    experience: '7 Years',
    fee: 400,
    image: 'assets/doctor2.jpg'
  },

  {
    name: 'Dr. Arjun Mehta',
    specialization: 'Neurologist',
    experience: '12 Years',
    fee: 600,
    image: 'assets/doctor6.jpg'
  },

  {
    name: 'Dr. Sneha Reddy',
    specialization: 'Pediatrician',
    experience: '8 Years',
    fee: 450,
    image: 'assets/doctor4.jpg'
  },

  {
    name: 'Dr. Vikram Singh',
    specialization: 'Orthopedic',
    experience: '15 Years',
    fee: 700,
    image: 'assets/doctor5.jpg'
  },

  {
    name: 'Dr. Anjali Nair',
    specialization: 'Gynecologist',
    experience: '9 Years',
    fee: 500,
    image: 'assets/doctor3.jpg'
  }

];

filteredDoctors = [...this.doctors];


filterDoctors() {

  this.filteredDoctors = this.doctors.filter(doc =>

    doc.name.toLowerCase().includes(this.searchTerm.toLowerCase()) &&

    (this.selectedSpecialization === '' ||
     doc.specialization === this.selectedSpecialization)

  );
}
}
