import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // Named to match the *ngIf="formError" in your login.html
  public formError: string = '';

  public credentials = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authService: AuthenticationService
  ) {}

  public onLoginSubmit(): void {
    this.formError = '';

    // Validation check
    if (!this.credentials.email || !this.credentials.password) {
      this.formError = 'All fields are required, please try again';
      return;
    }

    // Call the auth service and only redirect on SUCCESS
    this.authService.login(this.credentials)
      .then(() => {
        // SUCCESS: Token is safely saved, proceed to dashboard
        this.router.navigateByUrl('/');
      })
      .catch((err) => {
        // FAILURE: Stay on page, show backend error message
        this.formError = 'Invalid email or password. Please try again.';
        console.error('Login failed:', err);
      });
  }
}