import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private tempData: any = {};
  private appointments: any[] = [];

  private source = new BehaviorSubject<any[]>([]);
  appointments$ = this.source.asObservable();

  setData(data: any) {
    this.tempData = { ...this.tempData, ...data };
  }

  getData() {
    return this.tempData;
  }

  confirmAppointment() {
    this.appointments.push(this.tempData);
    this.source.next(this.appointments);
    this.tempData = {};
  }
}
