import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import OnboardingProgress from '../components/OnboardingProgress'
import GreenButton from '../components/GreenButton'

const PROTEINAS = [
  'Frango grelhado', 'Patinho moído', 'Clara de ovo', 'Ovo inteiro', 'Atum', 'Tilápia',
  'Salmão', 'Sardinha', 'Camarão', 'Whey protein', 'Queijo cottage', 'Ricota',
  'Peru', 'Frango desfiado', 'Tofu', 'Feijão', 'Lentilha', 'Grão-de-bico',
  'Carne bovina magra', 'Proteína de soja',
]
const CARBOIDRATOS = [
  'Arroz branco', 'Arroz integral', 'Batata-doce', 'Batata inglesa', 'Aveia',
  'Macarrão integral', 'Pão integral', 'Tapioca', 'Mandioca', 'Cuscuz',
  'Quinoa', 'Banana', 'Milho', 'Inhame', 'Granola', 'Frutas variadas',
  'Cream of rice', 'Farinha de aveia',
]

function ChipGroup({ label, color, items, selected, onToggle, min = 3 }) {
  const remaining = Math.max(0, min - selected.length)
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-white font-semibold text-sm">{label}</p>
        {remaining > 0 && (
          <span className="text-text-secondary text-xs">
            Selecione mais {remaining}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = selected.includes(item)
          return (
            <button
              key={item}
              onClick={() => onToggle(item)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all active:scale-[0.96]
                ${active
                  ? color === 'green'
                    ? 'bg-green-primary border-green-primary text-white'
                    : 'bg-purple-fit border-purple-fit text-white'
                  : 'border-dark-border text-text-secondary hover:border-white/30'
                }`}
            >
              {item}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Preferencias() {
  const navigate = useNavigate()
  const { userData, updateUser } = useApp()

  const toggle = (field) => (item) => {
    const arr = userData[field] || []
    updateUser({
      [field]: arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item],
    })
  }

  const canContinue =
    (userData.proteinas || []).length >= 3 && (userData.carboidratos || []).length >= 3

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col animate-slide-up">
      <OnboardingProgress step={3} />

      <div className="px-6 flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white">Preferências Alimentares</h1>
          <p className="text-text-secondary text-sm mt-1">
            Selecione ao menos 3 de cada grupo
          </p>
        </div>

        <ChipGroup
          label="🥩 Proteínas"
          color="green"
          items={PROTEINAS}
          selected={userData.proteinas || []}
          onToggle={toggle('proteinas')}
        />

        <ChipGroup
          label="🌾 Carboidratos"
          color="purple"
          items={CARBOIDRATOS}
          selected={userData.carboidratos || []}
          onToggle={toggle('carboidratos')}
        />

        <div className="mb-6">
          <label className="text-white text-sm font-semibold block mb-2">
            Restrições alimentares (opcional)
          </label>
          <input
            type="text"
            value={userData.restricoes}
            onChange={(e) => updateUser({ restricoes: e.target.value })}
            placeholder="Ex: lactose, glúten, vegano..."
            className="w-full bg-dark-card border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all"
          />
        </div>

        <div className="mt-auto pb-8">
          <GreenButton onClick={() => navigate('/atividade')} disabled={!canContinue}>
            {canContinue
              ? 'Continuar →'
              : `Selecione mais proteínas/carboidratos`}
          </GreenButton>
        </div>
      </div>
    </div>
  )
}
