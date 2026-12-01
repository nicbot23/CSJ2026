import { Component, HostListener, signal } from '@angular/core';
import { RECUERDOS_2025, Recuerdo } from '../data/recuerdos';

@Component({
  selector: 'app-recuerdos',
  template: `
<section id="recuerdos" class="light memories">
  <div class="wrap">
    <p class="eyebrow dark">Recuerdos · 2025</p><h2>Así vivimos la fiesta</h2>
    <p class="lead">Fotos y videos del Cumpleaños del Señor Jesucristo 2025. Este año, ¡tú también puedes estar en ellos!</p>
    <div class="masonry">
      @for (r of items; track r.src) {
        <figure [class.is-video]="r.tipo === 'video'">
          @if (r.tipo === 'video') {
            <video [src]="r.src" [poster]="r.poster" controls playsinline preload="none" [attr.aria-label]="'Video: ' + r.cap"><track kind="captions" srclang="es" label="Español" [src]="r.src.replace('.mp4', '.vtt')" default></video>
          } @else {
            <button type="button" class="zoom" (click)="abierto.set(r)" [attr.aria-label]="'Ampliar: ' + r.cap">
              <img [src]="r.src" [alt]="r.cap" loading="lazy">
            </button>
          }
          <figcaption>@if (r.tipo === 'video') {<span class="badge">▶ Video</span>} {{ r.cap }}</figcaption>
        </figure>
      }
    </div>
  </div>
</section>
@if (abierto(); as a) {
  <div class="lb" (click)="abierto.set(null)" role="dialog" aria-modal="true" [attr.aria-label]="a.cap">
    <button type="button" aria-label="Cerrar">×</button><img [src]="a.src" [alt]="a.cap"><p>{{ a.cap }}</p>
  </div>
}`,
})
export class RecuerdosComponent {
  items = RECUERDOS_2025;
  abierto = signal<Recuerdo | null>(null);
  @HostListener('document:keydown.escape') cerrar() { this.abierto.set(null); }
}
