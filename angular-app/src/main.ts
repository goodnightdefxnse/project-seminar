import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { App } from './app';
import { routes } from './routes';

bootstrapApplication(App, {
  providers: [provideRouter(routes, withHashLocation(), withInMemoryScrolling({ scrollPositionRestoration: 'top' }))],
}).catch(console.error);

