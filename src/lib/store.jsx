import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'ipe-ud3-v1'

const blank = {
  completedBlocks: [],
  history: [],
  questionStats: {},
  daily: null,
  cases: {},
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!parsed || typeof parsed !== 'object') return blank
    return {
      ...blank,
      completedBlocks: Array.isArray(parsed.completedBlocks) ? parsed.completedBlocks : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      questionStats: parsed.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
      cases: parsed.cases && typeof parsed.cases === 'object' ? parsed.cases : {},
    }
  } catch {
    return blank
  }
}

function bump(stats, question, correct) {
  const previous = stats[question.id] || { correct: 0, wrong: 0, modulo: question.modulo }
  return {
    ...stats,
    [question.id]: {
      modulo: question.modulo,
      correct: previous.correct + (correct ? 1 : 0),
      wrong: previous.wrong + (correct ? 0 : 1),
      lastCorrect: correct,
    },
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    document.documentElement.classList.remove('dark')
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const api = {
    ...state,
    toggleBlock(id) {
      setState((current) => ({
        ...current,
        completedBlocks: current.completedBlocks.includes(id)
          ? current.completedBlocks.filter((item) => item !== id)
          : [...current.completedBlocks, id],
      }))
    },
    recordQuiz(entry, pairs) {
      setState((current) => {
        let questionStats = current.questionStats
        pairs.forEach(({ question, correct }) => {
          questionStats = bump(questionStats, question, correct)
        })
        const history = [
          { ...entry, id: crypto.randomUUID(), at: new Date().toISOString() },
          ...current.history,
        ].slice(0, 40)
        return { ...current, questionStats, history }
      })
    },
    recordDaily(daily, question, correct) {
      setState((current) => ({
        ...current,
        daily,
        questionStats: bump(current.questionStats, question, correct),
      }))
    },
    setCase(id, value) {
      setState((current) => ({ ...current, cases: { ...current.cases, [id]: value } }))
    },
    reset() {
      setState(blank)
    },
  }

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}
