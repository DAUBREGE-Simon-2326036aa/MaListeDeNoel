import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WishlistService, Wishlist, Gift } from '../../../core/services/wishlist';
import { GiftService, GiftPayload } from '../../../core/services/gift';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-wishlist-detail',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, CurrencyPipe, Navbar, Footer],
  templateUrl: './wishlist-detail.html',
})
export class WishlistDetail implements OnInit {
  wishlist = signal<Wishlist | undefined>(undefined);
  showGiftForm = false;
  editingGift?: Gift;
  loading = false;

  giftForm: GiftPayload = {
    name: '',
    url: '',
    imageUrl: '',
    price: undefined,
    description: '',
  };

  constructor(
    private route: ActivatedRoute,
    private wishlistService: WishlistService,
    private giftService: GiftService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.load(id);
  }

  load(id: number): void {
    this.wishlistService.getOne(id).subscribe(data => this.wishlist.set(data));
  }

  openGiftForm(gift?: Gift): void {
    if (gift) {
      this.editingGift = gift;
      this.giftForm = { name: gift.name, url: gift.url, imageUrl: gift.imageUrl, price: gift.price, description: gift.description };
    } else {
      this.editingGift = undefined;
      this.giftForm = { name: '', url: '', imageUrl: '', price: undefined, description: '' };
    }
    this.showGiftForm = true;
  }

  saveGift(): void {
    const currentWishlist = this.wishlist();
    if (!currentWishlist || !this.giftForm.name.trim()) return;
    this.loading = true;

    const action = this.editingGift
      ? this.giftService.update(currentWishlist.id, this.editingGift.id, this.giftForm)
      : this.giftService.create(currentWishlist.id, this.giftForm);

    action.subscribe({
      next: () => {
        this.showGiftForm = false;
        this.loading = false;
        this.load(currentWishlist.id);
      },
      error: () => this.loading = false
    });
  }

  deleteGift(giftId: number): void {
    const currentWishlist = this.wishlist();
    if (!currentWishlist || !confirm('Supprimer ce cadeau ?')) return;
    this.giftService.delete(currentWishlist.id, giftId).subscribe(() => this.load(currentWishlist.id));
  }

  copyShareLink(): void {
    const currentWishlist = this.wishlist();
    if (!currentWishlist) return;
    const url = `${window.location.origin}/share/${currentWishlist.shareToken}`;
    navigator.clipboard.writeText(url);
    alert('Lien copié !');
  }
}