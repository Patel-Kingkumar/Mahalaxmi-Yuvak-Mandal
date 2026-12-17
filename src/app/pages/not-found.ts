import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="container sec center nf">
      <h1>404</h1>
      <p>{{ l.t('nf.p') }}</p>
      <a routerLink="/" class="btn">{{ l.t('nf.btn') }}</a>
    </section>`,
})
export class NotFound { constructor(public l: LangService) {} }
