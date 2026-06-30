import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Gift } from './wishlist';

export interface GiftPayload {
  name: string;
  url?: string;
  imageUrl?: string;
  price?: number;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class GiftService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  create(wishlistId: number, data: GiftPayload): Observable<Gift> {
    return this.http.post<Gift>(`${this.apiUrl}/api/wishlists/${wishlistId}/gifts`, data);
  }

  update(wishlistId: number, giftId: number, data: GiftPayload): Observable<Gift> {
    return this.http.put<Gift>(`${this.apiUrl}/api/wishlists/${wishlistId}/gifts/${giftId}`, data);
  }

  delete(wishlistId: number, giftId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/api/wishlists/${wishlistId}/gifts/${giftId}`);
  }
}