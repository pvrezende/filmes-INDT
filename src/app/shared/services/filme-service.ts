import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environments } from '../../../environments/environments';
import { FilmeResponse } from '../models/Filme';

@Injectable({
  providedIn: 'root',
})
export class FilmeService {

  private http = inject(HttpClient);

  // 🎬 Filmes populares
  getPopularMovies() {
    return this.http.get<FilmeResponse>(
      `${environments.api_url}/movie/popular?api_key=${environments.api_key}&language=pt-BR`
    );
  }

  // 🔥 NOVO: buscar filme por ID (DETALHES)
  getMovieById(id: number) {
    return this.http.get<any>(
      `${environments.api_url}/movie/${id}?api_key=${environments.api_key}&language=pt-BR`
    );
  }

}
