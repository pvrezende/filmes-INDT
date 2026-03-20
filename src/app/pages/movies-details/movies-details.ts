import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FilmeService } from '../../shared/services/filme-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css'
})
export class MovieDetails {

  private route = inject(ActivatedRoute);
  private filmeService = inject(FilmeService);

  // 🔥 pega o ID da URL
  movieId = this.route.snapshot.params['id'];

  // 🔥 busca o filme
  movieResource = rxResource({
    stream: () => this.filmeService.getMovieById(this.movieId)
  });

}
