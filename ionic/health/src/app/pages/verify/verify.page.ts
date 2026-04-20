import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.page.html',
  styleUrls: ['./verify.page.scss'],
  standalone:false,
})
export class VerifyPage implements OnInit {

  prescriptionId: string | null = null;
  patient = {
    name: 'Sri',
    age: 24,
    bloodGroup: 'B+'
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // URL la irunthu prescription ID capture
    this.prescriptionId = this.route.snapshot.paramMap.get('id');
  }

}
