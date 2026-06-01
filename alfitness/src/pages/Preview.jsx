import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import GreenButton from '../components/GreenButton'

const lockedDays = [
  { day: 'Terça-feira', label: 'Plano bloqueado' },
  { day: 'Quarta-feira', label: 'Plano bloqueado' },
  { day: 'Quinta-feira', label: 'Plano bloqueado' },
  { day: 'Sexta-feira', label: 'Plano bloqueado' },
  { day: 'Sábado e Domingo', label: 'Plano bloqueado' },
]

export default function Preview() {
  const navigate = useNavigate()
  const { userData } = useApp()
  const name = userData.name || 'você'

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col px-6 py-8 animate-slide-up">
      {/* Progress 100% */}
      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span className="text-text-secondary text-xs">Plano gerado</span>
          <span className="text-green-primary text-xs font-bold">100%</span>
        </div>
        <div className="h-2 bg-dark-card rounded-full overflow-hidden">
          <div className="h-full bg-green-primary rounded-full w-full transition-all duration-700" />
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-black text-white">
          Seu plano está pronto, <span className="text-green-primary">{name}</span>!
        </h1>
      </div>

      {/* Monday - unlocked */}
      <div className="bg-dark-card border-2 border-green-primary rounded-2xl p-4 mb-3">
        <p className="text-green-primary text-xs font-bold mb-2">Segunda-feira — Grátis</p>
        <p className="text-white text-sm font-semibold">
          Café: Omelete + Aveia com frutas — 420 kcal
        </p>
        <p className="text-text-secondary text-sm mt-1">
          Almoço: Frango grelhado + Arroz + Salada
        </p>
        <p className="text-text-secondary text-sm mt-1">
          Treino: Peito e Tríceps — 5 exercícios
        </p>
      </div>

      {/* Locked days */}
      <div className="flex flex-col gap-2 mb-6">
        {lockedDays.map((d) => (
          <div
            key={d.day}
            className="bg-dark-card border border-dark-border rounded-xl p-3.5 flex items-center justify-between"
          >
            <div>
              <p className="text-text-secondary text-sm font-semibold blur-[3px] select-none">
                {d.day}
              </p>
              <div className="flex gap-1 mt-1">
                <div className="h-2 w-20 bg-dark-border rounded blur-[2px]" />
                <div className="h-2 w-14 bg-dark-border rounded blur-[2px]" />
              </div>
            </div>
            <Lock size={18} className="text-text-secondary shrink-0" />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-auto flex flex-col gap-3">
        <GreenButton onClick={() => navigate('/planos')}>
          <span className="font-black">Desbloquear plano completo</span>
        </GreenButton>
        <p className="text-green-primary text-sm text-center font-semibold">
          7 dias grátis — sem cobrança agora
        </p>
        <p className="text-text-secondary text-xs text-center">
          47.832 pessoas já alcançaram a meta com este plano
        </p>
      </div>
    </div>
  )
}
