import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IMG, SEVAS, TEAM } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';
import { SevaBanner } from '../shared/seva-banner';

@Component({
  selector: 'app-about',
  imports: [RouterLink, PageHead, SevaBanner],
  template: `
    <app-page-head [title]="l.t('sec.about')" [gu]="l.sub('sec.about')" />
    <section class="container sec two-col">
      <img class="banner" [src]="IMG.about" [alt]="l.t('temple.name')">
      <div>
        <h2>{{ l.t('about.who') }}</h2>
        <p>{{ l.t('about.p1') }}</p>
        <p>{{ l.t('about.p2') }}</p>
        <a routerLink="/events" class="btn">{{ l.t('about.events') }}</a>
      </div>
    </section>
    <section class="container sec">
      <h2>{{ l.t('about.do') }}</h2>
      <div class="grid g5">
        @for (s of sevas; track $index) { <div class="card pad center"><i class="big-i">{{ s.icon }}</i><h3>{{ l.pick(s.title) }}</h3><p class="muted">{{ l.pick(s.text) }}</p></div> }
      </div>
    </section>
    <section class="container sec">
      <h2>{{ l.t('about.team') }}</h2>
      <div class="grid g4">
        @for (t of team; track $index) {
          <div class="card team"><img [src]="t.img" [alt]="l.pick(t.role)"><h3>{{ l.t('team.name') }}</h3><p class="muted">{{ l.pick(t.role) }}</p></div>
        }
      </div>
    </section>
    <app-seva-banner />`,
})
export class About { IMG = IMG; sevas = SEVAS; team = TEAM; constructor(public l: LangService) {} }
