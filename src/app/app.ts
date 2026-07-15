import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TripList } from './trip-list/trip-list';
import { TripAdd } from './trip-add/trip-add';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TripList, TripAdd],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CS465-travlr-getaways-Week6');
}