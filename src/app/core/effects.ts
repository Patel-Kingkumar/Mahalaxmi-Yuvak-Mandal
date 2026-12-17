import { Injectable } from '@angular/core';

const REVEAL = [
  'main .card', 'main .sec-head', 'main .sec > h2', 'main .sec > .container > h2', 'main .page-head .container > *',
  'main .timeline li', 'main .banner', 'main .blob', 'main .stats > div', 'main .chips span', 'main .form',
  'main .two-col > div', 'main .about-grid > div', 'main .tbl', 'main .sb-in', 'main .stat', 'main .filters', 'main .ok',
].join(',');
const TILT = 'main .ev, main .q, main .tile, main .vid, main .team';

/** Scroll-reveal, number counters and 3D hover tilt for everything inside <main>. */
@Injectable({ providedIn: 'root' })
export class Effects {
  private io?: IntersectionObserver;
  private raf = 0;
  private cur?: HTMLElement;

  init(main: HTMLElement) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('in');
        this.io!.unobserve(el);
        if (el.dataset['count']) this.count(el);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    const scan = () => {
      main.querySelectorAll<HTMLElement>(REVEAL + ',[data-count]').forEach(el => {
        if (el.dataset['fx']) return;
        el.dataset['fx'] = '1';
        if (reduce) { el.classList.add('in'); if (el.dataset['count']) this.count(el, true); return; }
        const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        el.style.setProperty('--d', `${Math.min(i, 7) * 80}ms`);
        el.classList.add('rv');
        this.io!.observe(el);
      });
      main.querySelectorAll<HTMLElement>(TILT).forEach(el => el.classList.add('tilt'));
    };
    scan();
    new MutationObserver(() => { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(scan); })
      .observe(main, { childList: true, subtree: true });

    if (!reduce && matchMedia('(hover: hover)').matches) {
      document.addEventListener('pointermove', ev => {
        if (ev.pointerType !== 'mouse') return;
        const t = (ev.target as HTMLElement).closest?.('.tilt') as HTMLElement | null;
        if (this.cur && this.cur !== t) this.reset(this.cur);
        if (!t) { this.cur = undefined; return; }
        const r = t.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        t.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
        t.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
        t.style.setProperty('--ty', '-4px');
        this.cur = t;
      }, { passive: true });
    }
  }

  private reset(el: HTMLElement) { ['--rx', '--ry', '--ty'].forEach(p => el.style.removeProperty(p)); }

  private count(el: HTMLElement, instant = false) {
    const to = Number(el.dataset['count']), suf = el.dataset['suffix'] ?? '';
    if (instant) { el.textContent = to.toLocaleString('en-IN') + suf; return; }
    const t0 = performance.now(), dur = 1700;
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased).toLocaleString('en-IN') + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
