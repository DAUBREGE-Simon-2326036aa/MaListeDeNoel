import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
    if (token) {
      const user = localStorage.getItem('user');
      if (user) this.currentUserSubject.next(JSON.parse(user));
    }
  }

  register(data: { email: string; password: string; firstName: string; lastName: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/register`, data);
  }

  login(email: string, password: string): Observable<any> {
  return this.http.post<{ token: string }>(`${this.apiUrl}/api/login`, {
    username: email,
    password
  }).pipe(
    tap(response => {
      localStorage.setItem('token', response.token);
      const payload = JSON.parse(atob(response.token.split('.')[1]));
      console.log('Payload JWT:', payload);
      const user = { id: payload.id, email: payload.email, firstName: payload.firstName, lastName: payload.lastName };
      localStorage.setItem('user', JSON.stringify(user));
      this.currentUserSubject.next(user);
    })
  );
}

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}