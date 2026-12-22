import { Component } from '@angular/core';
import { Button } from 'primeng/button';

/**
 * Página /estilo: guia de estilo do site.
 * Mostra tokens e componentes funcionando, para validar o visual com a dona da loja.
 */
@Component({
  imports: [Button],
  selector: 'app-estilo',
  styleUrl: './estilo.scss',
  templateUrl: './estilo.html',
})
export class Estilo {
  protected readonly cores = [
    'royal', 'royal-escuro', 'laranja', 'laranja-forte', 'ciano', 'amarelo', 'verde',
    'azul-fachada', 'lilas', 'rosa', 'menta', 'creme', 'superficie', 'tinta', 'tinta-suave',
  ];
}
