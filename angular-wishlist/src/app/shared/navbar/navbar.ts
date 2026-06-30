import { Component, inject } from '@angular/core'; // Ajoute inject
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { AsyncPipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf, AsyncPipe],
  templateUrl: './navbar.html',
})
export class Navbar {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser$ = this.authService.currentUser$;
  
  logout(): void {
    this.authService.logout();
  }
}