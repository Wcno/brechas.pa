const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Antepone la subcarpeta del despliegue a una ruta interna que empieza por «/». */
export const ruta = (camino: string) => base + camino
