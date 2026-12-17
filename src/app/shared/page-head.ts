import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang';

@Component({
  selector: 'app-page-head',
  imports: [RouterLink],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs"><a routerLink="/">{{ l.t('nav.home') }}</a> / @if (parent()) { <a [routerLink]="parentLink()">{{ parent() }}</a> / } <span>{{ title() }}</span></nav>
        <h1>{{ title() }}</h1>
        @if (gu()) { <p class="gu">{{ gu() }}</p> }
      </div>
    </section>`,
})
export class PageHead {
  title = input.required<string>();
  gu = input<string>('');
  parent = input<string>('');
  parentLink = input<string>('/');
  constructor(public l: LangService) {}
}
