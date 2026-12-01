import { Component } from '@angular/core';
import { DEPARTAMENTO, SEDES, Sede } from '../data/sedes';

@Component({
  selector: 'app-sedes',
  template: `
<section id="sedes" class="light sedes">
  <div class="wrap">
    <p class="eyebrow dark">Nuestras sedes · Nariño, Putumayo y Cauca</p><h2>Encuéntranos cerca de ti</h2>
    <p class="lead">Durante todo el año te esperamos en cualquiera de nuestras sedes. Llama o escribe por WhatsApp y te contamos cómo llegar.</p>
    <div class="sedes-grid">
      <div class="divisiones">
        @for (d of divisiones; track d.nombre) {
          <div class="division">
            <h3>{{ d.nombre }}</h3>
            <ul>
              @for (s of d.sedes; track s.nombre) {
                <li>
                  <div class="sede-txt"><b>{{ s.nombre }}</b>@if (s.direccion) {<span>{{ s.direccion }}@if (s.ciudad !== 'Pasto') { · {{ s.ciudad }}}</span>}</div>
                  <div class="sede-act">
                    @for (t of s.telefonos; track t) {
                      @if (fijo(t)) {
                        <a [href]="'tel:+57' + t" [attr.aria-label]="fmt(t) + ', llamar a sede ' + s.nombre">{{ fmt(t) }}</a>
                      } @else {
                        <a [href]="'https://wa.me/57' + t" target="_blank" rel="noopener" [attr.aria-label]="fmt(t) + ', WhatsApp sede ' + s.nombre">{{ fmt(t) }}</a>
                      }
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
    </div>
  </div>
</section>`,
})
export class SedesComponent {
  divisiones = SEDES;
  /** Fijos colombianos: empiezan por 60 (indicativo de ciudad). */
  fijo(t: string) { return t.startsWith('60'); }
  fmt(t: string) { return this.fijo(t) ? t.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2 $3') : t.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3'); }
  mapa(s: Sede) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${s.direccion}, ${s.ciudad}, ${DEPARTAMENTO[s.ciudad] ?? 'Nariño'}`);
  }
}
