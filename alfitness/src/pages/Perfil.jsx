import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronRight, Star, LogOut, X, Settings, Heart, Bell, Shield,
  HelpCircle, FileText, UserPlus, RefreshCw, Camera,
} from 'lucide-react'
import AppShell from '../components/AppShell'
import { useApp } from '../context/AppContext'

// ─── Generic bottom-sheet modal ────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[430px] bg-dark-card rounded-t-3xl max-h-[82vh] flex flex-col">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-dark-border shrink-0">
          <h2 className="text-white font-black text-base">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-dark-border flex items-center justify-center text-text-secondary"
          >
            <X size={16} />
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto scrollable">{children}</div>
      </div>
    </div>
  )
}

// ─── Regenerar plano ────────────────────────────────────────────────────────
function RegenerarModal({ onConfirm, onClose }) {
  return (
    <Modal title="Regenerar plano" onClose={onClose}>
      <p className="text-text-secondary text-sm mb-6">
        Isso vai gerar um novo cardápio e treino baseado nos seus dados atuais. Seu progresso de peso será mantido.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 py-3 rounded-xl border border-dark-border text-text-secondary font-semibold text-sm"
        >
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl bg-green-primary text-white font-bold text-sm"
        >
          Regenerar
        </button>
      </div>
    </Modal>
  )
}

// ─── Indicar amigos ─────────────────────────────────────────────────────────
function IndicarModal({ onClose }) {
  const code = 'ALFITPRO30'
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <Modal title="Indicar amigos" onClose={onClose}>
      <p className="text-text-secondary text-sm mb-4">
        Compartilhe seu código e ganhe{' '}
        <span className="text-gold-fit font-bold">1 mês grátis</span> para cada amigo que assinar!
      </p>
      <div className="bg-dark-bg border border-dark-border rounded-xl p-4 flex items-center justify-between mb-4">
        <span className="text-white font-black text-xl tracking-widest">{code}</span>
        <button
          onClick={handleCopy}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all
            ${copied ? 'bg-green-primary/20 text-green-primary' : 'bg-dark-border text-text-secondary'}`}
        >
          {copied ? '✓ Copiado' : 'Copiar'}
        </button>
      </div>
      <p className="text-text-secondary text-xs">
        Seu amigo ganha 7 dias grátis ao usar seu código no cadastro.
      </p>
    </Modal>
  )
}

// ─── Notificações ───────────────────────────────────────────────────────────
function NotificacoesModal({ onClose }) {
  const [prefs, setPrefs] = useState({ refeicoes: true, treinos: true, progresso: true, dicas: false })
  const toggle = (k) => setPrefs((p) => ({ ...p, [k]: !p[k] }))
  const items = [
    { key: 'refeicoes', label: 'Lembretes de refeição', desc: 'Aviso nos horários das refeições' },
    { key: 'treinos', label: 'Hora do treino', desc: 'Lembrete antes do treino agendado' },
    { key: 'progresso', label: 'Atualizações de progresso', desc: 'Resumo semanal de evolução' },
    { key: 'dicas', label: 'Dicas e conteúdo', desc: 'Artigos e dicas nutricionais' },
  ]
  return (
    <Modal title="Notificações" onClose={onClose}>
      <div className="flex flex-col gap-5">
        {items.map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-white text-sm font-semibold">{label}</p>
              <p className="text-text-secondary text-xs mt-0.5">{desc}</p>
            </div>
            <button
              onClick={() => toggle(key)}
              className={`w-12 h-6 rounded-full transition-all relative shrink-0
                ${prefs[key] ? 'bg-green-primary' : 'bg-dark-border'}`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all
                  ${prefs[key] ? 'left-6' : 'left-0.5'}`}
              />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={onClose}
        className="w-full mt-6 py-3 rounded-xl bg-green-primary text-white font-bold text-sm"
      >
        Salvar preferências
      </button>
    </Modal>
  )
}

// ─── Privacidade ─────────────────────────────────────────────────────────────
function PrivacidadeModal({ onClose }) {
  return (
    <Modal title="Privacidade" onClose={onClose}>
      <div className="flex flex-col gap-3 text-sm">
        <p className="text-white font-semibold">Seus dados, sua privacidade</p>
        <p className="text-text-secondary">
          Coletamos apenas os dados necessários para personalizar seu plano: nome, peso, altura, idade e preferências alimentares.
        </p>
        <p className="text-text-secondary">
          Seus dados <span className="text-white font-semibold">nunca são vendidos</span> a terceiros. Utilizamos criptografia de ponta a ponta para proteger suas informações.
        </p>
        <p className="text-text-secondary">
          Solicite a exclusão de todos os seus dados pelo e-mail{' '}
          <span className="text-green-primary">suporte@alfitness.com.br</span>
        </p>
      </div>
      <button onClick={onClose} className="w-full mt-5 py-3 rounded-xl bg-dark-border text-white font-semibold text-sm">
        Entendido
      </button>
    </Modal>
  )
}

