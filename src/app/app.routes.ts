import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Hero } from './pages/hero/hero';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guard';

export const routes: Routes = [

  // 🏠 Página inicial (pública)
  {
    path: '',
    component: Hero,
    canActivate: [publicGuard]
  },

  // 🔐 Login (não acessa se já estiver logado)
  {
    path: 'login',
    component: Login,
    canActivate: [publicGuard]
  },

  // 🎬 Home (protegida)
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },

  // 🎥 Detalhes do filme (corrigido para sua estrutura atual)
  {
    path: 'movie/:id',
    loadComponent: () =>
      import('./pages/movies-details/movies-details')
        .then((c) => c.MovieDetails),
    canActivate: [authGuard]
  },

  // 🔁 Redirecionamento padrão (rota vazia desconhecida)
  {
    path: '',
    pathMatch: 'full',
    redirectTo: ''
  },

  // 🚨 Rota coringa (404)
  {
    path: '**',
    redirectTo: ''
  }

];
