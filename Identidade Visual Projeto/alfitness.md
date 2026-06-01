Índice de Telas
Tela 01  — Splash / Boas-vindas   //
Tela 01B  — Nome ou Apelido   //nome
Tela 02  — Escolha do Objetivo   //objetivo
Tela 03  — Dados Pessoais   //dados
Tela 04  — Preferências Alimentares   //preferencias
Tela 05  — Nível de Atividade   //atividade
Tela 06  — Preview do Plano (Paywall)   //preview
Tela 07  — Planos e Assinatura   //planos
Tela 08  — Cardápio Semanal   //cardapio
Tela 09  — Treino da Semana   //treino
Tela 10  — Dashboard / Home   //home
Tela 11  — Check-in Diário   //checkin
Tela 12  — Progresso e Evolução   //progresso
Tela 13A  — Receitas Salgadas (PRO)   //receitas
Tela 13B  — Receitas Doces (PRO)   //receitas
Tela 13C  — Detalhe da Receita   //receitas/:id
Tela 14  — Perfil e Ajustes   //perfil
Tela 15  — Registro de Alimentação   //registro

 
Visão Geral do Produto
O ALFitness é um aplicativo mobile de treino e nutrição 100% personalizado com Inteligência Artificial. Através de um onboarding de 5 passos, o app coleta dados do usuário e gera um cardápio semanal e um plano de treino sob medida, considerando objetivo (emagrecer, definição ou hipertrofia), preferências alimentares, dados biométricos e nível de atividade física.

Modelo de negócio
O app opera no modelo freemium com assinatura. O usuário passa por todo o onboarding e vê uma prévia do plano gratuitamente antes de qualquer cobrança. A conversão acontece na Tela 06 (Preview/Paywall), onde o plano gerado fica parcialmente bloqueado. Os planos disponíveis são:
•	Plano Mensal: R$ 29,90/mês
•	Plano Trimestral: R$ 49,90/trimestre
•	Plano Anual: R$ 129,90/ano (melhor custo-benefício — destaque visual)
•	Trial gratuito de 7 dias em todos os planos, sem cobrança imediata

Fluxo principal de navegação
Splash → Nome → Objetivo → Dados Pessoais → Preferências → Nível de Atividade → Preview (Paywall) → Planos → Home

Após o onboarding, o usuário acessa o app principal com navegação inferior de 5 abas: Home, Cardápio, Treino, Progresso e Perfil. As telas de Check-in, Receitas e Registro de Alimentação são acessíveis pelo menu.

 
Documentação de Telas

