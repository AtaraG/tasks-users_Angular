import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // שינוי כאן
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // וגם כאן
    provideRouter(routes), 
    provideClientHydration(withEventReplay())
  ]
};
