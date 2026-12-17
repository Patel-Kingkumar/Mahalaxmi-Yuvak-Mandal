import { Component, computed, signal } from '@angular/core';
import { EVENTS } from '../core/data';
import { LangService } from '../core/lang';
import { EventCard } from '../shared/event-card';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-events',
  imports: [EventCard, PageHead],
  template: `
    <app-page-head [title]="l.t('sec.events')" [gu]="l.sub('sec.events')" />
    <section class="container sec">
      <div class="filters">
        @for (f of filters; track f) {
          <button type="button" [class.on]="filter() === f" (click)="filter.set(f)">{{ f === 'All' ? l.t('ev.all') : f }}</button>
        }
      </div>
      <div class="grid g4">
        @for (e of list(); track e.id) { <app-event-card [e]="e" /> } @empty { <p>{{ l.t('ev.none') }}</p> }
      </div>
    </section>`,
})
export class Events {
  filters = ['All', '2025', '2026'];
  filter = signal('All');
  list = computed(() => this.filter() === 'All' ? EVENTS : EVENTS.filter(e => String(e.year) === this.filter()));
  constructor(public l: LangService) {}
}
