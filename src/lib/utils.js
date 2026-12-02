export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function startOfDay(y, m, d) {
  return new Date(y, m - 1, d)
}

export function calendarDiff(target) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const day = new Date(target)
  day.setHours(0, 0, 0, 0)
  return Math.round((day - today) / 86400000)
}

export function dayLabel(diff) {
  if (diff === 0) return 'Hoy'
  if (diff === 1) return 'Mañana'
  if (diff > 1) return `En ${diff} días`
  if (diff === -1) return 'Ayer'
  return 'Ya pasó'
}

export function dayKey(date = new Date()) {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

export function seededOrder(length, seedText) {
  const order = Array.from({ length }, (_, index) => index)
  let seed = 0
  for (let i = 0; i < seedText.length; i += 1) seed = (seed + seedText.charCodeAt(i) * (i + 1)) % 4294967296
  for (let i = order.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    const j = seed % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function prepareQuestion(question) {
  return { ...question, order: shuffle(question.opciones.map((_, index) => index)) }
}

export function formatWhen(iso) {
  return new Date(iso).toLocaleString('es-ES', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function pad(value) {
  return String(value).padStart(2, '0')
}

export function moduleBreakdown(questionStats) {
  const map = {}
  Object.values(questionStats).forEach((stat) => {
    if (!map[stat.modulo]) map[stat.modulo] = { correct: 0, wrong: 0 }
    map[stat.modulo].correct += stat.correct
    map[stat.modulo].wrong += stat.wrong
  })
  return Object.entries(map)
    .map(([modulo, value]) => {
      const total = value.correct + value.wrong
      return {
        modulo,
        ...value,
        total,
        pct: total ? Math.round((100 * value.correct) / total) : 0,
      }
    })
    .sort((a, b) => b.pct - a.pct || b.total - a.total)
}

export function quizAverage(history) {
  const totals = history.reduce(
    (acc, item) => ({ correct: acc.correct + item.correct, total: acc.total + item.total }),
    { correct: 0, total: 0 },
  )
  if (!totals.total) return null
  return Math.round((100 * totals.correct) / totals.total)
}
