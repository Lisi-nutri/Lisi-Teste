import { useState } from 'react'
import { X, BookOpen, Lightbulb } from 'lucide-react'

// ── Conteúdo ────────────────────────────────────────────────────────────────

const VERSES_HAPPY = [
  { text: 'Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele.', ref: 'Salmos 118:24' },
  { text: 'Alegrem-se sempre no Senhor. Repetirei: Alegrem-se!', ref: 'Filipenses 4:4' },
  { text: 'A alegria do Senhor é a sua força.', ref: 'Neemias 8:10' },
  { text: 'O coração alegre faz bem ao semblante, mas o espírito abatido seca os ossos.', ref: 'Provérbios 15:13' },
  { text: 'Porque os que esperam no Senhor renovam as suas forças.', ref: 'Isaías 40:31' },
]

const PHRASES_HAPPY = [
  'Você está radiante! Use essa energia no treino e na alimentação hoje! 🌟',
  'Dias assim são para ser vividos com intensidade. Vai lá e brilha! ✨',
  'Seu entusiasmo é contagiante. Continue assim e os resultados virão com força!',
  'Que dia incrível para dar o seu melhor! Seu corpo e sua mente estão prontos! 💪',
]

const TIRED_QUESTIONS = [
  {
    q: 'Qual o principal motivo do cansaço?',
    opts: ['🏢 Trabalho ou estudo intenso', '🏋️ Treino muito pesado', '😴 Sono ruim ou insuficiente', '🤷 Não sei ao certo'],
  },
  {
    q: 'Como foi seu sono ontem à noite?',
    opts: ['😫 Menos de 6 horas', '😊 Entre 6 e 8 horas', '🥱 Mais de 8h, mas mal dormido'],
  },
  {
    q: 'Está se hidratando bem hoje?',
    opts: ['✅ Sim, bebi bastante água', '😬 Bebo pouco ao longo do dia', '❌ Quase não bebi água'],
  },
]

const TIRED_TIPS = [
  { icon: '💧', title: 'Hidratação em primeiro lugar', text: 'A desidratação é uma das causas mais comuns de fadiga. Tente beber ao menos 2 litros de água por dia — coloque um lembrete se precisar.' },
  { icon: '💦', title: 'Água antes do café', text: 'Ao acordar, beba um copo d\'água antes de qualquer coisa. O corpo perde líquido durante o sono e reidratar acelera o despertar.' },
  { icon: '🥜', title: 'Magnésio contra o cansaço', text: 'Inclua castanhas, sementes de abóbora e folhas escuras na dieta. O magnésio é fundamental para a produção de energia muscular e mental.' },
  { icon: '🌰', title: 'Castanhas no lanche', text: 'Um punhado de castanhas-do-pará fornece selênio e magnésio — minerais que combatem o cansaço e protegem a tireoide.' },
  { icon: '🍌', title: 'Banana com amendoim', text: 'Antes do treino, essa combinação fornece energia rápida com gordura boa — sem picos de insulina e sem aquela queda de energia no meio do exercício.' },
  { icon: '🍠', title: 'Carboidratos que sustentam', text: 'Batata-doce, aveia e quinoa liberam energia de forma gradual. Prefira-os à farinha branca para manter o pique ao longo do dia.' },
  { icon: '🥚', title: 'Proteína logo cedo', text: 'Começar o dia com ovos estabiliza o açúcar no sangue e evita aquela letargia da tarde. Duas claras e uma gema já fazem a diferença.' },
  { icon: '🐟', title: 'Ômega-3 e disposição', text: 'Salmão, atum e sardinha reduzem inflamação sistêmica — uma das causas silenciosas de cansaço constante. Duas porções por semana já ajudam.' },
  { icon: '🥑', title: 'Gorduras que dão energia', text: 'Abacate, azeite e nozes fornecem gorduras que o cérebro usa como combustível. São aliadas da concentração e do bem-estar.' },
  { icon: '🍫', title: 'Chocolate amargo funciona', text: 'Um quadradinho de chocolate 70%+ tem magnésio, ferro e estimulantes naturais que melhoram o foco sem deixar aquela ressaca do açúcar.' },
  { icon: '🌿', title: 'Chá verde no lugar do café', text: 'O chá verde tem cafeína e L-teanina juntos — o efeito energizante vem sem a ansiedade que o café às vezes provoca.' },
  { icon: '🥗', title: 'Ferro com vitamina C', text: 'Anemia causa cansaço crônico. Combine feijão ou carne vermelha magra com alimentos ricos em vitamina C para absorver mais ferro.' },
  { icon: '🍊', title: 'Vitamina C no dia a dia', text: 'Laranja, acerola e caju são fontes de vitamina C que melhoram a absorção de ferro e fortalecem a imunidade — dois benefícios num só.' },
  { icon: '🫐', title: 'Antioxidantes contra o estresse', text: 'Frutas vermelhas como mirtilo e morango combatem o estresse oxidativo que deixa o corpo lento. Inclua no iogurte ou na aveia.' },
  { icon: '😴', title: 'Sono é nutrição também', text: '7 a 9 horas de sono é quando o corpo repara músculos e recarrega energia. Evite telas 1h antes de dormir e tente horários fixos.' },
  { icon: '🌙', title: 'Rotina noturna importa', text: 'Um banho morno, chá de camomila e luz reduzida 30 minutos antes de dormir ativam o sistema nervoso parassimpático e melhoram a qualidade do sono.' },
  { icon: '🌻', title: 'Zinco para a disposição', text: 'A deficiência de zinco está ligada à fadiga e queda de imunidade. Sementes de abóbora, carne vermelha e leguminosas são boas fontes.' },
  { icon: '🥛', title: 'Cálcio e descanso', text: 'O cálcio participa da contração muscular e da produção de melatonina. Um copo de leite morno com mel pode ajudar na qualidade do sono.' },
]

