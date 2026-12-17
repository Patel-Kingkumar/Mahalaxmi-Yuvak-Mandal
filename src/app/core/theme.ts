import { Injectable, signal } from '@angular/core';

export interface Theme { id: string; name: string; color: string; }
export const THEMES: Theme[] = [
  { id: 'maroon', name: 'Saffron Maroon', color: '#8c1226' },
  { id: 'blue', name: 'Royal Blue', color: '#1e40af' },
  { id: 'sky', name: 'Sky Blue', color: '#0284c7' },
  { id: 'purple', name: 'Royal Purple', color: '#6d28d9' },
  { id: 'orange', name: 'Sunrise Orange', color: '#c2410c' },
];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  themes = THEMES;
  current = signal<string>(THEMES.some(t => t.id === localStorage.getItem('theme')) ? localStorage.getItem('theme')! : 'maroon');
  constructor() { this.apply(this.current()); }

  set(id: string) {
    this.current.set(id);
    localStorage.setItem('theme', id);
    this.apply(id);
  }
  private apply(id: string) {
    document.documentElement.dataset['theme'] = id;
    const c = THEMES.find(t => t.id === id)?.color ?? THEMES[0].color;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c);
  }
}
