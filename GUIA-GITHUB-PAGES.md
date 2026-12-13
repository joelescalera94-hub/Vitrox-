# Publicar la demo de Vitrox en GitHub Pages

Esta carpeta es solo la web pública (HTML, CSS, JS e imágenes). No incluye el servidor ni el panel.
Tiene `noindex`, así que Google no la mostrará mientras sea demo.

Ojo: con una cuenta gratis de GitHub, el repositorio de Pages tiene que ser **público**. El código y sus comentarios quedan visibles.

## Opción A: desde la web de GitHub (sin comandos)

1. Entra a github.com, toca **New** (nuevo repositorio).
2. En el nombre pon `vitrox-demo`, déjalo **Public** y toca **Create repository**.
3. Toca **uploading an existing file**. Arrastra **el contenido** de esta carpeta: `index.html`, `css/`, `js/`, `img/` y `.nojekyll`. Después toca **Commit changes**.
   - `index.html` tiene que quedar en la raíz del repo, no dentro de otra carpeta.
   - `.nojekyll` es un archivo oculto. Si no lo ves, no pasa nada: la web funciona igual.
4. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, en Branch elige **main** y **/ (root)**, y toca **Save**.
5. Espera 1 o 2 minutos y recarga esa página. Arriba aparece el enlace.

## Opción B: con git (terminal)

Primero crea el repo vacío `vitrox-demo` en github.com, sin README. Después, dentro de esta carpeta:

```bash
git init
git add .
git commit -m "Demo web Vitrox Espejos LED"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/vitrox-demo.git
git push -u origin main
```

Luego activa Pages como en el paso 4 de la opción A.

Para actualizar la demo después:

```bash
git add .
git commit -m "Cambios en la demo"
git push
```

## Cómo se ve el enlace

```
https://TU-USUARIO.github.io/vitrox-demo/
```

Ejemplo: si tu usuario es `bismarck-dev`, el enlace es `https://bismarck-dev.github.io/vitrox-demo/`.
Si quieres un enlace sin tu usuario, crea una organización gratis en GitHub (por ejemplo `vitrox-espejos`) y pon el repo ahí. El enlace queda `https://vitrox-espejos.github.io/vitrox-demo/`.

## Cuando sea la web final

- Borra la línea `<meta name="robots" content="noindex, nofollow">` de `index.html`.
- En la demo los botones de WhatsApp y el cotizador funcionan.
- Las estadísticas y el panel solo funcionan con la versión con servidor (`vitrox-web.zip`).