const SAD_QUESTIONS = [
  {
    q: 'O que está te deixando triste?',
    opts: ['💔 Problemas pessoais ou relacionamentos', '📚 Trabalho ou estudos', '🏥 Questões de saúde', '🤷 Não sei ao certo'],
  },
  {
    q: 'Conversou com alguém de confiança hoje?',
    opts: ['✅ Sim, me ajudou bastante', '😶 Ainda não consegui', '🌿 Prefiro ficar sozinho por ora'],
  },
  {
    q: 'Praticou alguma atividade física recentemente?',
    opts: ['✅ Sim, me senti melhor depois', '❌ Não, não consegui', '⚡ Estou sem energia para isso'],
  },
]

const SAD_TIPS = [
  { icon: '🏃', title: 'Movimento liberta', text: 'Mesmo uma caminhada de 20 minutos libera endorfinas que melhoram o humor naturalmente. Você não precisa de um treino perfeito — só de começar.' },
  { icon: '🚶', title: 'Caminhe e respire', text: 'Ar livre + movimento + sol é uma das combinações mais poderosas para o humor. 15 minutinhos já são suficientes para sentir a diferença.' },
  { icon: '🤝', title: 'Conexão humana cura', text: 'Não carregue tudo sozinho. Uma conversa com alguém de confiança alivia o peso emocional de formas que nenhum remédio consegue.' },
  { icon: '🥦', title: 'Alimentos e humor', text: 'Banana, ovos e aveia têm triptofano, o precursor da serotonina — hormônio do bem-estar. O que você come influencia diretamente como você se sente.' },
  { icon: '🐟', title: 'Ômega-3 e saúde mental', text: 'Estudos mostram relação direta entre consumo de ômega-3 e melhora do humor. Salmão, chia e linhaça são aliados do seu cérebro.' },
  { icon: '☀️', title: 'Vitamina D faz diferença', text: 'A deficiência de vitamina D está ligada à tristeza e baixa energia. 15 minutos de sol pela manhã ou um suplemento podem mudar muito.' },
  { icon: '🍵', title: 'Chás que acalmam', text: 'Camomila, valeriana e melissa têm propriedades calmantes comprovadas. Um chá quente à noite pode ser um ritual simples de autocuidado.' },
  { icon: '📝', title: 'Três motivos de gratidão', text: 'Escrever 3 coisas pelas quais você é grato hoje reorienta o foco do cérebro para o positivo. Pesquisas mostram que faz diferença real em semanas.' },
  { icon: '🫐', title: 'Antioxidantes e cérebro', text: 'Frutas vermelhas reduzem a inflamação cerebral ligada à tristeza e ansiedade. Inclua no café da manhã para começar o dia com mais equilíbrio.' },
  { icon: '🌅', title: 'Um passo de cada vez', text: 'Você não precisa resolver tudo hoje. Foque no próximo passo pequeno e celebre cada avanço — mesmo os mínimos contam.' },
  { icon: '💤', title: 'Sono e emoções', text: 'A privação de sono piora o humor, a ansiedade e a capacidade de tomar decisões. Dormir bem não é luxo — é parte do tratamento.' },
  { icon: '🧘', title: 'Respire e reinicie', text: 'Tente a respiração 4-7-8: inspire por 4 segundos, segure por 7, expire por 8. Ativa o sistema nervoso parassimpático e reduz a tensão rapidamente.' },
  { icon: '🥚', title: 'Triptofano no prato', text: 'Ovos, queijo cottage, banana e frango são ricos em triptofano. Esse aminoácido vira serotonina no cérebro — e serotonina é bem-estar.' },
  { icon: '💪', title: 'Você já superou antes', text: 'Lembre-se de alguma dificuldade que pareceu impossível e você venceu. Você tem mais força do que imagina — e vai superar isso também.' },
  { icon: '🌿', title: 'Cuide do seu corpo hoje', text: 'Comer bem, beber água e se mover são formas de dizer ao seu corpo que ele merece atenção. Autocuidado começa em pequenas atitudes diárias.' },
]

