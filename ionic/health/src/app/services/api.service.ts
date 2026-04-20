import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
baseUrl = "http://localhost:8000/api/";

  constructor(private http: HttpClient) {}

  /**
   * Login user with email & password
   * @param data { email, password }
   * Returns Observable of response
   */
  login(data: any) {
    // Send POST request with JSON headers
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.baseUrl + "login/", data, { headers });
  }

  /**
   * Optional: store login info (email or token)
   */
  storeUser(email: string) {
    localStorage.setItem('userEmail', email);   // persists after refresh
    // Or use sessionStorage if you want only for current tab
    // sessionStorage.setItem('userEmail', email);
  }

  /**
   * Optional: get stored user email
   */
  getUser() {
    return localStorage.getItem('userEmail');  // returns string or null
  }

  /**
   * Optional: logout
   */
  logout() {
    localStorage.removeItem('userEmail');
    // sessionStorage.removeItem('userEmail') if used sessionStorage
  }
  createAppointment(data:any)
{
  return this.http.post(
    this.baseUrl + "appointments/create/",
    data
  );
}


updateAppointment(data:any)
{
  return this.http.put(
    this.baseUrl + "appointments/update/",
    data
  );
}

getAppointments()
{
  return this.http.get(
    this.baseUrl + "appointments/"
  );
}
deleteAppointment(id:number){
  return this.http.delete(`http://127.0.0.1:8000/api/appointments/${id}/`);
}
}
