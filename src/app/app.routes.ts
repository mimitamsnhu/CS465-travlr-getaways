import { Routes } from '@angular/router';
import { TripList } from './trip-list/trip-list';
import { TripAdd } from './trip-add/trip-add';
import { LoginComponent } from './login/login';

export const routes: Routes = [
    { path: '', component: TripList, pathMatch: 'full' },
    { path: 'add-trip', component: TripAdd },
    { path: 'login', component: LoginComponent }
];