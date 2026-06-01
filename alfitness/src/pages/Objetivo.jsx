import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import OnboardingProgress from '../components/OnboardingProgress'
import GreenButton from '../components/GreenButton'

const objectives = [
  {
    id: 'emagrecer',
    label: 'Emagrecer',
    desc: 'Perder gordura e reduzir peso corporal',
    border: 'border-green-primary',
    bg: 'bg-green-primary/10',
    check: 'bg-green-primary',
    emoji: '🔥',
  },
  {
    id: 'definicao',
    label: 'Definição',
    desc: 'Secar e marcar a musculatura',
    border: 'border-purple-fit',
    bg: 'bg-purple-fit/10',
    check: 'bg-purple-fit',
    emoji: '💪',
  },
  {
    id: 'hipertrofia',
    label: 'Hipertrofia',
    desc: 'Ganhar massa muscular e volume',
    border: 'border-gold-fit',
    bg: 'bg-gold-fit/10',
    check: 'bg-gold-fit',
    emoji: '🏆',
  },
]

export default function Objetivo() {
  const navigate = useNavigate()
  const { updateUser } = useApp()
  const [selected, setSelected] = useState('')

  const handleContinue = () => {
    updateUser({ objetivo: selected })
    navigate('/dados')
  }

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col animate-slide-up">
      <OnboardingProgress step={1} />

      <div className="px-6 flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white">Qual é seu objetivo?</h1>
          <p className="text-text-secondary text-sm mt-1">
            Seu plano será gerado com base nessa escolha
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-6">
          {objectives.map((obj) => {
            const active = selected === obj.id
            return (
              <button
                key={obj.id}
                onClick={() => setSelected(obj.id)}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all active:scale-[0.99]
                  ${active ? `${obj.border} ${obj.bg}` : 'border-dark-border bg-dark-card'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{obj.emoji}</span>
                    <div>
                      <p className="text-white font-bold text-base">{obj.label}</p>
                      <p className="text-text-secondary text-sm mt-0.5">{obj.desc}</p>
                    </div>
                  </div>
                  {active && (
                    <div className={`w-6 h-6 rounded-full ${obj.check} flex items-center justify-center shrink-0`}>
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <div className="bg-green-primary/10 border border-green-primary/30 rounded-xl px-4 py-3 mb-8">
          <p className="text-green-primary text-sm font-semibold">
            Você pode mudar seu objetivo a qualquer momento
          </p>
          <p className="text-text-secondary text-xs mt-0.5">
            nas configurações do seu perfil.
          </p>
        </div>

        <div className="mt-auto pb-8">
          <GreenButton onClick={handleContinue} disabled={!selected}>
            Continuar →
          </GreenButton>
        </div>
      </div>
    </div>
  )
}
