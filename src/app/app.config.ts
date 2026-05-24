import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideStore } from '@ngrx/store';

import { routes } from './app.routes';
import { eventReducer } from './store/reducers/event.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideStore({
      events: eventReducer
    })
  ]
};