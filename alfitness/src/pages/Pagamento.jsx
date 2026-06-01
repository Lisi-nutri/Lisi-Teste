import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, CreditCard, QrCode, FileText, Check, Lock, Shield, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'

const planDetails = {
  mensal: {
    name: 'Plano Mensal',
    price: 'R$ 29,90',
    period: 'por mês',
    total: 'R$ 29,90',
    billing: 'Cobrado mensalmente. Cancele quando quiser.',
    trial: '7 dias grátis, primeira cobrança em 07/06/2026',
    color: 'border-green-primary/60',
    badge: null,
  },
  anual: {
    name: 'Plano Anual',
    price: 'R$ 129,90',
    period: 'por ano',
    total: 'R$ 129,90',
    billing: 'Cobrado uma vez por ano. Equivale a R$ 10,83/mês.',
    trial: '7 dias grátis, primeira cobrança em 07/06/2026',
    color: 'border-green-primary',
    badge: '64% OFF',
  },
  trimestral: {
    name: 'Plano Trimestral',
    price: 'R$ 49,90',
    period: 'a cada 3 meses',
    total: 'R$ 49,90',
    billing: 'Cobrado a cada 3 meses. Equivale a R$ 16,63/mês.',
    trial: '7 dias grátis, primeira cobrança em 07/06/2026',
    color: 'border-purple-fit/60',
    badge: null,
  },
}

const paymentMethods = [
  { id: 'card', label: 'Cartão de crédito', icon: CreditCard },
  { id: 'pix', label: 'PIX', icon: QrCode },
  { id: 'boleto', label: 'Boleto bancário', icon: FileText },
]

