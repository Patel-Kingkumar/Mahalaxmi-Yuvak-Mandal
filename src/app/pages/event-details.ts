import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS, INFO } from '../core/data';
import { LangService } from '../core/lang';
import { EventCard } from '../shared/event-card';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, EventCard, PageHead],
  template: `
    @if (event(); as e) {
      <app-page-head [title]="l.pick(e.title)" [gu]="l.sub3(e.title)" [parent]="l.t('nav.events')" parentLink="/events" />
      <section class="container sec ev-detail">
        <div>
          <img class="banner" [src]="e.img" [alt]="l.pick(e.title)">
          <h2>{{ l.t('ed.about') }}</h2>
          <p>{{ l.pick(e.desc) }}</p>
          <h3>{{ l.t('ed.prog') }}</h3>
          <ul class="timeline">
            @for (p of l.list(e.prog); track $index) { <li>{{ p }}</li> }
          </ul>
        </div>
        <aside class="card side">
          <h3>{{ l.t('ed.details') }}</h3>
          <p><b>📅 {{ l.t('ed.date') }}</b><br>{{ e.day }} {{ l.month(e.month) }} {{ e.year }}</p>
          <p><b>⏰ {{ l.t('ed.time') }}</b><br>{{ l.pick(e.time) }}</p>
          <p><b>📍 {{ l.t('ed.venue') }}</b><br>{{ l.pick(e.place) }}</p>
          <a class="btn block wa" [href]="share(l.pick(e.title))" target="_blank" rel="noopener">💬 {{ l.t('ed.share') }}</a>
          <a class="btn block ghost" routerLink="/events">← {{ l.t('ed.back') }}</a>
        </aside>
      </section>
      <section class="container sec">
        <h2>{{ l.t('ed.more') }}</h2>
        <div class="grid g4">
          @for (r of related(); track r.id) { <app-event-card [e]="r" /> }
        </div>
      </section>
    } @else {
      <app-page-head [title]="l.t('ed.nf')" />
      <section class="container sec center"><p>{{ l.t('ed.nfp') }}</p><a class="btn" routerLink="/events">{{ l.t('btn.viewAll') }}</a></section>
    }`,
})
export class EventDetails {
  id = input.required<string>();
  event = computed(() => EVENTS.find(e => e.id === this.id()));
  related = computed(() => EVENTS.filter(e => e.id !== this.id()).slice(0, 4));
  constructor(public l: LangService) {}
  share(t: string) { return `${INFO.whatsapp}?text=${encodeURIComponent(t + ' – ' + this.l.t('nav.home') + ' · Mahalaxmi Yuvak Mandal, Dumas')}`; }
}
