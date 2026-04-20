import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-symptoms',
  templateUrl: './symptoms.page.html',
  styleUrls:['./symptoms.page.scss'],

  standalone:false,
})
export class SymptomsPage implements OnInit {

  doctors = [
    { name: 'Dr.Ram kumar', specialization: 'Cardiologist' },
    { name: 'Dr.  Arjun Mehta', specialization: 'Neurologist' },
    { name: 'Dr. Priya Sharma', specialization: 'Dermotalogist' }
  ];

  selectedDoctor: any;
  selectedDate = '';
  selectedTime = '';
  success = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {

    // 🔥 Default doctor auto select (example: first doctor)
    this.selectedDoctor = this.doctors[0];

    // OR if coming from AI page
    this.route.queryParams.subscribe(params => {
      const aiDoctor = params['doctor'];

      if (aiDoctor) {
        const match = this.doctors.find(
          d => d.specialization === aiDoctor || d.name === aiDoctor
        );
        if (match) {
          this.selectedDoctor = match;
        }
      }
    });
  }

  confirmBooking() {

    if (!this.selectedDate || !this.selectedTime) {
      alert("Please select date and time");
      return;
    }

    console.log("Doctor:", this.selectedDoctor.name);
    console.log("Date:", this.selectedDate);
    console.log("Time:", this.selectedTime);

    this.success = true;
  }
}
