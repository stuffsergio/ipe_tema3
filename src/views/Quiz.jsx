import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Timer, X } from 'lucide-react'
import { casos } from '../data/cases'
import { MODULOS, moduloLabel } from '../data/meta'
import { questions } from '../data/questions'
import { useStore } from '../lib/store'
import { cn, pad, prepareQuestion, shuffle } from '../lib/utils'
import { Button } from '../components/Ui'

const LETTERS = ['A', 'B', 'C', 'D']

export default function Quiz({ boot, onBootConsumed }) {
  const store = useStore()
  const [timerOn, setTimerOn] = useState(false)
  const [run, setRun] = useState(null)

  const failed = useMemo(
    () => questions.filter((question) => store.questionStats[question.id]?.lastCorrect === false),
    [store.questionStats],
  )
  const highlighted = questions.filter((question) => question.destacada)

  useEffect(() => {
    if (boot?.mode === 'repaso' && failed.length) {
      begin('repaso', 'Preguntas falladas', failed)
      onBootConsumed()
    }
  }, [boot])

  function begin(mode, title, pool) {
    const chosen = mode === 'simulacro' ? shuffle(pool).slice(0, 10) : shuffle(pool)
    const queue = chosen.map(prepareQuestion)
    setRun({
      mode,
      title,
      queue,
      index: 0,
      picked: null,
      answers: [],
      phase: 'run',
      startedAt: Date.now(),
      endsAt: timerOn ? Date.now() + queue.length * 90 * 1000 : null,
      result: null,
    })
  }

  if (!run) {
    return (
      <Menu
          timerOn={timerOn}
          onTimer={setTimerOn}
          failedCount={failed.length}
          highlightedCount={highlighted.length}
          onStart={begin}
          stats={store.questionStats}
          cases={store.cases}
          onCase={store.setCase}
        />
    )
  }

  if (run.phase === 'result') {
    return <Result run={run} onExit={() => setRun(null)} />
  }

  return (
      <Runner
        run={run}
        setRun={setRun}
        onFinish={(result) => {
          store.recordQuiz(
            {
              mode: run.mode,
              title: run.title,
              correct: result.correct,
              total: result.total,
              seconds: result.seconds,
            },
            result.pairs,
          )
          setRun((current) => ({ ...current, phase: 'result', result }))
        }}
      />
  )
}

