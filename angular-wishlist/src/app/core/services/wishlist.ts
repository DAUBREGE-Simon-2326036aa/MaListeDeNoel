import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Gift {
  id: number;
  name: string;
  url?: string;
  imageUrl?: string;
  price?: number;
  description?: string;
}

export interface Wishlist {
  id: number;
  name: string;
  shareToken: string;
  gifts: Gift[];
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private apiUrl = `${environment.apiUrl}/api/wishlists`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Wishlist[]> {
    return this.http.get<Wishlist[]>(this.apiUrl);
  }

  getOne(id: number): Observable<Wishlist> {
    return this.http.get<Wishlist>(`${this.apiUrl}/${id}`);
  }

  create(name: string): Observable<Wishlist> {
    return this.http.post<Wishlist>(this.apiUrl, { name });
  }

  update(id: number, name: string): Observable<Wishlist> {
    return this.http.put<Wishlist>(`${this.apiUrl}/${id}`, { name });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getShared(token: string): Observable<Wishlist> {
    return this.http.get<Wishlist>(`${environment.apiUrl}/share/${token}`);
  }
}