import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, ArrowRight, TrendingDown, TrendingUp, Minus, Camera } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/AppShell'
import MoodCheckin from './MoodCheckin'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

// Gera sparkline simulada partindo do pesoInicial em direção ao pesoAtual (7 pontos)
function buildSparkline(inicial, atual) {
  if (!inicial || !atual) return [0, 0]
  const pontos = 8
  return Array.from({ length: pontos }, (_, i) => {
    const t = i / (pontos - 1)
    // curva suave de inicial → atual
    return parseFloat((inicial + (atual - inicial) * t).toFixed(1))
  })
}

function Sparkline({ data, descendo }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const w = 80
  const h = 28
  const range = max - min || 0.5
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((v - min) / range) * h
      return `${x},${y}`
    })
    .join(' ')
  const color = descendo ? '#1D9E75' : '#C8772A'
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { userData, markMoodDone, updatePhoto } = useApp()
  const photoInputRef = useRef(null)

  function handlePhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => updatePhoto(ev.target.result)
    reader.readAsDataURL(file)
  }
  const today = new Date().toDateString()
  const [showMood, setShowMood] = useState(userData.moodDate !== today)

  function handleMoodClose() {
    markMoodDone()
    setShowMood(false)
  }

  const name = userData.name || 'Você'
  const objetivo = userData.objetivo || 'emagrecer'

  // Peso real do onboarding — fallback para '--' se ainda não preenchido
  const pesoInicial = userData.pesoInicial ?? parseFloat(userData.peso) ?? null
  const pesoAtual   = userData.pesoAtual   ?? parseFloat(userData.peso) ?? null
  const pesoMeta    = parseFloat(userData.pesoDesejado) || null

  const temDados = pesoInicial !== null && pesoAtual !== null

  // Diferença e direção
  const diff = temDados ? Math.abs(pesoInicial - pesoAtual).toFixed(1) : '0.0'
  const descendo = pesoAtual <= pesoInicial
  const DiffIcon = parseFloat(diff) === 0
    ? Minus
    : descendo ? TrendingDown : TrendingUp
  const diffColor = parseFloat(diff) === 0
    ? 'text-text-secondary'
    : descendo ? 'text-green-primary' : 'text-gold-fit'
  const diffSinal = parseFloat(diff) === 0 ? '' : descendo ? '−' : '+'

  const sparklineData = buildSparkline(pesoInicial, pesoAtual)

  const totalItems = 6
  const completedItems = (userData.checkedItems || []).length
  const progress = Math.round((completedItems / totalItems) * 100)

  return (
    <>
    <AppShell>
      <div className="px-5 py-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-text-secondary text-sm">{getGreeting()},</p>
            <h1 className="text-white font-black text-2xl">{name}! 👋</h1>
            <p className="text-text-secondary text-xs mt-0.5 capitalize">
              Semana {userData.semanaPlano} · Objetivo: {objetivo}
            </p>
          </div>
          <button
            onClick={() => photoInputRef.current?.click()}
            className="relative w-11 h-11 rounded-full shrink-0 overflow-hidden group"
          >
            {userData.photo ? (
              <img src={userData.photo} alt="Foto" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-green-primary flex items-center justify-center">
                <span className="text-white font-black text-base">
                  {name[0]?.toUpperCase() || '?'}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={14} className="text-white" />
            </div>
          </button>
          <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
        </div>

        {/* Daily progress ring */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-4 flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="#252538" strokeWidth="6" />
              <circle
                cx="28" cy="28" r="22" fill="none"
                stroke="#1D9E75" strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 22}`}
                strokeDashoffset={`${2 * Math.PI * 22 * (1 - progress / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-white font-black text-sm">
              {progress}%
            </span>
          </div>
          <div>
            <p className="text-white font-bold text-base">Plano de hoje</p>
            <p className="text-text-secondary text-xs mt-0.5">
              {completedItems}/{totalItems} itens concluídos
            </p>
            <button
              onClick={() => navigate('/checkin')}
              className="mt-2 text-green-primary text-xs font-semibold flex items-center gap-1"
            >
              Fazer check-in <ArrowRight size={12} />
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Weight card */}
          <div className="bg-dark-card border border-dark-border rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-1">
              <p className="text-text-secondary text-xs">Progresso de peso</p>
              <DiffIcon size={14} className={diffColor} />
            </div>

            <p className="text-white font-black text-xl leading-tight">
              {temDados ? `${pesoAtual} kg` : '– kg'}
            </p>

            {/* Diff vs início */}
            <div className="flex items-center gap-1 mt-1">
              {parseFloat(diff) === 0 ? (
                <span className="text-text-secondary text-xs">Início do plano</span>
              ) : (
                <>
                  <span className={`text-xs font-bold ${diffColor}`}>
                    {diffSinal}{diff} kg
                  </span>
                  <span className="text-text-secondary text-xs">desde o início</span>
                </>
              )}
            </div>

            {/* Meta */}
            {pesoMeta && (
              <p className="text-text-secondary text-[10px] mt-0.5">
                Meta: <span className="text-gold-fit font-semibold">{pesoMeta} kg</span>
              </p>
            )}

            <div className="mt-2">
              <Sparkline data={sparklineData} descendo={descendo} />
            </div>
          </div>

          {/* Streak */}
          <div className="bg-dark-card border border-dark-border rounded-2xl p-3.5">
            <p className="text-text-secondary text-xs mb-1">Sequência atual</p>
            <div className="flex items-center gap-1 mt-1">
              <Flame size={24} className="text-gold-fit" />
              <span className="text-white font-black text-3xl">{userData.streak}</span>
            </div>
            <p className="text-text-secondary text-xs mt-1">dias consecutivos</p>
            <p className="text-gold-fit text-xs font-semibold mt-2">🏆 Continue assim!</p>
          </div>
        </div>

        {/* Next meal + workout */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/cardapio')}
            className="bg-dark-card border border-green-primary/30 rounded-2xl p-3.5 text-left hover:border-green-primary/60 transition-all"
          >
            <p className="text-green-primary text-xs font-bold mb-1">Próxima refeição</p>
            <p className="text-white font-bold text-sm">Lanche da tarde</p>
            <p className="text-text-secondary text-xs mt-0.5">Iogurte grego 150g</p>
            <p className="text-text-secondary text-xs">Até 16h00</p>
            <ArrowRight size={14} className="text-green-primary mt-2" />
          </button>
          <button
            onClick={() => navigate('/treino')}
            className="bg-dark-card border border-purple-fit/30 rounded-2xl p-3.5 text-left hover:border-purple-fit/60 transition-all"
          >
            <p className="text-purple-fit text-xs font-bold mb-1">Próximo treino</p>
            <p className="text-white font-bold text-sm">Peito e Tríceps</p>
            <p className="text-text-secondary text-xs mt-0.5">5 exercícios</p>
            <p className="text-text-secondary text-xs">Hoje 18h00</p>
            <ArrowRight size={14} className="text-purple-fit mt-2" />
          </button>
        </div>
      </div>
    </AppShell>

    {showMood && <MoodCheckin onClose={handleMoodClose} />}
    </>
  )
}
