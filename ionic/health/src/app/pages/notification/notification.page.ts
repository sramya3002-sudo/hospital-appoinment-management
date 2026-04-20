import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
  standalone:false,
})
export class NotificationPage {

  showNotifications = false;

  notifications = [
    {
      type: 'new',
      icon: 'person-add-outline',
      title: 'New Doctor Joined',
      subtitle: 'Dr. Arun - Cardiology Department'
    },
    {
      type: 'leave',
      icon: 'medkit-outline',
      title: 'Doctor On Leave',
      subtitle: 'Dr. Priya - On leave until March 10'
    }
  ];

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

}
