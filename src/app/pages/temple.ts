import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IMG } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-temple',
  imports: [RouterLink, PageHead],
  template: `
    <app-page-head [title]="l.t('temple.name')" [gu]="l.sub('temple.name')" />
    <section class="container sec two-col">
      <img class="banner" [src]="IMG.temple" [alt]="l.t('temple.name')">
      <div>
        <h2>{{ l.t('t.h') }}</h2>
        <!-- Timings are dummy values – update them in src/app/core/lang.ts (keys t.v1 – t.v4) -->
        <table class="tbl">
          <tr><th>{{ l.t('t.mangla') }}</th><td>{{ l.t('t.v1') }}</td></tr>
          <tr><th>{{ l.t('t.dm') }}</th><td>{{ l.t('t.v2') }}</td></tr>
          <tr><th>{{ l.t('t.de') }}</th><td>{{ l.t('t.v3') }}</td></tr>
          <tr><th>{{ l.t('t.sa') }}</th><td>{{ l.t('t.v4') }}</td></tr>
        </table>
        <h3>{{ l.t('t.visit') }}</h3>
        <p>{{ l.t('t.visitp') }}</p>
        <a class="btn" routerLink="/contact">{{ l.t('t.get') }}</a>
      </div>
    </section>`,
})
export class Temple { IMG = IMG; constructor(public l: LangService) {} }
