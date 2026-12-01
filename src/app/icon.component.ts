import { Component, input } from '@angular/core';

/** Logos de redes sociales en SVG (decorativos: el texto del enlace da el nombre accesible). */
@Component({
  selector: 'app-icon',
  template: `
@switch (name()) {
  @case ('instagram') {
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs><linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".35" stop-color="#FA7E1E"/><stop offset=".6" stop-color="#D62976"/><stop offset=".85" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)"/>
      <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" stroke-width="1.8"/>
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" stroke-width="1.8"/>
      <circle cx="16.3" cy="7.7" r="1.05" fill="#fff"/>
    </svg>
  }
  @case ('facebook') {
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="6" fill="#1877F2"/>
      <path fill="#fff" d="M13.4 24v-8.6h2.9l.45-3.4H13.4V9.9c0-1 .28-1.66 1.7-1.66h1.8V5.2a24 24 0 0 0-2.63-.14c-2.6 0-4.38 1.59-4.38 4.5V12H7v3.4h2.9V24z"/>
    </svg>
  }
  @case ('linkedin') {
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="5" fill="#0A66C2"/>
      <circle cx="7.1" cy="7.2" r="1.75" fill="#fff"/>
      <rect x="5.6" y="9.7" width="3" height="8.8" fill="#fff"/>
      <path fill="#fff" d="M10.6 9.7h2.86v1.2h.04c.4-.75 1.38-1.45 2.84-1.45 3.03 0 3.6 1.9 3.6 4.4v4.65h-3v-4.12c0-.98-.02-2.25-1.37-2.25-1.38 0-1.6 1.07-1.6 2.18v4.19h-3z"/>
    </svg>
  }
}`,
  host: { class: 'icon' },
})
export class IconComponent {
  name = input.required<'instagram' | 'facebook' | 'linkedin'>();
}
