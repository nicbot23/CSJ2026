/**
 * Sedes (fuente: "Directorio CANAPU.xlsx", dic. 2026).
 * Para editar: cambia nombre, dirección, ciudad o teléfonos.
 * Teléfonos: celulares de 10 dígitos (abren WhatsApp). Un fijo va con su indicativo (60 + ciudad) y abre una llamada.
 */
export interface Sede { nombre: string; direccion: string; ciudad: string; telefonos: string[]; }
export interface Division { nombre: string; sedes: Sede[]; }

export const SEDES: Division[] = [
  {
    nombre: 'División Norte',
    sedes: [
      { nombre: 'Colmundo Oyentes', direccion: 'Cra. 37 #17-46, barrio Maridíaz', ciudad: 'Pasto', telefonos: ['3206386538'] },
      { nombre: 'Corazón de Jesús', direccion: 'Mz. 20 Casa 2, Corazón de Jesús', ciudad: 'Pasto', telefonos: ['3003179455'] },
      { nombre: 'Panorámico', direccion: 'Mz. S Casa 7, primer piso, Gualcaloma 2', ciudad: 'Pasto', telefonos: ['3046772918'] },
      { nombre: 'Nuevo Sol', direccion: 'Mz. 12 Casa 4, primer piso, Villas del Norte', ciudad: 'Pasto', telefonos: ['3159780038', '3152703399'] },
      { nombre: 'Zona Buesaco', direccion: 'Salón de las Artesanas', ciudad: 'Buesaco', telefonos: ['3217201947'] },
      { nombre: 'Zona Chachagüí', direccion: 'Calle 6 #8A-30, La Loma', ciudad: 'Chachagüí', telefonos: ['3137868605'] },
    ],
  },
  {
    nombre: 'División Centro',
    sedes: [
      { nombre: 'Sumatambo', direccion: 'Calle 4 #22D-27, Capusigra (esquina)', ciudad: 'Pasto', telefonos: ['3005456736', '3006534734'] },
      { nombre: 'Tamasagra', direccion: 'Mz. 10 Casa 26, Tamasagra 1', ciudad: 'Pasto', telefonos: ['3103912162', '3185113772'] },
      { nombre: 'Centro – Las Margaritas', direccion: 'Calle 14 #39-42, Las Margaritas', ciudad: 'Pasto', telefonos: ['3007074013'] },
      { nombre: 'Catambuco', direccion: 'Calle 4 #3-17, sector Nazareth, Catambuco', ciudad: 'Pasto', telefonos: ['3148813282', '3132708094'] },
    ],
  },
  {
    nombre: 'División Sur Oriente',
    sedes: [
      { nombre: 'Villaflor', direccion: 'Mz. A Casa 27A, Santa Mónica', ciudad: 'Pasto', telefonos: ['3188087149', '3165350295'] },
      { nombre: 'La Carolina', direccion: 'Calle 22A #2-29, Pucalpa 1', ciudad: 'Pasto', telefonos: ['3133196046'] },
      { nombre: 'Avenida Chile', direccion: 'Cra. 8 #19-109, Chile', ciudad: 'Pasto', telefonos: ['3166051362'] },
      { nombre: 'Chambú', direccion: 'Mz. 63 Casa 1, Chambú segunda etapa', ciudad: 'Pasto', telefonos: ['3184089690', '3182941483'] },
      { nombre: 'Miraflores', direccion: 'Cra. 7E #16A-29, Villa Olímpica', ciudad: 'Pasto', telefonos: ['3186151504', '3188319737'] },
      { nombre: 'Santa Clara', direccion: 'Cra. 4 #16-55, Santa Clara', ciudad: 'Pasto', telefonos: ['3113314820', '3104590367'] },
      { nombre: 'Zona Santa Fe', direccion: 'Cra. 4E #16-55, Betania', ciudad: 'Pasto', telefonos: ['3146607073', '3207095474'] },
      { nombre: 'Zona La Minga', direccion: 'Mz. 13 Casa 3, La Minga', ciudad: 'Pasto', telefonos: ['3128644251', '3157216539'] },
      { nombre: 'Zona Buesaquillo', direccion: 'Calle 23 #14E-165, Buesaquillo Centro', ciudad: 'Pasto', telefonos: ['3188087149', '3133196046'] },
      { nombre: 'Zona Jamondino', direccion: 'Diagonal 13 #12E-116, corregimiento Jamondino', ciudad: 'Pasto', telefonos: ['3188640066', '3155126008'] },
    ],
  },
  {
    nombre: 'Sandoná',
    sedes: [
      { nombre: 'Sandoná', direccion: 'Calle 7 #3-61, barrio Obrero', ciudad: 'Sandoná', telefonos: ['3005742704'] },
      { nombre: 'Linares', direccion: 'Cra. 3 #2-53, barrio Gólgota', ciudad: 'Linares', telefonos: ['3133368423'] },
    ],
  },
  {
    nombre: 'Ipiales',
    sedes: [
      { nombre: 'Fundadores', direccion: 'Calle 24B #5-29, Chambú', ciudad: 'Ipiales', telefonos: ['3153868653'] },
      { nombre: 'Camilo Torres', direccion: 'Calle 17 #2N-41', ciudad: 'Ipiales', telefonos: ['3163134380'] },
      { nombre: 'Tumaco', direccion: 'Barrio La Florida, Mz. 1 Casa 15, primer piso, frente al parque del Caballito Garcés', ciudad: 'Tumaco', telefonos: ['3165350768'] },
      { nombre: 'Túquerres', direccion: 'Cra. 12 #17-19, San Sebastián', ciudad: 'Túquerres', telefonos: ['3246494974'] },
    ],
  },
  {
    nombre: 'Putumayo',
    sedes: [
      { nombre: 'Mocoa', direccion: 'Calle 3 #14-08, casa Villa del Bosque, barrio La Colina', ciudad: 'Mocoa', telefonos: ['3158831054'] },
      { nombre: 'Puerto Asís', direccion: 'Barrio Obrero 2', ciudad: 'Puerto Asís', telefonos: ['3158831054', '3172466579'] },
    ],
  },
  {
    nombre: 'Cauca',
    sedes: [
      { nombre: 'Centro Cauca', direccion: 'Calle 26AN #7C-27, Portales del Norte', ciudad: 'Popayán', telefonos: ['6028337602'] },
      { nombre: 'Alfonso López', direccion: 'Cra. 2E Bis #9B-11, barrio Fucha', ciudad: 'Popayán', telefonos: ['3004377334'] },
      { nombre: 'Popayán Sur', direccion: 'Cra. 10A #7-53, barrio Centro', ciudad: 'Popayán', telefonos: ['3213231896'] },
      { nombre: 'Noroccidente', direccion: 'Calle 26A #7-01', ciudad: 'Popayán', telefonos: ['3127945726'] },
      { nombre: 'Villarrica', direccion: 'Cra. 8 #5A-15, Bella Vista', ciudad: 'Villa Rica', telefonos: ['3025430744'] },
      { nombre: 'Timbío y El Tambo', direccion: 'San Carlos', ciudad: 'Timbío', telefonos: ['3217585348'] },
    ],
  },
];

/** Departamento de cada ciudad, para la búsqueda en el mapa. */
export const DEPARTAMENTO: Record<string, string> = {
  Mocoa: 'Putumayo', 'Puerto Asís': 'Putumayo',
  Popayán: 'Cauca', 'Villa Rica': 'Cauca', Timbío: 'Cauca',
};
