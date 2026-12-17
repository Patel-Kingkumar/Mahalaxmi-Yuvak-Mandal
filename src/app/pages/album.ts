import { Component, HostListener, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALBUMS } from '../core/data';
import { LangService } from '../core/lang';
import { PageHead } from '../shared/page-head';

@Component({
  selector: 'app-album',
  imports: [RouterLink, PageHead],
  template: `
    @if (album(); as a) {
      <app-page-head [title]="l.pick(a.title)" [gu]="l.sub3(a.title)" [parent]="l.t('nav.gallery')" parentLink="/gallery" />
      <section class="container sec">
        <div class="grid g4">
          @for (p of a.photos; track $index) {
            <button type="button" class="card tile btn-reset" (click)="open.set($index)"><img [src]="p" [alt]="l.pick(a.title) + ' ' + ($index + 1)" loading="lazy"></button>
          }
        </div>
        <p class="center"><a routerLink="/gallery" class="btn ghost">{{ l.t('g.all') }}</a></p>
      </section>

      @if (open() !== null) {
        <div class="lightbox" (click)="open.set(null)" role="dialog" aria-modal="true">
          <button type="button" class="lb-x" (click)="open.set(null)" aria-label="Close">✕</button>
          <button type="button" class="lb-n prev" (click)="move(-1, $event)" aria-label="Previous">‹</button>
          <img [src]="a.photos[open()!]" [alt]="l.pick(a.title)" (click)="$event.stopPropagation()">
          <button type="button" class="lb-n next" (click)="move(1, $event)" aria-label="Next">›</button>
          <span class="lb-c">{{ open()! + 1 }} / {{ a.photos.length }}</span>
        </div>
      }
    } @else {
      <app-page-head [title]="l.t('g.nf')" />
      <section class="container sec center"><a class="btn" routerLink="/gallery">{{ l.t('g.back') }}</a></section>
    }`,
})
export class Album {
  id = input.required<string>();
  open = signal<number | null>(null);
  album = computed(() => ALBUMS.find(a => a.id === this.id()));
  constructor(public l: LangService) {}

  move(d: number, ev?: Event) {
    ev?.stopPropagation();
    const n = this.album()?.photos.length ?? 0, c = this.open();
    if (c !== null && n) this.open.set((c + d + n) % n);
  }
  @HostListener('document:keydown', ['$event'])
  key(e: KeyboardEvent) {
    if (this.open() === null) return;
    if (e.key === 'Escape') this.open.set(null);
    if (e.key === 'ArrowRight') this.move(1);
    if (e.key === 'ArrowLeft') this.move(-1);
  }
}
