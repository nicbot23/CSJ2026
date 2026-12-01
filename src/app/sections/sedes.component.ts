import { Component, HostListener, signal } from '@angular/core';
import { SEDES, Sede } from '../data/sedes';

@Component({
  selector: 'app-sedes',
  template: `
<section id="sedes" class="light sedes">
  <div class="wrap">
    <p class="eyebrow dark">Nuestras sedes en Pasto</p><h2>Encuéntranos cerca de ti</h2>
    <p class="lead">Durante todo el año te esperamos en cualquiera de nuestras sedes. Llama o escribe por WhatsApp y te contamos cómo llegar.</p>
    <div class="sedes-grid">
      <div class="divisiones">
        @for (d of divisiones; track d.nombre) {
          <div class="division">
            <h3>{{ d.nombre }}</h3>
            <ul>
              @for (s of d.sedes; track s.nombre) {
                <li>
                  <div class="sede-txt"><b>{{ s.nombre }}</b>@if (s.direccion) {<span>{{ s.direccion }}</span>}</div>
                  <div class="sede-act">
                    @for (t of s.telefonos; track t) {
                      <a [href]="'https://wa.me/57' + t" target="_blank" rel="noopener" [attr.aria-label]="fmt(t) + ', WhatsApp sede ' + s.nombre">{{ fmt(t) }}</a>
                    }
                    @if (s.direccion) {
                      <a class="ico" [href]="mapa(s)" target="_blank" rel="noopener" [attr.aria-label]="'Ver ' + s.nombre + ' en el mapa'">📍</a>
                    }
                  </div>
                </li>
              }
            </ul>
          </div>
        }
      </div>
      <figure class="volante">
        <button type="button" class="zoom" (click)="ver.set(true)" aria-label="Ampliar el volante de sedes">
          <img src="img/sedes.webp" alt="Volante con la lista de sedes en Pasto por división" loading="lazy">
        </button>
        <figcaption>Toca para ampliar el volante</figcaption>
      </figure>
    </div>
  </div>
</section>
@if (ver()) {
  <div class="lb" (click)="ver.set(false)" role="dialog" aria-modal="true" aria-label="Volante de sedes">
    <button type="button" aria-label="Cerrar">×</button><img src="img/sedes.webp" alt="Volante con la lista de sedes en Pasto">
  </div>
}`,
})
export class SedesComponent {
  divisiones = SEDES;
  ver = signal(false);
  @HostListener('document:keydown.escape') cerrar() { this.ver.set(false); }
  fmt(t: string) { return t.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3'); }
  mapa(s: Sede) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${s.direccion}, ${s.nombre}, Pasto, Nariño`);
  }
}
