import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { WishlistService, Wishlist } from '../../core/services/wishlist';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../shared/navbar/navbar';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterLink, Navbar, Footer],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  wishlists = signal<Wishlist[]>([]);
  newWishlistName = '';
  loading = false;
  showForm = false;

  constructor(private wishlistService: WishlistService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.wishlistService.getAll().subscribe(data => this.wishlists.set(data));
  }

  create(): void {
    if (!this.newWishlistName.trim()) return;
    this.loading = true;
    this.wishlistService.create(this.newWishlistName).subscribe({
      next: (newWishlist) => {
        this.wishlists.update(list => [...list, newWishlist]);
        this.newWishlistName = '';
        this.showForm = false;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette liste ?')) return;
    this.wishlistService.delete(id).subscribe(() => {
      this.wishlists.update(list => list.filter(w => w.id !== id));
    });
  }

  copyShareLink(token: string): void {
    const url = `${window.location.origin}/share/${token}`;
    navigator.clipboard.writeText(url);
    alert('Lien copié !');
  }
}