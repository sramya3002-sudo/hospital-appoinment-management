import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone:false,
})
export class ProfilePage {

  doctor = {
    name: 'Dr. Ram Kumar',
    speciality: 'Senior Cardiologist',
    rating: 4.9,
    reviewsCount: 245,
    experience: 12,
    patients: 2000,
    about: 'Dr. Ram Kumar is one of the best cardiologists with over 12 years of experience. He specializes in heart disease diagnosis, treatment, and prevention.',
    education: ['MBBS - Madras Medical College', 'MD Cardiology - AIIMS Delhi'],
    services: ['Heart Checkup', 'ECG Test', 'Blood Pressure Treatment', 'Heart Surgery Consultation'],
    timings: ['Mon - Fri: 9 AM - 5 PM', 'Saturday: 9 AM - 2 PM', 'Sunday: Not Available'],
    contact: { address: 'MediCare Hospital, Chennai', phone: '+91 9876543210', email: 'doctor@medicare.com' },
    reviews: [
      { user: 'Ramya', stars: 5, comment: 'Very kind and professional doctor.' },
      { user: 'Arun', stars: 5, comment: 'Explained everything clearly.' },
    ]
  };

  getStars(stars: number) {
    return '⭐'.repeat(stars);
  }
}
