import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as L from 'leaflet';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone:false,
})
export class HomePage implements OnInit {

  showAI = false;
  symptoms = '';
  suggestedDoctor = '';
  loading = false;
  showGreeting = false;

  // MAP VARIABLES
  showLocation = false;
  map: any;

  constructor(private router: Router) {}

  // ---------------- AI PART ----------------

  openAI() {
    this.showAI = true;
  }

  closeAI() {
    this.showAI = false;
    this.symptoms = '';
    this.suggestedDoctor = '';
  }
checkSymptoms() {
  this.loading = true;

  setTimeout(() => {
    this.loading = false;

    let symptom = this.symptoms.toLowerCase();

    if (
      symptom.includes('chest') ||
      symptom.includes('bp') ||
      symptom.includes('heart')
    ) {
      this.suggestedDoctor = 'Cardiologist';
    }
    else if (symptom.includes('head') || symptom.includes('migraine')) {
      this.suggestedDoctor = 'Neurologist';
    }
    else if (symptom.includes('skin') || symptom.includes('pimple')||this.symptoms.includes('allergy')) {
      this.suggestedDoctor = 'Dermatologist';
    }
    else if (
      symptom.includes('bone') ||
      symptom.includes('knee') ||
      symptom.includes('joint') ||
      symptom.includes('back pain')
    ) {
      this.suggestedDoctor = 'Orthopedic';
    }
    else if (
      symptom.includes('child') ||
      symptom.includes('babyfever') ||
      symptom.includes('kids')
    ) {
      this.suggestedDoctor = 'Pediatrician';
    }
    // else if (
    //   symptom.includes('pregnancy') ||
    //   symptom.includes('period') ||
    //   symptom.includes('women')
    // ) {
    //   this.suggestedDoctor = 'Gynecologist';
    // }
    else {
      this.suggestedDoctor = 'General Physician';
    }

  }, 1000);
}

  goToBooking() {
    this.router.navigate(['/symptoms'], {
      queryParams: { doctor: this.suggestedDoctor }
    });
  }

  opensAI() {
    this.showAI = true;
    this.showGreeting = false;
  }

  ngOnInit() {
    setTimeout(() => {
      this.showGreeting = true;

      setTimeout(() => {
        this.showGreeting = false;
      }, 6000);

    }, 3000);
  }

  // ---------------- LOCATION MAP ----------------

  openLocation(){

    this.showLocation = true;

    setTimeout(()=>{
      this.loadMap();
    },300);

  }

  closeLocation(){
    this.showLocation = false;
  }

  loadMap(){

    const lat = 11.1271;
    const lng = 78.6569;

    this.map = L.map('map').setView([lat,lng],7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
      attribution:'© OpenStreetMap',
      maxZoom:19
    }).addTo(this.map);


    // custom marker icon
    const customIcon = L.icon({
      iconUrl: 'assets/marker-icon.png',
      iconSize: [30,30],
      iconAnchor: [15,30],
      popupAnchor: [0,-30]
    });

    L.marker([lat,lng], {icon: customIcon})
    .addTo(this.map)
    .bindPopup("Tamil Nadu")
    .openPopup();


    setTimeout(()=>{
      this.map.invalidateSize();
    },300);

  }
  openDirections(){

const lat = 8.7139;
const lng = 77.7567;
 const url =
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  window.open(url,'_blank');
}

}
