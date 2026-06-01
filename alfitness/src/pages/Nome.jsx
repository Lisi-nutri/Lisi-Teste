import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import GreenButton from '../components/GreenButton'

const suggestions = ['André', 'Ré', 'Andrezinho', 'Você']

export default function Nome() {
  const navigate = useNavigate()
  const { updateUser } = useApp()
  const [name, setName] = useState('')

  const handleContinue = () => {
    updateUser({ name: name.trim() })
    navigate('/objetivo')
  }

  const initials = name.trim()
    ? name.trim().split(' ').slice(0, 2).map((w) => w[0].toUpperCase()).join('')
    : '?'

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col px-6 py-8 animate-slide-up">
      <div className="text-center mb-8">
        <p className="text-green-primary font-bold text-sm mb-1">ALFitness</p>
        <h1 className="text-3xl font-black text-white">Como podemos te chamar?</h1>
        <p className="text-text-secondary text-sm mt-2 leading-relaxed">
          Usaremos seu nome para personalizar<br />toda a sua experiência no app.
        </p>
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-8">
        <div className="w-20 h-20 rounded-full bg-purple-fit/30 border-2 border-purple-fit/50 flex items-center justify-center transition-all">
          <span className="text-2xl font-black text-white">{initials}</span>
        </div>
      </div>

      {/* Input */}
      <div className="mb-4">
        <label className="text-white text-sm font-semibold block mb-1">Seu nome ou apelido</label>
        <p className="text-text-secondary text-xs mb-2">Seu avatar será gerado a partir do nome</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="André"
          className="w-full bg-dark-card border-2 border-green-primary/60 focus:border-green-primary rounded-xl px-4 py-3.5 text-white text-base outline-none placeholder:text-text-secondary transition-all"
          autoFocus
        />
        <p className="text-text-secondary text-xs mt-1.5">
          Pode ser seu primeiro nome, apelido ou como preferir!
        </p>
      </div>

      {/* Suggestions */}
      <div className="mb-6">
        <p className="text-text-secondary text-sm mb-2 font-medium">Sugestões:</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setName(s)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-all
                ${name === s
                  ? 'bg-green-primary border-green-primary text-white'
                  : 'border-dark-border text-text-secondary hover:border-green-primary/50'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy note */}
      <div className="bg-green-primary/10 border border-green-primary/30 rounded-xl px-4 py-3 flex items-start gap-2.5 mb-8">
        <Lock size={14} className="text-green-primary mt-0.5 shrink-0" />
        <div>
          <p className="text-green-primary text-sm font-semibold">Seus dados são privados</p>
          <p className="text-text-secondary text-xs mt-0.5">Nunca compartilhamos suas informações.</p>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <GreenButton onClick={handleContinue} disabled={!name.trim()}>
          Continuar →
        </GreenButton>
        <p className="text-text-secondary text-xs text-center">
          Você poderá alterar depois no perfil
        </p>
      </div>
    </div>
  )
}
