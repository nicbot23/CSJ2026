import { Injectable, NgZone, inject, signal } from '@angular/core';

/** Shared scroll position (one listener, one update per frame) for the scroll-driven scenes. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly y = signal(0);
  readonly vh = signal(typeof window !== 'undefined' ? window.innerHeight : 800);
  readonly reducedMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private ticking = false;

  constructor() {
    const zone = inject(NgZone);
    if (typeof window === 'undefined') return;
    if (this.reducedMotion) document.documentElement.classList.add('rm');
    const update = () => {
      this.ticking = false;
      zone.run(() => { this.y.set(window.scrollY); this.vh.set(window.innerHeight); });
    };
    zone.runOutsideAngular(() => {
      const onScroll = () => { if (!this.ticking) { this.ticking = true; requestAnimationFrame(update); } };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
    });
    update();
  }

  /** 0→1 progress of a tall pinned section. */
  progress(el: HTMLElement): number {
    this.y(); // dependency so computed() re-evaluates on scroll
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, -r.top / (r.height - this.vh())));
  }
}
