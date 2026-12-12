// Las letras viven en la app Himnario SMI (una sola fuente). El Proyector las lee de
// himnario.impartela.org/letras/v1/ y el service worker guarda la última copia para usarla
// sin internet. En desarrollo van por el proxy de Vite (/letras → himnario.impartela.org).
const BASE = import.meta.env.DEV ? '' : (import.meta.env.VITE_LETRAS_URL ?? 'https://himnario.impartela.org')

export const LETRAS_SMI = `${BASE}/letras/v1/smi.json`
export const LETRAS_JUVENIL = `${BASE}/letras/v1/juvenil.json`