// ─── Central de ajuda ────────────────────────────────────────────────────────
function AjudaModal({ onClose }) {
  const [open, setOpen] = useState(null)
  const faqs = [
    { q: 'Como atualizo meu peso atual?', a: 'Vá em Perfil → Editar dados pessoais e atualize o campo "Peso atual".' },
    { q: 'Posso mudar meu objetivo?', a: 'Sim! Em Perfil → Editar objetivo você altera entre emagrecer, ganhar massa ou manutenção.' },
    { q: 'Como funciona o plano de treino?', a: 'Dividido em splits A–E, cada um focando grupos musculares diferentes para máxima recuperação.' },
    { q: 'Posso substituir alimentos?', a: 'Claro! Toque em qualquer refeição no Cardápio para ver as opções de substituição.' },
    { q: 'Como cancelo minha assinatura?', a: 'Acesse Perfil → Gerenciar assinatura ou cancele diretamente pela App Store / Google Play.' },
  ]
  return (
    <Modal title="Central de ajuda" onClose={onClose}>
      <div className="flex flex-col gap-2">
        {faqs.map((f, i) => (
          <div key={i} className="border border-dark-border rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <span className="text-white text-sm font-semibold pr-2">{f.q}</span>
              <ChevronRight
                size={15}
                className={`text-text-secondary shrink-0 transition-transform ${open === i ? 'rotate-90' : ''}`}
              />
            </button>
            {open === i && (
              <div className="px-4 pb-3">
                <p className="text-text-secondary text-sm">{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Modal>
  )
}

// ─── Termos de uso ───────────────────────────────────────────────────────────
function TermosModal({ onClose }) {
  return (
    <Modal title="Termos de uso" onClose={onClose}>
      <div className="flex flex-col gap-3 text-sm">
        <p className="text-white font-semibold">1. Aceitação dos termos</p>
        <p className="text-text-secondary">
          Ao usar o ALFitness você concorda com estes termos. O app destina-se a fins informativos e de acompanhamento fitness, não substituindo orientação médica profissional.
        </p>
        <p className="text-white font-semibold">2. Uso do serviço</p>
        <p className="text-text-secondary">
          O conteúdo gerado pela IA é personalizado com base nos dados informados. Resultados variam conforme adesão ao plano e características individuais.
        </p>
        <p className="text-white font-semibold">3. Assinatura</p>
        <p className="text-text-secondary">
          Planos são cobrados conforme selecionado. Cancele a qualquer momento pelo app ou pela loja de aplicativos.
        </p>
        <p className="text-white font-semibold">4. Responsabilidade</p>
        <p className="text-text-secondary">
          Consulte um médico antes de iniciar qualquer programa de exercícios ou dieta. O ALFitness não se responsabiliza por lesões ou problemas de saúde.
        </p>
      </div>
      <button onClick={onClose} className="w-full mt-5 py-3 rounded-xl bg-dark-border text-white font-semibold text-sm">
        Fechar
      </button>
    </Modal>
  )
}

// ─── MenuItem ────────────────────────────────────────────────────────────────
function MenuItem({ icon: Icon, label, desc, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 py-3.5 border-b border-dark-border last:border-0"
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0
        ${danger ? 'bg-pink-fit/15' : 'bg-dark-border'}`}
      >
        <Icon size={15} className={danger ? 'text-pink-fit' : 'text-text-secondary'} />
      </div>
      <div className="flex-1 text-left">
        <p className={`text-sm font-semibold ${danger ? 'text-pink-fit' : 'text-white'}`}>{label}</p>
        {desc && <p className="text-text-secondary text-xs mt-0.5">{desc}</p>}
      </div>
      {!danger && <ChevronRight size={16} className="text-text-secondary" />}
    </button>
  )
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function Perfil() {
  const navigate = useNavigate()
  const { userData, updatePhoto } = useApp()
  const photoInputRef = useRef(null)

  function handlePhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => updatePhoto(ev.target.result)
    reader.readAsDataURL(file)
  }
  const [modal, setModal] = useState(null)

  const name = userData.name || 'Você'
  const pesoInicial = userData.pesoInicial ?? parseFloat(userData.peso) ?? 0
  const pesoAtual   = userData.pesoAtual   ?? parseFloat(userData.peso) ?? 0
  const lost = (pesoInicial && pesoAtual) ? Math.abs(pesoInicial - pesoAtual).toFixed(1) : '0.0'
  const objetivo = userData.objetivo
    ? userData.objetivo.charAt(0).toUpperCase() + userData.objetivo.slice(1)
    : 'Emagrecer'

  const handleRegenerar = () => {
    setModal(null)
    navigate('/cardapio')
  }

  return (
    <>
      <AppShell>
        <div className="px-5 py-6 animate-fade-in">
          {/* Avatar + Name */}
          <div className="flex flex-col items-center mb-6">
            <button
              onClick={() => photoInputRef.current?.click()}
              className="relative w-20 h-20 rounded-full mb-3 overflow-hidden group"
            >
              {userData.photo ? (
                <img src={userData.photo} alt="Foto" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-green-primary flex items-center justify-center">
                  <span className="text-white font-black text-2xl">{name[0]?.toUpperCase() || '?'}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={18} className="text-white" />
                <span className="text-white text-[10px] font-bold">Alterar</span>
              </div>
            </button>
            <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            <h1 className="text-white font-black text-xl">{name}</h1>
            <div className="flex items-center gap-1.5 mt-1.5 bg-gold-fit/15 border border-gold-fit/30 rounded-full px-3 py-1">
              <Star size={12} className="text-gold-fit" />
              <span className="text-gold-fit text-xs font-bold">ALFitness PRO — Plano Anual</span>
            </div>
          </div>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: '⚖️', val: `−${lost} kg`, label: 'Perda total' },
              { icon: '🔥', val: `${userData.streak} dias`, label: 'Sequência' },
              { icon: '📅', val: `Sem. ${userData.semanaPlano}`, label: 'Do plano' },
            ].map((s) => (
              <div key={s.label} className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
                <span className="text-xl">{s.icon}</span>
                <p className="text-white font-black text-sm mt-1">{s.val}</p>
                <p className="text-text-secondary text-xs">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Meu Plano */}
          <div className="bg-dark-card border border-dark-border rounded-2xl px-4 mb-4">
            <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide py-3 border-b border-dark-border">
              Meu Plano
            </p>
            <MenuItem
              icon={Settings}
              label="Editar objetivo"
              desc={objetivo}
              onClick={() => navigate('/objetivo')}
            />
            <MenuItem
              icon={Settings}
              label="Editar dados pessoais"
              desc="Peso, altura, idade"
              onClick={() => navigate('/dados')}
            />
            <MenuItem
              icon={Heart}
              label="Preferências alimentares"
              desc="Proteínas e carboidratos"
              onClick={() => navigate('/preferencias')}
            />
            <MenuItem
              icon={RefreshCw}
              label="Regenerar plano"
              desc="Gera novo cardápio e treino"
              onClick={() => setModal('regenerar')}
            />
          </div>

          {/* Conta */}
          <div className="bg-dark-card border border-dark-border rounded-2xl px-4 mb-4">
            <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide py-3 border-b border-dark-border">
              Conta
            </p>
            <MenuItem
              icon={Star}
              label="Gerenciar assinatura"
              desc="Plano Anual · Ativo"
              onClick={() => navigate('/planos')}
            />
            <MenuItem
              icon={UserPlus}
              label="Indicar amigos"
              desc="Ganhe 1 mês grátis!"
              onClick={() => setModal('indicar')}
            />
            <MenuItem
              icon={Bell}
              label="Notificações"
              onClick={() => setModal('notificacoes')}
            />
            <MenuItem
              icon={Shield}
              label="Privacidade"
              onClick={() => setModal('privacidade')}
            />
          </div>

          {/* Suporte */}
          <div className="bg-dark-card border border-dark-border rounded-2xl px-4 mb-4">
            <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide py-3 border-b border-dark-border">
              Suporte
            </p>
            <MenuItem
              icon={HelpCircle}
              label="Central de ajuda"
              onClick={() => setModal('ajuda')}
            />
            <MenuItem
              icon={Star}
              label="Avaliar o app"
              onClick={() => setModal('avaliar')}
            />
            <MenuItem
              icon={FileText}
              label="Termos de uso"
              onClick={() => setModal('termos')}
            />
          </div>

          {/* Logout */}
          <div className="bg-dark-card border border-dark-border rounded-2xl px-4 mb-6">
            <MenuItem
              icon={LogOut}
              label="Sair da conta"
              danger
              onClick={() => navigate('/')}
            />
          </div>
        </div>
      </AppShell>

      {/* Modals */}
      {modal === 'regenerar'    && <RegenerarModal onConfirm={handleRegenerar} onClose={() => setModal(null)} />}
      {modal === 'indicar'      && <IndicarModal onClose={() => setModal(null)} />}
      {modal === 'notificacoes' && <NotificacoesModal onClose={() => setModal(null)} />}
      {modal === 'privacidade'  && <PrivacidadeModal onClose={() => setModal(null)} />}
      {modal === 'ajuda'        && <AjudaModal onClose={() => setModal(null)} />}
      {modal === 'termos'       && <TermosModal onClose={() => setModal(null)} />}
      {modal === 'avaliar'      && (
        <Modal title="Avaliar o ALFitness" onClose={() => setModal(null)}>
          <p className="text-text-secondary text-sm mb-4">
            Gostando do app? Sua avaliação na loja nos ajuda a crescer e melhorar!
          </p>
          <div className="flex justify-center gap-2 text-3xl mb-5">
            {'⭐'.repeat(5)}
          </div>
          <button
            onClick={() => setModal(null)}
            className="w-full py-3 rounded-xl bg-green-primary text-white font-bold text-sm"
          >
            Avaliar agora
          </button>
        </Modal>
      )}
    </>
  )
}
