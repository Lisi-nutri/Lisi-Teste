import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, ChevronRight, Search } from 'lucide-react'
import AppShell from '../components/AppShell'
import { RECIPES } from '../data/recipes'

const TAG_COLORS = {
  'Sem glúten':    'bg-blue-fit/15 text-blue-fit',
  'Sem lactose':   'bg-purple-fit/15 text-purple-fit',
  'Low carb':      'bg-green-primary/15 text-green-primary',
  'Alto proteico': 'bg-gold-fit/15 text-gold-fit',
  'Vegano':        'bg-green-primary/15 text-green-primary',
  'Rápido':        'bg-gold-fit/15 text-gold-fit',
  'Vegetal':       'bg-green-primary/15 text-green-primary',
}

const CATEGORIES = [
  {
    id: 'doce',
    label: '🍰 Doces',
    activeClass: 'bg-gold-fit text-dark-bg',
    accent: 'text-gold-fit',
    bannerBg: 'bg-gold-fit/10 border-gold-fit/20',
    bannerText: 'text-gold-fit',
    bannerEmoji: '🍫',
    bannerDesc: 'Pães, bolos, pudins e docinhos fit — sem glúten e/ou sem lactose',
  },
  {
    id: 'salgada',
    label: '🥗 Salgadas',
    activeClass: 'bg-green-primary text-white',
    accent: 'text-green-primary',
    bannerBg: 'bg-green-primary/10 border-green-primary/20',
    bannerText: 'text-green-primary',
    bannerEmoji: '🥦',
    bannerDesc: 'Tortas, quiches, pizzas e wraps fit — leves e proteicas',
  },
  {
    id: 'lowcarb',
    label: '⚡ Low Carb',
    activeClass: 'bg-pink-fit text-white',
    accent: 'text-pink-fit',
    bannerBg: 'bg-pink-fit/10 border-pink-fit/20',
    bannerText: 'text-pink-fit',
    bannerEmoji: '🥑',
    bannerDesc: 'Receitas com pouquíssimo carboidrato — perfeitas para emagrecer e definir',
  },
]

function RecipeRow({ recipe, accent, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-dark-card border border-dark-border rounded-xl px-3 py-2.5 text-left hover:border-green-primary/40 transition-all active:scale-[0.99] flex items-center gap-3"
    >
      <div className="w-10 h-10 rounded-lg bg-dark-bg flex items-center justify-center text-xl shrink-0">
        {recipe.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm leading-tight truncate">{recipe.name}</p>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          {recipe.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${TAG_COLORS[t] || 'bg-dark-border text-text-secondary'}`}
            >
              {t}
            </span>
          ))}
          <span className="flex items-center gap-0.5 text-text-secondary text-[10px]">
            <Clock size={9} />{recipe.time}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className={`text-xs font-black ${accent}`}>
          {recipe.kcal}<span className="text-[9px] font-normal text-text-secondary"> kcal</span>
        </span>
        <ChevronRight size={14} className="text-text-secondary" />
      </div>
    </button>
  )
}

export default function Receitas() {
  const navigate = useNavigate()
  const [categoryId, setCategoryId] = useState('doce')
  const [search, setSearch] = useState('')

  const cat = CATEGORIES.find((c) => c.id === categoryId)

  const filtered = RECIPES.filter(
    (r) =>
      r.category === categoryId &&
      (search === '' ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())))
  )

  return (
    <AppShell>
      <div className="px-4 py-5 animate-fade-in">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-white font-black text-2xl">Receitas Fit</h1>
          <p className="text-text-secondary text-sm mt-0.5">Saudáveis, saborosas e fáceis de preparar</p>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Buscar por nome ou tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-card border border-dark-border rounded-xl pl-8 pr-4 py-2 text-white text-sm placeholder:text-text-secondary focus:outline-none focus:border-green-primary/60"
          />
        </div>

        {/* Category tabs — 3 botões */}
        <div className="flex gap-1.5 mb-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCategoryId(c.id); setSearch('') }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all
                ${categoryId === c.id ? c.activeClass : 'bg-dark-card border border-dark-border text-text-secondary'}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Banner informativo */}
        <div className={`flex items-center gap-2 rounded-xl p-2.5 mb-3 border ${cat.bannerBg}`}>
          <span className="text-lg">{cat.bannerEmoji}</span>
          <p className={`text-xs flex-1 ${cat.bannerText}`}>{cat.bannerDesc}</p>
          <span className={`text-xs font-black shrink-0 ${cat.bannerText}`}>
            {filtered.length} receitas
          </span>
        </div>

        {/* Lista */}
        <div className="flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-3xl mb-2">🔍</p>
              <p className="text-text-secondary text-sm">Nenhuma receita encontrada</p>
            </div>
          ) : (
            filtered.map((recipe) => (
              <RecipeRow
                key={recipe.id}
                recipe={recipe}
                accent={cat.accent}
                onClick={() => navigate(`/receitas/${recipe.id}`)}
              />
            ))
          )}
        </div>

        <div className="h-4" />
      </div>
    </AppShell>
  )
}
