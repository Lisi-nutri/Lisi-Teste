import { useState, useEffect, useRef } from 'react'
import { CheckSquare, X, Dumbbell, Timer, Trophy, ChevronRight, Settings, Shuffle, Zap, Wind } from 'lucide-react'
import AppShell from '../components/AppShell'
import { useApp } from '../context/AppContext'
import { SPLITS } from '../data/workouts'

const splitsData = SPLITS

// ── Setup questions ─────────────────────────────────────────────────────────
const SETUP_QUESTIONS = [
  {
    key: 'time',
    title: 'Quanto tempo você tem disponível hoje?',
    subtitle: 'Vamos montar o treino dentro do seu tempo',
    options: [
      { label: '30 minutos', value: '30', desc: 'Treino rápido e focado', emoji: '⚡', exercises: 3 },
      { label: '45 minutos', value: '45', desc: 'Treino equilibrado',    emoji: '🏃', exercises: 4 },
      { label: '60 minutos', value: '60', desc: 'Treino completo',       emoji: '💪', exercises: 5 },
      { label: '90+ minutos', value: '90', desc: 'Treino intensivo',     emoji: '🔥', exercises: 5 },
    ],
  },
  {
    key: 'focus',
    title: 'Qual parte do corpo quer enfatizar?',
    subtitle: 'O treino será personalizado para essa região',
    options: [
      { label: 'Peito e Tríceps',   value: '0',  emoji: '💪' },
      { label: 'Costas e Bíceps',   value: '1',  emoji: '🏋️' },
      { label: 'Pernas / Quadríceps', value: '2', emoji: '🦵' },
      { label: 'Ombros e Trapézio', value: '3',  emoji: '🔝' },
      { label: 'Pernas / Glúteos',  value: '4',  emoji: '🍑' },
      { label: 'HIIT / Cardio',     value: '5',  emoji: '🏃' },
      { label: 'Seguir o plano',    value: '-1', emoji: '🎲' },
    ],
  },
  {
    key: 'intensity',
    title: 'Como está sua disposição hoje?',
    subtitle: 'Ajustamos a intensidade para você',
    options: [
      { label: 'Alta',  value: 'high',   desc: 'Estou com tudo! Treino pesado',  emoji: '🔥' },
      { label: 'Média', value: 'medium', desc: 'No meu ritmo normal',             emoji: '💪' },
      { label: 'Baixa', value: 'low',    desc: 'Prefiro algo mais leve hoje',     emoji: '😴' },
    ],
  },
]


const INTENSITY_LABELS = {
  high:   { text: 'Treino pesado 🔥',   color: 'text-pink-fit',    bg: 'bg-pink-fit/10',   border: 'border-pink-fit/30' },
  medium: { text: 'Treino moderado 💪', color: 'text-green-primary', bg: 'bg-green-primary/10', border: 'border-green-primary/30' },
  low:    { text: 'Treino leve 😴',     color: 'text-blue-fit',    bg: 'bg-blue-fit/10',   border: 'border-blue-fit/30' },
}

// Returns Mon–Sat dates of current week as YYYY-MM-DD
function getWeekDates(numDays = 6) {
  const now = new Date()
  const day = now.getDay()
  const monday = new Date(now)
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1))
  return Array.from({ length: numDays }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return d.toISOString().split('T')[0]
  })
}

