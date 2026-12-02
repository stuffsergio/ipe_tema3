import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Search } from 'lucide-react'
import { blocks } from '../data/syllabus'
import { useStore } from '../lib/store'
import { cn } from '../lib/utils'

const tones = {
  clave: 'border-accent bg-accent/35 text-ink',
  alerta: 'border-ink/30 bg-ink/5 text-ink',
  ok: 'border-accent bg-accent/35 text-ink',
}

export default function Temario({ focusId }) {
  const store = useStore()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(() => new Set(focusId ? [focusId] : ['b1']))

  useEffect(() => {
    if (!focusId) return
    setOpen(new Set([focusId]))
    const node = document.getElementById(focusId)
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [focusId])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return blocks
    return blocks.filter((block) => JSON.stringify(block).toLowerCase().includes(q))
  }, [query])

  function toggle(id) {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="mx-auto max-w-3xl">
        <header>
          <p className="font-serif text-xs uppercase tracking-[0.18em]">Temario</p>
          <h2 className="mt-2 text-4xl">Siete bloques. Lo que entra.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">
            Marca un bloque cuando lo tengas. El progreso se queda guardado en este navegador.
          </p>
        </header>

        <label className="mt-6 flex items-center gap-3 rounded-full border border-line bg-card px-4 py-3 shadow-card">
          <Search size={16} className="text-mute" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busca: concatenación, 65%, relevo, baja médica…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-mute"
            aria-label="Buscar en el temario"
          />
        </label>

        <div className="mt-4 space-y-3">
          {visible.length === 0 && (
            <p className="rounded-3xl border border-dashed border-line px-4 py-8 text-center text-sm text-mute">
              Ningún bloque contiene «{query}».
            </p>
          )}
          {visible.map((block) => {
            const expanded = query ? true : open.has(block.id)
            const studied = store.completedBlocks.includes(block.id)
            return (
              <article key={block.id} id={block.id} className="scroll-mt-24 overflow-hidden rounded-[28px] border border-line bg-card shadow-card">
                <button
                  type="button"
                  onClick={() => toggle(block.id)}
                  className="flex w-full items-start gap-4 px-5 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  aria-expanded={expanded}
                >
                  <span className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border', studied ? 'border-soot bg-accent text-soot' : 'border-line')}>
                    {studied && <Check size={14} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-serif text-xs uppercase tracking-[0.14em]">{block.kicker}</span>
                    <span className="mt-1 block text-2xl">{block.titulo}</span>
                    <span className="mt-1 block text-sm text-mute">{block.resumen}</span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-6 border-t border-line px-5 py-5">
                        {block.secciones.map((section) => (
                          <section key={section.titulo}>
                            <h3 className="font-medium">{section.titulo}</h3>
                            {section.texto && <p className="mt-2 text-sm leading-relaxed text-mute">{section.texto}</p>}
                            {section.puntos && (
                              <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                                {section.puntos.map((point) => (
                                  <li key={point} className="flex gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {section.aviso && (
                              <p className={cn('mt-3 rounded-2xl border px-3 py-3 text-sm leading-relaxed', tones[section.aviso.tono])}>
                                {section.aviso.texto}
                              </p>
                            )}
                            {section.tabla && (
                              <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
                                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                                  <thead className="bg-ink/5 font-serif text-xs uppercase tracking-wide text-mute">
                                    <tr>
                                      {section.tabla.columnas.map((column) => (
                                        <th key={column || 'c'} className="px-3 py-2 font-medium">
                                          {column}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {section.tabla.filas.map((row) => (
                                      <tr key={row[0]} className="border-t border-line align-top">
                                        {row.map((cell, index) => (
                                          <td key={`${row[0]}-${index}`} className={cn('px-3 py-2.5', index === 0 && 'font-medium')}>
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </section>
                        ))}
                        <button
                          type="button"
                          onClick={() => store.toggleBlock(block.id)}
                          className={cn(
                            'rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                            studied ? 'bg-accent/40 text-ink' : 'bg-accent text-soot hover:bg-accent/80',
                          )}
                        >
                          {studied ? 'Estudiado · quitar marca' : 'Marcar como estudiado'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            )
          })}
        </div>
      </div>
  )
}
