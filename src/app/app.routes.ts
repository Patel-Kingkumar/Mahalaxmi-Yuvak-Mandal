import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Home – Mahalaxmi Yuvak Mandal', loadComponent: () => import('./pages/home').then(m => m.Home) },
  { path: 'temple', title: 'Temple – Darshan', loadComponent: () => import('./pages/temple').then(m => m.Temple) },
  { path: 'about', title: 'About Us', loadComponent: () => import('./pages/about').then(m => m.About) },
  { path: 'events', title: 'Events', loadComponent: () => import('./pages/events').then(m => m.Events) },
  { path: 'events/:id', title: 'Event Details', loadComponent: () => import('./pages/event-details').then(m => m.EventDetails) },
  { path: 'gallery', title: 'Photo Gallery', loadComponent: () => import('./pages/gallery').then(m => m.Gallery) },
  { path: 'gallery/:id', title: 'Album', loadComponent: () => import('./pages/album').then(m => m.Album) },
  { path: 'padyatra', title: 'Dumas → Dahanu Padyatra', loadComponent: () => import('./pages/padyatra').then(m => m.Padyatra) },
  { path: 'seva', title: 'Seva & Volunteer', loadComponent: () => import('./pages/seva').then(m => m.Seva) },
  { path: 'contact', title: 'Contact Us', loadComponent: () => import('./pages/contact').then(m => m.Contact) },
  { path: 'privacy-policy', title: 'Privacy Policy', loadComponent: () => import('./pages/privacy').then(m => m.Privacy) },
  { path: '**', title: 'Page not found', loadComponent: () => import('./pages/not-found').then(m => m.NotFound) },
];
