import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.Register) },
  { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard), canActivate: [authGuard] },
  { path: 'wishlists/:id', loadComponent: () => import('./features/wishlist/wishlist-detail/wishlist-detail').then(m => m.WishlistDetail), canActivate: [authGuard] },
  { path: 'share/:token', loadComponent: () => import('./features/share/share').then(m => m.Share) },
  { path: 'mentions-legales', loadComponent: () => import('./features/legal/mentions-legales/mentions-legales').then(m => m.MentionsLegales) },
  { path: 'confidentialite', loadComponent: () => import('./features/legal/confidentialite/confidentialite').then(m => m.Confidentialite) },
  { path: '**', redirectTo: 'dashboard' }
];