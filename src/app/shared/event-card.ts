import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../core/data';
import { LangService } from '../core/lang';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink],
  template: `
    <article class="card ev">
      <div class="ev-img">
        <img [src]="e().img" [alt]="l.pick(e().title)" loading="lazy">
        <span class="date"><b>{{ e().day }}</b>{{ l.month(e().month) }}<small>{{ e().year }}</small></span>
      </div>
      <div class="ev-body">
        <h3>{{ l.pick(e().title) }}</h3>
        <p class="muted">📍 {{ l.pick(e().place) }}</p>
        <a class="btn block" [routerLink]="['/events', e().id]">{{ l.t('btn.details') }} →</a>
      </div>
    </article>`,
})
export class EventCard {
  e = input.required<EventItem>();
  constructor(public l: LangService) {}
}
