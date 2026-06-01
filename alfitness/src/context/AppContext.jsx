import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

const TOTAL_CHECKIN_ITEMS = 6

function loadMoodDate() {
  try { return localStorage.getItem('alf_mood_date') || '' } catch { return '' }
}

function loadPhoto() {
  try { return localStorage.getItem('alf_photo') || null } catch { return null }
}

function loadStreak() {
  try {
    const streak = parseInt(localStorage.getItem('alf_streak') || '0')
    const lastDate = localStorage.getItem('alf_last_checkin') || ''
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    if (lastDate && lastDate !== today && lastDate !== yesterday) {
      localStorage.setItem('alf_streak', '0')
      return 0
    }
    return isNaN(streak) ? 0 : streak
  } catch {
    return 0
  }
}

function loadWorkoutDays() {
  try {
    return JSON.parse(localStorage.getItem('alf_workout_days') || '[]')
  } catch {
    return []
  }
}

export function AppProvider({ children }) {
  const [userData, setUserData] = useState({
    name: '',
    objetivo: '',
    peso: '',
    altura: '',
    pesoDesejado: '',
    sexo: '',
    idade: '',
    proteinas: [],
    carboidratos: [],
    restricoes: '',
    nivelAtividade: '',
    diasTreino: '3x',
    isPro: false,
    streak: loadStreak(),
    pesoInicial: null,
    pesoAtual: null,
    semanaPlano: 1,
    moodDate: loadMoodDate(),
    checkedItems: [],
    lastCheckinDate: localStorage.getItem('alf_last_checkin') || '',
    workoutDays: loadWorkoutDays(), // array of 'YYYY-MM-DD' strings
    photo: loadPhoto(),
  })

  const updateUser = (fields) => setUserData((prev) => ({ ...prev, ...fields }))

  const updatePhoto = (dataUrl) => {
    try {
      if (dataUrl) localStorage.setItem('alf_photo', dataUrl)
      else localStorage.removeItem('alf_photo')
    } catch {}
    setUserData((prev) => ({ ...prev, photo: dataUrl }))
  }

  const updateCheckin = (items) => {
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()

    if (items.length === TOTAL_CHECKIN_ITEMS) {
      setUserData((prev) => {
        if (prev.lastCheckinDate === today) return { ...prev, checkedItems: items }
        const newStreak = prev.lastCheckinDate === yesterday ? prev.streak + 1 : 1
        try {
          localStorage.setItem('alf_streak', String(newStreak))
          localStorage.setItem('alf_last_checkin', today)
        } catch {}
        return { ...prev, checkedItems: items, streak: newStreak, lastCheckinDate: today }
      })
    } else {
      setUserData((prev) => ({ ...prev, checkedItems: items }))
    }
  }

  const markWorkoutDone = () => {
    const today = new Date().toISOString().split('T')[0]
    setUserData((prev) => {
      if (prev.workoutDays.includes(today)) return prev
      const next = [...prev.workoutDays, today].slice(-60)
      try { localStorage.setItem('alf_workout_days', JSON.stringify(next)) } catch {}
      return { ...prev, workoutDays: next }
    })
  }

  const markMoodDone = () => {
    const today = new Date().toDateString()
    try { localStorage.setItem('alf_mood_date', today) } catch {}
    setUserData((prev) => ({ ...prev, moodDate: today }))
  }

  const calcIMC = () => {
    const p = parseFloat(userData.peso)
    const h = parseFloat(userData.altura) / 100
    if (!p || !h) return null
    return (p / (h * h)).toFixed(1)
  }

  const calcTDEE = () => {
    const p = parseFloat(userData.peso)
    const h = parseFloat(userData.altura)
    const i = parseFloat(userData.idade)
    if (!p || !h || !i) return null
    // Mifflin-St Jeor (mais precisa que Harris-Benedict para populações modernas)
    let bmr =
      userData.sexo === 'M'
        ? 10 * p + 6.25 * h - 5 * i + 5
        : 10 * p + 6.25 * h - 5 * i - 161
    const fatores = { sedentario: 1.2, leve: 1.375, moderado: 1.55, ativo: 1.725 }
    const fator = fatores[userData.nivelAtividade] || 1.2
    return Math.round(bmr * fator)
  }

  const getIMCLabel = (imc) => {
    if (!imc) return null
    const v = parseFloat(imc)
    if (v < 18.5) return { label: 'Abaixo do peso', color: 'text-blue-fit' }
    if (v < 25)   return { label: 'Peso normal',    color: 'text-green-primary' }
    if (v < 30)   return { label: 'Sobrepeso',      color: 'text-gold-fit' }
    return              { label: 'Obesidade',       color: 'text-pink-fit' }
  }

  return (
    <AppContext.Provider value={{ userData, updateUser, updatePhoto, updateCheckin, markWorkoutDone, markMoodDone, calcIMC, calcTDEE, getIMCLabel }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
