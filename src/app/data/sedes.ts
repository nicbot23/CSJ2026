/** Sedes en Pasto (fuente: volante de sedes). Para editar: cambia nombre, dirección o teléfonos. */
export interface Sede { nombre: string; direccion: string; telefonos: string[]; }
export interface Division { nombre: string; sedes: Sede[]; }

export const SEDES: Division[] = [
  {
    nombre: 'Dirección Territorial',
    sedes: [{ nombre: 'Colmundo', direccion: 'Cra. 37 #17-46', telefonos: ['3004330412'] }],
  },
  {
    nombre: 'División Norte',
    sedes: [
      { nombre: 'Corazón de Jesús', direccion: 'Manzana 20 Casa 2', telefonos: ['3207169933', '3014588359'] },
      { nombre: 'Panorámico', direccion: 'Manzana S Casa 7, piso 1', telefonos: ['3207169933'] },
      { nombre: 'Nuevo Sol', direccion: 'Manzana 12 Casa 4', telefonos: ['3206516454'] },
      { nombre: 'Centro', direccion: '', telefonos: ['3007074013'] },
    ],
  },
  {
    nombre: 'División Centro',
    sedes: [
      { nombre: 'Sumatambo', direccion: 'Calle 4 #22D-27', telefonos: ['3043382931'] },
      { nombre: 'Tamasagra', direccion: 'Mz 10 Casa 22, Tamasagra 1', telefonos: ['3103912162'] },
      { nombre: 'Las Margaritas', direccion: 'Calle 14 #39-42', telefonos: ['3024001615'] },
    ],
  },
  {
    nombre: 'División Sur Oriente',
    sedes: [
      { nombre: 'Santa Mónica', direccion: 'Manzana A Casa 27A', telefonos: ['3188087149', '3165350295'] },
      { nombre: 'La Carolina', direccion: 'Cra. 1B #23-33', telefonos: ['3133196046'] },
      { nombre: 'Chile', direccion: 'Carrera 8 #19-109', telefonos: ['3133368423'] },
      { nombre: 'Santa Clara', direccion: 'Carrera 4 #16-55', telefonos: ['3163477823'] },
      { nombre: 'Santa Fe', direccion: 'Calle 19 #4-04', telefonos: ['3163639421'] },
      { nombre: 'Jamondino', direccion: 'Diagonal 13 #14EA-67', telefonos: ['3188640066'] },
      { nombre: 'Chambú', direccion: 'Manzana 31 Casa 1', telefonos: ['3104590367'] },
      { nombre: 'Miraflores', direccion: 'Diagonal 16D #7-45', telefonos: ['3184343878'] },
    ],
  },
];
