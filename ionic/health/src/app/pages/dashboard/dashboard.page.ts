import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit {

  // All appointments
  appointments: any[] = [];

  // Dashboard stats
  totalAppointments = 0;
  newPatients = 0;
  activeDoctors = 24;
  revenue = 0;

  // Today Schedule (first 3 appointments only)
  todaySchedules: any[] = [];

  // Health tips
  healthTips: string[] = [
    "💧 Drink at least 8 glasses of water daily",
    "🚶 Walk 30 minutes every day",
    "🥗 Eat more fruits and vegetables",
    "😴 Sleep at least 7–8 hours",
    "🧘 Practice meditation to reduce stress",
    "🏃 Exercise regularly to stay fit",
    "🩺 Go for regular health checkups",
    "🍎 Eat healthy breakfast daily",
    "🚫 Avoid junk food"
  ];
  currentTip: string = "";

  constructor(private api: ApiService,
  private router: Router
) {}
// ================= NOTIFICATION SYSTEM =================

showNotifications = false;

notifications: any[] = [];

defaultNotifications = [
  {
    type: 'leave',
    icon: 'medkit-outline',
    title: 'Doctor On Leave',
    message: 'Dr. Priya - On leave until March 10',
    color: 'orange'
  },
  {
    type: 'new',
    icon: 'person-add-outline',
    title: 'New Doctor Joined',
    message: 'Dr. Arun - Cardiology Department',
    color: 'blue'
  }
];

toggleNotifications() {
  this.showNotifications = !this.showNotifications;
}

markAllRead() {
  this.notifications = [];
}

  ngOnInit() {
    this.notifications = [...this.defaultNotifications];
    this.loadAppointments();
    this.generateTip();

    // Auto change tip every 5 sec
    setInterval(() => {
      this.generateTip();
    }, 5000);
  }

  ionViewWillEnter() {
    this.loadAppointments();
  }

  // Load appointments and calculate stats
  loadAppointments() {
    this.api.getAppointments()
      .subscribe((data: any) => {
        this.appointments = data;
        // Reset dynamic notifications (keep default)
this.notifications = [...this.defaultNotifications];

this.appointments.forEach(a => {

  if (a.status === 'Cancelled') {
    this.notifications.push({
      type: 'cancel',
      icon: 'close-circle-outline',
      title: 'Appointment Cancelled',
      message: `${a.patient} cancelled appointment`,
      color: 'red'
    });
  }

  if (a.status === 'Confirmed') {
    this.notifications.push({
      type: 'confirm',
      icon: 'checkmark-circle-outline',
      title: 'Appointment Confirmed',
      message: `${a.patient} appointment confirmed`,
      color: 'green'
    });
  }

  if (a.amount && Number(a.amount) > 0) {
    this.notifications.push({
      type: 'payment',
      icon: 'cash-outline',
      title: 'Payment Successful',
      message: `${a.patient} paid ₹${a.amount}`,
      color: 'purple'
    });
  }

});

        // Dashboard stats
        this.totalAppointments = this.appointments.length;
        this.newPatients = new Set(this.appointments.map(a => a.patient)).size;
        this.revenue = this.appointments.reduce((sum, a) => sum + Number(a.amount || 0), 0);

        // --- TODAY SCHEDULE ---
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

        // Filter only today's appointments
        const todayList = this.appointments.filter(a => a.date === today);

        // Sort ascending by time
        todayList.sort((a, b) => this.timeToMinutes(a.time) - this.timeToMinutes(b.time));

        // Take first 3 appointments
        const colors = ['blue-line', 'green-line', 'purple-line'];

this.todaySchedules = todayList
  .slice(0, 3)
  .map((a, index) => ({
    ...a,
    color: colors[index % colors.length]
  }));

        console.log("Today's Schedule:", this.todaySchedules); // ✅ Debug: check in console
      },
      error => {
        console.log("API error", error);
      });
  }


  // Convert HH:MM to minutes for sorting
  timeToMinutes(time: string): number {
    if (!time) return 0;
    const parts = time.split(':');
    return Number(parts[0]) * 60 + Number(parts[1]);
  }

  // Random health tip
  generateTip() {
    const randomIndex = Math.floor(Math.random() * this.healthTips.length);
    this.currentTip = this.healthTips[randomIndex];
  }
  logout() {
  localStorage.clear();
  this.router.navigate(['/login']);
}

}
