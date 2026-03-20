import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-card-filme',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-filme.html',
})
export class CardFilme {

  @Input() movie: any;

  private router = inject(Router);
  authService = inject(AuthService);

  // 🎬 ir para detalhes
  goToDetails() {
    this.router.navigate(['/movie', this.movie.id]);
  }

  // ❤️ favoritar/desfavoritar
  toggleFavorite(event: Event) {
    event.stopPropagation(); // evita abrir detalhes
    this.authService.toggleFavorite(this.movie);
  }

}
