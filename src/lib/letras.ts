// Las letras viven en la app Himnario SMI (una sola fuente). El Proyector las lee de
// himnario.impartela.org/letras/v1/ y el service worker guarda la última copia para usarla
// sin internet. En desarrollo van por el proxy de Vite (/letras → himnario.impartela.org).
const BASE = import.meta.env.DEV ? '' : (import.meta.env.VITE_LETRAS_URL ?? 'https://himnario.impartela.org')

export const LETRAS_SMI = `${BASE}/letras/v1/smi.json`
export const LETRAS_JUVENIL = `${BASE}/letras/v1/juvenil.json`

export const LETRAS_CACHE = 'letras-cache'

/**
 * En la primera visita las letras se piden antes de que el service worker esté activo, y
 * esa petición no queda guardada. Cuando el service worker está listo, guarda las dos
 * listas si aún no están, para que la siguiente vez abra aunque no haya internet.
 */
export async function guardarLetrasSinInternet(): Promise<void> {
  if (import.meta.env.DEV || !('serviceWorker' in navigator) || !('caches' in window)) return
  try {
    await navigator.serviceWorker.ready
    const cache = await caches.open(LETRAS_CACHE)
    for (const url of [LETRAS_SMI, LETRAS_JUVENIL]) {
      if (!(await cache.match(url))) await cache.add(url)
    }
  } catch (err) {
    console.warn('No se pudieron guardar las letras para usar sin internet', err)
  }
}
