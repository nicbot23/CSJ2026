/**
 * RECUERDOS 2025 — para agregar fotos o videos:
 * 1) Guarda el archivo en public/recuerdos/ (fotos .webp/.jpg, videos .mp4 H.264)
 * 2) Agrega una línea aquí. Para video, "poster" es la imagen que se ve antes de reproducir.
 */
export interface Recuerdo { tipo: 'foto' | 'video'; src: string; poster?: string; cap: string; }

export const RECUERDOS_2025: Recuerdo[] = [
  { tipo: 'video', src: 'recuerdos/2025-video-01.mp4', poster: 'recuerdos/2025-video-01.webp', cap: 'Así se vivió la noche de la fiesta' },
  { tipo: 'foto', src: 'recuerdos/2025-06.webp', cap: 'La obra en escena' },
  { tipo: 'foto', src: 'recuerdos/2025-02.webp', cap: 'Amigas que llegaron juntas' },
  { tipo: 'foto', src: 'recuerdos/2025-01.webp', cap: 'Alabanza en el escenario' },
  { tipo: 'video', src: 'recuerdos/2025-video-02.mp4', poster: 'recuerdos/2025-video-02.webp', cap: 'Todo listo antes de empezar' },
  { tipo: 'foto', src: 'recuerdos/2025-05.webp', cap: 'Una vela encendida, una oración' },
  { tipo: 'foto', src: 'recuerdos/2025-03.webp', cap: 'Familias celebrando en la plaza' },
  { tipo: 'foto', src: 'recuerdos/2025-04.webp', cap: 'Grandes y pequeños, todos invitados' },
  { tipo: 'video', src: 'recuerdos/2025-video-03.mp4', poster: 'recuerdos/2025-video-03.webp', cap: 'Desde el escenario' },
];
