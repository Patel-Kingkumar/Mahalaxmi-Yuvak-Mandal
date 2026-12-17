import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALBUMS, EVENTS, IMG } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';
import { SevaBanner } from '../shared/seva-banner';

@Component({
  selector: 'app-padyatra',
  imports: [RouterLink, PageHead, SevaBanner],
  template: `
    <app-page-head [title]="l.t('p.padyatra')" [gu]="l.sub('p.padyatra')" />
    <section class="container sec two-col">
      <img class="banner" [src]="IMG.padyatra" [alt]="l.t('nav.padyatra')">
      <div>
        <h2>{{ l.t('pd.h') }}</h2>
        <p>{{ l.t('pd.p') }}</p>
        <div class="stats">
          <div><b>{{ ev.day }} {{ l.month(ev.month) }} {{ ev.year }}</b><span>{{ l.t('pd.next') }}</span></div>
          <div><b>{{ l.t('pd.distv') }}</b><span>{{ l.t('pd.dist') }}</span></div>
          <div><b>{{ l.t('pd.durv') }}</b><span>{{ l.t('pd.dur') }}</span></div>
        </div>
        <a routerLink="/events/dumas-dahanu-padyatra" class="btn">{{ l.t('pd.view') }}</a>
      </div>
    </section>
    <section class="container sec">
      <h2>{{ l.t('pd.route') }}</h2>
      <ul class="timeline">
        @for (p of l.list(ev.prog); track $index) { <li>{{ p }}</li> }
      </ul>
    </section>
    <section class="container sec">
      <h2>{{ l.t('pd.photos') }}</h2>
      <div class="grid g4">
        @for (p of photos; track p) { <a class="card tile" routerLink="/gallery/padyatra"><img [src]="p" [alt]="l.t('pd.photos')" loading="lazy"></a> }
      </div>
    </section>
    <app-seva-banner />`,
})
export class Padyatra {
  IMG = IMG;
  ev = EVENTS.find(e => e.id === 'dumas-dahanu-padyatra')!;
  photos = ALBUMS.find(a => a.id === 'padyatra')!.photos.slice(1, 5);
  constructor(public l: LangService) {}
}
