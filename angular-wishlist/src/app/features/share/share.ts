import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WishlistService, Wishlist } from '../../core/services/wishlist';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-share',
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, Footer],
  templateUrl: './share.html',
})
export class Share implements OnInit {
  wishlist = signal<Wishlist | undefined>(undefined);
  error = signal('');

  constructor(private route: ActivatedRoute, private wishlistService: WishlistService) {}

  ngOnInit(): void {
    const token = this.route.snapshot.paramMap.get('token') ?? '';
    this.wishlistService.getShared(token).subscribe({
      next: data => this.wishlist.set(data),
      error: () => this.error.set('Liste introuvable ou lien invalide.')
    });
  }
}