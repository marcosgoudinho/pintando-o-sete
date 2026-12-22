import { Routes } from '@angular/router';

/**
 * Rotas do site. Cada página usa loadComponent (lazy loading):
 * o código dela só é baixado quando alguém acessa a URL.
 */
export const routes: Routes = [
  {
    path: '',
    title: 'Pintando o Se7e | Presentes criativos e afetivos',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'estilo',
    title: 'Guia de estilo | Pintando o Se7e',
    loadComponent: () => import('./features/estilo/estilo').then((m) => m.Estilo),
  },
  // Qualquer URL desconhecida volta para a página inicial
  { path: '**', redirectTo: '' },
];
