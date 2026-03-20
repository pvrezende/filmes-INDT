import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/User';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private router = inject(Router);

  private users: User[] = [
    { name: 'Patolino', username: '@patolino', password: '123' }
  ];

  // 🔥 Estado do usuário
  currentUser = signal<User | null>(this.initializedUser());

  // 🔥 Estado de autenticação
  authenticated = signal<boolean>(!!this.currentUser());

  private initializedUser(): User | null {
    const storedUser = localStorage.getItem('currentUser');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  // 👤 Usuário atual
  getUser(): User | null {
    return this.currentUser();
  }

  // 🔐 Auth
  isAuthenticated(): boolean {
    return this.authenticated();
  }

  // ✅ Registro
  register(user: User): boolean {
    const userExists = this.users.find(
      (u) => u.username === user.username
    );

    if (userExists) return false;

    this.users.push(user);
    return true;
  }

  // ✅ Login
  login(username: string, password: string): boolean {
    const user = this.users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      this.currentUser.set(user);
      this.authenticated.set(true);

      localStorage.setItem('currentUser', JSON.stringify(user));

      this.router.navigate(['home']);
      return true;
    }

    return false;
  }

  // ✅ Logout
  logout(): void {
    this.currentUser.set(null);
    this.authenticated.set(false);

    localStorage.removeItem('currentUser');

    this.router.navigate(['login']);
  }

  // ❤️ ===== FAVORITOS =====

  private getFavoritesKey(): string | null {
    const user = this.currentUser();
    return user ? `favorites_${user.username}` : null;
  }

  getFavorites(): any[] {
    const key = this.getFavoritesKey();
    if (!key) return [];

    return JSON.parse(localStorage.getItem(key) || '[]');
  }

  isFavorite(movieId: number): boolean {
    const favorites = this.getFavorites();
    return favorites.some((m: any) => m.id === movieId);
  }

  toggleFavorite(movie: any): void {
    const key = this.getFavoritesKey();
    if (!key) return;

    let favorites = this.getFavorites();

    const exists = favorites.find((m: any) => m.id === movie.id);

    if (exists) {
      favorites = favorites.filter((m: any) => m.id !== movie.id);
    } else {
      favorites.push(movie);
    }

    localStorage.setItem(key, JSON.stringify(favorites));
  }

}
