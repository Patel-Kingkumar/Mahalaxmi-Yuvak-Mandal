import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SEVAS } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-seva',
  imports: [RouterLink, PageHead],
  template: `
    <app-page-head [title]="l.t('p.seva')" [gu]="l.sub('p.seva')" />
    <section class="container sec">
      <div class="grid g5">
        @for (s of sevas; track $index) { <div class="card pad center"><i class="big-i">{{ s.icon }}</i><h3>{{ l.pick(s.title) }}</h3><small>{{ l.sub3(s.title) }}</small><p class="muted">{{ l.pick(s.text) }}</p></div> }
      </div>
    </section>
    <section class="container sec">
      <h2>{{ l.t('sv.how') }}</h2>
      <div class="grid g3 steps">
        @for (n of [1, 2, 3]; track n) {
          <div class="card pad step"><span class="no">{{ n }}</span><h3>{{ l.t('sv.s' + n + 't') }}</h3><p class="muted">{{ l.t('sv.s' + n + 'p') }}</p></div>
        }
      </div>
    </section>
    <section class="container sec">
      <div class="quote"><p>{{ l.t('sv.q') }}</p><a routerLink="/contact" class="btn light">{{ l.t('sv.cta') }}</a></div>
    </section>`,
})
export class Seva { sevas = SEVAS; constructor(public l: LangService) {} }
