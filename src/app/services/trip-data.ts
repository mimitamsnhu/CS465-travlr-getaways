import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './authentication';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthenticationService
  ) { }

  // GET: Retrieve all trips (Public)
  public getTrips(): Observable<any> {
    const url = `${this.apiBaseUrl}/trips`;
    return this.http.get(url);
  }

  // GET: Retrieve a single trip by name (Public)
  public getTrip(tripCode: string): Observable<any> {
    const url = `${this.apiBaseUrl}/trips/${tripCode}`;
    return this.http.get(url);
  }

  // POST: Add a new trip (Secured with JWT Header)
  public addTrip(formData: any): Observable<any> {
    const url = `${this.apiBaseUrl}/trips`;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
    return this.http.post(url, formData, { headers });
  }

  // PUT: Update an existing trip (Secured with JWT Header)
  public updateTrip(formData: any): Observable<any> {
    const tripName = formData.originalName || formData.name;
    const url = `${this.apiBaseUrl}/trips/${tripName}`;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
    return this.http.put(url, formData, { headers });
  }

  // DELETE: Remove a trip (Secured with JWT Header)
  public deleteTrip(tripCode: string): Observable<any> {
    const url = `${this.apiBaseUrl}/trips/${tripCode}`;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
    return this.http.delete(url, { headers });
  }
}