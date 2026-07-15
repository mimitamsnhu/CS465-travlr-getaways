import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // GET: Retrieve all trips
  public getTrips(): Observable<any> {
    const url = `${this.apiBaseUrl}/trips`;
    return this.http.get(url);
  }

  // GET: Retrieve a single trip by name
  public getTrip(tripCode: string): Observable<any> {
    const url = `${this.apiBaseUrl}/trips/${tripCode}`;
    return this.http.get(url);
  }

  // POST: Add a new trip
  public addTrip(formData: any): Observable<any> {
    const url = `${this.apiBaseUrl}/trips`;
    return this.http.post(url, formData);
  }

  // PUT: Update an existing trip
  public updateTrip(formData: any): Observable<any> {
    const tripName = formData.originalName || formData.name;
    const url = `${this.apiBaseUrl}/trips/${tripName}`;
    return this.http.put(url, formData);
  }

  // DELETE: Remove a trip
  public deleteTrip(tripCode: string): Observable<any> {
    const url = `${this.apiBaseUrl}/trips/${tripCode}`;
    return this.http.delete(url);
  }
}