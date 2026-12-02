import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, Palmtree, PartyPopper } from 'lucide-react'
import { FECHAS } from '../data/meta'
import { questionOfDay } from '../data/questions'
import { blocks } from '../data/syllabus'
import { useStore } from '../lib/store'
import { calendarDiff, dayKey, dayLabel, pad, quizAverage, seededOrder, startOfDay } from '../lib/utils'
import { Button, Ring } from '../components/Ui'

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return now
}

function splitRemaining(target, now) {
  const diff = Math.max(0, target.getTime() - now.getTime())
  const total = Math.floor(diff / 1000)
  return {
    done: diff <= 0,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

export default function Home({ onNavigate }) {
  const store = useStore()
  const now = useNow()
  const examDate = startOfDay(FECHAS.examen.y, FECHAS.examen.m, FECHAS.examen.d)
  const examDiff = calendarDiff(examDate)
  const clock = splitRemaining(examDate, now)
  const daily = questionOfDay(now)
  const answeredToday = store.daily?.day === dayKey(now) && store.daily?.qid === daily.id
  const media = quizAverage(store.history)
  const temario = Math.round((store.completedBlocks.length / blocks.length) * 100)
  const nextBlock = blocks.find((block) => !store.completedBlocks.includes(block.id)) || blocks[0]

  let headline = `Quedan ${examDiff} días`
  if (examDiff === 1) headline = 'El examen es mañana'
  if (examDiff === 0) headline = 'El examen es hoy'
  if (examDiff < 0) headline = 'El examen de este tema ya pasó'

  return (
    <div className="mx-auto max-w-5xl">
        <section className="overflow-hidden rounded-[28px] bg-soot text-paper shadow-card">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.3fr_0.9fr] lg:p-10">
            <div>
              <p className="font-serif text-xs uppercase tracking-[0.18em] text-accent">Cuenta atrás</p>
              <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">{headline}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70">
                Examen oficial del tema 3 y entrega del trabajo. {FECHAS.examen.detalle}. El viernes 11 no hay clase.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button onClick={() => onNavigate('cuestionarios')}>
                  Hacer un simulacro <ArrowRight size={16} />
                </Button>
                <button
                  type="button"
                  onClick={() => onNavigate('temario', { blockId: nextBlock.id })}
                  className="inline-flex items-center justify-center rounded-full border border-paper/25 bg-paper/10 px-4 py-2.5 text-sm text-paper transition-colors hover:bg-paper/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Seguir con {nextBlock.kicker.toLowerCase()}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 self-end">
              {[
                ['Días', clock.days],
                ['Horas', pad(clock.hours)],
                ['Min', pad(clock.minutes)],
                ['Seg', pad(clock.seconds)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-paper/10 px-2 py-3 text-center ring-1 ring-paper/15">
                  <div className="num font-serif text-2xl text-accent sm:text-3xl">{clock.done ? '—' : value}</div>
                  <div className="mt-1 font-serif text-[10px] uppercase tracking-wider text-paper/55">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-4 grid gap-3 md:grid-cols-3">
          <DateCard
            icon={PartyPopper}
            title={FECHAS.kahoot.titulo}
            detail={FECHAS.kahoot.detalle}
            label={dayLabel(calendarDiff(startOfDay(FECHAS.kahoot.y, FECHAS.kahoot.m, FECHAS.kahoot.d)))}
          />
          <DateCard
            icon={CalendarClock}
            title={FECHAS.examen.titulo}
            detail={FECHAS.examen.detalle}
            label={dayLabel(examDiff)}
            emphasis
          />
          <DateCard
            icon={Palmtree}
            title={FECHAS.sinClase.titulo}
            detail={FECHAS.sinClase.detalle}
            label={dayLabel(calendarDiff(startOfDay(FECHAS.sinClase.y, FECHAS.sinClase.m, FECHAS.sinClase.d)))}
          />
        </section>

        <section className="mt-4 grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-[28px] border border-line bg-card p-6 shadow-card">
            <h3 className="text-2xl">Cómo vas</h3>
            <div className="mt-5 flex items-center gap-4">
              <Ring value={temario} label={`Temario completado: ${temario}%`} />
              <div>
                <p className="text-sm text-mute">Bloques marcados como estudiados</p>
                <p className="num mt-1 text-lg">
                  {store.completedBlocks.length} de {blocks.length}
                </p>
                <p className="mt-3 text-sm text-mute">Precisión media en tests</p>
                <p className="num mt-1 text-lg">{media === null ? 'Todavía sin tests' : `${media}%`}</p>
              </div>
            </div>
          </article>
          <DailyCard question={daily} saved={answeredToday ? store.daily : null} onAnswer={store.recordDaily} />
        </section>
      </div>
  )
}

function DateCard({ icon: Icon, title, detail, label, emphasis = false }) {
  return (
    <article className={`rounded-[24px] border bg-card p-4 shadow-card ${emphasis ? 'border-accent' : 'border-line'}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent text-soot">
          <Icon size={16} />
        </span>
        <span className="rounded-full bg-ink/5 px-2.5 py-1 font-serif text-xs">{label}</span>
      </div>
      <h3 className="mt-4 font-medium">{title}</h3>
      <p className="mt-1 text-sm text-mute">{detail}</p>
    </article>
  )
}

function DailyCard({ question, saved, onAnswer }) {
  const order = seededOrder(question.opciones.length, `${dayKey()}-${question.id}`)
  const [picked, setPicked] = useState(saved ? saved.option : null)
  const locked = picked !== null

  useEffect(() => {
    setPicked(saved ? saved.option : null)
  }, [saved, question.id])

  function choose(index) {
    if (locked) return
    const correct = index === question.correcta
    setPicked(index)
    onAnswer({ day: dayKey(), qid: question.id, option: index, correct }, question, correct)
  }

  return (
    <article className="rounded-[28px] border border-line bg-card p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl">Pregunta del día</h3>
        <span className="rounded-full bg-ink/5 px-2.5 py-1 font-serif text-xs text-mute">{question.modulo}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed">{question.pregunta}</p>
      <div className="mt-4 space-y-2">
        {order.map((index) => {
          const option = question.opciones[index]
          const isCorrect = index === question.correcta
          const isPicked = index === picked
          let tone = 'border-line hover:border-ink'
          if (locked && isCorrect) tone = 'border-accent bg-accent/40'
          else if (locked && isPicked) tone = 'border-ink bg-ink/10'
          else if (locked) tone = 'border-line opacity-60'
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => choose(index)}
              className={`w-full rounded-2xl border px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${tone}`}
            >
              {option}
            </button>
          )
        })}
      </div>
      {locked && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm leading-relaxed text-mute"
        >
          {question.explicacion}
        </motion.p>
      )}
    </article>
  )
}
