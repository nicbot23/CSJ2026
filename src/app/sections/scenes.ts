import { Component, ElementRef, computed, inject, viewChild } from '@angular/core';
import { ScrollService } from '../scroll.service';

const TEXTOS = [
  'Celebramos el cumpleaños del [Señor Jesucristo] porque su llegada es motivo de alegría para el mundo entero. Y como en todo cumpleaños, lo más bonito es [estar juntos].',
  'Esta fiesta es para [las familias,] [los jóvenes,] [los abuelos] y [los niños.] Para quien ya lo conoce y para quien apenas se acerca. Para ti, para tu vecino y para quien hoy se siente solo. Es [la fiesta de todos.]',
];

interface Palabra { t: string; k: number; i: number; }

function tokenizar(): Palabra[][] {
  let g = -1, i = 0;
  return TEXTOS.map(p => {
    let open = false;
    return p.split(' ').map(t => {
      if (t.includes('[')) { open = true; g++; }
      const w = { t: t.replace(/[[\]]/g, ''), k: open ? g % 3 : -1, i: i++ };
      if (t.includes(']')) open = false;
      return w;
    });
  });
}

@Component({
  selector: 'app-trata',
  template: `
<section id="trata" class="scene" #sec style="height:280vh">
  <div class="pin"><div class="pin-in">
    <div class="copy">
      <p class="eyebrow">¿De qué trata?</p>
      @for (p of parrafos; track $index) {
        <p class="words">@for (w of p; track w.i) {<span [class]="w.k >= 0 ? 'k k' + w.k : ''" [class.on]="w.i < n()" [class.cur]="w.i === n() - 1 && !fin()">{{ w.t }}</span>{{ ' ' }}}</p>
      }
    </div>
    <div class="side round"><img src="img/familia-circulo.webp" alt="Una pareja abraza a su bebé bajo una estrella" loading="lazy"></div>
  </div></div>
</section>`,
})
export class TrataComponent {
  private s = inject(ScrollService);
  private sec = viewChild.required<ElementRef<HTMLElement>>('sec');
  parrafos = tokenizar();
  total = this.parrafos.flat().length;
  private p = computed(() => this.s.progress(this.sec().nativeElement));
  n = computed(() => this.s.reducedMotion ? this.total : Math.round(Math.min(1, this.p() / 0.85) * this.total));
  fin = computed(() => this.p() >= 0.99);
}

@Component({
  selector: 'app-lugar',
  template: `
<section id="lugar" class="scene" #sec style="height:300vh">
  <div class="pin"><div class="pin-in">
    <div class="copy">
      <p class="eyebrow">Hagamos lugar</p>
      <h2>Un lugar más<br>en la mesa</h2>
      <div class="steps">
        @for (st of pasos; track st.n) {
          <article [class.on]="activo() === $index"><span class="n">{{ st.n }}</span><h3>{{ st.h }}</h3><p>{{ st.p }}</p></article>
        }
      </div>
      <div class="dots">@for (st of pasos; track st.n) {<i [class.on]="activo() === $index"></i>}</div>
    </div>
    <div class="side tall"><img src="img/coro.webp" alt="Un coro de personas cantando con los brazos abiertos" loading="lazy"></div>
  </div></div>
</section>`,
})
export class LugarComponent {
  private s = inject(ScrollService);
  private sec = viewChild.required<ElementRef<HTMLElement>>('sec');
  pasos = [
    { n: '01', h: 'Mira alrededor', p: 'Piensa en quién podría necesitar un abrazo o una buena conversación.' },
    { n: '02', h: 'Acércate', p: 'Un saludo sincero abre más puertas de las que imaginas.' },
    { n: '03', h: 'Invítalo', p: 'Dile que hay un lugar para él o ella en la fiesta de todos.' },
  ];
  activo = computed(() => Math.min(2, Math.floor(this.s.progress(this.sec().nativeElement) * 3)));
}

@Component({
  selector: 'app-invitar',
  template: `
<section id="invitar" class="scene light" #sec style="height:360vh">
  <div class="pin wide">
    <div class="head"><p class="eyebrow dark">Cómo invitar</p><h2>Cuatro gestos sencillos</h2></div>
    <div class="track" #track [style.transform]="x()" role="region" aria-label="Cuatro gestos para invitar" tabindex="0">
      @for (c of tarjetas; track c.img) {
        <article class="card"><img [src]="c.img" [alt]="c.alt" loading="lazy"><div><p class="say">{{ c.say }}</p><h3>“{{ c.h }}”</h3><p>{{ c.p }}</p></div></article>
      }
    </div>
  </div>
</section>`,
})
export class InvitarComponent {
  private s = inject(ScrollService);
  private sec = viewChild.required<ElementRef<HTMLElement>>('sec');
  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  tarjetas = [
    { img: 'img/tarjeta-1.webp', alt: 'Un colibrí en vuelo', say: 'Dile', h: '¡Hola! ¿Cómo estás?', p: 'Busca un momento tranquilo para conversar. Dale tiempo para responder y escucha con interés.' },
    { img: 'img/tarjeta-2.webp', alt: 'Una abuela sentada con su mochila', say: 'Escucha', h: 'Cuéntame, te escucho', p: 'No necesitas tener todas las respuestas. A veces lo que más ayuda es que alguien te mire y te escuche.' },
    { img: 'img/tarjeta-3.webp', alt: 'Ramas de café con frutos rojos', say: 'Comparte', h: 'Esta fiesta también es para ti', p: 'Cuéntale con alegría de qué trata el cumpleaños del Señor Jesucristo y por qué lo celebras.' },
    { img: 'img/tarjeta-4.webp', alt: 'Una chiva llena de pasajeros', say: 'Invita', h: '¿Vienes conmigo?', p: 'Ofrécele acompañarlo. Ir juntos hace que cualquiera se sienta en casa.' },
  ];
  x = computed(() => {
    if (this.s.reducedMotion) return 'none';
    const p = this.s.progress(this.sec().nativeElement);
    const max = Math.max(0, this.track().nativeElement.scrollWidth - innerWidth);
    return `translateX(${-Math.min(1, p / 0.9) * max}px)`;
  });
}