const VERSES_ENCOURAGEMENT = [
  { text: 'Porque eu sou o Senhor, teu Deus, que te sustento pela minha mão direita e te digo: Não temas, que eu te ajudo.', ref: 'Isaías 41:13' },
  { text: 'O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.', ref: 'Salmos 34:18' },
  { text: 'Lança sobre o Senhor o teu fardo, e ele te susterá; jamais permitirá que o justo seja abalado.', ref: 'Salmos 55:22' },
  { text: 'Deus é o nosso refúgio e força, socorro bem presente nas tribulações.', ref: 'Salmos 46:1' },
  { text: 'Não te deixes vencer pelo mal; pelo contrário, vence o mal com o bem.', ref: 'Romanos 12:21' },
  { text: 'Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.', ref: 'Provérbios 3:5' },
]

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randPick(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, n)
}

// ── Estilos dos humores ──────────────────────────────────────────────────────
const MOODS = [
  { id: 'bem',     label: 'Bem',     emoji: '😊', border: 'border-green-primary/60', bg: 'bg-green-primary/10',  text: 'text-green-primary' },
  { id: 'feliz',   label: 'Feliz',   emoji: '😄', border: 'border-gold-fit/60',      bg: 'bg-gold-fit/10',       text: 'text-gold-fit' },
  { id: 'cansado', label: 'Cansado', emoji: '😴', border: 'border-blue-fit/60',      bg: 'bg-blue-fit/10',       text: 'text-blue-fit' },
  { id: 'triste',  label: 'Triste',  emoji: '😞', border: 'border-purple-fit/60',    bg: 'bg-purple-fit/10',     text: 'text-purple-fit' },
]

