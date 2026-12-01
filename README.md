# CSJ 2026 · La Fiesta de Todos

Sitio web del **Cumpleaños del Señor Jesucristo 2026** (Soy ICT, Pasto).
Martes 8 de diciembre · funciones 2:30 p. m. y 6:00 p. m. · Centro de Eventos Andino (cerca a Unicentro).

## Estructura
```
├── src/                 App Angular 19 (componentes standalone)
│   └── app/data/        ← AQUÍ se editan los datos: evento.ts, sedes.ts, recuerdos.ts
├── public/              Imágenes, fotos y videos 2025 (+ subtítulos .vtt)
├── nginx/               Configuración de Nginx dentro del contenedor
├── Dockerfile           Compila Angular y lo sirve con Nginx
├── render.yaml          Despliegue automático en Render (plan gratis)
├── DESPLIEGUE.md        Guía paso a paso (local, Docker, Render, Koyeb)
└── version-html/        Versión anterior en HTML/CSS/JS puro (referencia)
```

## Comandos
```bash
npm install        # una vez
npm start          # desarrollo en http://localhost:4200
npm run validar    # compila y valida el HTML
docker build -t fiesta . && docker run --rm -p 8080:8080 fiesta   # igual que producción
```

## Despliegue
Hosting: **Render** (gratis, estilo Heroku). Conecta este repo en render.com → *New → Blueprint*.
Después, cada `git push` a `master` publica la nueva versión. Detalles en [DESPLIEGUE.md](DESPLIEGUE.md).

---
Realizado por **Nicolas Ibarra**.