function Menu({ timerOn, onTimer, failedCount, highlightedCount, onStart, stats, cases, onCase }) {
  const [showCases, setShowCases] = useState(false)
  return (
    <div className="mx-auto max-w-5xl">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] font-serif">Cuestionarios</p>
          <h2 className="mt-2 text-4xl">Sin letra fija.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">
            Las opciones se barajan en cada intento. Al responder ves la explicación, aciertes o falles.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onTimer((value) => !value)}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent',
            timerOn ? 'border-accent bg-accent text-soot' : 'border-line text-mute',
          )}
          aria-pressed={timerOn}
        >
          <Timer size={16} />
          Temporizador {timerOn ? 'activo · 90 s por pregunta' : 'apagado'}
        </button>
      </header>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <ModeCard
          kicker="Examen"
          title="Simulacro de 10"
          text="Diez preguntas al azar, de todos los bloques."
          action="Empezar simulacro"
          onClick={() => onStart('simulacro', 'Simulacro', questions)}
        />
        <ModeCard
          kicker="Docente"
          title="Las cuatro destacadas"
          text="Las preguntas que el material marca expresamente como de examen."
          action={`Hacer las ${highlightedCount}`}
          onClick={() => onStart('destacadas', 'Destacadas de examen', questions.filter((q) => q.destacada))}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <h3 className="text-2xl">Práctica por módulo</h3>
        <Button variant="soft" disabled={!failedCount} onClick={() => onStart('repaso', 'Preguntas falladas', questions.filter((q) => stats[q.id]?.lastCorrect === false))}>
          Repasar falladas ({failedCount})
        </Button>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {MODULOS.map((modulo) => {
          const pool = questions.filter((question) => question.modulo === modulo.id)
          const attempts = pool.reduce((sum, question) => {
            const stat = stats[question.id]
            return sum + (stat ? stat.correct + stat.wrong : 0)
          }, 0)
          const correct = pool.reduce((sum, question) => sum + (stats[question.id]?.correct || 0), 0)
          const pct = attempts ? Math.round((100 * correct) / attempts) : null
          return (
            <button
              key={modulo.id}
              type="button"
              onClick={() => onStart('practica', modulo.label, pool)}
              className="rounded-[24px] border border-line bg-card p-4 text-left shadow-card transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-medium">{modulo.label}</span>
                <span className="num text-sm text-mute">{pool.length}</span>
              </span>
              <span className="mt-2 block text-sm text-mute">{pct === null ? 'Sin intentos' : `${pct}% de acierto en este módulo`}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-8">
        <button type="button" onClick={() => setShowCases((value) => !value)} className="text-2xl">
          Supuestos prácticos {showCases ? '· ocultar' : '· ver'}
        </button>
        {showCases && (
          <div className="mt-3 space-y-3">
            {casos.map((caso) => (
              <CaseCard key={caso.id} caso={caso} value={cases[caso.id]} onRate={(value) => onCase(caso.id, value)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ModeCard({ kicker, title, text, action, onClick }) {
  return (
    <article className="flex flex-col rounded-[28px] border border-line bg-card p-6 shadow-card">
      <p className="text-xs font-medium uppercase tracking-[0.16em] font-serif">{kicker}</p>
      <h3 className="mt-2 text-3xl">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{text}</p>
      <Button className="mt-5 self-start" onClick={onClick}>
        {action}
      </Button>
    </article>
  )
}

function CaseCard({ caso, value, onRate }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="rounded-[28px] border border-line bg-card p-5 shadow-card">
      <p className="text-xs font-medium uppercase tracking-[0.14em] font-serif">{caso.etiqueta}</p>
      <h3 className="mt-1 text-2xl">{caso.titulo}</h3>
      <p className="mt-3 text-sm leading-relaxed">{caso.relato}</p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
        {caso.cuestiones.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <Button variant="soft" className="mt-4" onClick={() => setOpen((current) => !current)}>
        {open ? 'Ocultar solución' : 'Ver solución'}
      </Button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-4 space-y-3">
              {caso.solucion.map((item) => (
                <div key={item.titulo} className="rounded-2xl bg-accent/30 px-3 py-3">
                  <p className="text-sm font-medium">{item.titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{item.texto}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                <Button variant={value === 'ok' ? 'primary' : 'quiet'} onClick={() => onRate('ok')}>
                  Lo tenía
                </Button>
                <Button variant={value === 'ko' ? 'danger' : 'quiet'} onClick={() => onRate('ko')}>
                  Necesito repasarlo
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

function Runner({ run, setRun, onFinish }) {
  const finished = useRef(false)
  const runRef = useRef(run)
  runRef.current = run
  const [, setTick] = useState(0)
  const question = run.queue[run.index]
  const locked = run.picked !== null

  useEffect(() => {
    const onKey = (event) => {
      const current = runRef.current
      if (current.phase !== 'run') return
      if (event.key >= '1' && event.key <= '4') choose(Number(event.key) - 1)
      if (event.key === 'Enter' && current.picked !== null) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!run.endsAt) return undefined
    const timer = setInterval(() => {
      setTick((value) => value + 1)
      if (Date.now() >= runRef.current.endsAt) finish(true)
    }, 250)
    return () => clearInterval(timer)
  }, [run.endsAt])

  function choose(position) {
    const current = runRef.current
    if (current.phase !== 'run' || current.picked !== null) return
    if (current.queue[current.index].order[position] === undefined) return
    const nextState = { ...current, picked: position }
    runRef.current = nextState
    setRun(nextState)
  }

  function collect(timedOut) {
    const current = runRef.current
    const answers = [...current.answers]
    const pending = current.queue.slice(current.index)
    pending.forEach((item, offset) => {
      if (offset === 0 && current.picked !== null) {
        const original = item.order[current.picked]
        answers.push({
          id: item.id,
          modulo: item.modulo,
          pregunta: item.pregunta,
          explicacion: item.explicacion,
          chosen: item.opciones[original],
          correctText: item.opciones[item.correcta],
          correct: original === item.correcta,
        })
        return
      }
      answers.push({
        id: item.id,
        modulo: item.modulo,
        pregunta: item.pregunta,
        explicacion: item.explicacion,
        chosen: null,
        correctText: item.opciones[item.correcta],
        correct: false,
        skipped: timedOut || offset > 0,
      })
    })
    return answers
  }

  function finish(timedOut = false) {
    if (finished.current) return
    finished.current = true
    const answers = collect(timedOut)
    const correct = answers.filter((item) => item.correct).length
    onFinish({
      correct,
      total: answers.length,
      seconds: Math.round((Date.now() - runRef.current.startedAt) / 1000),
      timedOut,
      answers,
      pairs: answers.map((item) => ({
        question: questions.find((question) => question.id === item.id),
        correct: item.correct,
      })),
    })
  }

  function next() {
    const current = runRef.current
    if (current.phase !== 'run' || current.picked === null) return
    const item = current.queue[current.index]
    const original = item.order[current.picked]
    const entry = {
      id: item.id,
      modulo: item.modulo,
      pregunta: item.pregunta,
      explicacion: item.explicacion,
      chosen: item.opciones[original],
      correctText: item.opciones[item.correcta],
      correct: original === item.correcta,
    }
    const advanced = {
      ...current,
      answers: [...current.answers, entry],
      index: current.index + 1,
      picked: null,
    }
    runRef.current = advanced
    setRun(advanced)
    if (advanced.index >= current.queue.length) finish(false)
  }

  if (!question) return null

  const remain = run.endsAt ? Math.max(0, Math.ceil((run.endsAt - Date.now()) / 1000)) : null
  const urgent = remain !== null && remain < 20
  const warn = remain !== null && remain < 60

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] font-serif">{run.title}</p>
          <p className="num mt-1 text-sm text-mute">
            Pregunta {run.index + 1} de {run.queue.length}
          </p>
        </div>
        {remain !== null && (
          <p className={cn('num rounded-full px-3 py-1 text-sm font-medium', urgent ? 'bg-soot text-paper' : warn ? 'bg-accent text-soot' : 'bg-accent/40 text-ink')}>
            {pad(Math.floor(remain / 60))}:{pad(remain % 60)}
          </p>
        )}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(run.index / run.queue.length) * 100}%` }} />
      </div>

      <motion.article
          key={question.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-[28px] border border-line bg-card p-5 shadow-card sm:p-7"
        >
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-ink/5 px-2.5 py-1 text-xs text-mute">{question.modulo}</span>
            {question.destacada && <span className="rounded-full bg-accent px-2.5 py-1 font-serif text-xs text-soot">Destacada de examen</span>}
          </div>
          <h2 className="mt-4 text-2xl leading-snug sm:text-3xl">{question.pregunta}</h2>
          <div className="mt-5 space-y-2">
            {question.order.map((original, position) => {
              const isCorrect = original === question.correcta
              const isPicked = position === run.picked
              let tone = 'border-line hover:border-ink'
              if (locked && isCorrect) tone = 'border-accent bg-accent/40'
              else if (locked && isPicked) tone = 'border-ink bg-ink/10'
              else if (locked) tone = 'border-line opacity-55'
              return (
                <motion.button
                  key={`${question.id}-${original}`}
                  type="button"
                  whileTap={locked ? undefined : { scale: 0.99 }}
                  disabled={locked}
                  onClick={() => choose(position)}
                  className={cn('flex w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent', tone)}
                >
                  <span className="num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/5 text-xs">{LETTERS[position]}</span>
                  <span className="flex-1">{question.opciones[original]}</span>
                  {locked && isCorrect && <Check size={16} className="mt-0.5 text-ink" />}
                  {locked && isPicked && !isCorrect && <X size={16} className="mt-0.5 text-ink/70" />}
                </motion.button>
              )
            })}
          </div>
          {locked && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-2xl bg-accent/30 px-4 py-3 text-sm leading-relaxed">
              {question.explicacion}
            </motion.div>
          )}
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs text-mute">Teclas 1–4 para responder · Enter para seguir</p>
            <Button disabled={!locked} onClick={next}>
              {run.index === run.queue.length - 1 ? 'Ver resultado' : 'Siguiente'}
            </Button>
          </div>
        </motion.article>
    </div>
  )
}

function Result({ run, onExit }) {
  const { result } = run
  const pct = Math.round((100 * result.correct) / result.total)
  const tone = pct >= 50 ? 'text-ink' : 'text-ink/70'
  const note = pct >= 80 ? 'Vas muy fino en este lote.' : pct >= 50 ? 'Hay base. Conviene mirar solo lo que has fallado.' : 'Vuelve al bloque de los fallos antes de repetir el test.'
  const wrong = result.answers.filter((item) => !item.correct)

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-medium uppercase tracking-[0.16em] font-serif">{run.title}</p>
      <h2 className={cn('mt-2 font-serif text-6xl', tone)}>{pct}%</h2>
      <p className="mt-2 text-sm text-mute">
        {result.correct} de {result.total} · {note}
        {result.timedOut ? ' El tiempo se agotó y las que quedaban cuentan como fallo.' : ''}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onExit}>Volver a los modos</Button>
      </div>
      {wrong.length > 0 && (
        <div className="mt-8 space-y-3">
          <h3 className="text-2xl">Para repasar</h3>
          {wrong.map((item) => (
            <article key={item.id} className="rounded-[24px] border border-line bg-card p-4">
              <p className="text-xs uppercase tracking-wide text-mute">{moduloLabel(item.modulo)}</p>
              <p className="mt-1 font-medium">{item.pregunta}</p>
              <p className="mt-2 text-sm text-ink/70">{item.chosen ? `Tu respuesta: ${item.chosen}` : 'Sin respuesta'}</p>
              <p className="mt-1 text-sm">Correcta: {item.correctText}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{item.explicacion}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
