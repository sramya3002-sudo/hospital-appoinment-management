// Interfaces above class
interface Appointment {
  date: string;
  doctor: string;
  specialization: string;
  status: 'Completed' | 'Pending';
}

interface Prescription {
  medicine: string;
  duration: string;
  specialization: string;
  status: 'Completed' | 'Pending';
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-patient-detail',
  templateUrl: './patient-detail.page.html',
  styleUrls: ['./patient-detail.page.scss'],
  standalone:false,
})
export class PatientDetailPage implements OnInit {

  patientId: string | null = '';
  patient: any;
  segmentValue = 'appointments';
  notesExpanded: boolean[] = [];
  loading = true;

  constructor(private route: ActivatedRoute,
    private router:Router
  ) {}

  ngOnInit() {
     this.loading = true;

    this.patientId = this.route.snapshot.paramMap.get('id');
    setTimeout(() => {

    // Dummy patient data
    this.patient = {
      name: 'Sri ',
      age: 24,
      bloodGroup: 'B+',
      phone: '+91 9876543210',
      totalVisits: 5,
      lastVisit: '12 Feb 2026',
     appointments: [
  {
    date: '12 Feb 2026',
    doctor: 'Dr. Priya Sharma',
    specialization: 'Dermatologist',
    status: 'Completed'
  },
  {
    date: '20 Feb 2026',
    doctor: 'Dr. Ram Kumar',
    specialization: 'Orthopedic',   // ✅ ADD THIS
    status: 'Pending'
  },
]as Appointment[],
  prescriptions: [
        { medicine: 'Paracetamol', duration: '5 days',status: 'Completed' },
        { medicine: 'Vitamin D', duration: '10 days', status: 'Pending' },
      ] as Prescription[],
      notes: [
        { date: '12 Feb 2026', doctor: 'Dr. Priya Sharma', note: 'Patient recovering well' },
        { date: '05 Jan 2026', doctor: 'Dr. Ram Kumar', note: 'Follow-up in 2 weeks' },
      ],
      medicalHistory: [
{
date:'02 Feb',
diagnosis:'Viral Fever',
medicine:'Paracetamol',
doctor:'Dr Emily'
},
{
date:'10 Jan',
diagnosis:'Cold',
medicine:'Cetrizine',
doctor:'Dr Sarah'
}
],
    };

    this.notesExpanded = this.patient.notes.map(() => false);
    this.loading = false;

  },1500);
  }

  segmentChanged(event: any) {
    this.segmentValue = event.detail.value;
  }

  toggleNote(index: number) {
    this.notesExpanded[index] = !this.notesExpanded[index];
  }

  downloadPrescription(prescription: any) {
    alert(`Downloading prescription: ${prescription.medicine}`);
  }
  openPrescription(){
  this.router.navigate(['/prescription']);
}
}
