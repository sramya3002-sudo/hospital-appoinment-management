import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.page.html',
  styleUrls: ['./appointment.page.scss'],
  standalone:false,
})
export class AppointmentPage implements OnInit {

  appointments:any[] = [];
  loading = false;

  constructor(private api:ApiService){}

  ngOnInit(){
    this.loadAppointments();
  }

  ionViewWillEnter(){
    this.loadAppointments();
  }

  loadAppointments(){
    this.loading = true;   // spinner start
     setTimeout(() => {

    this.api.getAppointments().subscribe({
      next:(data:any)=>{
        this.appointments = data;
        this.loading = false;//spinner stop
      },
      error:(err)=>{
        console.log("Backend error:", err.error);
        this.loading = false;//spinner stop
      }
    });
  },1000)
  }

  // EDIT
  editAppointment(app:any){

    Swal.fire({
      title: 'Edit Appointment',
      html:
        `<input id="swal-patient" class="swal2-input" placeholder="Patient" value="${app.patient}">` +
        `<input id="swal-doctor" class="swal2-input" placeholder="Doctor" value="${app.doctorName}">` +
        `<input id="swal-date" type="date" class="swal2-input" value="${app.date}">` +
        `<input id="swal-time" class="swal2-input" placeholder="Time" value="${app.time}">`,
      focusConfirm: false,
      showCancelButton: true,

      preConfirm: () => {
        return {
          patient: (document.getElementById('swal-patient') as HTMLInputElement).value,
          doctorName: (document.getElementById('swal-doctor') as HTMLInputElement).value,
          date: (document.getElementById('swal-date') as HTMLInputElement).value,
          time: (document.getElementById('swal-time') as HTMLInputElement).value,
        }
      },

      target: document.querySelector('ion-app'),
      heightAuto: false

    }).then((result) => {

      if(result.isConfirmed){

        const updatedData = {...app, ...result.value};

        this.api.updateAppointment(updatedData).subscribe({

          next:()=>{

            Swal.fire({
              icon:'success',
              title:'Updated!',
              text:'Appointment updated successfully',

              target: document.querySelector('ion-app'),
              heightAuto:false
            });

            this.loadAppointments();
          },

          error:(err)=>{

            Swal.fire({
              icon:'error',
              title:'Error',
              text:'Failed to update',

              target: document.querySelector('ion-app'),
              heightAuto:false
            });

          }

        });
      }

    });

  }


  // DELETE
  deleteAppointment(id:number){

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',

      target: document.querySelector('ion-app'),
      heightAuto:false

    }).then((result) => {

      if(result.isConfirmed){

        this.api.deleteAppointment(id).subscribe({

          next:()=>{

            this.appointments =
              this.appointments.filter(a=>a.id !== id);

            Swal.fire({
              icon:'success',
              title:'Deleted!',
              text:'Appointment has been deleted',

              target: document.querySelector('ion-app'),
              heightAuto:false
            });

          },

          error:(err)=>{

            Swal.fire({
              icon:'error',
              title:'Error',
              text:'Failed to delete appointment',

              target: document.querySelector('ion-app'),
              heightAuto:false
            });

          }

        });

      }

    });

  }

}
