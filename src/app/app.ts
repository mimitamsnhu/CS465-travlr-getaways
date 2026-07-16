import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from './services/authentication';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = 'Travlr Admin';

  constructor(
    private authService: AuthenticationService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  // Helper method for HTML to check if user is logged in
  public isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Get current username to display in nav bar
  public getUsername(): string {
    const user = this.authService.getCurrentUser();
    return user ? user.name : '';
  }

  // Handle logging out
  public logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }
}