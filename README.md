# Aprendiendo de Religiones

Sitio de religión comparada (blog + videos de YouTube) construido con **Astro**.
Diseño minimalista, SEO fuerte y un panel visual para publicar sin tocar código.

---

## 1. Cómo funciona (en simple)

- Escribes/subes contenido desde el **panel** en `tudominio.com/admin/`.
- El panel guarda el contenido en tu **repositorio de GitHub**.
- Cada vez que quieras publicar en Hostinger, ejecutas `npm run build` y subes
  la carpeta `dist/`. (Más abajo se explica cómo automatizar esto.)

---

## 2. Requisitos para trabajar en tu computador

1. Instala **Node.js 22 o superior**: https://nodejs.org
2. Descarga este proyecto y ábrelo en una terminal dentro de la carpeta.
3. La primera vez: `npm install`
4. Para ver el sitio mientras editas: `npm run dev` y abre http://localhost:4321

---

## 3. Publicar el sitio en Hostinger (manual)

1. En tu computador: `npm run build`
2. Se genera la carpeta **`dist/`**. Todo lo que hay dentro es el sitio final.
3. Entra a Hostinger → hPanel → **Administrador de archivos**.
4. Sube **el contenido de `dist/`** (no la carpeta, sino lo que hay adentro)
   a la carpeta **`public_html`**.
5. Listo. Visita tu dominio.

> Sube también el archivo oculto `.htaccess` que está dentro de `dist/`.
> Si no lo ves, activa "mostrar archivos ocultos" en el administrador.

---

## 4. El panel de contenido (`/admin/`)

El panel usa **Decap CMS** con login por GitHub. Configúralo una sola vez:

### 4.1 Sube el proyecto a GitHub
- Crea un repositorio (puede ser privado).
- Sube estos archivos (sin `node_modules` ni `dist`, ya están en `.gitignore`).

### 4.2 Conecta el panel a tu repo
Abre `public/admin/config.yml` y cambia esta línea:
```yaml
repo: TU-USUARIO/TU-REPOSITORIO
```
por tu usuario y repo reales, por ejemplo `claudia/aprendiendo-religiones`.

### 4.3 Habilita el login
Decap necesita autenticación con GitHub. La forma más simple sin servidor es
usar **Netlify Identity** o el servicio gratuito de OAuth de terceros. La ruta
recomendada y más estable:

- Conecta tu repo también a **Netlify** (gratis) solo para el login.
- Activa Identity + Git Gateway en Netlify.
- El panel en Hostinger seguirá funcionando apuntando a ese login.

(Si prefieres, puedo dejarte esta parte ya configurada paso a paso.)

---

## 5. Cómo publicar un artículo o un video

1. Entra a `tudominio.com/admin/` e inicia sesión.
2. **Artículos** → *New Artículo*: título, resumen, ruta, portada y texto.
3. **Videos** → *New Video*: pega el **ID de YouTube** (lo que va después de
   `watch?v=`), elige la ruta y guarda.
4. Marca "Borrador" si aún no quieres publicarlo.
5. Guarda. El contenido se sube a GitHub.
6. Reconstruye (`npm run build`) y vuelve a subir `dist/` — o automatízalo (paso 6).

---

## 6. (Opcional) Publicación automática

Para no reconstruir a mano cada vez, se puede conectar el repo a un servicio que
reconstruya solo y suba vía FTP a Hostinger con cada cambio. Queda como mejora
futura; el flujo manual del paso 3 ya te deja publicando.

---

## Estructura del proyecto

```
src/
  content/blog/         -> artículos (.md)
  content/episodios/    -> videos (.md)
  content.config.ts     -> esquema de campos
  pages/                -> páginas del sitio
  layouts/Base.astro    -> plantilla común (SEO, nav, footer)
  components/           -> tarjetas y reproductor de YouTube
  rutas.ts              -> definición de rutas temáticas
public/
  admin/                -> panel de contenido
  img/uploads/          -> imágenes subidas desde el panel
  .htaccess             -> config de Hostinger
```

## Cambiar el dominio
En `astro.config.mjs`, actualiza `site:` con tu dominio real.
Actualiza también las URLs en `public/robots.txt` y `public/admin/config.yml`.
