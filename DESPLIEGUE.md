# La Fiesta de Todos — Angular + Nginx

## Dónde se edita cada cosa
| Qué | Archivo |
|---|---|
| Fecha, horarios (2:30 p. m. y 6:00 p. m.), lugar, enlaces | `src/app/data/evento.ts` (lista `funciones`) |
| Sedes en Pasto | `src/app/data/sedes.ts` |
| Fotos y videos de 2025 | `src/app/data/recuerdos.ts` + archivos en `public/recuerdos/` |
| Textos de las secciones animadas | `src/app/sections/scenes.ts` |
| Estilos | `src/styles.css` |

## Correr localmente
```bash
npm install
```
```bash
npm start
```
Abre http://localhost:4200 (se recarga solo al guardar cambios).

Probar igual que en producción (Docker + Nginx; abre Docker Desktop primero):
```bash
docker build -t fiesta . && docker run --rm -p 8080:8080 fiesta
```
Abre http://localhost:8080

## Publicar gratis en Render (estilo Heroku: conectas el repo y despliega solo)
Heroku ya no tiene plan gratis; **Render** funciona igual y su plan *Free* sirve contenedores Docker con nuestro Nginx.
Limitación del plan gratis: si nadie entra en ~15 minutos, el servicio "se duerme" y la siguiente visita tarda ~30–60 s en despertar.

1. El código ya está en GitHub: `nicbot23/CSJ2026` (rama `master`).
2. Entra a **render.com** → regístrate con GitHub → **New → Blueprint** → elige el repo.
   Render lee `render.yaml` y crea el servicio `fiesta-de-todos` (Docker, plan free).
3. Espera el build (3–5 min). Te da una URL tipo `https://fiesta-de-todos.onrender.com`.
4. Cada `git push` vuelve a desplegar automáticamente.

**Truco para que no se duerma durante la campaña:** crea un monitor gratis en **uptimerobot.com** que visite tu URL cada 5 minutos.

### Alternativa: Koyeb (también tipo Heroku, plan gratis)
koyeb.com → Create Web Service → GitHub → elige el repo → Builder: **Dockerfile** → puerto **8080** → Deploy.

## Después de publicar
- Cambia en `src/index.html` `content="img/og.jpg"` por la URL completa (`https://TU_URL/img/og.jpg`) para que WhatsApp muestre la imagen al compartir.
- Si cambia algún horario, edítalo en `funciones` dentro de `src/app/data/evento.ts` (`hora` e `inicio`).

## Validar antes de publicar
```bash
npm run validar
```
Compila y valida el HTML. Los videos llevan subtítulos en `public/recuerdos/*.vtt` (requisito WCAG); si agregas un video, crea su `.vtt` con el mismo nombre.
