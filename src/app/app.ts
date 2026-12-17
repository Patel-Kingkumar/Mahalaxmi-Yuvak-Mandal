import { AfterViewInit, Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LangService, Lang } from './core/lang';
import { ThemeService } from './core/theme';
import { Effects } from './core/effects';
import { IMG, INFO } from './core/data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  l = inject(LangService);
  th = inject(ThemeService);
  private fx = inject(Effects);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  IMG = IMG;
  info = INFO;
  year = new Date().getFullYear();
  open = signal(false);
  themeOpen = signal(false);
  scrolled = signal(false);
  showTop = signal(false);
  progress = signal(0);
  loader = signal<'show' | 'hide' | 'gone'>('show');

  nav = [
    { path: '/', key: 'nav.home' }, { path: '/temple', key: 'nav.temple' }, { path: '/about', key: 'nav.about' },
    { path: '/events', key: 'nav.events' }, { path: '/gallery', key: 'nav.gallery' }, { path: '/padyatra', key: 'nav.padyatra' },
    { path: '/seva', key: 'nav.seva' }, { path: '/contact', key: 'nav.contact' },
  ];
  langs: { code: Lang; label: string }[] = [{ code: 'en', label: 'EN' }, { code: 'hi', label: 'हि' }, { code: 'gu', label: 'ગુ' }];

  constructor() {
    setTimeout(() => this.loader.set('hide'), 700);
    setTimeout(() => this.loader.set('gone'), 1300);
  }

  ngAfterViewInit() { this.fx.init(this.host.nativeElement.querySelector('main')!); this.onScroll(); }

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(y > 20);
    this.showTop.set(y > 500);
    this.progress.set(max > 0 ? (y / max) * 100 : 0);
    if (y < 1200) document.documentElement.style.setProperty('--sy', String(y));
  }

  @HostListener('document:click', ['$event'])
  outside(e: Event) { if (!(e.target as HTMLElement).closest('.theme')) this.themeOpen.set(false); }

  pick(id: string) { this.th.set(id); this.themeOpen.set(false); }
  top() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