// ── Componente principal ─────────────────────────────────────────────────────
export default function MoodCheckin({ onClose }) {
  const [step, setStep]       = useState('mood')   // mood | q0 | q1 | q2 | happy | tips | verse
  const [mood, setMood]       = useState(null)
  const [answers, setAnswers] = useState([])

  const [happyContent]  = useState(() => ({ verse: rand(VERSES_HAPPY), phrase: rand(PHRASES_HAPPY) }))
  const [encVerse]      = useState(() => rand(VERSES_ENCOURAGEMENT))
  const [tiredTips]     = useState(() => randPick(TIRED_TIPS, 3))
  const [sadTips]       = useState(() => randPick(SAD_TIPS, 3))

  const questions = mood === 'cansado' ? TIRED_QUESTIONS : SAD_QUESTIONS
  const tips      = mood === 'cansado' ? tiredTips       : sadTips

  const qIndex   = step.startsWith('q') ? parseInt(step[1]) : -1
  const curQ     = qIndex >= 0 ? questions[qIndex] : null

  function handleMood(m) {
    setMood(m)
    setStep(m === 'bem' || m === 'feliz' ? 'happy' : 'q0')
  }

  function handleAnswer(ans) {
    setAnswers((prev) => [...prev, ans])
    setStep(qIndex < 2 ? `q${qIndex + 1}` : 'tips')
  }

  return (
    <div className="fixed inset-0 z-50 bg-dark-bg flex flex-col animate-fade-in" style={{ maxWidth: 430, margin: '0 auto' }}>
      {/* Topo */}
      <div className="flex items-center justify-end px-5 pt-10 pb-2 shrink-0">
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-text-secondary"
        >
          <X size={17} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-10 scrollable">

        {/* ── SELEÇÃO DE HUMOR ── */}
        {step === 'mood' && (
          <div className="flex flex-col items-center pt-2">
            <span className="text-5xl mb-4">👋</span>
            <h1 className="text-white font-black text-2xl text-center mb-1">Como se sente hoje?</h1>
            <p className="text-text-secondary text-sm text-center mb-8">
              Sua resposta personaliza sua experiência
            </p>
            <div className="grid grid-cols-2 gap-3 w-full">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleMood(m.id)}
                  className={`border-2 ${m.border} ${m.bg} rounded-2xl p-5 flex flex-col items-center gap-2 transition-all active:scale-[0.97]`}
                >
                  <span className="text-4xl">{m.emoji}</span>
                  <span className={`font-bold text-base ${m.text}`}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── RESULTADO FELIZ/BEM ── */}
        {step === 'happy' && (
          <div className="flex flex-col items-center pt-2">
            <span className="text-6xl mb-4">{mood === 'feliz' ? '😄' : '😊'}</span>
            <h2 className="text-white font-black text-xl text-center mb-2">
              {mood === 'feliz' ? 'Que ótimo! Aproveite cada momento!' : 'Que bom saber disso!'}
            </h2>
            <p className="text-text-secondary text-sm text-center mb-6 leading-relaxed">
              {happyContent.phrase}
            </p>
            <div className="w-full bg-dark-card border border-gold-fit/30 rounded-2xl p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-gold-fit" />
                <span className="text-gold-fit font-bold text-sm">Versículo do dia</span>
              </div>
              <p className="text-white text-sm leading-relaxed italic mb-3">
                "{happyContent.verse.text}"
              </p>
              <p className="text-text-secondary text-xs text-right">— {happyContent.verse.ref}</p>
            </div>
            <button onClick={onClose} className="w-full py-4 rounded-2xl bg-green-primary text-white font-bold text-base active:scale-[0.98]">
              Começar o dia! 💪
            </button>
          </div>
        )}

        {/* ── PERGUNTAS (cansado / triste) ── */}
        {step.startsWith('q') && curQ && (
          <div className="pt-2">
            {/* Barra de progresso */}
            <div className="flex gap-2 mb-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i <= qIndex ? 'bg-green-primary' : 'bg-dark-border'}`} />
              ))}
            </div>
            <p className="text-text-secondary text-xs mb-1">
              {mood === 'cansado' ? '😴' : '😞'} Pergunta {qIndex + 1} de 3
            </p>
            <h2 className="text-white font-black text-xl mb-6 leading-snug">{curQ.q}</h2>
            <div className="flex flex-col gap-3">
              {curQ.opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="w-full text-left px-4 py-4 bg-dark-card border border-dark-border hover:border-green-primary/50 rounded-xl text-white text-sm font-medium transition-all active:scale-[0.98]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── DICAS ── */}
        {step === 'tips' && (
          <div className="pt-2">
            <div className="flex items-center gap-2 mb-1">
              <Lightbulb size={18} className="text-gold-fit" />
              <p className="text-gold-fit font-bold text-xs uppercase tracking-wide">
                {mood === 'cansado' ? 'Dicas nutricionais' : 'Dicas motivacionais'}
              </p>
            </div>
            <h2 className="text-white font-black text-xl mb-5 leading-snug">
              {mood === 'cansado' ? 'Vamos recuperar sua energia! ⚡' : 'Você vai superar isso! 🌱'}
            </h2>

            <div className="flex flex-col gap-3 mb-6">
              {tips.map((tip) => (
                <div key={tip.title} className="bg-dark-card border border-dark-border rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">{tip.icon}</span>
                    <p className="text-white font-bold text-sm">{tip.title}</p>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>

            {mood === 'triste' ? (
              <div className="bg-dark-card border border-purple-fit/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={16} className="text-purple-fit" />
                  <p className="text-purple-fit font-bold text-sm">Deseja um versículo bíblico?</p>
                </div>
                <p className="text-text-secondary text-sm mb-4">
                  Temos uma palavra de ânimo especial para você.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setStep('verse')}
                    className="py-3 rounded-xl bg-purple-fit/20 border border-purple-fit/40 text-purple-fit font-bold text-sm active:scale-[0.97]"
                  >
                    Sim, quero 🙏
                  </button>
                  <button
                    onClick={onClose}
                    className="py-3 rounded-xl bg-dark-border text-text-secondary font-semibold text-sm active:scale-[0.97]"
                  >
                    Não, obrigado
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={onClose} className="w-full py-4 rounded-2xl bg-green-primary text-white font-bold text-base active:scale-[0.98]">
                Entendido, vou melhorar! 💪
              </button>
            )}
          </div>
        )}

        {/* ── VERSÍCULO DE ÂNIMO ── */}
        {step === 'verse' && (
          <div className="flex flex-col items-center pt-2">
            <span className="text-5xl mb-4">🙏</span>
            <h2 className="text-white font-black text-xl text-center mb-6">Uma palavra para você</h2>
            <div className="w-full bg-dark-card border border-purple-fit/30 rounded-2xl p-6 mb-5">
              <BookOpen size={24} className="text-purple-fit mb-4" />
              <p className="text-white text-base leading-relaxed italic mb-4">
                "{encVerse.text}"
              </p>
              <p className="text-purple-fit font-bold text-sm text-right">— {encVerse.ref}</p>
            </div>
            <p className="text-text-secondary text-sm text-center mb-6 leading-relaxed">
              Deus está contigo em cada passo. Você é mais forte do que pensa! ❤️
            </p>
            <button onClick={onClose} className="w-full py-4 rounded-2xl bg-green-primary text-white font-bold text-base active:scale-[0.98]">
              Seguir em frente! 💪
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
