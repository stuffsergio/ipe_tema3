import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { MODULOS, moduloLabel } from '../data/meta'
import { blocks } from '../data/syllabus'
import { casos } from '../data/cases'
import { useStore } from '../lib/store'
import { formatWhen, moduleBreakdown, quizAverage } from '../lib/utils'
import { Button } from '../components/Ui'

const modeLabel = {
  simulacro: 'Simulacro',
  practica: 'Práctica',
  destacadas: 'Destacadas',
  repaso: 'Repaso de fallos',
}

export default function Profile({ onNavigate }) {
  const store = useStore()
  const [armed, setArmed] = useState(false)
  const media = quizAverage(store.history)
  const report = moduleBreakdown(store.questionStats)
  const strong = report.filter((item) => item.total >= 2 && item.pct >= 70)
  const weak = report.filter((item) => item.total >= 2 && item.pct < 70)
  const failed = Object.values(store.questionStats).filter((item) => item.lastCorrect === false).length

  return (
    <div className="mx-auto max-w-5xl">
        <header>
          <p className="font-serif text-xs uppercase tracking-[0.18em]">Perfil</p>
          <h2 className="mt-2 text-4xl">Lo que este navegador recuerda.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">
            Tests, aciertos y bloques estudiados viven en localStorage. No hay cuenta ni servidor.
          </p>
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          <Stat label="Cuestionarios completados" value={store.history.length} />
          <Stat label="Precisión media" value={media === null ? '—' : `${media}%`} />
          <Stat label="Temario estudiado" value={`${store.completedBlocks.length}/${blocks.length}`} />
        </section>

        <section className="mt-4 grid gap-3 lg:grid-cols-2">
          <Panel title="Dónde vas mejor">
            {strong.length === 0 && <Empty text="Cuando un módulo supere el 70% con al menos dos respuestas, aparecerá aquí." />}
            {strong.map((item) => (
              <Bar key={item.modulo} label={moduloLabel(item.modulo)} pct={item.pct} detail={`${item.correct}/${item.total}`} tone="bg-accent" />
            ))}
          </Panel>
          <Panel title="Dónde fallas más">
            {weak.length === 0 && <Empty text="Aquí saldrán los módulos por debajo del 70%. Si no hay nada, o vas bien o todavía no hay datos." />}
            {weak.map((item) => (
              <Bar key={item.modulo} label={moduloLabel(item.modulo)} pct={item.pct} detail={`${item.correct}/${item.total}`} tone="bg-ink" />
            ))}
            {failed > 0 && (
              <Button className="mt-3" variant="soft" onClick={() => onNavigate('cuestionarios', { mode: 'repaso' })}>
                Repasar {failed} {failed === 1 ? 'pregunta fallada' : 'preguntas falladas'}
              </Button>
            )}
          </Panel>
        </section>

        <section className="mt-4 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <Panel title="Historial">
            {store.history.length === 0 && <Empty text="Termina un test y la puntuación quedará fechada." />}
            {store.history.length > 0 && <div className="flex h-28 items-end gap-2">
              {[...store.history].slice(0, 12).reverse().map((item) => {
                const pct = Math.round((100 * item.correct) / item.total)
                return (
                  <div key={item.id} className="group flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-24 w-full items-end">
                      <div className="w-full rounded-t-lg bg-accent" style={{ height: `${Math.max(8, pct)}%` }} title={`${pct}%`} />
                    </div>
                  </div>
                )
              })}
            </div>}
            <ul className="mt-4 space-y-2">
              {store.history.slice(0, 8).map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span>
                    <span className="font-medium">{modeLabel[item.mode] || 'Test'}</span>
                    <span className="text-mute"> · {item.title}</span>
                  </span>
                  <span className="num shrink-0 text-mute">
                    {item.correct}/{item.total} · {formatWhen(item.at)}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Bloques y supuestos">
            <ul className="space-y-2 text-sm">
              {blocks.map((block) => (
                <li key={block.id} className="flex justify-between gap-3">
                  <span>{block.titulo}</span>
                  <span className={store.completedBlocks.includes(block.id) ? 'text-ink' : 'text-mute'}>
                    {store.completedBlocks.includes(block.id) ? 'Estudiado' : 'Pendiente'}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-line pt-3 text-sm">
              {casos.map((caso) => (
                <p key={caso.id} className="flex justify-between gap-3">
                  <span>{caso.titulo}</span>
                  <span className="text-mute">
                    {store.cases[caso.id] === 'ok' ? 'Controlado' : store.cases[caso.id] === 'ko' ? 'A repasar' : 'Sin marcar'}
                  </span>
                </p>
              ))}
            </div>
            <p className="mt-4 text-xs text-mute">{MODULOS.length} módulos de práctica en los cuestionarios.</p>
          </Panel>
        </section>

        <div className="mt-6">
          {!armed ? (
            <Button variant="danger" onClick={() => setArmed(true)}>
              <RotateCcw size={16} /> Reiniciar estadísticas
            </Button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-ink/20 bg-ink/5 p-4">
              <p className="mr-auto text-sm">Se borran tests, aciertos, bloques estudiados y supuestos.</p>
              <Button variant="ghost" onClick={() => setArmed(false)}>
                Cancelar
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  store.reset()
                  setArmed(false)
                }}
              >
                Borrar ahora
              </Button>
            </div>
          )}
        </div>
      </div>
  )
}

function Stat({ label, value }) {
  return (
    <article className="rounded-[24px] border border-line bg-card p-5 shadow-card">
      <p className="text-sm text-mute">{label}</p>
      <p className="num mt-2 font-serif text-4xl">{value}</p>
    </article>
  )
}

function Panel({ title, children }) {
  return (
    <section className="rounded-[28px] border border-line bg-card p-5 shadow-card">
      <h3 className="text-2xl">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Bar({ label, pct, detail, tone }) {
  return (
    <div className="mb-3">
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="num text-mute">
          {pct}% · {detail}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Empty({ text }) {
  return <p className="text-sm leading-relaxed text-mute">{text}</p>
}
