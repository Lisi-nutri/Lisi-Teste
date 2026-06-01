import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const avatars = [
  { initials: 'MR', bg: 'bg-purple-fit' },
  { initials: 'JS', bg: 'bg-pink-fit' },
  { initials: 'PL', bg: 'bg-gold-fit' },
  { initials: 'KA', bg: 'bg-blue-fit' },
]

export default function Splash() {
  const navigate = useNavigate()

  return (
    <div className="app-container bg-dark-bg flex flex-col items-center justify-between min-h-screen px-6 py-10 animate-fade-in">
      {/* Logo */}
      <div className="flex-1 flex flex-col items-center justify-center gap-5 w-full">
        <div className="relative flex items-center justify-center mb-2">
          <div className="absolute w-28 h-28 rounded-full bg-green-primary/20 animate-pulse-ring" />
          <div className="animate-float relative z-10 w-20 h-20 rounded-2xl bg-green-primary flex items-center justify-center shadow-xl shadow-green-primary/30">
            <span className="text-3xl font-black text-white">AL</span>
            <span className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-white/60" />
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tight">
            <span className="text-green-primary">AL</span>
            <span className="text-white">Fitness</span>
          </h1>
          <p className="text-text-secondary text-sm font-semibold tracking-widest mt-1">
            SEU PLANO. SEU CORPO.
          </p>
          <p className="text-text-secondary text-sm mt-2 leading-relaxed">
            Cardápio e treino 100% personalizados<br />
            para o seu objetivo.
          </p>
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3 bg-dark-card border border-dark-border rounded-2xl px-4 py-3 w-full">
          <div className="flex -space-x-2">
            {avatars.map((a, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full ${a.bg} flex items-center justify-center text-xs font-bold text-white border-2 border-dark-bg`}
              >
                {a.initials}
              </div>
            ))}
          </div>
          <div>
            <p className="text-white text-sm font-bold">47.832 pessoas</p>
            <p className="text-text-secondary text-xs">transformaram o corpo</p>
          </div>
        </div>

        {/* Result cards */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {[
            { value: '−8 kg', desc: 'média em\n60 dias', color: 'border-green-primary/40' },
            { value: '+4 kg', desc: 'massa em\n90 dias', color: 'border-gold-fit/40' },
            { value: '4.9', desc: 'avaliação\nna loja', color: 'border-purple-fit/40' },
          ].map((c) => (
            <div
              key={c.value}
              className={`bg-dark-card border ${c.color} rounded-xl p-3 text-center`}
            >
              <p className="text-white font-black text-lg leading-tight">{c.value}</p>
              <p className="text-text-secondary text-[10px] leading-tight whitespace-pre-line mt-1">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full flex flex-col gap-3 mt-6">
        <button
          onClick={() => navigate('/nome')}
          className="w-full py-4 rounded-2xl bg-green-primary hover:bg-green-dark font-bold text-white flex items-center justify-center gap-2 text-base shadow-lg shadow-green-primary/25 transition-all active:scale-[0.98]"
        >
          Criar meu plano grátis <ArrowRight size={18} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-dark-border" />
          <span className="text-text-secondary text-xs">ou entrar com</span>
          <div className="flex-1 h-px bg-dark-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {['Google', 'Apple'].map((s) => (
            <button
              key={s}
              className="py-3 rounded-xl bg-dark-card border border-dark-border text-white text-sm font-medium hover:border-green-primary/50 transition-all"
            >
              {s}
            </button>
          ))}
        </div>

        <p className="text-text-secondary text-xs text-center mt-1">
          Ao continuar, você concorda com os{' '}
          <span className="text-green-primary underline cursor-pointer">Termos de Uso</span> e{' '}
          <span className="text-green-primary underline cursor-pointer">Privacidade</span>
        </p>
      </div>
    </div>
  )
}