const ALL_WEEK_DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// ── Setup overlay ────────────────────────────────────────────────────────────
function TreinoSetup({ onComplete, onSkip }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})

  function handleOption(key, value) {
    const next = { ...answers, [key]: value }
    setAnswers(next)
    if (step < SETUP_QUESTIONS.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(next)
    }
  }

  const q = SETUP_QUESTIONS[step]

  return (
    <div className="fixed inset-0 z-50 bg-dark-bg flex flex-col animate-fade-in" style={{ maxWidth: 430, margin: '0 auto' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-10 pb-3 shrink-0">
        <div className="flex gap-1.5">
          {SETUP_QUESTIONS.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-green-primary w-8' : 'bg-dark-border w-4'}`} />
          ))}
        </div>
        <button
          onClick={onSkip}
          className="text-text-secondary text-sm font-semibold flex items-center gap-1"
        >
          Pular <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-10 scrollable">
        <div className="pt-4 pb-6">
          <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-1">
            Pergunta {step + 1} de {SETUP_QUESTIONS.length}
          </p>
          <h2 className="text-white font-black text-2xl leading-snug mb-1">{q.title}</h2>
          <p className="text-text-secondary text-sm mb-6">{q.subtitle}</p>

          <div className="flex flex-col gap-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleOption(q.key, opt.value)}
                className="w-full text-left px-4 py-4 bg-dark-card border border-dark-border hover:border-green-primary/60 rounded-2xl transition-all active:scale-[0.98] flex items-center gap-4"
              >
                <span className="text-3xl">{opt.emoji}</span>
                <div>
                  <p className="text-white font-bold text-sm">{opt.label}</p>
                  {opt.desc && <p className="text-text-secondary text-xs mt-0.5">{opt.desc}</p>}
                  {opt.exercises && (
                    <p className="text-green-primary text-xs mt-0.5 font-semibold">{opt.exercises} exercícios</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ExerciseDetailModal({ exercise, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[430px] bg-dark-card rounded-t-3xl">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-dark-border">
          <div>
            <h2 className="text-white font-black text-lg">{exercise.name}</h2>
            <p className="text-green-primary text-xs font-semibold mt-0.5">{exercise.group}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-dark-border flex items-center justify-center text-text-secondary"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 py-4 max-h-[70vh] overflow-y-auto scrollable">
          {/* Sets / Load */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-dark-bg border border-dark-border rounded-xl p-3 text-center">
              <p className="text-green-primary font-black text-base">{exercise.sets}</p>
              <p className="text-text-secondary text-xs mt-0.5">Séries × Repetições</p>
            </div>
            <div className="bg-dark-bg border border-dark-border rounded-xl p-3 text-center">
              <p className="text-gold-fit font-black text-base">{exercise.load}</p>
              <p className="text-text-secondary text-xs mt-0.5">Carga sugerida</p>
            </div>
          </div>

          {/* Muscles */}
          <div className="mb-4">
            <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-2">
              Músculos trabalhados
            </p>
            <div className="flex flex-wrap gap-2">
              {exercise.muscles.map((m) => (
                <span key={m} className="px-2.5 py-1 bg-green-primary/15 text-green-primary text-xs font-semibold rounded-full">
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Tip */}
          <div className="bg-gold-fit/10 border border-gold-fit/25 rounded-xl p-3 mb-4">
            <p className="text-gold-fit text-xs font-bold mb-0.5">💡 Dica de execução</p>
            <p className="text-text-secondary text-sm">{exercise.tip}</p>
          </div>

          {/* Steps */}
          <div className="mb-6">
            <p className="text-white font-bold text-sm mb-3">Passo a passo</p>
            <div className="flex flex-col gap-2.5">
              {exercise.steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-primary/20 text-green-primary font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`
}

function getRestTime(ex) {
  const g = ex.group
  const hiitGroups = ['Corpo todo', 'Core / Cardio', 'Membros inferiores', 'Cardio', 'Peito / Cardio']
  if (hiitGroups.includes(g)) return 30
  const heavyKeywords = ['Quadríceps', 'Glúteos', 'Posterior', 'Costas']
  if (heavyKeywords.some((k) => g.includes(k))) return 90
  return 60
}

export default function Treino() {
  const { userData, markWorkoutDone } = useApp()

  // ── Setup state ──────────────────────────────────────────────────────────
  const [setupDone, setSetupDone]           = useState(false)
  const [maxExercises, setMaxExercises]     = useState(5)
  const [intensityKey, setIntensityKey]     = useState('medium')

  // ── Workout state ────────────────────────────────────────────────────────
  const [activeSplit, setActiveSplit]       = useState(0)
  const [done, setDone]                     = useState({})
  const [detailExercise, setDetailExercise] = useState(null)
  const [started, setStarted]               = useState(false)
  const [elapsed, setElapsed]               = useState(0)
  const [finished, setFinished]             = useState(false)
  const intervalRef                         = useRef(null)

  // ── Programa ativo por split ─────────────────────────────────────────────
  const [programIndexes, setProgramIndexes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alf_prog_indexes') || '{}') } catch { return {} }
  })
  const [progChangeDates, setProgChangeDates] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alf_prog_dates') || '{}') } catch { return {} }
  })
  const [progMsg, setProgMsg] = useState(null) // { text, color }

  // ── Carga editável ───────────────────────────────────────────────────────
  const [loads, setLoads] = useState(() => {
    const m = {}
    splitsData.forEach((s) => s.programs.forEach((p) => p.exercises.forEach((e) => { m[e.id] = e.load })))
    return m
  })

  // ── Descanso ─────────────────────────────────────────────────────────────
  const [activeRest, setActiveRest] = useState(null)
  const [restLeft, setRestLeft]     = useState(0)
  const [restTotal, setRestTotal]   = useState(0)
  const restRef                     = useRef(null)

  const currentSplit      = splitsData[activeSplit]
  const currentProgIdx    = programIndexes[activeSplit] ?? 0
  const currentProgram    = currentSplit.programs[currentProgIdx]
  const visibleExercises  = currentProgram.exercises.slice(0, maxExercises)
  const completedCount    = visibleExercises.filter((e) => done[e.id]).length
  const intensity         = INTENSITY_LABELS[intensityKey]

  // ── Timer ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (started && !finished) {
      intervalRef.current = setInterval(() => setElapsed((s) => s + 1), 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [started, finished])

  // ── Contador de descanso ──────────────────────────────────────────────────
  useEffect(() => {
    if (activeRest && restLeft > 0) {
      restRef.current = setTimeout(() => setRestLeft((r) => r - 1), 1000)
    } else if (activeRest && restLeft === 0) {
      restRef.current = setTimeout(() => setActiveRest(null), 1500)
    }
    return () => clearTimeout(restRef.current)
  }, [activeRest, restLeft])

  // ── Handlers ─────────────────────────────────────────────────────────────
  function handleSetupComplete(answers) {
    const focusIdx = parseInt(answers.focus)
    if (focusIdx >= 0) setActiveSplit(focusIdx)
    const opt = SETUP_QUESTIONS[0].options.find((o) => o.value === answers.time)
    setMaxExercises(opt?.exercises ?? 5)
    setIntensityKey(answers.intensity || 'medium')
    setSetupDone(true)
  }

  function handleSplitChange(i) {
    setActiveSplit(i)
    setDone({})
    setStarted(false)
    setElapsed(0)
    setFinished(false)
    clearInterval(intervalRef.current)
    clearTimeout(restRef.current)
    setActiveRest(null)
    setRestLeft(0)
  }

  function startRest(ex) {
    const secs = getRestTime(ex)
    clearTimeout(restRef.current)
    setActiveRest(ex.id)
    setRestLeft(secs)
    setRestTotal(secs)
  }

  function toggleRest(ex) {
    if (activeRest === ex.id) {
      clearTimeout(restRef.current)
      setActiveRest(null)
      setRestLeft(0)
    } else {
      startRest(ex)
    }
  }

  function toggleDone(id) {
    setDone((prev) => {
      const nowDone = !prev[id]
      if (nowDone) {
        const ex = currentProgram.exercises.find((e) => e.id === id)
        if (ex) startRest(ex)
      } else if (activeRest === id) {
        clearTimeout(restRef.current)
        setActiveRest(null)
        setRestLeft(0)
      }
      return { ...prev, [id]: nowDone }
    })
  }

  function handleMainButton() {
    if (!started) {
      setStarted(true)
    }
  }

  function handleFinish() {
    setFinished(true)
    markWorkoutDone()
    clearInterval(intervalRef.current)
  }

  function changeProgram(splitIdx, progIdx) {
    const key = String(splitIdx)
    const lastChange = progChangeDates[key]
    if (lastChange) {
      const daysSince = Math.floor((Date.now() - new Date(lastChange).getTime()) / 86400000)
      if (daysSince < 60) {
        setProgMsg({ text: `Disponível em ${60 - daysSince} dias`, color: 'text-gold-fit' })
        setTimeout(() => setProgMsg(null), 3000)
        return
      }
    }
    const today = new Date().toISOString().split('T')[0]
    const newIdx   = { ...programIndexes, [key]: progIdx }
    const newDates = { ...progChangeDates, [key]: today }
    setProgramIndexes(newIdx)
    setProgChangeDates(newDates)
    try {
      localStorage.setItem('alf_prog_indexes', JSON.stringify(newIdx))
      localStorage.setItem('alf_prog_dates', JSON.stringify(newDates))
    } catch {}
    setDone({})
    setStarted(false)
    setElapsed(0)
    setFinished(false)
    setProgMsg({ text: `Programa alterado para ${currentSplit.programs[progIdx].label}!`, color: 'text-green-primary' })
    setTimeout(() => setProgMsg(null), 2500)
  }

  // ── Weekly progress ───────────────────────────────────────────────────────
  const diasNum    = parseInt(userData.diasTreino) || 5
  const weekDates  = getWeekDates(Math.min(diasNum, 6))
  const doneDates  = new Set(userData.workoutDays || [])
  const weekLabels = ALL_WEEK_DAYS.slice(0, Math.min(diasNum, 6))

  // ── Button ────────────────────────────────────────────────────────────────
  const buttonLabel = !started
    ? 'Iniciar treino de hoje'
    : completedCount > 0 ? 'Concluir treino' : 'Treino iniciado'
  const ButtonIcon = !started ? CheckSquare : completedCount > 0 ? Trophy : Timer

  // ── Render setup ──────────────────────────────────────────────────────────
  if (!setupDone) {
    return (
      <TreinoSetup
        onComplete={handleSetupComplete}
        onSkip={() => setSetupDone(true)}
      />
    )
  }

  return (
    <>
      <AppShell>
        <div className="px-5 py-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-white font-black text-2xl">Treino da semana</h1>
            <button
              onClick={() => { setSetupDone(false); setDone({}); setStarted(false); setElapsed(0); setFinished(false) }}
              className="flex items-center gap-1.5 text-text-secondary hover:text-white text-xs font-semibold transition-all"
            >
              <Settings size={14} /> Configurar
            </button>
          </div>

          {/* Intensity badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${intensity.bg} ${intensity.border} mb-4`}>
            <span className={`text-xs font-bold ${intensity.color}`}>{intensity.text}</span>
            <span className="text-text-secondary text-xs">· {maxExercises} exercícios</span>
          </div>

          {/* Split pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollable">
            {splitsData.map((s, i) => (
              <button
                key={s.label}
                onClick={() => handleSplitChange(i)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold shrink-0 transition-all
                  ${activeSplit === i
                    ? 'bg-green-primary text-white shadow-md shadow-green-primary/25'
                    : 'bg-dark-card border border-dark-border text-text-secondary'
                  }`}
              >
                <span className="font-black">{s.label}</span>
                <span className={`text-xs ${activeSplit === i ? 'text-white/80' : 'text-text-secondary'}`}>{s.name}</span>
              </button>
            ))}
          </div>

          {/* Seletor de programas */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-text-secondary text-xs font-semibold">
                <Shuffle size={11} className="inline mr-1" />
                {currentProgram.subtype === 'hiit' ? 'HIIT' : currentProgram.subtype === 'cardio' ? 'Cardio' : 'Programa'}
                {' '}· {currentProgram.label}
              </p>
              {progMsg && (
                <span className={`text-xs font-bold ${progMsg.color}`}>{progMsg.text}</span>
              )}
            </div>
            <div className="flex gap-1.5 overflow-x-auto scrollable pb-1">
              {currentSplit.programs.map((prog, pi) => {
                const isActive = pi === currentProgIdx
                const isHiit   = prog.subtype === 'hiit'
                const isCardio = prog.subtype === 'cardio'
                return (
                  <button
                    key={pi}
                    onClick={() => changeProgram(activeSplit, pi)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all border
                      ${isActive
                        ? isHiit   ? 'bg-pink-fit/20 border-pink-fit/60 text-pink-fit'
                          : isCardio ? 'bg-blue-fit/20 border-blue-fit/60 text-blue-fit'
                          : 'bg-green-primary/20 border-green-primary/60 text-green-primary'
                        : 'bg-dark-card border-dark-border text-text-secondary'}`}
                  >
                    {isHiit ? <Zap size={10} /> : isCardio ? <Wind size={10} /> : null}
                    {prog.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Split info + timer */}
          <div className="bg-dark-card border border-green-primary/20 rounded-xl px-4 py-3 mb-5 flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-xs">Treino {currentSplit.label} · {currentSplit.day}</p>
              <p className="text-white font-bold text-sm mt-0.5">{currentSplit.name}</p>
            </div>
            <div className="text-right">
              {started && !finished ? (
                <>
                  <div className="flex items-center gap-1 justify-end">
                    <Timer size={13} className="text-green-primary" />
                    <p className="text-green-primary font-black text-lg tabular-nums">{formatTime(elapsed)}</p>
                  </div>
                  <p className="text-text-secondary text-xs">{completedCount}/{visibleExercises.length} feitos</p>
                </>
              ) : finished ? (
                <>
                  <p className="text-gold-fit font-black text-base">{formatTime(elapsed)}</p>
                  <p className="text-text-secondary text-xs">tempo total</p>
                </>
              ) : (
                <>
                  <p className="text-green-primary font-black text-lg">{completedCount}/{visibleExercises.length}</p>
                  <p className="text-text-secondary text-xs">concluídos</p>
                </>
              )}
            </div>
          </div>

          {/* Progress bar */}
          {completedCount > 0 && (
            <div className="mb-4">
              <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-primary rounded-full transition-all duration-500"
                  style={{ width: `${(completedCount / visibleExercises.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Exercises */}
          <div className="flex flex-col gap-3 mb-5">
            {visibleExercises.map((ex, idx) => {
              const isDone = !!done[ex.id]
              return (
                <div
                  key={ex.id}
                  className={`rounded-xl border overflow-hidden transition-all
                    ${isDone ? 'border-green-primary/40 bg-green-primary/10' : 'border-dark-border bg-dark-card'}`}
                >
                  {/* Linha principal */}
                  <div className="flex items-center gap-3 px-4 pt-4 pb-2">
                    <button
                      onClick={() => toggleDone(ex.id)}
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-black text-sm transition-all
                        ${isDone ? 'bg-green-primary text-white' : 'bg-dark-bg text-green-primary border border-green-primary/30'}`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </button>
                    <button
                      onClick={() => setDetailExercise(ex)}
                      className="flex-1 min-w-0 text-left"
                    >
                      <p className={`font-bold text-sm ${isDone ? 'text-text-secondary line-through' : 'text-white'}`}>{ex.name}</p>
                      <p className="text-green-primary text-xs mt-0.5">{ex.group} · {ex.sets}</p>
                    </button>
                  </div>

                  {/* Carga + Descanso */}
                  <div className="flex items-center gap-2 px-4 pb-3 ml-11">
                    <div className="flex items-center gap-1.5 bg-dark-bg border border-dark-border rounded-lg px-2.5 py-1.5 flex-1 min-w-0">
                      <Dumbbell size={11} className="text-text-secondary shrink-0" />
                      <input
                        type="text"
                        inputMode="decimal"
                        value={loads[ex.id] ?? ex.load}
                        onChange={(e) => setLoads((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                        className="bg-transparent text-white text-xs font-semibold w-full outline-none min-w-0"
                      />
                    </div>
                    <button
                      onClick={() => toggleRest(ex)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all shrink-0
                        ${activeRest === ex.id && restLeft > 0
                          ? 'bg-blue-fit/20 border-blue-fit/50 text-blue-fit'
                          : activeRest === ex.id && restLeft === 0
                          ? 'bg-green-primary/20 border-green-primary/50 text-green-primary'
                          : 'bg-dark-bg border-dark-border text-text-secondary'}`}
                    >
                      <Timer size={12} />
                      <span>
                        {activeRest === ex.id && restLeft > 0
                          ? `${restLeft}s`
                          : activeRest === ex.id && restLeft === 0
                          ? '✓ Pronto!'
                          : `${getRestTime(ex)}s`}
                      </span>
                    </button>
                  </div>

                  {/* Barra de progresso do descanso */}
                  {activeRest === ex.id && restLeft > 0 && restTotal > 0 && (
                    <div className="px-4 pb-3 ml-11">
                      <div className="h-1 bg-dark-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-fit rounded-full transition-all duration-1000 ease-linear"
                          style={{ width: `${(restLeft / restTotal) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* CTA button */}
          {finished ? (
            <div className="w-full py-4 rounded-2xl bg-gold-fit/15 border border-gold-fit/40 flex flex-col items-center justify-center gap-1 mb-5">
              <div className="flex items-center gap-2">
                <Trophy size={18} className="text-gold-fit" />
                <p className="text-gold-fit font-black text-base">Treino concluído!</p>
              </div>
              <p className="text-text-secondary text-xs">
                {completedCount}/{visibleExercises.length} exercícios · {formatTime(elapsed)}
              </p>
            </div>
          ) : started ? (
            <div className="flex flex-col gap-3 mb-5">
              {/* Timer display — informativo */}
              <div className="w-full py-3.5 rounded-2xl bg-green-primary/10 border border-green-primary/30 flex items-center justify-center gap-2">
                <Timer size={16} className="text-green-primary" />
                <span className="text-green-primary font-black text-base">Treino iniciado</span>
                <span className="tabular-nums text-green-primary/80 font-semibold text-sm">{formatTime(elapsed)}</span>
                {completedCount > 0 && (
                  <span className="text-text-secondary text-xs ml-1">
                    · {completedCount}/{visibleExercises.length} feitos
                  </span>
                )}
              </div>
              {/* Botão finalizar — sempre visível após iniciar */}
              <button
                onClick={handleFinish}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 text-base shadow-lg bg-gold-fit hover:bg-yellow-600 shadow-gold-fit/20 transition-all active:scale-[0.98]"
              >
                <Trophy size={18} />
                Finalizar treino
              </button>
            </div>
          ) : (
            <button
              onClick={handleMainButton}
              className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 text-base shadow-lg bg-green-primary hover:bg-green-dark shadow-green-primary/20 transition-all active:scale-[0.98] mb-5"
            >
              <CheckSquare size={18} />
              Iniciar treino de hoje
            </button>
          )}

          {/* Weekly progress — real data */}
          <div>
            <p className="text-text-secondary text-xs font-semibold mb-2">Progresso semanal</p>
            <div className="flex gap-2">
              {weekLabels.map((label, i) => {
                const date     = weekDates[i]
                const isDone   = doneDates.has(date)
                const isToday  = date === new Date().toISOString().split('T')[0]
                return (
                  <div
                    key={label}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold text-center transition-all relative
                      ${isDone
                        ? 'bg-green-primary text-white'
                        : isToday
                        ? 'bg-dark-card border-2 border-green-primary/50 text-green-primary'
                        : 'bg-dark-card border border-dark-border text-text-secondary'
                      }`}
                  >
                    {label}
                    {isDone && <span className="block text-[9px] leading-none mt-0.5">✓</span>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </AppShell>

      {detailExercise && (
        <ExerciseDetailModal exercise={detailExercise} onClose={() => setDetailExercise(null)} />
      )}
    </>
  )
}
