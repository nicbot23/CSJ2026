import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { ScrollService } from './scroll.service';
import { EVENTO } from './data/evento';
import { InvitarComponent, LugarComponent, TrataComponent } from './sections/scenes';
import { RecuerdosComponent } from './sections/recuerdos.component';
import { CuandoComponent } from './sections/cuando.component';
import { SedesComponent } from './sections/sedes.component';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-root',
  imports: [TrataComponent, LugarComponent, InvitarComponent, RecuerdosComponent, CuandoComponent, SedesComponent, IconComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  private s = inject(ScrollService);
  E = EVENTO;
  menu = signal(false);
  @HostListener('document:keydown.escape') cerrarMenu() { this.menu.set(false); }
  horas = EVENTO.fiesta.funciones.map(f => f.hora).join(' y ');
  links = [
    { id: 'inicio', t: 'Inicio' }, { id: 'trata', t: '¿De qué trata?' }, { id: 'lugar', t: 'Hagamos lugar' },
    { id: 'invitar', t: 'Cómo invitar' }, { id: 'recuerdos', t: 'Recuerdos' }, { id: 'cuando', t: 'Cuándo y dónde' },
    { id: 'sedes', t: 'Sedes' },
  ];
  progreso = computed(() => {
    const dh = document.documentElement.scrollHeight - this.s.vh();
    return dh > 0 ? this.s.y() / dh : 0;
  });
  activo = computed(() => {
    this.s.y();
    const m = this.s.vh() * 0.5;
    let k = 'inicio';
    for (const l of this.links) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top < m) k = l.id;
    }
    return k;
  });
  parallax = computed(() => this.s.reducedMotion ? '' : `translateY(${this.s.y() * -0.05}px) scale(${1 + this.s.y() * 0.00006})`);
}
