import { Component, OnDestroy, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { EVENTO } from '../data/evento';

type Funcion = (typeof EVENTO.fiesta.funciones)[number];
const ms = (f: Funcion) => new Date(f.inicio + ':00-05:00').getTime();

@Component({
  selector: 'app-cuando',
  template: `
<section id="cuando" class="when" aria-labelledby="cuando-t">
  <div class="wrap">
    <p class="eyebrow">Cuándo y dónde</p><h2 id="cuando-t">Te esperamos</h2>
    @if (estado()) {
      <p class="count done" aria-live="polite">{{ estado() }}</p>
    } @else {
      <p class="count-label">Faltan para la {{ proxima()?.nombre?.toLowerCase() }} ({{ proxima()?.hora }})</p>
      <div class="count" role="timer" [attr.aria-label]="'Cuenta regresiva para la ' + proxima()?.nombre">
        @for (u of unidades(); track u.l) {<div><b>{{ u.v }}</b><span>{{ u.l }}</span></div>}
      </div>
    }
    <div class="nights">
      <article><p class="say">7 de diciembre</p><h3>Noche de Velitas</h3><p>Encendemos la luz en cada hogar. Un altar de fe, perdón y reconciliación en familia.</p>
        <dl><div><dt>Fecha</dt><dd>{{ E.velitas.fecha }}</dd></div><div><dt>Lugar</dt><dd>{{ E.velitas.lugar }}</dd></div></dl></article>
      <article class="main"><p class="say">8 de diciembre · Dos funciones</p><h3>La Gran Fiesta de Cumpleaños</h3><p>Cantamos juntos el “Feliz Cumpleaños” al Señor Jesucristo. Música, obra de teatro, danzas y las 7 vueltas de victoria. !Elige la función que mejor se adapte a ti!.</p>
        <dl><div class="full"><dt>Fecha</dt><dd>{{ F.fecha }}</dd></div>
          <div class="full"><dt>Lugar</dt><dd>{{ F.lugar }}<small>{{ F.direccion }}</small></dd></div></dl>
        <ul class="funciones" aria-label="Horarios">
          @for (f of F.funciones; track f.inicio) {
            <li><span>{{ f.nombre }}</span><b>{{ f.hora }}</b>
              <button type="button" class="mini" (click)="calendario(f)" [attr.aria-label]="'Agregar la ' + f.nombre + ' de las ' + f.hora + ' a mi calendario'">+ Calendario</button></li>
          }
        </ul>
      </article>
    </div>
    <div class="place">
      <div class="map"><iframe [src]="mapSrc" [title]="'Mapa: ' + F.lugar + ', Pasto'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      <div class="place-info"><p class="say">Cómo llegar</p><h3>{{ F.lugar }}</h3><p>{{ F.direccion }}</p>
        <p class="hint">A una cuadra del Centro Comercial Unicentro. Llega con tiempo: el ingreso empieza antes de cada función.</p>
        <div class="actions"><a class="btn" [href]="E.mapa" target="_blank" rel="noopener">Abrir en Google Maps<span class="sr"> (se abre en otra pestaña)</span></a><a class="btn ghost" [href]="E.waze" target="_blank" rel="noopener">Ir con Waze<span class="sr"> (se abre en otra pestaña)</span></a></div></div>
    </div>
    <ul class="pillars">
      <li><span aria-hidden="true">🕯️</span><b>Las velas</b><p>La luz de Cristo en la oscuridad (Juan 8:12).</p></li>
      <li><span aria-hidden="true">🙌</span><b>Las 7 vueltas</b><p>Rodeamos con fe lo que parece imposible (Josué 6).</p></li>
      <li><span aria-hidden="true">🎂</span><b>La torta</b><p>Porque es su cumpleaños, y en un cumpleaños se celebra.</p></li>
    </ul>
    <div class="actions">
      <a class="btn" [href]="E.asistencia" target="_blank" rel="noopener">Confirmo mi asistencia<span class="sr"> (se abre en otra pestaña)</span></a>
      @if (E.transmision) {<a class="btn ghost" [href]="E.transmision" target="_blank" rel="noopener">Ver transmisión</a>}
      <button class="btn ghost" type="button" (click)="compartir()">Compartir invitación</button>
    </div>
    <p class="tags">{{ E.hashtags.join(' ') }}</p>
  </div>
</section>
<div class="toast-zone" role="status" aria-live="polite">@if (toast()) {<div class="toast">{{ toast() }}</div>}</div>`,
})
export class CuandoComponent implements OnDestroy {
  E = EVENTO;
  F = EVENTO.fiesta;
  mapSrc = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://maps.google.com/maps?q=${EVENTO.lat},${EVENTO.lng}&z=16&hl=es&output=embed`);
  unidades = signal<{ v: string; l: string }[]>([]);
  proxima = signal<Funcion | null>(null);
  estado = signal('');
  toast = signal('');
  private timer = setInterval(() => this.tick(), 1000);

  constructor() { this.tick(); }
  ngOnDestroy() { clearInterval(this.timer); }

  private tick() {
    const now = Date.now();
    const sig = this.F.funciones.find(f => ms(f) > now) ?? null;
    this.proxima.set(sig);
    if (!sig) {
      const ultima = this.F.funciones[this.F.funciones.length - 1];
      const fin = ms(ultima) + this.F.duracionHoras * 36e5;
      this.estado.set(now < fin ? '¡Hoy es la fiesta! Te esperamos' : '¡Gracias por celebrar con nosotros!');
      clearInterval(this.timer);
      return;
    }
    const s = Math.floor((ms(sig) - now) / 1000), p = (n: number) => String(n).padStart(2, '0');
    this.unidades.set([
      { v: String(Math.floor(s / 86400)), l: 'días' }, { v: p(Math.floor(s % 86400 / 3600)), l: 'horas' },
      { v: p(Math.floor(s % 3600 / 60)), l: 'min' }, { v: p(s % 60), l: 'seg' },
    ]);
  }

  calendario(fn: Funcion) {
    const f = (d: number) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const esc = (t: string) => t.replace(/([,;])/g, '\\$1');
    const ini = ms(fn);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SoyICT//Fiesta de Todos//ES', 'BEGIN:VEVENT',
      `UID:fiesta-de-todos-${fn.inicio}@soyict`, 'DTSTAMP:' + f(Date.now()),
      'DTSTART:' + f(ini), 'DTEND:' + f(ini + this.F.duracionHoras * 36e5),
      `SUMMARY:La Fiesta de Todos (${fn.hora}) · Cumpleaños del Señor Jesucristo`,
      'LOCATION:' + esc(`${this.F.lugar} - ${this.F.direccion}`), 'DESCRIPTION:' + location.href.split('#')[0],
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:La Fiesta de Todos', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `fiesta-de-todos-${fn.hora.replace(/[^\d]/g, '')}.ics`;
    a.click();
    this.aviso(`Descargado: función de las ${fn.hora}`);
  }

  compartir() {
    const u = location.href.split('#')[0];
    const horas = this.F.funciones.map(f => f.hora).join(' y ');
    const t = `¡Te invito a La Fiesta de Todos! Celebremos juntos el cumpleaños del Señor Jesucristo. ${this.F.fecha}, funciones ${horas} · ${this.F.lugar}, Pasto.`;
    if (navigator.share) navigator.share({ title: 'La Fiesta de Todos', text: t, url: u }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(`${t} ${u}`).then(() => this.aviso('Enlace copiado, ¡compártelo!'));
    else open('https://wa.me/?text=' + encodeURIComponent(`${t} ${u}`), '_blank');
  }

  private aviso(t: string) { this.toast.set(t); setTimeout(() => this.toast.set(''), 2600); }
}
