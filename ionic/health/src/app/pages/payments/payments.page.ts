import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrls: ['./payments.page.scss'],
  standalone: false,
})
export class PaymentsPage implements OnInit {

  paidAppointments:any[] = [];

  totalRevenue:number = 0;

  constructor(private api:ApiService){}

  ngOnInit()
  {
    this.loadPayments();
  }

  ionViewWillEnter()
  {
    this.loadPayments();
  }

  loadPayments()
  {
    this.api.getAppointments()
    .subscribe((data:any)=>{

      // only confirmed payments
      this.paidAppointments =
        data.filter(
          (a:any)=>a.status === "Confirmed"
        );

      // total revenue
      this.totalRevenue =
        this.paidAppointments.reduce(
          (sum:any,a:any)=> sum + Number(a.amount || 0),
          0
        );

    },
    error=>{
      console.log("Payment load error",error);
    });
  }

}