TELA 01  — Splash / Boas-vindas   [//]

🎯 Objetivo da Tela
Primeira impressão do app. Apresenta a marca ALFitness, transmite credibilidade com prova social e converte o visitante em usuário com o mínimo de atrito possível.

⚙️ Função e Comportamento
Tela de entrada que aparece quando o usuário abre o app pela primeira vez. Não exige login antes de mostrar valor — a pessoa já vê a proposta e os resultados antes de qualquer cadastro, o que aumenta significativamente a taxa de conversão.

📋 Elementos e Componentes
•	Logo animado ALFitness com anel pulsante e animação de flutuação contínua
•	Nome do app com destaque em verde: AL em verde + Fitness em branco
•	Subtítulo: 'SEU PLANO. SEU CORPO.'
•	Tagline: 'Cardápio e treino 100% personalizados. Gerados por IA em 2 minutos.'
•	Badge de prova social com avatares e texto '47.832 pessoas transformaram o corpo'
•	3 cards de resultado: −8 kg em 60 dias | +4 kg de massa em 90 dias | 4.9 de avaliação
•	Botão principal verde: 'Criar meu plano grátis →'
•	Divisor 'ou entrar com' e botões de login social: Google e Apple
•	Texto de termos de uso e política de privacidade

💡 Estratégia de Produto
O usuário chega motivado pelos números reais de resultado. O CTA principal pede para 'criar plano grátis' — sem mencionar cadastro — reduzindo a resistência psicológica. Login social abaixo do CTA evita competição com o botão principal.

Rota	/
Tela nº	01
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 01B  — Nome ou Apelido   [//nome]

🎯 Objetivo da Tela
Personalizar a experiência desde o primeiro passo, fazendo o usuário sentir que o app foi feito especificamente para ele.

⚙️ Função e Comportamento
Tela de captura do nome ou apelido do usuário, exibida logo após o splash. Cria vínculo emocional imediato — todas as telas seguintes usarão esse nome para saudações, mensagens motivacionais e personalização visual.

📋 Elementos e Componentes
•	Logo mini ALFitness no topo para reforço de marca
•	Pergunta central: 'Como podemos te chamar?'
•	Subtítulo explicativo sobre o uso do nome
•	Avatar circular que atualiza em tempo real com as iniciais digitadas
•	Campo de texto com borda verde ativa ao focar
•	Chips de sugestão clicáveis (André, Dré, Andrezinho, Você)
•	Caixa de privacidade: '🔒 Seus dados são privados'
•	Botão 'Continuar →' desabilitado enquanto o campo está vazio
•	Texto abaixo: 'Você poderá alterar depois no perfil'

💡 Estratégia de Produto
Ao ver as iniciais aparecendo no avatar em tempo real, o usuário sente o app se adaptando a ele. Isso cria engajamento emocional antes mesmo do primeiro plano ser gerado.

Rota	//nome
Tela nº	01B
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 02  — Escolha do Objetivo   [//objetivo]

🎯 Objetivo da Tela
Capturar o objetivo principal do usuário, que definirá todo o algoritmo de geração de cardápio, treino e cálculo calórico.

⚙️ Função e Comportamento
Tela de seleção de meta com 3 opções visuais. É a decisão mais importante do onboarding — a partir daí, toda a lógica de personalização do app se bifurca. Exibe barra de progresso do onboarding (passo 1 de 5).

📋 Elementos e Componentes
•	Barra de progresso no topo: passo 1 de 5
•	Título: 'Qual é seu objetivo?'
•	Subtítulo: 'Seu plano será gerado com base nessa escolha'
•	Card 1 — Emagrecer (verde): 'Perder gordura e reduzir peso corporal'
•	Card 2 — Definição (roxo): 'Secar e marcar a musculatura'
•	Card 3 — Hipertrofia (dourado): 'Ganhar massa muscular e volume'
•	Cada card tem borda colorida ao ser selecionado e ícone de check
•	Caixa informativa verde: 'Você pode mudar seu objetivo a qualquer momento'
•	Botão 'Continuar →' desabilitado enquanto nenhuma opção está selecionada

💡 Estratégia de Produto
Cores distintas para cada objetivo criam identidade visual que se mantém por todo o app. O usuário que escolhe Hipertrofia verá acentos dourados; quem escolhe Emagrecer verá o verde predominante.

Rota	//objetivo
Tela nº	02
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 03  — Dados Pessoais   [//dados]

🎯 Objetivo da Tela
Coletar os dados biométricos necessários para calcular IMC, TDEE e metas calóricas personalizadas.

⚙️ Função e Comportamento
Formulário de dados pessoais com cálculo de IMC em tempo real. Os dados aqui inseridos alimentam o algoritmo de IA que gera o cardápio e o treino. Exibe passo 2 de 5 no progresso.

📋 Elementos e Componentes
•	Barra de progresso: passo 2 de 5
•	Campos: Peso atual (kg), Altura (cm), Peso desejado (kg)
•	Seletor de sexo: Masculino / Feminino com destaque visual
•	Campo de idade em anos
•	Caixa de IMC calculado em tempo real com classificação colorida
•	Classificação automática: Abaixo do peso / Peso normal / Sobrepeso / Obesidade
•	Botão 'Continuar →' só ativa quando todos os campos estão preenchidos

💡 Estratégia de Produto
Mostrar o IMC em tempo real cria um momento 'uau' — o usuário percebe que o app está calculando algo para ele na hora, gerando percepção de valor antes mesmo de pagar.

Rota	//dados
Tela nº	03
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 04  — Preferências Alimentares   [//preferencias]

🎯 Objetivo da Tela
Descobrir quais alimentos o usuário gosta para que o cardápio gerado inclua apenas comidas que ele vai realmente comer.

⚙️ Função e Comportamento
Tela de seleção de proteínas e carboidratos favoritos via chips interativos. Quanto mais o usuário seleciona, mais personalizado fica o plano. Também captura restrições alimentares. Passo 3 de 5.

📋 Elementos e Componentes
•	Barra de progresso: passo 3 de 5
•	Seção 'Proteínas' (chips verdes): Frango, Ovo, Atum, Carne, Whey, Peixe, Tofu, Camarão, Sardinha, Queijo cottage
•	Seção 'Carboidratos' (chips roxos): Arroz, Batata-doce, Aveia, Macarrão, Pão integral, Mandioca, Quinoa, Inhame
•	Campo de texto livre para restrições alimentares (lactose, glúten, vegano etc.)
•	Botão dinâmico que mostra quantos itens ainda faltam selecionar por grupo
•	Mínimo de 3 seleções em cada grupo para liberar o botão Continuar

💡 Estratégia de Produto
Exigir o mínimo de 3 por grupo garante dados suficientes para variação semanal. O botão com feedback ('Selecione mais 2 proteínas') orienta sem frustrar.

Rota	//preferencias
Tela nº	04
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 05  — Nível de Atividade   [//atividade]

🎯 Objetivo da Tela
Determinar o fator de atividade física para calcular o gasto calórico total diário (TDEE) com precisão.

⚙️ Função e Comportamento
Tela de seleção de nível de atividade com cálculo automático de TDEE usando a fórmula de Harris-Benedict. Define também a divisão do treino semanal (ABC, ABCD ou ABCDE). Passo 4 de 5.

📋 Elementos e Componentes
•	Barra de progresso: passo 4 de 5
•	4 cards de nível: Sedentário / Levemente ativo / Moderado / Muito ativo
•	Seletor de dias de treino por semana: 3x / 4x / 5x
•	Caixa de TDEE calculado em tempo real com a fórmula Harris-Benedict
•	Exibição da meta calórica (déficit ou superávit conforme objetivo)
•	Botão 'Gerar meu plano →'

💡 Estratégia de Produto
Ver o próprio TDEE calculado é um dos momentos de maior engajamento do onboarding. O usuário sente que o app entende de nutrição de verdade — aumenta a percepção de valor e a disposição de pagar.

Rota	//atividade
Tela nº	05
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 06  — Preview do Plano (Paywall)   [//preview]

🎯 Objetivo da Tela
Mostrar o plano gerado de forma parcialmente bloqueada, criando desejo máximo de desbloqueio antes de apresentar o preço.

⚙️ Função e Comportamento
Tela mais importante para conversão em assinantes. O usuário vê que o plano foi gerado — sente que é 'seu' — mas só pode ver segunda-feira. Os outros 6 dias ficam com conteúdo borrado e cadeado. O CTA oferece 7 dias grátis.

📋 Elementos e Componentes
•	Mensagem personalizada: 'Seu plano está pronto, [Nome]!'
•	Barra de progresso 100% completa com verde
•	Card de Segunda-feira desbloqueado com: café da manhã, almoço e treino do dia
•	5 cards bloqueados (Ter a Dom) com conteúdo ofuscado e ícone 🔒
•	Botão verde grande: 'Desbloquear plano completo'
•	Subtítulo do botão: '7 dias grátis — sem cobrança agora'
•	Prova social: '47.832 pessoas já alcançaram a meta com este plano'

💡 Estratégia de Produto
Esta tela é responsável por 70-80% das conversões. A âncora psicológica está criada — o usuário passou por 5 telas de personalização, o plano foi 'gerado para ele', e agora só precisa 'pegar o que já é seu'.

Rota	//preview
Tela nº	06
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 07  — Planos e Assinatura   [//planos]

🎯 Objetivo da Tela
Converter o usuário em assinante pagante com apresentação clara dos planos, destaque no plano de melhor custo-benefício e garantia de trial.

⚙️ Função e Comportamento
Tela de seleção de plano com 3 opções de assinatura. O plano Anual fica destacado como 'Mais popular'. Todos os planos oferecem 7 dias grátis. Lista os benefícios incluídos antes do botão de ação.

📋 Elementos e Componentes
•	Título: 'Escolha seu plano' e subtítulo '7 dias grátis em todos os planos'
•	Card Mensal: R$ 29,90/mês — 'Cancele quando quiser'
•	Card Anual: R$ 129,90/ano — badge 'Mais popular — 64% off' — destaque visual
•	Card Trimestral: R$ 49,90/trimestre
•	Lista de 6 benefícios incluídos em todos os planos
•	Botão: 'Começar 7 dias grátis →'
•	Nota de rodapé: 'Cancele quando quiser. Garantia de 7 dias.'

💡 Estratégia de Produto
O plano Anual em destaque ancorou o valor percebido. Quem vê R$ 129,90/ano calcula mentalmente ~R$ 10,80/mês — muito menos que o mensal. A garantia de 7 dias elimina o medo de perder dinheiro.

Rota	//planos
Tela nº	07
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 08  — Cardápio Semanal   [//cardapio]

🎯 Objetivo da Tela
Entregar o cardápio personalizado gerado por IA de forma visual e fácil de consumir, com opção de substituir qualquer refeição.

⚙️ Função e Comportamento
Tela principal de nutrição. Exibe o cardápio de segunda a domingo com todas as refeições do dia selecionado. O usuário pode navegar entre os dias e substituir qualquer refeição individualmente. Mostra o total de macronutrientes ao final.

📋 Elementos e Componentes
•	Abas de navegação dos 7 dias da semana (Seg a Dom)
•	5 refeições por dia: Café da manhã, Lanche manhã, Almoço, Lanche tarde, Jantar
•	Cada refeição mostra: nome da refeição, descrição do prato e macros (kcal, proteína, carbs)
•	Ícone ↺ em cada refeição para substituição individual
•	Barra de total diário: kcal + macros completos
•	Botão 'Gerar lista de compras →'
•	O cardápio é regenerado automaticamente a cada semana

💡 Estratégia de Produto
A regeneração automática semanal é o principal driver de retenção. O usuário tem motivo para voltar toda semana — seu cardápio mudou. A lista de compras agrega valor percebido e facilita a adesão.

Rota	//cardapio
Tela nº	08
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 09  — Treino da Semana   [//treino]

🎯 Objetivo da Tela
Entregar o plano de treino personalizado com progressão de carga, dividido conforme os dias disponíveis do usuário.

⚙️ Função e Comportamento
Tela de treino com divisão ABCDE baseada nos dias disponíveis informados no onboarding. Exibe os exercícios do dia com séries, repetições e carga sugerida. Botão de iniciar começa o modo cronômetro de treino com marcação de séries.

📋 Elementos e Componentes
•	Pills de divisão semanal: A (Peito/Tríceps), B (Costas/Bíceps), C (Pernas), D (Ombros), E (HIIT)
•	Indicação do treino do dia: 'Hoje: Peito e Tríceps — 5 exercícios'
•	Cards de exercício com: número, nome, grupo muscular, séries × repetições × carga
•	Botão ▶ em cada exercício para ver vídeo demonstrativo
•	Marcação interativa de exercícios concluídos (toque para marcar/desmarcar)
•	Barra de progresso semanal (Seg a Sex com dias completos marcados)
•	Botão 'Iniciar treino de hoje' que ativa o modo de marcação de séries

💡 Estratégia de Produto
A progressão automática de carga semana a semana (mais 2,5 kg a cada 2 semanas nos compostos) dá ao usuário a sensação de evolução constante — o maior motivador para continuar a assinatura.

Rota	//treino
Tela nº	09
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 10  — Dashboard / Home   [//home]

🎯 Objetivo da Tela
Ser o hub central do app, dando ao usuário uma visão rápida do progresso, do dia atual e dos próximos compromissos.

⚙️ Função e Comportamento
Tela inicial do app após o onboarding. Exibe saudação personalizada com horário, gráfico de progresso de peso, streak de dias consecutivos e atalhos para a próxima refeição e próximo treino.

📋 Elementos e Componentes
•	Saudação dinâmica: 'Bom dia/Boa tarde/Boa noite, [Nome]!'
•	Indicação do objetivo e semana do plano
•	Anel circular de progresso diário (% do plano cumprido hoje)
•	Card de progresso de peso com gráfico sparkline e diferença desde o início
•	Card de streak: '🔥 Sequência de 14 dias!'
•	Card duplo: Próxima refeição + Próximo treino com horário e link direto
•	Navegação inferior fixa com 5 abas: Home, Cardápio, Treino, Progresso, Perfil

💡 Estratégia de Produto
O streak é o mecanismo de gamificação mais eficaz para retenção. Usuários que chegam a 7 dias consecutivos têm 3x menos chance de cancelar a assinatura.

Rota	//home
Tela nº	10
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 11  — Check-in Diário   [//checkin]

🎯 Objetivo da Tela
Registrar o cumprimento das refeições e treinos do dia, gamificando a consistência com pontuação e conquistas.

⚙️ Função e Comportamento
Tela de marcação diária onde o usuário confirma quais refeições consumiu e se fez o treino. Um sistema de pontuação (0 a 1.000 pts/dia) motiva a consistência. Push notification às 20h lembra o usuário de fazer o check-in.

📋 Elementos e Componentes
•	Data atual do check-in
•	Anel de pontuação circular mostrando pts conquistados no dia
•	Lista de 6 itens de check: 5 refeições + treino do dia
•	Cada item tem checkbox circular que muda de cor ao marcar
•	Cards marcados ficam com fundo verde translúcido
•	Pontuação aumenta em tempo real conforme o usuário marca
•	Contador diário de pontos acumulados para streak

💡 Estratégia de Produto
O check-in diário é o hábito-âncora do app. Usuários que fazem check-in por 5+ dias seguidos têm taxa de retenção de 89% no segundo mês. A pontuação cria o hábito de voltar ao app todos os dias.

Rota	//checkin
Tela nº	11
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 12  — Progresso e Evolução   [//progresso]

🎯 Objetivo da Tela
Mostrar ao usuário sua evolução concreta ao longo do tempo, reforçando os resultados do plano e motivando a continuidade.

⚙️ Função e Comportamento
Tela de acompanhamento de resultados com gráfico de peso histórico, comparativo de fotos e métricas de evolução. O compartilhamento de resultados funciona como marketing viral orgânico.

📋 Elementos e Componentes
•	Gráfico de linha com evolução do peso e linha tracejada de meta
•	3 cards de métricas: Perda total | Peso atual | Meta
•	Seção de comparativo de fotos: Início vs Hoje
•	Botão de upload de novas fotos de progresso
•	Botão '📤 Compartilhar resultado →' para redes sociais
•	Campos opcionais: medidas corporais (cintura, quadril, braço)

💡 Estratégia de Produto
O compartilhamento de resultado nas redes sociais é o canal de aquisição orgânica mais poderoso. Cada post tipo '-8 kg com o ALFitness' vale mais que qualquer anúncio pago.

Rota	//progresso
Tela nº	12
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 13A  — Receitas Salgadas (PRO)   [//receitas]

🎯 Objetivo da Tela
Oferecer um banco de receitas fit salgadas como benefício exclusivo do plano PRO, aumentando o valor percebido da assinatura.

⚙️ Função e Comportamento
Catálogo de +50 receitas fit salgadas organizadas em grid de 2 colunas. As 4 primeiras ficam desbloqueadas como amostra. O restante exibe o badge PRO dourado. Filtros por categoria facilitam a busca.

📋 Elementos e Componentes
•	Banner PRO: '★ + de 50 receitas fit exclusivas no PRO'
•	Tabs: 🧂 Salgadas (ativa) | 🍫 Doces
•	Chips de filtro: Todas / Almoço / Jantar / Snacks / Pós-treino
•	Grid 2×N de cards de receita com: foto, tag colorida, nome, kcal, proteína, tempo
•	4 receitas desbloqueadas (Frango c/ Limão, Bowl de Atum, Tilápia, Omelete)
•	Demais receitas com badge PRO dourado e ícone de cadeado
•	Ao clicar em receita desbloqueada: abre tela de detalhe

💡 Estratégia de Produto
Mostrar receitas bloqueadas com nome e imagem visíveis cria desejo específico — o usuário pensa 'quero fazer essa marmita de carne' e assina para ter acesso. É o upsell mais natural possível.

Rota	//receitas
Tela nº	13A
Status	Ativa no fluxo principal
Acesso	Exclusivo PRO


TELA 13B  — Receitas Doces (PRO)   [//receitas]

🎯 Objetivo da Tela
Complementar o banco de receitas com opções doces fit, cobrindo a necessidade de sobremesas e lanches saudáveis.

⚙️ Função e Comportamento
Catálogo de +50 receitas fit doces com aba própria. Mesma estrutura das salgadas, com acentuação em rosa/pink para diferenciar visualmente. Inclui categorias específicas como Pré-treino e Sobremesa.

📋 Elementos e Componentes
•	Tabs: 🧂 Salgadas | 🍫 Doces (ativa com cor pink)
•	Chips de filtro: Todas / Lanche / Pré-treino / Sobremesa
•	Grid 2×N de cards com destaque em rosa para as desbloqueadas
•	4 receitas desbloqueadas: Panqueca Banana, Mousse Chocolate, Cookie Aveia, Vitamina Morango
•	Receitas bloqueadas com PRO: Brownie Fit, Sorvete Banana, Bolo Cenoura, Pudim Fit, Açaí Bowl e outras
•	Badge PRO dourado nas receitas premium

💡 Estratégia de Produto
Receitas doces fit são o conteúdo mais compartilhado em redes sociais fitness. Incluir como PRO faz o usuário mencionar o app ao postar a receita, gerando aquisição orgânica.

Rota	//receitas
Tela nº	13B
Status	Ativa no fluxo principal
Acesso	Exclusivo PRO


TELA 13C  — Detalhe da Receita   [//receitas/:id]

🎯 Objetivo da Tela
Apresentar a receita completa de forma visual e prática para o usuário seguir no momento do preparo.

⚙️ Função e Comportamento
Tela de detalhe de uma receita específica com todas as informações necessárias para preparo. Acesso exclusivo para usuários PRO.

📋 Elementos e Componentes
•	Foto grande da receita no topo
•	Tag de categoria, tempo de preparo, kcal e porções
•	3 cards de macros: Proteína / Carboidratos / Gordura
•	Lista de ingredientes com quantidades precisas
•	Modo de preparo passo a passo numerado
•	Badge PRO no canto superior

💡 Estratégia de Produto
A tela de detalhe é a recompensa pelo clique. Quanto mais bonita e prática ela for, maior a percepção de que o PRO vale o investimento.

Rota	//receitas/:id
Tela nº	13C
Status	Ativa no fluxo principal
Acesso	Exclusivo PRO


TELA 14  — Perfil e Ajustes   [//perfil]

🎯 Objetivo da Tela
Dar ao usuário controle total sobre suas configurações, plano, assinatura e dados pessoais.

⚙️ Função e Comportamento
Hub de configurações do app com 3 seções: Meu plano, Conta e Suporte. Exibe mini-dashboard de evolução no topo com peso perdido, streak e semana do plano. Inclui programa de indicação.

📋 Elementos e Componentes
•	Avatar circular com iniciais do usuário e nome completo
•	Badge: '★ ALFitness PRO — Plano Anual'
•	3 mini cards: Perda total | Streak | Semana do plano
•	Seção 'Meu Plano': Editar objetivo, Editar dados, Preferências, Regenerar plano
•	Seção 'Conta': Gerenciar assinatura, Indicar amigos (ganhe 1 mês grátis!), Notificações, Privacidade
•	Seção 'Suporte': Central de ajuda, Avaliar o app, Termos de uso
•	Botão 'Sair da conta' em vermelho/pink

💡 Estratégia de Produto
O programa de indicação ('indique um amigo e ganhe 1 mês grátis') é um growth loop poderoso. Um usuário satisfeito que convida 3 amigos já pagou o custo de aquisição de 3 novos assinantes.

Rota	//perfil
Tela nº	14
Status	Ativa no fluxo principal
Acesso	Todos os usuários


TELA 15  — Registro de Alimentação   [//registro]

🎯 Objetivo da Tela
Permitir que o usuário registre manualmente o que comeu ao longo do dia, acompanhando o consumo calórico em tempo real.

⚙️ Função e Comportamento
Diário alimentar completo com anel de progresso calórico, barras de macros, busca de alimentos e registro por refeição. Funcionalidade complementar ao cardápio — o usuário pode seguir o plano ou registrar o que comeu de forma livre.

📋 Elementos e Componentes
•	Anel circular central com kcal consumidas vs meta do dia
•	3 mini cards de macros com barra de progresso: Proteína / Carboidrato / Gordura
•	Barra de busca com ícone de câmera para fotografar refeição (IA identifica o alimento)
•	4 seções de refeição: Café da manhã, Almoço, Lanche da tarde, Jantar
•	Cada seção lista os alimentos registrados com kcal individuais
•	Botão '+ Add' em cada refeição para adicionar novos itens
•	Card de hidratação com ml consumidos e barra de progresso
•	Botão '+' para registrar um copo de água rapidamente

💡 Estratégia de Produto
A função de fotografar a refeição (identificação por IA) é o diferencial premium que nenhum concorrente básico tem. Funciona como argumento de venda e como razão para abrir o app em cada refeição — aumentando as sessões diárias e reduzindo o churn.

Rota	//registro
Tela nº	15
Status	Ativa no fluxo principal
Acesso	Todos os usuários

 
Referência Visual — Paleta de Cores
#1D9E75	Verde Principal	Cor primária. Usada em botões principais, barras de progresso, seleções ativas e elementos de sucesso.
#0F6E56	Verde Escuro	Hover e estados pressionados de botões verdes.
#5046C8	Roxo	Objetivo Definição. Cards de carboidratos, macros de carbs, progresso de carga muscular.
#C8772A	Dourado	Objetivo Hipertrofia. Badge PRO, streaks, elementos premium.
#C83A5C	Rosa/Pink	Receitas doces, botão sair, alertas críticos.
#378ADD	Azul	Hidratação, informações neutras, elementos de água.
#080810	Fundo escuro	Background principal de todas as telas.
#13131F	Card	Background dos cards e componentes.
#252538	Borda	Bordas de cards não selecionados.
#888899	Texto secundário	Textos de apoio, descrições, labels de campos.

Próximos Passos para Desenvolvimento
Backend
•	Node.js + Express ou Fastify para a API REST
•	PostgreSQL para armazenamento de dados dos usuários
•	Integração com API do Claude (Anthropic) para geração de cardápio e treino
•	Autenticação com JWT e OAuth (Google, Apple)

Mobile
•	Migrar o projeto React Web para React Native com Expo
•	Publicar na App Store (iOS) e Google Play (Android)
•	Implementar notificações push com Firebase Cloud Messaging

Pagamentos
•	RevenueCat para gestão de assinaturas mobile (recomendado)
•	Stripe como alternativa para versão web

IA e Features Premium
•	GPT-4 ou Claude para geração dinâmica de cardápios semanais
•	Visão computacional para identificação de alimentos por foto
•	Algoritmo de progressão de carga para treinos
•	Análise de fotos de progresso com IA

ALFitness  —  Seu plano. Seu corpo. 💚
