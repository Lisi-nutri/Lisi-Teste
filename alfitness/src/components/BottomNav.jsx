import { useNavigate, useLocation } from 'react-router-dom'
import { Home, UtensilsCrossed, Dumbbell, TrendingUp, User, BookOpen, SmilePlus } from 'lucide-react'

const tabs = [
  { label: 'Home',      icon: Home,            path: '/home' },
  { label: 'Cardápio',  icon: UtensilsCrossed,  path: '/cardapio' },
  { label: 'Treino',    icon: Dumbbell,         path: '/treino' },
  { label: 'Humor',     icon: SmilePlus,        path: '/humor' },
  { label: 'Receitas',  icon: BookOpen,         path: '/receitas' },
  { label: 'Progresso', icon: TrendingUp,       path: '/progresso' },
  { label: 'Perfil',    icon: User,             path: '/perfil' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-dark-card border-t border-dark-border z-50">
      <div className="flex justify-around py-2 pb-safe">
        {tabs.map(({ label, icon: Icon, path }) => {
          const active = location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 px-1 py-1.5 transition-all"
            >
              <Icon
                size={19}
                className={active ? 'text-green-primary' : 'text-text-secondary'}
                strokeWidth={active ? 2.5 : 1.8}
              />
              <span
                className={`text-[9px] font-medium ${active ? 'text-green-primary' : 'text-text-secondary'}`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
