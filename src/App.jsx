import { useEffect, useState } from 'react'
import { Page } from './components/Ui'
import Layout from './components/Layout'
import Home from './views/Home'
import Profile from './views/Profile'
import Quiz from './views/Quiz'
import Temario from './views/Temario'

const VIEWS = ['inicio', 'temario', 'cuestionarios', 'perfil']

function readView() {
  const value = window.location.hash.replace('#', '')
  return VIEWS.includes(value) ? value : 'inicio'
}

export default function App() {
  const [view, setView] = useState(readView)
  const [payload, setPayload] = useState(null)

  useEffect(() => {
    if (!window.location.hash) window.history.replaceState(null, '', '#inicio')
    const sync = () => setView(readView())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    const titles = {
      inicio: 'Inicio',
      temario: 'Temario',
      cuestionarios: 'Cuestionarios',
      perfil: 'Perfil',
    }
    document.title = `${titles[view]} · Aula UD3`
  }, [view])

  function go(next, nextPayload = null) {
    setPayload(nextPayload)
    setView(next)
    if (window.location.hash !== `#${next}`) window.location.hash = next
  }

  return (
    <Layout view={view} onNavigate={go}>
      {view === 'inicio' && (
        <Page key="inicio">
          <Home onNavigate={go} />
        </Page>
      )}
      {view === 'temario' && (
        <Page key="temario">
          <Temario focusId={payload?.blockId} />
        </Page>
      )}
      {view === 'cuestionarios' && (
        <Page key="cuestionarios">
          <Quiz boot={payload} onBootConsumed={() => setPayload(null)} />
        </Page>
      )}
      {view === 'perfil' && (
        <Page key="perfil">
          <Profile onNavigate={go} />
        </Page>
      )}
    </Layout>
  )
}
