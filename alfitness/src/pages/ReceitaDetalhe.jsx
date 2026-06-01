import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Flame } from 'lucide-react'
import AppShell from '../components/AppShell'
import { RECIPES_MAP } from '../data/recipes'

const TAG_COLORS = {
  'Sem glúten':    'bg-blue-fit/15 text-blue-fit',
  'Sem lactose':   'bg-purple-fit/15 text-purple-fit',
  'Low carb':      'bg-green-primary/15 text-green-primary',
  'Alto proteico': 'bg-gold-fit/15 text-gold-fit',
  'Vegano':        'bg-green-primary/15 text-green-primary',
  'Rápido':        'bg-gold-fit/15 text-gold-fit',
  'Vegetal':       'bg-green-primary/15 text-green-primary',
}

export default function ReceitaDetalhe() {
  const navigate = useNavigate()
  const { id } = useParams()
  const recipe = RECIPES_MAP[id]

  if (!recipe) {
    return (
      <AppShell noNav>
        <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-5">
          <p className="text-5xl">😕</p>
          <p className="text-white font-bold text-lg">Receita não encontrada</p>
          <button
            onClick={() => navigate('/receitas')}
            className="text-green-primary font-semibold text-sm"
          >
            Voltar às receitas
          </button>
        </div>
      </AppShell>
    )
  }

  const catConfig = {
    doce:    { heroFrom: 'from-gold-fit/20',        badge: 'bg-gold-fit/20 text-gold-fit',        label: '🍰 Receita Doce',      step: 'bg-gold-fit/20 text-gold-fit',        dot: 'bg-gold-fit' },
    salgada: { heroFrom: 'from-green-primary/20',   badge: 'bg-green-primary/20 text-green-primary', label: '🥗 Receita Salgada', step: 'bg-green-primary/20 text-green-primary', dot: 'bg-green-primary' },
    lowcarb: { heroFrom: 'from-pink-fit/20',        badge: 'bg-pink-fit/20 text-pink-fit',        label: '⚡ Low Carb',          step: 'bg-pink-fit/20 text-pink-fit',          dot: 'bg-pink-fit' },
  }
  const c = catConfig[recipe.category] || catConfig.salgada

  return (
    <AppShell noNav>
      <div className="animate-fade-in">
        {/* Hero */}
        <div className={`relative h-48 flex items-center justify-center bg-gradient-to-br ${c.heroFrom} to-dark-card`}>
          <span className="text-7xl">{recipe.emoji}</span>
          <button
            onClick={() => navigate(-1)}
            className="absolute top-5 left-4 w-10 h-10 rounded-full bg-dark-bg/80 flex items-center justify-center text-white"
          >
            <ArrowLeft size={18} />
          </button>
          <div className={`absolute bottom-4 left-4 text-[10px] font-bold px-2.5 py-1 rounded-full ${c.badge}`}>
            {c.label}
          </div>
        </div>

        <div className="px-5 py-5">
          {/* Title */}
          <h1 className="text-white font-black text-2xl mb-2">{recipe.name}</h1>
          <p className="text-text-secondary text-sm mb-4 leading-relaxed">{recipe.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {recipe.tags.map((tag) => (
              <span key={tag} className={`text-xs font-semibold px-3 py-1 rounded-full ${TAG_COLORS[tag] || 'bg-dark-border text-text-secondary'}`}>
                {tag}
              </span>
            ))}
          </div>

          {/* Quick info */}
          <div className="flex gap-2 mb-5 overflow-x-auto scrollable">
            {[
              { icon: Flame, val: `${recipe.kcal} kcal`, color: 'text-gold-fit' },
              { icon: Clock, val: recipe.time, color: 'text-blue-fit' },
              { icon: Users, val: recipe.portions, color: 'text-text-secondary' },
            ].map(({ icon: Icon, val, color }) => (
              <div
                key={val}
                className="flex items-center gap-1.5 bg-dark-card border border-dark-border rounded-xl px-3 py-2 shrink-0"
              >
                <Icon size={13} className={color} />
                <span className="text-white text-xs font-semibold">{val}</span>
              </div>
            ))}
          </div>

          {/* Macros */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {[
              { label: 'Proteína', val: `${recipe.prot}g`, color: 'text-green-primary', bg: 'bg-green-primary/10 border-green-primary/20' },
              { label: 'Carboidrato', val: `${recipe.carbs}g`, color: 'text-purple-fit', bg: 'bg-purple-fit/10 border-purple-fit/20' },
              { label: 'Gordura', val: `${recipe.fat}g`, color: 'text-gold-fit', bg: 'bg-gold-fit/10 border-gold-fit/20' },
            ].map((m) => (
              <div key={m.label} className={`${m.bg} border rounded-xl p-3 text-center`}>
                <p className={`font-black text-lg ${m.color}`}>{m.val}</p>
                <p className="text-text-secondary text-[10px] mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h2 className="text-white font-bold text-base mb-3">Ingredientes</h2>
            <div className="bg-dark-card border border-dark-border rounded-2xl p-4 flex flex-col gap-2.5">
              {recipe.ingredients.map((ing, i) => (
                <div key={i} className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} />
                    <span className="text-white text-sm">{ing.item}</span>
                  </div>
                  {ing.qty && (
                    <span className={`text-xs font-bold shrink-0 ${c.dot.replace('bg-', 'text-')}`}>
                      {ing.qty}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="mb-8">
            <h2 className="text-white font-bold text-base mb-3">Modo de preparo</h2>
            <div className="flex flex-col gap-3">
              {recipe.steps.map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${c.step}`}>
                    {i + 1}
                  </span>
                  <p className="text-text-secondary text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
