import { ApplicationConfig, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { provideServiceWorker } from '@angular/service-worker';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getAnalytics, provideAnalytics, ScreenTrackingService, UserTrackingService } from '@angular/fire/analytics';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideHttpClient(),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }), 
    provideFirebaseApp(() => initializeApp({
      projectId: "six-notes-3640e",
      appId: "1:531000036596:web:d3cb202fed6b7aff2062a1",
      storageBucket: "six-notes-3640e.firebasestorage.app",
      apiKey: "AIzaSyC5kg0TnNAJlubSXTEhNDiGg20stjbLTpo",
      authDomain: "six-notes-3640e.firebaseapp.com",
      messagingSenderId: "531000036596",
      measurementId: "G-4EK5WCVC69",
    })),
    provideAuth(() => getAuth()),
    provideAnalytics(() => getAnalytics()),
    ScreenTrackingService,
    UserTrackingService,
    provideFirestore(() => getFirestore())
  ]
};
