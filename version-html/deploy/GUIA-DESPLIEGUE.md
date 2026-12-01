# Guía para publicar "La Fiesta de Todos"

La web es **estática** (HTML + CSS + JS + imágenes): no necesita base de datos ni PHP. Cualquier servidor con Nginx la sirve.

## 0. Antes de subir: datos del evento

Edita solo **`js/evento.js`**:
- `fiesta.hora`, `fiesta.lugar` e `inicio` (para que la cuenta regresiva marque la hora exacta).
- `mapa`: enlace de Google Maps del lugar (aparece el botón "Cómo llegar").
- `asistencia`: enlace del formulario o WhatsApp para confirmar (hoy apunta al Instagram @soyict).
- `transmision`: enlace del Live, si hay.

Fotos de años anteriores: ponlas en `img/recuerdos/` y escribe sus rutas en `js/recuerdos.js`.
Consejo: conviértelas a WebP para que carguen rápido: `cwebp -q 78 -resize 1200 0 foto.jpg -o img/recuerdos/2025-01.webp`

---

## Probar localmente en tu Mac

**Rápido (sin instalar nada):** en la carpeta `csj-web3` ejecuta `python3 -m http.server 8080` y abre http://localhost:8080

**Con Nginx (igual que en el servidor):**
```bash
brew install nginx
```
```bash
cp "/Users/nicolasibarra/PERSONAL/CSJ/CSJ 2026/csj-web3/deploy/nginx-local.conf" /opt/homebrew/etc/nginx/servers/fiesta.conf
```
```bash
nginx -t && brew services start nginx
```
Abre http://localhost:8081. Si cambias la configuración: `nginx -s reload`. Para apagarlo: `brew services stop nginx`.
Para verla desde un celular en la misma red Wi-Fi: http://IP_DE_TU_MAC:8081 (la IP sale con `ipconfig getifaddr en0`).

---

## Opción A (recomendada para 1–2 meses): servidor gratis con Nginx

| Proveedor | Qué es gratis | Nota |
|---|---|---|
| **Oracle Cloud – Always Free** | VM pequeña gratis sin fecha de vencimiento | Pide tarjeta para verificar identidad, no cobra si te quedas en "Always Free" |
| **Google Cloud** | Crédito de prueba para cuentas nuevas + VM e2-micro gratuita en regiones de EE. UU. | Pide tarjeta |
| **AWS / Azure** | Créditos de prueba para cuentas nuevas | Revisa la vigencia actual en su web antes de crear la cuenta |

Verifica las condiciones actuales en la página de cada proveedor: cambian seguido. Pon una alarma para **apagar/borrar la VM al terminar la campaña (15 dic)** y evitar cobros.

### Paso 1 · Crear la VM
- Sistema: **Ubuntu 22.04 o 24.04**, el tamaño más pequeño gratuito.
- Crea/descarga una **llave SSH** al crearla.
- Abre los puertos **80 (HTTP)** y **443 (HTTPS)** en el firewall/"Security list" del proveedor.

### Paso 2 · Dominio gratis
Entra a **duckdns.org**, crea un subdominio (ej. `fiestadetodos.duckdns.org`) y pon la IP pública de la VM.
(Si la iglesia tiene dominio propio, crea un registro A con la IP).

### Paso 3 · Instalar Nginx (en la VM)
```bash
ssh -i tu-llave.key ubuntu@IP_DEL_SERVIDOR
```
```bash
sudo apt update && sudo apt install -y nginx rsync
```
```bash
sudo mkdir -p /var/www/fiesta-de-todos && sudo chown -R $USER /var/www/fiesta-de-todos
```
En Ubuntu de Oracle también hay que abrir el firewall interno:
```bash
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT && sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT && sudo netfilter-persistent save
```

### Paso 4 · Subir la web (desde tu Mac, en la carpeta csj-web3)
```bash
./deploy/subir.sh ubuntu@IP_DEL_SERVIDOR
```
(Si usas llave: `export RSYNC_RSH="ssh -i ~/ruta/tu-llave.key"` antes del comando.)

### Paso 5 · Configurar Nginx
Desde tu Mac copia la configuración:
```bash
scp deploy/nginx.conf ubuntu@IP_DEL_SERVIDOR:/tmp/fiesta-de-todos
```
En la VM:
```bash
sudo mv /tmp/fiesta-de-todos /etc/nginx/sites-available/ && sudo sed -i 's/TU_DOMINIO/fiestadetodos.duckdns.org/' /etc/nginx/sites-available/fiesta-de-todos
```
```bash
sudo ln -s /etc/nginx/sites-available/fiesta-de-todos /etc/nginx/sites-enabled/ && sudo rm -f /etc/nginx/sites-enabled/default && sudo nginx -t && sudo systemctl reload nginx
```
Abre `http://fiestadetodos.duckdns.org` — ya debe verse.

### Paso 6 · HTTPS gratis (candado)
```bash
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d fiestadetodos.duckdns.org
```
Certbot edita Nginx solo y renueva el certificado automáticamente.

### Actualizar la web después
Edita los archivos en tu Mac y vuelve a ejecutar `./deploy/subir.sh ubuntu@IP`. Listo.

---

## Opción B (la más fácil, sin servidor): hosting estático gratis
Si no necesitas Nginx propio, **Netlify Drop** (app.netlify.com/drop), **Cloudflare Pages** o **GitHub Pages** publican la carpeta gratis y con HTTPS en minutos: arrastras la carpeta `csj-web3` y te dan un enlace. Gratis sin límite de tiempo.

---

## Revisión final antes de compartir
- [ ] Hora y lugar confirmados en `js/evento.js`
- [ ] Botón "Confirmo mi asistencia" con el enlace correcto
- [ ] Fotos de Recuerdos (o quitar la sección si no hay)
- [ ] Probar el enlace en WhatsApp: debe salir la imagen de vista previa (`img/og.jpg`).
  Para eso, cambia en `index.html` `content="img/og.jpg"` por la URL completa: `https://TU_DOMINIO/img/og.jpg`
