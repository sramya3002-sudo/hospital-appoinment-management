import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone:false,
})
export class LoginPage {

  activeTab: string = 'email';

  email = '';
  password = '';

  mobileNumber = '';
  generatedOtp = '';
  otpSent = false;

  otp1 = '';
  otp2 = '';
  otp3 = '';
  otp4 = '';

  constructor(
    private router: Router,
    private alertController: AlertController,
    private api: ApiService
  ) {}

  switchTab(tab: string) {
    this.activeTab = tab;
    this.otpSent = false;
    this.clearOtp();
  }

  // EMAIL LOGIN
  async login() {

  if (!this.email || !this.password) {
    this.showAlert('Error', 'Enter Email & Password');
    return;
  }

  const data = {
    email: this.email,
    password: this.password
  };

  this.api.login(data).subscribe({

    next: async (res: any) => {

      console.log("RESPONSE:", res);

      if (res.status === "success") {
        // ✅ Store user email in localStorage
        this.api.storeUser(res.email);

        await this.showAlert('Success', 'Login Successful');
        this.router.navigate(['/dashboard']);
      } else {
        this.showAlert('Error', res.message);
      }

    },

    error: (err: { status: number; }) => {

      console.log("ERROR:", err);

      if (err.status === 401) {
        this.showAlert('Error', 'Invalid Email or Password');
      } else {
        this.showAlert('Error', 'Server Error');
      }

    }

  });

}
  // SEND OTP
  async sendOtp() {

    if (!this.mobileNumber) {
      this.showAlert('Error', 'Enter Mobile Number');
      return;
    }

    this.generatedOtp =
      Math.floor(1000 + Math.random() * 9000).toString();

    this.otpSent = true;

    await this.showAlert(
      'OTP Sent',
      'Your OTP is ' + this.generatedOtp
    );
  }

  // VERIFY OTP
  async verifyOtp() {

    const enteredOtp =
      this.otp1 + this.otp2 + this.otp3 + this.otp4;

    if (enteredOtp === this.generatedOtp) {

      await this.showAlert(
        'Success',
        'OTP Verified Successfully!'
      );

      this.router.navigate(['/dashboard']);

    } else {
      this.showAlert('Error', 'Invalid OTP');
    }
  }

  moveNext(event: any, next: number) {

    const input = event.target;

    if (input.value.length === 1 && next !== 0) {
      const nextInput =
        input.parentElement.children[next - 1];
      nextInput.focus();
    }
  }

  clearOtp() {
    this.otp1 = '';
    this.otp2 = '';
    this.otp3 = '';
    this.otp4 = '';
  }

  async showAlert(header: string, message: string) {

    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });

    await alert.present();
  }

}
