import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import { useApp } from '../context/AppContext'

const checkItems = [
  { id: 'cafe',    label: 'Café da manhã',    pts: 100, emoji: '☀️' },
  { id: 'lanche1', label: 'Lanche da manhã',  pts: 80,  emoji: '🍎' },
  { id: 'almoco',  label: 'Almoço',           pts: 150, emoji: '🍽️' },
  { id: 'lanche2', label: 'Lanche da tarde',  pts: 80,  emoji: '🥗' },
  { id: 'jantar',  label: 'Jantar',           pts: 150, emoji: '🌙' },
  { id: 'treino',  label: 'Treino do dia',    pts: 440, emoji: '💪' },
]

const maxPts = 1000

export default function Checkin() {
  const navigate = useNavigate()
  const { userData, updateCheckin } = useApp()

  const checked = new Set(userData.checkedItems)

  const toggle = (id) => {
    const next = new Set(checked)
    next.has(id) ? next.delete(id) : next.add(id)
    updateCheckin([...next])
  }

  const totalPts = checkItems.reduce((sum, item) => (checked.has(item.id) ? sum + item.pts : sum), 0)
  const progress = (totalPts / maxPts) * 100

  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  return (
    <AppShell>
      <div className="px-5 py-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/home')} className="text-text-secondary hover:text-white transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-white font-black text-xl">Check-in Diário</h1>
            <p className="text-text-secondary text-xs capitalize">{today}</p>
          </div>
        </div>

        {/* Points ring */}
        <div className="flex items-center gap-5 bg-dark-card border border-dark-border rounded-2xl p-4 mb-6">
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
              <circle cx="36" cy="36" r="28" fill="none" stroke="#252538" strokeWidth="7" />
              <circle
                cx="36" cy="36" r="28" fill="none"
                stroke="#1D9E75" strokeWidth="7"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress / 100)}`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.4s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white font-black text-lg leading-none">{totalPts}</span>
              <span className="text-text-secondary text-[9px]">pts</span>
            </div>
          </div>
          <div>
            <p className="text-white font-bold">Pontuação do dia</p>
            <p className="text-text-secondary text-sm mt-0.5">Meta: {maxPts} pts</p>
            {totalPts === maxPts && (
              <p className="text-green-primary text-sm font-bold mt-1">🎉 Plano 100% cumprido!</p>
            )}
            {totalPts > 0 && totalPts < maxPts && (
              <p className="text-gold-fit text-sm font-semibold mt-1">
                Faltam {maxPts - totalPts} pts
              </p>
            )}
          </div>
        </div>

        {/* Check items */}
        <div className="flex flex-col gap-3">
          {checkItems.map((item) => {
            const isChecked = checked.has(item.id)
            return (
              <button
                key={item.id}
                onClick={() => toggle(item.id)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all active:scale-[0.99]
                  ${isChecked
                    ? 'border-green-primary/50 bg-green-primary/10'
                    : 'border-dark-border bg-dark-card'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                    ${isChecked ? 'bg-green-primary border-green-primary' : 'border-dark-border'}`}
                  >
                    {isChecked && <span className="text-white text-xs font-black">✓</span>}
                  </div>
                  <span className="text-xl">{item.emoji}</span>
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${isChecked ? 'text-text-secondary line-through' : 'text-white'}`}>
                      {item.label}
                    </p>
                  </div>
                  <span className={`text-xs font-bold ${isChecked ? 'text-green-primary' : 'text-text-secondary'}`}>
                    +{item.pts} pts
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </AppShell>
  )
}
