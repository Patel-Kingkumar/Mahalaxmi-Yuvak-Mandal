import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { INFO } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-contact',
  imports: [PageHead],
  template: `
    <app-page-head [title]="l.t('p.contact')" [gu]="l.sub('p.contact')" />
    <section class="container sec">
      <h2>{{ l.t('c.get') }}</h2>
      <div class="grid g3">
        <div class="card pad center"><i class="big-i">📍</i><h3>{{ l.t('c.addr') }}</h3><p class="muted">{{ l.t('c.addrv') }}</p></div>
        <a class="card pad center" [href]="'tel:' + info.phone"><i class="big-i">📞</i><h3>{{ l.t('c.phone') }}</h3><p class="muted">{{ info.phone }}</p></a>
        <a class="card pad center" [href]="'mailto:' + info.email"><i class="big-i">✉️</i><h3>{{ l.t('c.email') }}</h3><p class="muted">{{ info.email }}</p></a>
      </div>
      <p class="center cta-row">
        <a class="btn" [href]="'tel:' + info.phone">📞 {{ l.t('c.call') }}</a>
        <a class="btn wa" [href]="info.whatsapp" target="_blank" rel="noopener">💬 {{ l.t('f.wa') }}</a>
      </p>
    </section>

    <section class="container sec two-col">
      <div>
        <h2>{{ l.t('c.hours') }}</h2>
        <table class="tbl">
          <tr><th>{{ l.t('c.h1') }}</th><td>{{ l.t('c.h1v') }}</td></tr>
          <tr><th>{{ l.t('c.h2') }}</th><td>{{ l.t('c.h2v') }}</td></tr>
        </table>
      </div>
      <div>
        <h2>{{ l.t('c.join') }}</h2>
        <ul class="timeline">
          <li>{{ l.t('c.j1') }}</li>
          <li>{{ l.t('c.j2') }}</li>
          <li>{{ l.t('c.j3') }}</li>
        </ul>
      </div>
    </section>

    <section class="container sec">
      <h2>{{ l.t('c.map') }}</h2>
      <div class="map-wrap">
        <iframe [src]="map" title="Mahalaxmi Mataji Temple, Dumas, Surat" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
    </section>`,
})
export class Contact {
  info = INFO;
  map = inject(DomSanitizer).bypassSecurityTrustResourceUrl(INFO.mapEmbed);
  constructor(public l: LangService) {}
}
