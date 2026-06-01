import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import OnboardingProgress from '../components/OnboardingProgress'
import GreenButton from '../components/GreenButton'

const niveis = [
  { id: 'sedentario', label: 'Sedentário', desc: 'Pouco ou nenhum exercício', emoji: '🛋️' },
  { id: 'leve', label: 'Levemente ativo', desc: 'Exercício 1-3x por semana', emoji: '🚶' },
  { id: 'moderado', label: 'Moderado', desc: 'Exercício 3-5x por semana', emoji: '🏃' },
  { id: 'ativo', label: 'Muito ativo', desc: 'Exercício intenso 6-7x por semana', emoji: '🏋️' },
]

const dias = ['3x', '4x', '5x', '6x']

export default function Atividade() {
  const navigate = useNavigate()
  const { userData, updateUser, calcTDEE } = useApp()

  const tdee = calcTDEE()
  const metaCalórica = tdee
    ? userData.objetivo === 'hipertrofia'
      ? tdee + 300
      : userData.objetivo === 'emagrecer'
      ? tdee - 500
      : tdee - 200
    : null

  const canContinue = !!userData.nivelAtividade

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col animate-slide-up">
      <OnboardingProgress step={4} />

      <div className="px-6 flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white">Nível de Atividade</h1>
          <p className="text-text-secondary text-sm mt-1">
            Para calcular seu gasto calórico diário
          </p>
        </div>

        {/* Levels */}
        <div className="flex flex-col gap-3 mb-6">
          {niveis.map((n) => {
            const active = userData.nivelAtividade === n.id
            return (
              <button
                key={n.id}
                onClick={() => updateUser({ nivelAtividade: n.id })}
                className={`w-full p-3.5 rounded-xl border-2 text-left transition-all active:scale-[0.99]
                  ${active
                    ? 'border-green-primary bg-green-primary/10'
                    : 'border-dark-border bg-dark-card'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{n.emoji}</span>
                  <div>
                    <p className={`font-bold text-sm ${active ? 'text-green-primary' : 'text-white'}`}>
                      {n.label}
                    </p>
                    <p className="text-text-secondary text-xs mt-0.5">{n.desc}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Dias de treino */}
        <div className="mb-6">
          <p className="text-white font-semibold text-sm mb-3">Dias de treino por semana</p>
          <div className="grid grid-cols-4 gap-3">
            {dias.map((d) => (
              <button
                key={d}
                onClick={() => updateUser({ diasTreino: d })}
                className={`py-3 rounded-xl border-2 font-bold text-sm transition-all
                  ${userData.diasTreino === d
                    ? 'border-green-primary bg-green-primary/10 text-green-primary'
                    : 'border-dark-border bg-dark-card text-text-secondary'
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* TDEE */}
        {tdee && (
          <div className="bg-dark-card border border-green-primary/30 rounded-xl p-4 mb-6">
            <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-2">
              Seu gasto calórico (TDEE)
            </p>
            <div className="flex items-end gap-3">
              <div>
                <p className="text-white font-black text-3xl">{tdee}</p>
                <p className="text-text-secondary text-xs">kcal/dia (manutenção)</p>
              </div>
              {metaCalórica && (
                <div className="ml-auto text-right">
                  <p className="text-green-primary font-black text-2xl">{metaCalórica}</p>
                  <p className="text-text-secondary text-xs">kcal/dia (meta)</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto pb-8">
          <GreenButton onClick={() => navigate('/preview')} disabled={!canContinue}>
            Gerar meu plano →
          </GreenButton>
        </div>
      </div>
    </div>
  )
}
