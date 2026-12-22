import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';

import { routes } from './app.routes';
import { TemaPintandoOSete } from './tema-primeng';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: TemaPintandoOSete,
        options: {
          // Sem modo escuro automático: o PrimeNG só escurece se esta classe
          // existir no <html>, e nós nunca a colocamos. O site é sempre claro.
          darkModeSelector: '.modo-escuro',
        },
      },
    }),
  ],
};
