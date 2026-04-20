import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { PatientDetailPage } from './pages/patient-detail/patient-detail.page';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./pages/doctors/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'doctors',
    loadChildren: () => import('./pages/doctors/doctors.module').then( m => m.DoctorsPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'book',
    loadChildren: () => import('./pages/book/book.module').then( m => m.BookPageModule)
  },
  {
    path: 'book1',
    loadChildren: () => import('./pages/book1/book1.module').then( m => m.Book1PageModule)
  },
  {
    path: 'book2',
    loadChildren: () => import('./pages/book2/book2.module').then( m => m.Book2PageModule)
  },
  {
    path: 'book3',
    loadChildren: () => import('./pages/book3/book3.module').then( m => m.Book3PageModule)
  },
  {
    path: 'symptoms',
    loadChildren: () => import('./pages/symptoms/symptoms.module').then( m => m.SymptomsPageModule)
  },
  {
    path: 'patients',
    loadChildren: () => import('./pages/patients/patients.module').then( m => m.PatientsPageModule)
  },
   { path: 'admin/patient/:id', component: PatientDetailPage },   {
    path: 'patient-detail',
    loadChildren: () => import('./pages/patient-detail/patient-detail.module').then( m => m.PatientDetailPageModule)
  },

  {
    path: 'book4',
    loadChildren: () => import('./book4/book4.module').then( m => m.Book4PageModule)
  },
  {
    path: 'appointment',
    loadChildren: () => import('./pages/appointment/appointment.module').then( m => m.AppointmentPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'payments',
    loadChildren: () => import('./pages/payments/payments.module').then( m => m.PaymentsPageModule)
  },
 {
  path: 'payments',
  loadChildren: () => import('./pages/payments/payments.module')
    .then(m => m.PaymentsPageModule)
},
 
  {
    path: 'notification',
    loadChildren: () => import('./pages/notification/notification.module').then( m => m.NotificationPageModule)
  },
  {
    path: 'prescription',
    loadChildren: () => import('./pages/prescription/prescription.module').then( m => m.PrescriptionPageModule)
  },

    // { path: 'verify/:id', loadChildren: () => import('./verify.module').then(m => m.VerifyPageModule)

    // },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
