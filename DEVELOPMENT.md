# Desarrollo de brechas.pa

Usa Node.js 24 actualizado y npm. Ejecuta `npm ci` desde la raíz del proyecto y luego `npm run dev`. El sitio usa Astro en modo estático. En local se sirve desde la raíz y en GitHub Pages desde la subcarpeta `/brechas.pa/`, así que los enlaces internos deben pasar por `ruta()` de [ruta.ts](src/data/ruta.ts). El registro se compila desde un archivo local. No hace falta configurar una base de datos ni cuentas externas.

## Incorporar una brecha

1. Revisa los [criterios](src/pages/criterios.astro). Confirma que el incidente y su verificación pública corresponden a Panamá en 2026. Descarta rumores y comprueba que la fuente aporta evidencia de exposición de información.
2. En [registro.ts](src/data/registro.ts), añade una entrada de tipo `Caso`. Usa un identificador único terminado en la fecha de confirmación pública en formato `AAAA-MM-DD`. Conserva la fecha de detección en el relato cuando se conozca.
3. Describe qué se confirmó y qué se desconoce. Incluye enlaces HTTPS a comunicaciones públicas o a medios que las citen. Evita publicar información que identifique a las personas afectadas.
4. Actualiza `revision` y ejecuta `npm run check` y `npm run build`. La compilación ejecuta las pruebas de estructura, fechas, país, estado y enlaces. La verificación de los hechos y del contenido de cada enlace es manual.
5. Con `npm run preview`, comprueba la ficha, la búsqueda, el filtro de sector y la descarga en `/datos/registro.json`. El directorio generado es `dist/`.

## Publicación

Cada cambio en `main` se comprueba, se compila y se publica en <https://wcno.github.io/brechas.pa/> mediante [publicar.yml](.github/workflows/publicar.yml). La dirección base la aporta GitHub Pages.

## Compilador alternativo en Windows

Si la política de aplicaciones del equipo impide cargar el compilador nativo de Astro, se puede usar la versión WebAssembly de Astro. En PowerShell, después de instalar el proyecto, instala esa variante en un directorio separado y hazla visible solo en la sesión actual.

```powershell
npm.cmd install --prefix .astro/wasm --force --ignore-scripts --no-audit --no-fund @astrojs/compiler-binding-wasm32-wasi@0.6.0
$env:NODE_PATH = Join-Path $PWD '.astro/wasm/node_modules'
npm.cmd run build
```

El paquete está marcado para CPU `wasm32`. La opción `--force` permite instalarlo en ese directorio auxiliar en un equipo x64. La versión debe coincidir con la de `@astrojs/compiler-binding` en el archivo de bloqueo. Node puede emitir un aviso experimental sobre WASI.
