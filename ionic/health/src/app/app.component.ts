import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import * as L from 'leaflet';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements AfterViewInit {

  isLoginPage: boolean = false;

  // MAP
  showLocation = false;
  map!: L.Map;

  constructor(private router: Router) {}

  checkRoute() {
    this.isLoginPage = this.router.url === '/login';
  }

  ngAfterViewInit() {
    // empty (map load later)
  }

  // ---------------- LOCATION ----------------

  openLocation() {
    this.showLocation = true;

    setTimeout(() => {
      this.loadMap();
    }, 300);
  }

  closeLocation() {
    this.showLocation = false;
  }

  loadMap() {

    const lat = 11.1271;
    const lng = 78.6569;

    this.map = L.map('map').setView([lat, lng], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19
    }).addTo(this.map);

    const customIcon = L.icon({
      iconUrl: 'assets/marker-icon.png',
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    });

    L.marker([lat, lng], { icon: customIcon })
      .addTo(this.map)
      .bindPopup("Tamil Nadu")
      .openPopup();

    setTimeout(() => {
      this.map.invalidateSize();
    }, 300);
  }

  openDirections() {
    const lat = 8.7139;
    const lng = 77.7567;

    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  }

}
