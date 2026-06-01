import { useState } from 'react'
import { Plus, Camera, Droplets } from 'lucide-react'
import AppShell from '../components/AppShell'

const meals = [
  { id: 'cafe', label: 'Café da manhã', items: [{ name: 'Omelete 3 ovos', kcal: 210 }, { name: 'Aveia c/ frutas', kcal: 180 }] },
  { id: 'almoco', label: 'Almoço', items: [{ name: 'Frango grelhado', kcal: 250 }, { name: 'Arroz integral', kcal: 180 }] },
  { id: 'lanche', label: 'Lanche da tarde', items: [] },
  { id: 'jantar', label: 'Jantar', items: [] },
]

const macros = [
  { label: 'Proteína', consumed: 98, goal: 153, color: 'bg-green-primary', textColor: 'text-green-primary' },
  { label: 'Carboidrato', consumed: 142, goal: 199, color: 'bg-purple-fit', textColor: 'text-purple-fit' },
  { label: 'Gordura', consumed: 32, goal: 48, color: 'bg-gold-fit', textColor: 'text-gold-fit' },
]

export default function Registro() {
  const consumed = 1020
  const goal = 2020
  const progress = (consumed / goal) * 100
  const [water, setWater] = useState(3)
  const waterGoal = 8

  return (
    <AppShell noNav>
      <div className="px-5 py-6 animate-fade-in">
        <h1 className="text-white font-black text-2xl mb-5">Registro de Alimentação</h1>

        {/* Calorie ring */}
        <div className="flex items-center gap-5 bg-dark-card border border-dark-border rounded-2xl p-5 mb-5">
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88">
              <circle cx="44" cy="44" r="36" fill="none" stroke="#252538" strokeWidth="8" />
              <circle
                cx="44" cy="44" r="36" fill="none"
                stroke="#1D9E75" strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 36}`}
                strokeDashoffset={`${2 * Math.PI * 36 * (1 - progress / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white font-black text-xl leading-none">{consumed}</span>
              <span className="text-text-secondary text-[10px]">kcal</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-base">Calorias hoje</p>
            <p className="text-text-secondary text-xs mt-0.5">Meta: {goal} kcal</p>
            <p className="text-green-primary text-sm font-bold mt-1">
              Restam {goal - consumed} kcal
            </p>
          </div>
        </div>

        {/* Macros bars */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-5">
          <div className="grid grid-cols-3 gap-3">
            {macros.map((m) => (
              <div key={m.label}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-text-secondary text-xs">{m.label}</p>
                  <p className={`text-xs font-bold ${m.textColor}`}>{m.consumed}g</p>
                </div>
                <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
                  <div
                    className={`h-full ${m.color} rounded-full transition-all`}
                    style={{ width: `${(m.consumed / m.goal) * 100}%` }}
                  />
                </div>
                <p className="text-text-secondary text-[10px] mt-0.5">/{m.goal}g</p>
              </div>
            ))}
          </div>
        </div>

        {/* Search bar */}
        <div className="flex gap-2 mb-5">
          <div className="flex-1 flex items-center gap-2 bg-dark-card border border-dark-border rounded-xl px-4 py-3">
            <span className="text-text-secondary text-sm">🔍</span>
            <input
              type="text"
              placeholder="Buscar alimento..."
              className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-text-secondary"
            />
          </div>
          <button className="w-12 h-12 bg-dark-card border border-dark-border rounded-xl flex items-center justify-center text-text-secondary hover:text-green-primary transition-all">
            <Camera size={18} />
          </button>
        </div>

        {/* Meals */}
        <div className="flex flex-col gap-3 mb-5">
          {meals.map((meal) => (
            <div key={meal.id} className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-dark-border">
                <p className="text-white font-semibold text-sm">{meal.label}</p>
                <button className="w-7 h-7 rounded-full bg-green-primary/20 flex items-center justify-center text-green-primary hover:bg-green-primary/40 transition-all">
                  <Plus size={14} />
                </button>
              </div>
              {meal.items.length > 0 ? (
                <div className="divide-y divide-dark-border">
                  {meal.items.map((item) => (
                    <div key={item.name} className="flex items-center justify-between px-4 py-2.5">
                      <p className="text-text-secondary text-sm">{item.name}</p>
                      <p className="text-text-secondary text-xs">{item.kcal} kcal</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-text-secondary text-xs px-4 py-3">Nenhum alimento registrado</p>
              )}
            </div>
          ))}
        </div>

        {/* Hydration */}
        <div className="bg-dark-card border border-blue-fit/30 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Droplets size={16} className="text-blue-fit" />
              <p className="text-white font-semibold text-sm">Hidratação</p>
            </div>
            <p className="text-blue-fit font-bold text-sm">{water * 250}ml / {waterGoal * 250}ml</p>
          </div>
          <div className="h-2 bg-dark-border rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-blue-fit rounded-full transition-all"
              style={{ width: `${(water / waterGoal) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {Array.from({ length: waterGoal }).map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all
                    ${i < water ? 'bg-blue-fit text-white' : 'bg-dark-border text-text-secondary'}`}
                >
                  💧
                </div>
              ))}
            </div>
            <button
              onClick={() => setWater((w) => Math.min(w + 1, waterGoal))}
              className="w-8 h-8 rounded-full bg-blue-fit/20 flex items-center justify-center text-blue-fit hover:bg-blue-fit/40 transition-all"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
