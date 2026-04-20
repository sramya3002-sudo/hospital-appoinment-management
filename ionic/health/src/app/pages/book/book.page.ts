import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book',
  templateUrl: './book.page.html',
  styleUrls: ['./book.page.scss'],
  standalone:false,
})
export class BookPage implements OnInit {

  fullName: string = '';
  phone: string = '';
  email: string = '';

  currentStep: number = 0;

  constructor(private router: Router) {}   // ✅ Inject Router

  ngOnInit() {}

  continue() {

    if (!this.fullName || !this.phone) {
      alert("Please fill required fields");
      return;
    }

    this.currentStep = 1;

    // ✅ Navigate
    this.router.navigate(['/book1']);
   localStorage.setItem('fullName', this.fullName);
localStorage.setItem('phone', this.phone);
localStorage.setItem('email', this.email);
  }

}
