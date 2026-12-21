# Juegos de aprendizaje (`/training/`)

`kuxarstudio.com/training/` lo sirve esta misma web: el despliegue compila el juego desde
`KuxarStudio/training` y copia en `web/dist/training/` solo los juegos (`ai-engineer/` y
`en/ai-engineer/`). Las portadas (`/training/` y `/en/training/`) son páginas de Astro y los
cursos se listan en `web/src/lib/training.ts`; un curso nuevo necesita además su copia en
`deploy.yml` y su ruta en la auditoría (`web/scripts/seo-audit/run.mjs`). El servidor del juego (Cloudflare Worker + D1) vive aparte en
`training-api.kuxarstudio.com` y no se despliega desde aquí.

## Publicar o actualizar el juego

1. En el repo del juego, crear una etiqueta `vX.Y.Z` sobre el commit que se quiere publicar.
2. En este repo: Settings → Secrets and variables → Actions → Variables → `TRAINING_REF` = esa etiqueta.
3. Lanzar «Deploy to GitHub Pages» a mano (Actions → Run workflow) o esperar al siguiente push a `main`.

Sin `TRAINING_REF` el sitio se despliega como siempre y sin el juego. Con la variable puesta, si el
juego falla al compilar el job falla y no se despliega nada: sigue en línea la versión anterior.

## Acceso al repo del juego

Mientras `KuxarStudio/training` sea privado hace falta el secreto `TRAINING_READ_TOKEN`: token
fine-grained de solo lectura, permiso **Contents: read**, limitado a ese repo. Si el repo pasa a
público, el secreto se puede borrar (el workflow usa entonces el token del propio workflow).
