import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang';

@Component({
  selector: 'app-seva-banner',
  imports: [RouterLink],
  template: `
    <section class="seva-banner">
      <div class="container sb-in">
        <div>
          <h2>{{ l.t('seva.title') }}</h2>
          <p>{{ l.t('seva.sub') }}</p>
        </div>
        <a routerLink="/contact" class="btn light">{{ l.t('btn.join') }} →</a>
      </div>
    </section>`,
})
export class SevaBanner {
  constructor(public l: LangService) {}
}
