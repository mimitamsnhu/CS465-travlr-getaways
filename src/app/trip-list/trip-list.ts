import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { TripAdd } from '../trip-add/trip-add';

@Component({
  selector: 'app-trip-list',
  imports: [CommonModule, TripCard, TripAdd],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css',
})
export class TripList implements OnInit {
  trips: any[] = [];
  selectedTrip: any = null;

  constructor(private tripDataService: TripData) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips: any) => {
        this.trips = trips;
      },
      error: (error: any) => {
        console.error('Error fetching trips:', error);
      }
    });
  }

  editTrip(trip: any): void {
    this.selectedTrip = { ...trip, originalName: trip.name };
  }

  deleteTrip(trip: any): void {
    if (!confirm(`Are you sure you want to delete "${trip.name}"?`)) {
      return;
    }

    this.tripDataService.deleteTrip(trip.name).subscribe({
      next: (response: any) => {
        console.log('Trip deleted successfully:', response);
        alert('Trip deleted successfully!');
        this.loadTrips();
      },
      error: (error: any) => {
        console.error('Error deleting trip:', error);
        alert('Failed to delete trip. Please try again.');
      }
    });
  }

  onTripUpdated(): void {
    this.selectedTrip = null;
    this.loadTrips();
  }
}