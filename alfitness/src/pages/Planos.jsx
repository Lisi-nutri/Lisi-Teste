import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import GreenButton from '../components/GreenButton'

const plans = [
  {
    id: 'mensal',
    name: 'Mensal',
    price: 'R$ 29,90',
    period: '/mês',
    note: 'Cancele quando quiser',
    highlight: false,
    badge: null,
  },
  {
    id: 'anual',
    name: 'Anual',
    price: 'R$ 129,90',
    period: '/ano',
    note: 'Melhor custo-benefício · Cancele quando quiser',
    highlight: true,
    badge: 'Mais popular — economia de 64%',
  },
  {
    id: 'trimestral',
    name: 'Trimestral',
    price: 'R$ 49,90',
    period: '/trimestre',
    note: 'Cancele quando quiser',
    highlight: false,
    badge: null,
  },
]

const benefits = [
  'Cardápio semanal personalizado com IA',
  'Treino adaptado ao seu objetivo',
  'Regeneração automática toda semana',
  'Mais de 500 receitas exclusivas',
  'Acompanhamento de progresso',
  'Check-in diário com gamificação',
]

export default function Planos() {
  const navigate = useNavigate()
  const { updateUser } = useApp()
  const [selected, setSelected] = useState('anual')

  const handleStart = () => {
    updateUser({ isPro: true })
    navigate('/home')
  }

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col px-6 py-8 animate-slide-up scrollable">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-black text-white">Escolha seu plano</h1>
        <p className="text-green-primary text-sm font-semibold mt-1">
          7 dias grátis em todos os planos
        </p>
      </div>

      {/* Plans */}
      <div className="flex flex-col gap-3 mb-6">
        {plans.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            className="relative w-full text-left"
          >
            {p.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                <span className="bg-green-primary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  {p.badge}
                </span>
              </div>
            )}
            <div
              className={`p-4 rounded-2xl border-2 transition-all
                ${selected === p.id
                  ? p.highlight
                    ? 'border-green-primary bg-green-primary/10'
                    : 'border-green-primary/70 bg-dark-card'
                  : 'border-dark-border bg-dark-card'
                } ${p.badge ? 'mt-3' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-black text-base">{p.name}</p>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-white font-black text-2xl">{p.price}</span>
                    <span className="text-text-secondary text-sm">{p.period}</span>
                  </div>
                  <p className="text-text-secondary text-xs mt-1">{p.note}</p>
                </div>
                {selected === p.id && (
                  <div className="w-6 h-6 rounded-full bg-green-primary flex items-center justify-center shrink-0">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Benefits */}
      <div className="mb-6">
        <div className="flex flex-col gap-2">
          {benefits.map((b) => (
            <div key={b} className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-green-primary/20 flex items-center justify-center shrink-0">
                <Check size={11} className="text-green-primary" strokeWidth={3} />
              </div>
              <p className="text-text-secondary text-sm">{b}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <GreenButton onClick={handleStart}>
          Começar 7 dias grátis →
        </GreenButton>
        <p className="text-text-secondary text-xs text-center">
          Cancele quando quiser. Garantia de 7 dias.
        </p>
      </div>
    </div>
  )
}
