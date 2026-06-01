import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import OnboardingProgress from '../components/OnboardingProgress'
import GreenButton from '../components/GreenButton'

export default function Dados() {
  const navigate = useNavigate()
  const { userData, updateUser, calcIMC, getIMCLabel } = useApp()

  const handleChange = (field) => (e) => updateUser({ [field]: e.target.value })

  const imc = calcIMC()
  const imcInfo = getIMCLabel(imc)
  const allFilled = userData.peso && userData.altura && userData.pesoDesejado && userData.sexo && userData.idade

  const inputClass =
    'w-full bg-dark-card border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all'

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col animate-slide-up">
      <OnboardingProgress step={2} />

      <div className="px-6 flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white">Dados Pessoais</h1>
          <p className="text-text-secondary text-sm mt-1">
            Para calcular seu plano com precisão
          </p>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          {/* Sexo */}
          <div>
            <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-2 block">
              Sexo
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[{ v: 'M', l: 'Masculino' }, { v: 'F', l: 'Feminino' }].map(({ v, l }) => (
                <button
                  key={v}
                  onClick={() => updateUser({ sexo: v })}
                  className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all
                    ${userData.sexo === v
                      ? 'border-green-primary bg-green-primary/10 text-green-primary'
                      : 'border-dark-border bg-dark-card text-text-secondary'
                    }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Row: Peso + Altura */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                Peso atual (kg)
              </label>
              <input
                type="number"
                value={userData.peso}
                onChange={handleChange('peso')}
                placeholder="80"
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                Altura (cm)
              </label>
              <input
                type="number"
                value={userData.altura}
                onChange={handleChange('altura')}
                placeholder="175"
                className={inputClass}
              />
            </div>
          </div>

          {/* Row: Peso desejado + Idade */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                Peso desejado (kg)
              </label>
              <input
                type="number"
                value={userData.pesoDesejado}
                onChange={handleChange('pesoDesejado')}
                placeholder="72"
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                Idade (anos)
              </label>
              <input
                type="number"
                value={userData.idade}
                onChange={handleChange('idade')}
                placeholder="28"
                className={inputClass}
              />
            </div>
          </div>

          {/* IMC */}
          {imc && imcInfo && (
            <div className="bg-dark-card border border-dark-border rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide">
                  Seu IMC
                </p>
                <p className="text-white font-black text-2xl mt-0.5">{imc}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold text-base ${imcInfo.color}`}>{imcInfo.label}</p>
                <p className="text-text-secondary text-xs mt-0.5">Índice de Massa Corporal</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-auto pb-8">
          <GreenButton
            onClick={() => {
              // Grava o peso como ponto de partida; pesoAtual só é sobrescrito se ainda não foi definido
              const p = parseFloat(userData.peso)
              if (!isNaN(p)) {
                updateUser({
                  pesoInicial: userData.pesoInicial ?? p,
                  pesoAtual: userData.pesoAtual ?? p,
                })
              }
              navigate('/preferencias')
            }}
            disabled={!allFilled}
          >
            Continuar →
          </GreenButton>
        </div>
      </div>
    </div>
  )
}
