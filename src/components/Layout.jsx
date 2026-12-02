import { BookOpen, ClipboardCheck, LayoutDashboard, UserRound } from 'lucide-react'
import { blocks } from '../data/syllabus'
import { useStore } from '../lib/store'
import { cn } from '../lib/utils'

const items = [
  { id: 'inicio', label: 'Inicio', icon: LayoutDashboard },
  { id: 'temario', label: 'Temario', icon: BookOpen },
  { id: 'cuestionarios', label: 'Cuestionarios', icon: ClipboardCheck },
  { id: 'perfil', label: 'Perfil', icon: UserRound },
]

export default function Layout({ view, onNavigate, children }) {
  const store = useStore()
  const done = store.completedBlocks.length

  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/40 blur-3xl" />
      </div>

      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-line bg-card/80 px-4 py-6 backdrop-blur md:flex">
        <div className="px-2">
          <p className="font-serif text-xs uppercase tracking-[0.18em]">IPE I · UD3</p>
          <h1 className="mt-2 font-serif text-3xl leading-none">El contrato</h1>
          <p className="mt-2 text-sm text-mute">Repaso para el examen del 10 de diciembre.</p>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Principal">
          {items.map((item) => {
            const Icon = item.icon
            const active = view === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  active ? 'bg-accent text-soot' : 'text-mute hover:bg-ink/5 hover:text-ink',
                )}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={18} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="space-y-3 px-2">
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-mute">
              <span>Temario</span>
              <span className="num">
                {done}/{blocks.length}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-accent" style={{ width: `${(done / blocks.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 px-4 py-3 backdrop-blur md:hidden">
        <p className="font-serif text-[11px] uppercase tracking-[0.16em]">IPE I · UD3</p>
        <p className="font-serif text-xl leading-none">El contrato</p>
      </header>

      <main className="px-4 pb-28 pt-6 md:pb-16 md:pl-72 md:pr-8 md:pt-8">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card/95 backdrop-blur md:hidden" aria-label="Principal">
        <ul className="grid grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon
            const active = view === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'flex w-full flex-col items-center gap-1 py-2.5 text-[11px] font-medium',
                    active ? 'border-t-2 border-accent text-ink' : 'border-t-2 border-transparent text-mute',
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
