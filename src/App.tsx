import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useHymns } from './hooks/useHymns'
import { OperatorPage } from './pages/Operator'
import { ProjectorPage } from './pages/Projector'
import { GuiaPage } from './pages/Guia'
import { LeccionOperatorPage } from './pages/LeccionOperator'
import { LeccionProjectorPage } from './pages/LeccionProjector'
import { BibliaOperatorPage } from './pages/BibliaOperator'
import { LETRAS_JUVENIL, LETRAS_SMI } from './lib/letras'
import type { Hymn, HymnSection } from './types'

// Las letras de la app (smi y juvenil) ya vienen como Hymn[]; los coros traen number: null.
function normalize(raw: unknown): Hymn[] {
  return (raw as Hymn[]).map(h => ({
    ...h,
    content: h.content.map((c): HymnSection => ({ ...c, number: c.number ?? undefined })),
  }))
}

export default function App() {
  const { hymns: hymnsSmi, loading: loadingSmi, error: errorSmi } = useHymns(LETRAS_SMI, normalize)
  const { hymns: hymnsJuvenil, loading: loadingJuvenil, error: errorJuvenil } = useHymns(LETRAS_JUVENIL, normalize)
  const error = errorSmi || errorJuvenil

  if (loadingSmi || loadingJuvenil || error) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0E1014', color: '#E3B260', fontFamily: 'Atkinson Hyperlegible, sans-serif' }}>
        <div className="text-center">
          <div className="text-2xl font-bold mb-2">Himnario SMI</div>
          <div className="text-sm opacity-60">
            {error ? 'No se pudieron cargar las letras. Conéctate a internet una vez para guardarlas.' : 'Cargando himnos…'}
          </div>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OperatorPage hymnsSmi={hymnsSmi} hymnsJuvenil={hymnsJuvenil} />} />
        <Route path="/proyector" element={<ProjectorPage hymnsSmi={hymnsSmi} hymnsJuvenil={hymnsJuvenil} />} />
        <Route path="/guia" element={<GuiaPage />} />
        <Route path="/leccion" element={<LeccionOperatorPage />} />
        <Route path="/leccion-proyector" element={<LeccionProjectorPage />} />
        <Route path="/biblia" element={<BibliaOperatorPage />} />
      </Routes>
    </BrowserRouter>
  )
}
