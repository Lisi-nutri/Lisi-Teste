import { Share2, Camera, TrendingDown, TrendingUp, Minus } from 'lucide-react'
import AppShell from '../components/AppShell'
import { useApp } from '../context/AppContext'

// Gera série de pontos simulados entre pesoInicial e pesoAtual (10 pontos)
function buildChartData(inicial, atual) {
  if (!inicial || !atual) return [inicial || 0]
  const n = 10
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    return parseFloat((inicial + (atual - inicial) * t).toFixed(1))
  })
}

function WeightChart({ data, goal }) {
  const safeGoal = goal || Math.min(...data) - 2
  const min = Math.min(...data, safeGoal) - 1
  const max = Math.max(...data) + 1
  const w = 300
  const h = 120
  const toX = (i) => (i / (data.length - 1)) * w
  const toY = (v) => h - ((v - min) / (max - min || 1)) * h
  const points = data.map((v, i) => `${toX(i)},${toY(v)}`).join(' ')
  const goalY = toY(safeGoal)

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h + 20}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="gGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D9E75" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#1D9E75" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${points} ${w},${h}`} fill="url(#gGrad)" />
      <polyline points={points} fill="none" stroke="#1D9E75" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {goal && (
        <>
          <line x1="0" y1={goalY} x2={w} y2={goalY} stroke="#C8772A" strokeWidth="1.5" strokeDasharray="6,4" />
          <text x="4" y={goalY - 4} fill="#C8772A" fontSize="9">Meta</text>
        </>
      )}
      <circle cx={toX(data.length - 1)} cy={toY(data[data.length - 1])} r="4" fill="#1D9E75" />
    </svg>
  )
}

export default function Progresso() {
  const { userData } = useApp()

  const pesoInicial = userData.pesoInicial ?? parseFloat(userData.peso) ?? null
  const pesoAtual   = userData.pesoAtual   ?? parseFloat(userData.peso) ?? null
  const pesoMeta    = parseFloat(userData.pesoDesejado) || null

  const temDados = pesoInicial !== null && pesoAtual !== null
  const diff = temDados ? Math.abs(pesoInicial - pesoAtual).toFixed(1) : '0.0'
  const descendo = temDados && pesoAtual <= pesoInicial

  const chartData = buildChartData(pesoInicial, pesoAtual)

  const DiffIcon = parseFloat(diff) === 0 ? Minus : descendo ? TrendingDown : TrendingUp
  const diffColor = parseFloat(diff) === 0 ? 'text-text-secondary' : descendo ? 'text-green-primary' : 'text-gold-fit'
  const diffLabel = parseFloat(diff) === 0
    ? '0,0 kg'
    : `${descendo ? '−' : '+'}${diff} kg`

  return (
    <AppShell>
      <div className="px-5 py-6 animate-fade-in">
        <h1 className="text-white font-black text-2xl mb-5">Progresso e Evolução</h1>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
            <p className="text-text-secondary text-xs mb-1">
              {descendo ? 'Perda total' : 'Ganho total'}
            </p>
            <p className={`font-black text-lg ${diffColor}`}>{diffLabel}</p>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
            <p className="text-text-secondary text-xs mb-1">Peso atual</p>
            <p className="text-white font-black text-lg">
              {temDados ? `${pesoAtual} kg` : '– kg'}
            </p>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
            <p className="text-text-secondary text-xs mb-1">Meta</p>
            <p className="text-gold-fit font-black text-lg">
              {pesoMeta ? `${pesoMeta} kg` : '– kg'}
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white font-bold text-sm">Evolução do peso</p>
              {temDados && (
                <p className="text-text-secondary text-xs mt-0.5">
                  Início: <span className="text-white font-semibold">{pesoInicial} kg</span>
                  {pesoMeta && (
                    <> · Meta: <span className="text-gold-fit font-semibold">{pesoMeta} kg</span></>
                  )}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <DiffIcon size={14} className={diffColor} />
              <span className={`text-xs font-bold ${diffColor}`}>{diffLabel}</span>
            </div>
          </div>

          {temDados ? (
            <WeightChart data={chartData} goal={pesoMeta} />
          ) : (
            <div className="h-24 flex items-center justify-center">
              <p className="text-text-secondary text-xs">
                Complete o onboarding para ver o gráfico
              </p>
            </div>
          )}

          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-0.5 bg-green-primary rounded" />
              <span className="text-text-secondary text-xs">Peso</span>
            </div>
            {pesoMeta && (
              <div className="flex items-center gap-1.5">
                <div className="w-3 border-t border-dashed border-gold-fit" />
                <span className="text-text-secondary text-xs">Meta</span>
              </div>
            )}
          </div>
        </div>

        {/* Photo comparison */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-5">
          <p className="text-white font-bold text-sm mb-3">Comparativo de fotos</p>
          <div className="grid grid-cols-2 gap-3">
            {['Início', 'Hoje'].map((label) => (
              <div
                key={label}
                className="rounded-xl bg-dark-bg border border-dark-border h-32 flex flex-col items-center justify-center gap-2"
              >
                <Camera size={20} className="text-text-secondary" />
                <p className="text-text-secondary text-xs">{label}</p>
                <button className="text-green-primary text-xs font-semibold">+ Adicionar</button>
              </div>
            ))}
          </div>
        </div>

        {/* Body measurements */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-5">
          <p className="text-white font-bold text-sm mb-3">Medidas corporais (opcional)</p>
          <div className="grid grid-cols-3 gap-3">
            {['Cintura', 'Quadril', 'Braço'].map((m) => (
              <div key={m}>
                <p className="text-text-secondary text-xs mb-1">{m}</p>
                <input
                  type="number"
                  placeholder="cm"
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-2 py-2 text-white text-sm outline-none text-center placeholder:text-text-secondary"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Share */}
        <button className="w-full py-3.5 rounded-xl bg-green-primary hover:bg-green-dark font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
          <Share2 size={16} />
          Compartilhar resultado →
        </button>
      </div>
    </AppShell>
  )
}
