import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Tema do PrimeNG com as cores da Pintando o Se7e.
 *
 * Partimos do preset Aura (um dos temas prontos do PrimeNG) e trocamos
 * só o que é da marca: a cor primária e os cantos. Todo o resto
 * (espaçamentos internos, estados, acessibilidade) vem pronto do Aura.
 *
 * O PrimeNG precisa da cor em uma ESCALA (50 a 950), não de um valor só,
 * porque usa tons diferentes para fundo, hover, borda, foco etc.
 * O 600 é exatamente o nosso --royal (#2e4a9e).
 */
export const TemaPintandoOSete = definePreset(Aura, {
  primitive: {
    borderRadius: {
      none: '0',
      xs: '4px',
      sm: '8px',
      md: '8px',  // inputs e botões quadrados = --raio-sm
      lg: '16px', // cards, diálogos = --raio-md
      xl: '28px', // = --raio-lg
    },
  },
  semantic: {
    // Escala royal: "primary" é a cor principal de todos os componentes
    primary: {
      50: '#eef2fb',
      100: '#d9e1f5',
      200: '#b5c4ea',
      300: '#8aa0db',
      400: '#5f7cc9',
      500: '#3d5cb3',
      600: '#2e4a9e', // --royal
      700: '#263d85',
      800: '#1e2f6e', // --royal-escuro
      900: '#18265a',
      950: '#0f1838',
    },
    colorScheme: {
      light: {
        // O Aura usa o tom 500 como cor principal; usamos o 600 (o royal exato)
        primary: {
          color: '{primary.600}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.700}',
          activeColor: '{primary.800}',
        },
      },
    },
  },
});
