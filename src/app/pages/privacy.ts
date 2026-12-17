import { Component } from '@angular/core';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-privacy',
  imports: [PageHead],
  template: `
    <app-page-head [title]="l.t('p.privacy')" [gu]="l.sub('p.privacy')" />
    <section class="container sec narrow prose">
      <p>{{ l.t('pv.p0') }}</p>
      <h3>{{ l.t('pv.h1') }}</h3><p>{{ l.t('pv.p1') }}</p>
      <h3>{{ l.t('pv.h2') }}</h3><p>{{ l.t('pv.p2') }}</p>
      <h3>{{ l.t('pv.h3') }}</h3><p>{{ l.t('pv.p3') }}</p>
    </section>`,
})
export class Privacy { constructor(public l: LangService) {} }