function CardForm() {
  const [data, setData] = useState({ number: '', name: '', expiry: '', cvv: '' })

  const formatCard = (v) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  const formatExpiry = (v) =>
    v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide block mb-1.5">
          Número do cartão
        </label>
        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            value={data.number}
            onChange={(e) => setData({ ...data, number: formatCard(e.target.value) })}
            placeholder="0000 0000 0000 0000"
            maxLength={19}
            className="w-full bg-dark-bg border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all pr-12"
          />
          <CreditCard size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary" />
        </div>
      </div>
      <div>
        <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide block mb-1.5">
          Nome impresso no cartão
        </label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value.toUpperCase() })}
          placeholder="SEU NOME COMPLETO"
          className="w-full bg-dark-bg border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide block mb-1.5">
            Validade
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={data.expiry}
            onChange={(e) => setData({ ...data, expiry: formatExpiry(e.target.value) })}
            placeholder="MM/AA"
            maxLength={5}
            className="w-full bg-dark-bg border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all"
          />
        </div>
        <div>
          <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide block mb-1.5">
            CVV
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={data.cvv}
            onChange={(e) => setData({ ...data, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
            placeholder="000"
            maxLength={4}
            className="w-full bg-dark-bg border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-text-secondary transition-all"
          />
        </div>
      </div>
      <div>
        <label className="text-text-secondary text-xs font-semibold uppercase tracking-wide block mb-1.5">
          Parcelas
        </label>
        <select className="w-full bg-dark-bg border border-dark-border focus:border-green-primary rounded-xl px-4 py-3 text-white text-sm outline-none transition-all">
          <option value="1">1× sem juros</option>
          <option value="2">2× sem juros</option>
          <option value="3">3× sem juros</option>
        </select>
      </div>
    </div>
  )
}

function PixForm({ plan }) {
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center">
        <div className="w-32 h-32 grid grid-cols-5 gap-1">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-sm ${Math.random() > 0.5 ? 'bg-dark-bg' : 'bg-white'}`}
              style={{ background: [0,1,5,6,18,19,23,24].includes(i) ? '#080810' : Math.random() > 0.5 ? '#080810' : 'white' }}
            />
          ))}
        </div>
      </div>
      <p className="text-white font-semibold text-center text-sm">
        Escaneie o QR Code com o app do seu banco
      </p>
      <div className="w-full bg-dark-bg border border-dark-border rounded-xl p-3 text-center">
        <p className="text-text-secondary text-xs mb-1">Chave PIX</p>
        <p className="text-green-primary font-mono text-sm font-bold tracking-wide">
          alfitness@pagamentos.com.br
        </p>
      </div>
      <button className="w-full py-3 rounded-xl border border-green-primary/50 text-green-primary text-sm font-bold hover:bg-green-primary/10 transition-all">
        Copiar chave PIX
      </button>
      <p className="text-text-secondary text-xs text-center">
        O pagamento via PIX é processado em até 2 horas.<br />
        {plan.trial}
      </p>
    </div>
  )
}

function BoletoForm({ plan }) {
  return (
    <div className="flex flex-col gap-4 py-2">
      <div className="bg-dark-bg border border-dark-border rounded-xl p-4">
        <p className="text-text-secondary text-xs mb-1">Código de barras</p>
        <p className="text-white font-mono text-xs leading-relaxed break-all">
          23793.38128 60007.827136 95000.063305 4 00010000002990
        </p>
      </div>
      <button className="w-full py-3 rounded-xl border border-green-primary/50 text-green-primary text-sm font-bold hover:bg-green-primary/10 transition-all">
        Copiar código de barras
      </button>
      <div className="bg-gold-fit/10 border border-gold-fit/25 rounded-xl p-3">
        <p className="text-gold-fit text-xs font-bold mb-1">⚠️ Atenção</p>
        <p className="text-text-secondary text-xs">
          O boleto tem vencimento em 2 dias úteis. O acesso é liberado após a confirmação do pagamento (até 3 dias úteis).
        </p>
      </div>
      <p className="text-text-secondary text-xs text-center">{plan.trial}</p>
    </div>
  )
}

export default function Pagamento() {
  const navigate = useNavigate()
  const location = useLocation()
  const { updateUser } = useApp()
  const [method, setMethod] = useState('card')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const planId = location.state?.planId || 'anual'
  const plan = planDetails[planId] || planDetails.anual

  const handleConfirm = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => {
        updateUser({ isPro: true })
        navigate('/home')
      }, 2000)
    }, 1800)
  }

  if (success) {
    return (
      <div className="app-container bg-dark-bg min-h-screen flex flex-col items-center justify-center px-6 gap-5 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-green-primary/20 flex items-center justify-center">
          <Check size={36} className="text-green-primary" strokeWidth={2.5} />
        </div>
        <div className="text-center">
          <h1 className="text-white font-black text-2xl">Tudo certo! 🎉</h1>
          <p className="text-text-secondary text-sm mt-2">
            Seus 7 dias grátis começaram.<br />
            Aproveite o ALFitness PRO!
          </p>
        </div>
        <p className="text-green-primary text-sm font-semibold animate-pulse">
          Entrando no app...
        </p>
      </div>
    )
  }

  return (
    <div className="app-container bg-dark-bg min-h-screen flex flex-col animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-dark-border">
        <button onClick={() => navigate(-1)} className="text-text-secondary hover:text-white transition-all">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-white font-black text-lg">Pagamento</h1>
        <div className="ml-auto flex items-center gap-1.5 text-text-secondary">
          <Lock size={13} />
          <span className="text-xs">Seguro</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollable px-5 py-5">
        {/* Plan summary */}
        <div className={`bg-dark-card border-2 ${plan.color} rounded-2xl p-4 mb-6`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Star size={14} className="text-gold-fit" />
                <p className="text-gold-fit text-xs font-bold">ALFitness PRO</p>
                {plan.badge && (
                  <span className="bg-green-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="text-white font-black text-lg">{plan.name}</p>
              <p className="text-text-secondary text-xs mt-0.5">{plan.billing}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-black text-2xl">{plan.price}</p>
              <p className="text-text-secondary text-xs">{plan.period}</p>
            </div>
          </div>

          {/* 7 days free highlight */}
          <div className="mt-3 pt-3 border-t border-dark-border flex items-center justify-between">
            <p className="text-green-primary text-sm font-bold">✓ 7 dias grátis incluídos</p>
            <p className="text-text-secondary text-xs">Hoje: R$ 0,00</p>
          </div>

          <p className="text-text-secondary text-xs mt-2">{plan.trial}</p>
        </div>

        {/* Included benefits */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-6">
          <p className="text-white font-bold text-sm mb-3">O que está incluso</p>
          {[
            'Cardápio semanal gerado por IA',
            'Treino personalizado com progressão',
            'Mais de 500 receitas exclusivas fit',
            'Regeneração automática toda semana',
            'Check-in diário com gamificação',
            'Acompanhamento de progresso',
          ].map((b) => (
            <div key={b} className="flex items-center gap-2.5 py-1.5">
              <div className="w-4 h-4 rounded-full bg-green-primary/20 flex items-center justify-center shrink-0">
                <Check size={9} className="text-green-primary" strokeWidth={3} />
              </div>
              <p className="text-text-secondary text-xs">{b}</p>
            </div>
          ))}
        </div>

        {/* Payment method */}
        <div className="mb-5">
          <p className="text-white font-bold text-sm mb-3">Forma de pagamento</p>
          <div className="flex gap-2 mb-4">
            {paymentMethods.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setMethod(id)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all
                  ${method === id
                    ? 'border-green-primary bg-green-primary/10'
                    : 'border-dark-border bg-dark-card'
                  }`}
              >
                <Icon size={18} className={method === id ? 'text-green-primary' : 'text-text-secondary'} />
                <span className={`text-[11px] font-semibold ${method === id ? 'text-green-primary' : 'text-text-secondary'}`}>
                  {label}
                </span>
              </button>
            ))}
          </div>

          {/* Method-specific form */}
          <div className="animate-fade-in">
            {method === 'card' && <CardForm />}
            {method === 'pix' && <PixForm plan={plan} />}
            {method === 'boleto' && <BoletoForm plan={plan} />}
          </div>
        </div>

        {/* Security badges */}
        <div className="flex items-center justify-center gap-5 mb-6">
          <div className="flex items-center gap-1.5 text-text-secondary">
            <Shield size={13} />
            <span className="text-xs">SSL 256-bit</span>
          </div>
          <div className="w-px h-4 bg-dark-border" />
          <div className="flex items-center gap-1.5 text-text-secondary">
            <Lock size={13} />
            <span className="text-xs">Dados criptografados</span>
          </div>
          <div className="w-px h-4 bg-dark-border" />
          <div className="flex items-center gap-1.5 text-text-secondary">
            <Check size={13} />
            <span className="text-xs">Garantia 7 dias</span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-5 pb-8 pt-3 border-t border-dark-border shrink-0">
        <button
          onClick={handleConfirm}
          disabled={loading}
          className={`w-full py-4 rounded-2xl font-black text-base transition-all active:scale-[0.98]
            ${loading
              ? 'bg-dark-border text-text-secondary cursor-not-allowed'
              : 'bg-green-primary hover:bg-green-dark text-white shadow-lg shadow-green-primary/25'
            }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Processando...
            </span>
          ) : (
            `Começar 7 dias grátis → ${plan.total === 'R$ 0,00' ? '' : `(${plan.price})`}`
          )}
        </button>
        <p className="text-text-secondary text-xs text-center mt-2">
          Cancele quando quiser. Sem compromisso.
        </p>
      </div>
    </div>
  )
}
