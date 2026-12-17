import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALBUMS } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink, PageHead],
  template: `
    <app-page-head [title]="l.t('p.gallery')" [gu]="l.sub('p.gallery')" />
    <section class="container sec">
      <div class="grid g3">
        @for (a of albums; track a.id) {
          <a class="card tile big" [routerLink]="['/gallery', a.id]">
            <img [src]="a.cover" [alt]="l.pick(a.title)" loading="lazy">
            <span>{{ l.pick(a.title) }} <small>· {{ a.photos.length }} {{ l.t('g.photos') }}</small></span>
          </a>
        }
      </div>
    </section>`,
})
export class Gallery { albums = ALBUMS; constructor(public l: LangService) {} }
