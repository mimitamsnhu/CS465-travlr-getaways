import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-add',
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-add.html',
  styleUrl: './trip-add.css',
})
export class TripAdd {
  @Input() trip: any = { name: '', image: '', description: '' };
  @Output() tripUpdated = new EventEmitter<void>();

  isEditMode: boolean = false;

  constructor(private tripDataService: TripData) {}

  ngOnChanges(): void {
    this.isEditMode = !!this.trip?._id;
  }

  onSubmit(): void {
    if (this.isEditMode) {
      // Update existing trip
      this.tripDataService.updateTrip(this.trip).subscribe({
        next: (response: any) => {
          console.log('Trip updated successfully:', response);
          alert('Trip updated successfully!');
          this.tripUpdated.emit();
        },
        error: (error: any) => {
          console.error('Error updating trip:', error);
          alert('Failed to update trip. Please try again.');
        }
      });
    } else {
      // Add new trip
      this.tripDataService.addTrip(this.trip).subscribe({
        next: (response: any) => {
          console.log('Trip added successfully:', response);
          alert('Trip added successfully!');
          this.trip = { name: '', image: '', description: '' };
        },
        error: (error: any) => {
          console.error('Error adding trip:', error);
          alert('Failed to add trip. Please try again.');
        }
      });
    }
  }
}