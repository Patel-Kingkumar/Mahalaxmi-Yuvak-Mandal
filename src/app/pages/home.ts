import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALBUMS, EVENTS, IMG, INFO, QUICK, SEVAS } from '../core/data';
import { LangService } from '../core/lang';
import { EventCard } from '../shared/event-card';
import { SevaBanner } from '../shared/seva-banner';

@Component({
  selector: 'app-home',
  imports: [RouterLink, EventCard, SevaBanner],
  template: `
    <div class="ticker" aria-hidden="true">
      <div class="tk-track">
        @for (r of [0, 1]; track r) {
          <div class="tk">
            <span>{{ l.t('tk.bless') }}</span>
            @for (t of ticker(); track $index) { <span>✦ {{ t }}</span> }
          </div>
        }
      </div>
    </div>

    <section class="hero">
      <div class="hero-bg"><img [src]="IMG.hero" alt="" fetchpriority="high"></div>
      <div class="sparks" aria-hidden="true">
        @for (p of sparks; track $index) {
          <span [style.left.%]="p.x" [style.font-size.px]="p.s" [style.animation-delay.s]="-p.d" [style.animation-duration.s]="p.t">{{ $index % 3 === 0 ? '✿' : '✦' }}</span>
        }
      </div>
      <div class="hero-in container">
        <div class="hero-text">
          <span class="jay">{{ l.t('hero.jay') }}</span>
          <h1>{{ l.t('hero.title') }}</h1>
          <p>{{ l.t('hero.line') }}</p>
          <div class="hero-cta">
            <a routerLink="/events" class="btn light">{{ l.t('sec.events') }} →</a>
            <a routerLink="/contact" class="btn ghost-w">{{ l.t('btn.join') }}</a>
          </div>
        </div>
        <aside class="hero-card tilt">
          <img [src]="IMG.mataji" [alt]="l.t('hero.title')">
          <div>
            <h2>{{ l.t('temple.name') }}</h2>
            <p>{{ l.t('loc') }}</p>
            <small>{{ l.t('motto') }}</small>
          </div>
        </aside>
      </div>
    </section>

    <section class="container quick">
      @for (q of quick; track q.k) {
        @if (q.link === 'wa') {
          <a class="card q" [href]="info.whatsapp" target="_blank" rel="noopener"><i>{{ q.icon }}</i><b>{{ l.t(q.k) }}</b><small>{{ l.sub(q.k) }}</small></a>
        } @else {
          <a class="card q" [routerLink]="q.link"><i>{{ q.icon }}</i><b>{{ l.t(q.k) }}</b><small>{{ l.sub(q.k) }}</small></a>
        }
      }
    </section>

    <section class="stats-band">
      <div class="container stat-grid">
        @for (s of stats; track s.k) {
          <div class="stat"><b data-suffix="+" [attr.data-count]="s.n">0</b><span>{{ l.t(s.k) }}</span></div>
        }
      </div>
    </section>

    <section class="container sec">
      <div class="sec-head">
        <h2>📅 {{ l.t('sec.events') }} <small>{{ l.sub('sec.events') }}</small></h2>
        <a routerLink="/events" class="btn sm">{{ l.t('btn.viewAll') }} →</a>
      </div>
      <div class="grid g5">
        @for (e of events; track e.id) { <app-event-card [e]="e" /> }
      </div>
    </section>

    <section class="about-band">
      <div class="container about-grid">
        <img class="blob" [src]="IMG.about" [alt]="l.t('temple.name')">
        <div>
          <h2>🪷 {{ l.t('sec.about') }}</h2>
          <p>{{ l.t('about.p1') }}</p>
          <div class="chips">
            @for (s of sevas; track $index) { <span><i>{{ s.icon }}</i>{{ l.pick(s.title) }}<small>{{ l.sub3(s.title) }}</small></span> }
          </div>
          <a routerLink="/about" class="btn">{{ l.t('btn.more') }} →</a>
        </div>
      </div>
    </section>

    <section class="container sec">
      <div class="sec-head">
        <h2>📷 {{ l.t('sec.gallery') }} <small>{{ l.sub('sec.gallery') }}</small></h2>
        <a routerLink="/gallery" class="btn sm">{{ l.t('btn.gallery') }} →</a>
      </div>
      <div class="grid g5">
        @for (a of albums; track a.id) {
          <a class="card tile" [routerLink]="['/gallery', a.id]">
            <img [src]="a.cover" [alt]="l.pick(a.title)" loading="lazy">
            <span>{{ l.pick(a.title) }} <i>→</i></span>
          </a>
        }
      </div>
    </section>

    <app-seva-banner />
  `,
})
export class Home {
  events = EVENTS;
  albums = ALBUMS;
  quick = QUICK;
  sevas = SEVAS;
  info = INFO;
  IMG = IMG;
  ticker = computed(() => EVENTS.map(e => `${e.day} ${this.l.month(e.month)} ${e.year} – ${this.l.pick(e.title)}`));
  stats = [{ n: 15, k: 'st.years' }, { n: 500, k: 'st.vol' }, { n: 40, k: 'st.events' }, { n: 10000, k: 'st.dev' }];
  sparks = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37 + 8) % 100, d: (i * 0.9) % 9, s: 10 + ((i * 7) % 14), t: 9 + ((i * 3) % 7) }));
  constructor(public l: LangService) {}
}
