# brechas.pa

Registro independiente de brechas verificadas y otros avisos de seguridad en Panamá en 2026. Es una adaptación de [brechas.es](https://github.com/midudev/brechas.es) de midudev.

Consulta el registro en <https://wcno.github.io/brechas.pa/>.

La portada permite buscar por entidad o tipo de dato y filtrar por estado o sector. Cada ficha distingue los hechos confirmados de lo que aún se desconoce y enlaza las fuentes. La lista se puede descargar en JSON desde `/datos/registro.json`.

![Portada del registro de Panamá](.github/portada.png)

## Criterios

Marcamos como brechas verificadas los incidentes con una exposición de información confirmada por la entidad o una autoridad competente. Aceptamos coberturas que reproducen la confirmación. La descarga distingue las brechas (`casos`) de los demás registros (`avisos`). La fecha del listado corresponde al aviso o a la publicación que lo documenta. El registro puede estar incompleto.

Consulta los [criterios de verificación](src/pages/criterios.astro) y las [fichas con sus fuentes](src/data/registro.ts). Para proponer una corrección, incluye un enlace público y evita compartir datos personales o material filtrado.

## Desarrollo local

Con Node.js 24 actualizado y npm, ejecuta lo siguiente.

```sh
npm ci
npm run dev
```

La [guía de desarrollo](DEVELOPMENT.md) explica cómo incorporar una ficha, ejecutar las comprobaciones y generar el sitio estático.

## Licencia

Se conserva la [licencia MIT del proyecto original](LICENSE) y la [licencia de las tipografías](src/fonts/OFL.txt).
