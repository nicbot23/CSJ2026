/**
 * DATOS DEL EVENTO — edita solo este archivo para actualizar fecha, hora, lugar y enlaces.
 * Deja '' en lo que aún no esté confirmado y se mostrará "Por confirmar".
 */
export const EVENTO = {
  velitas: { fecha: 'Lunes 7 de diciembre', hora: '', lugar: 'Desde tu casa, en familia' },
  fiesta: {
    fecha: 'Martes 8 de diciembre de 2026',
    fechaCorta: 'Martes 8 de diciembre',
    lugar: 'Centro de Eventos Andino',
    direccion: 'Cra. 36 #10-44, cerca a Unicentro · Pasto, Nariño',
    /** Dos funciones el mismo día (hora Colombia). "inicio" en formato AAAA-MM-DDTHH:MM. */
    funciones: [
      { nombre: 'Primera función', hora: '2:30 p. m.', inicio: '2026-12-08T14:30' },
      { nombre: 'Segunda función', hora: '6:00 p. m.', inicio: '2026-12-08T18:00' },
    ],
    duracionHoras: 3,
  },
  lat: 1.2162926,
  lng: -77.289465,
  mapa: 'https://www.google.com/maps/dir/?api=1&destination=1.2162926,-77.289465',
  waze: 'https://waze.com/ul?ll=1.2162926,-77.289465&navigate=yes',
  /** Enlace del botón "Confirmo mi asistencia" (formulario, WhatsApp, etc.) */
  asistencia: 'https://docs.google.com/forms/d/e/1FAIpQLSe6jyDhsRoHk6M-WCG3O9rwlV4jG4KW1rH2zjC7y3MIKjSjzQ/viewform?usp=send_form',
  /** Enlace del Live, si habrá transmisión */
  transmision: '',
  instagram: 'https://www.instagram.com/soy_ict/?hl=es',
  facebook: 'https://www.facebook.com/soyict/',
  /** Crédito al final de la página. linkedin debe ser el perfil: https://www.linkedin.com/in/TU-USUARIO/ */
  credito: { nombre: 'Nicolas Ibarra', linkedin: 'https://www.linkedin.com/in/nicolas-ibarra-ingsis/' },
  hashtags: ['#SoyICT', '#CumpleañosJesucristo', '#LaFiestaDeTodos', '#CumpleañosJesucristo2026'],
};
