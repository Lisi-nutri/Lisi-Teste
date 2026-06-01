import { useState } from 'react'
import { RotateCcw, ShoppingCart, X, Check, ChefHat } from 'lucide-react'
import AppShell from '../components/AppShell'

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

// Each meal has `options: [opt1, opt2]` — user cycles with the ↻ button
const mealsData = {
  Seg: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 420, prot: 28, carbs: 45, fat: 12, ingredients: [
          { item: 'Ovo inteiro', qty: '3 unid. (150g)' },
          { item: 'Aveia em flocos', qty: '40g' },
          { item: 'Banana', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ], recipe: { name: 'Panqueca de Banana Fit', steps: [
          'Amasse 1 banana madura com um garfo até virar um purê.',
          'Bata os 3 ovos e misture com a banana amassada e a aveia.',
          'Tempere com uma pitada de canela e sal (opcional).',
          'Aqueça a frigideira antiaderente com o azeite em fogo médio.',
          'Despeje a massa em pequenas porções e frite por 2-3 min cada lado.',
          'Sirva com mel ou geleia sem açúcar.',
        ]}},
        { kcal: 390, prot: 32, carbs: 38, fat: 10, ingredients: [
          { item: 'Goma de tapioca', qty: '2 unid. (60g)' },
          { item: 'Frango desfiado', qty: '100g' },
          { item: 'Queijo cottage', qty: '80g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ], recipe: { name: 'Tapioca Recheada com Frango', steps: [
          'Aqueça uma frigideira antiaderente em fogo médio.',
          'Espalhe a goma de tapioca em camada fina e espere firmar (2-3 min).',
          'Coloque o frango desfiado e o queijo cottage sobre metade da tapioca.',
          'Dobre ao meio e pressione levemente.',
          'Sirva com o café sem açúcar.',
        ]}},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 180, prot: 12, carbs: 14, fat: 8, ingredients: [
          { item: 'Iogurte grego natural', qty: '150g' },
          { item: 'Castanhas-do-pará', qty: '20g' },
        ]},
        { kcal: 195, prot: 22, carbs: 18, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Maçã', qty: '1 unid. (150g)' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 620, prot: 45, carbs: 58, fat: 14, ingredients: [
          { item: 'Peito de frango grelhado', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Feijão cozido', qty: '60g' },
          { item: 'Salada (alface + tomate)', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 600, prot: 42, carbs: 56, fat: 14, ingredients: [
          { item: 'Patinho moído', qty: '120g' },
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Couve refogada', qty: '80g' },
          { item: 'Feijão cozido', qty: '60g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 310, prot: 30, carbs: 38, fat: 4, ingredients: [
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Whey protein', qty: '30g (1 scoop)' },
        ]},
        { kcal: 295, prot: 8, carbs: 32, fat: 14, ingredients: [
          { item: 'Banana', qty: '1 unid. (120g)' },
          { item: 'Pasta de amendoim', qty: '25g' },
          { item: 'Granola', qty: '20g' },
        ], recipe: { name: 'Bowl de Banana com Amendoim', steps: [
          'Corte a banana em rodelas.',
          'Aqueça a pasta de amendoim por 20 seg no micro-ondas até amolecer.',
          'Monte em uma tigela: coloque as rodelas de banana.',
          'Regue com a pasta de amendoim aquecida.',
          'Finalize com a granola por cima.',
          'Consuma imediatamente para manter a crocância.',
        ]}},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 490, prot: 38, carbs: 44, fat: 10, ingredients: [
          { item: 'Tilápia assada', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Brócolis cozido', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 470, prot: 40, carbs: 40, fat: 10, ingredients: [
          { item: 'Peito de frango cozido', qty: '150g' },
          { item: 'Quinoa cozida', qty: '80g' },
          { item: 'Espinafre refogado', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],

  Ter: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 380, prot: 32, carbs: 40, fat: 8, ingredients: [
          { item: 'Goma de tapioca', qty: '2 unid. (60g)' },
          { item: 'Peito de frango desfiado', qty: '100g' },
          { item: 'Queijo mussarela light', qty: '30g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ]},
        { kcal: 395, prot: 30, carbs: 42, fat: 8, ingredients: [
          { item: 'Aveia em flocos', qty: '60g' },
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Banana', qty: '100g' },
          { item: 'Mel', qty: '10g' },
        ], recipe: { name: 'Mingau Proteico', steps: [
          'Misture a aveia com 200ml de água ou leite desnatado numa panela.',
          'Cozinhe em fogo médio por 3-4 min, mexendo sempre.',
          'Desligue o fogo e espere 1 min para não desnaturar o whey.',
          'Dissolva o whey em 50ml de água fria e misture ao mingau.',
          'Amasse a banana por cima e finalize com o mel.',
        ]}},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 210, prot: 8, carbs: 28, fat: 10, ingredients: [
          { item: 'Banana', qty: '1 unid. (120g)' },
          { item: 'Pasta de amendoim', qty: '25g' },
        ]},
        { kcal: 190, prot: 16, carbs: 18, fat: 5, ingredients: [
          { item: 'Iogurte grego natural', qty: '150g' },
          { item: 'Morango', qty: '100g' },
          { item: 'Mel', qty: '5g' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 580, prot: 40, carbs: 55, fat: 15, ingredients: [
          { item: 'Patinho moído', qty: '120g' },
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Feijão cozido', qty: '60g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 590, prot: 42, carbs: 54, fat: 14, ingredients: [
          { item: 'Peito de frango grelhado', qty: '150g' },
          { item: 'Macarrão integral cozido', qty: '80g' },
          { item: 'Brócolis cozido', qty: '100g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 280, prot: 28, carbs: 25, fat: 5, ingredients: [
          { item: 'Atum em lata (água)', qty: '140g (1 lata)' },
          { item: 'Torrada integral', qty: '3 unid. (30g)' },
        ]},
        { kcal: 295, prot: 24, carbs: 32, fat: 4, ingredients: [
          { item: 'Queijo cottage', qty: '150g' },
          { item: 'Batata-doce cozida', qty: '100g' },
        ]},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 570, prot: 45, carbs: 51, fat: 10, ingredients: [
          { item: 'Filé de salmão grelhado', qty: '150g' },
          { item: 'Arroz branco cozido', qty: '80g' },
          { item: 'Brócolis cozido', qty: '120g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 545, prot: 42, carbs: 48, fat: 10, ingredients: [
          { item: 'Atum em lata (água)', qty: '140g' },
          { item: 'Quinoa cozida', qty: '80g' },
          { item: 'Salada verde variada', qty: '120g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
      ],
    },
  ],

  Qua: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 395, prot: 30, carbs: 42, fat: 8, ingredients: [
          { item: 'Aveia em flocos', qty: '60g' },
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Banana', qty: '100g' },
          { item: 'Mel', qty: '10g' },
        ], recipe: { name: 'Mingau Proteico', steps: [
          'Misture a aveia com 200ml de água ou leite desnatado numa panela.',
          'Cozinhe em fogo médio por 3-4 min, mexendo sempre.',
          'Desligue o fogo e espere 1 min para não desnaturar o whey.',
          'Dissolva o whey em 50ml de água fria e misture ao mingau.',
          'Amasse a banana por cima e finalize com o mel.',
        ]}},
        { kcal: 410, prot: 24, carbs: 40, fat: 16, ingredients: [
          { item: 'Ovo inteiro', qty: '3 unid. (150g)' },
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Abacate', qty: '50g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ], recipe: { name: 'Torrada com Ovo Mexido e Abacate', steps: [
          'Torre as fatias de pão integral até ficarem crocantes.',
          'Bata os ovos levemente com sal e pimenta.',
          'Cozinhe os ovos mexidos em frigideira antiaderente em fogo baixo.',
          'Amasse o abacate com um garfo, tempere com sal e limão.',
          'Monte a torrada: primeiro o abacate, depois os ovos por cima.',
          'Sirva com o café sem açúcar.',
        ]}},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 175, prot: 18, carbs: 18, fat: 4, ingredients: [
          { item: 'Queijo cottage', qty: '150g' },
          { item: 'Maçã', qty: '1 unid. (150g)' },
        ]},
        { kcal: 195, prot: 10, carbs: 28, fat: 5, ingredients: [
          { item: 'Iogurte natural desnatado', qty: '170g' },
          { item: 'Granola', qty: '30g' },
          { item: 'Mel', qty: '5g' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 590, prot: 42, carbs: 56, fat: 12, ingredients: [
          { item: 'Peito de frango assado', qty: '150g' },
          { item: 'Mandioca cozida', qty: '150g' },
          { item: 'Alface + rúcula + tomate', qty: '100g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
        { kcal: 600, prot: 40, carbs: 58, fat: 12, ingredients: [
          { item: 'Tilápia grelhada', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Feijão cozido', qty: '60g' },
          { item: 'Brócolis cozido', qty: '80g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 295, prot: 28, carbs: 35, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Banana', qty: '120g' },
          { item: 'Leite desnatado', qty: '200ml' },
        ], recipe: { name: 'Vitamina Proteica', steps: [
          'Coloque o leite desnatado gelado no liquidificador.',
          'Adicione a banana cortada em pedaços.',
          'Acrescente o whey protein.',
          'Bata por 1-2 minutos até ficar cremoso e homogêneo.',
          'Sirva imediatamente com gelo a gosto.',
        ]}},
        { kcal: 305, prot: 30, carbs: 32, fat: 6, ingredients: [
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Frango desfiado', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 565, prot: 35, carbs: 48, fat: 10, ingredients: [
          { item: 'Atum em lata (água)', qty: '140g (1 lata)' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Abobrinha + cenoura', qty: '150g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 540, prot: 38, carbs: 42, fat: 12, ingredients: [
          { item: 'Peito de frango cozido', qty: '150g' },
          { item: 'Batata-doce assada', qty: '150g' },
          { item: 'Cenoura cozida', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],

  Qui: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 410, prot: 24, carbs: 40, fat: 16, ingredients: [
          { item: 'Ovo inteiro', qty: '3 unid. (150g)' },
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Abacate', qty: '50g' },
        ]},
        { kcal: 400, prot: 34, carbs: 38, fat: 10, ingredients: [
          { item: 'Goma de tapioca', qty: '2 unid. (60g)' },
          { item: 'Peito de frango desfiado', qty: '100g' },
          { item: 'Iogurte grego natural', qty: '100g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ]},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 195, prot: 10, carbs: 28, fat: 5, ingredients: [
          { item: 'Iogurte natural desnatado', qty: '170g' },
          { item: 'Granola', qty: '30g' },
          { item: 'Mel', qty: '5g' },
        ]},
        { kcal: 205, prot: 8, carbs: 28, fat: 10, ingredients: [
          { item: 'Banana', qty: '1 unid. (120g)' },
          { item: 'Pasta de amendoim', qty: '25g' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 610, prot: 48, carbs: 58, fat: 12, ingredients: [
          { item: 'Patinho moído', qty: '130g' },
          { item: 'Macarrão integral cozido', qty: '100g' },
          { item: 'Molho de tomate natural', qty: '80g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 620, prot: 46, carbs: 60, fat: 12, ingredients: [
          { item: 'Peito de frango grelhado', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Feijão cozido', qty: '80g' },
          { item: 'Salada verde', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 315, prot: 32, carbs: 38, fat: 8, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Castanhas-do-pará', qty: '15g' },
          { item: 'Banana', qty: '120g' },
        ]},
        { kcal: 280, prot: 28, carbs: 25, fat: 5, ingredients: [
          { item: 'Atum em lata (água)', qty: '140g (1 lata)' },
          { item: 'Torrada integral', qty: '3 unid. (30g)' },
        ]},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 490, prot: 39, carbs: 35, fat: 12, ingredients: [
          { item: 'Peito de frango cozido', qty: '150g' },
          { item: 'Quinoa cozida', qty: '80g' },
          { item: 'Mix de folhas verdes', qty: '100g' },
          { item: 'Tomate cereja', qty: '50g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
        { kcal: 500, prot: 40, carbs: 38, fat: 12, ingredients: [
          { item: 'Filé de salmão grelhado', qty: '130g' },
          { item: 'Batata-doce assada', qty: '120g' },
          { item: 'Espinafre refogado', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],

  Sex: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 375, prot: 14, carbs: 58, fat: 6, ingredients: [
          { item: 'Aveia em flocos', qty: '80g' },
          { item: 'Leite desnatado', qty: '200ml' },
          { item: 'Morango', qty: '100g' },
          { item: 'Mel', qty: '10g' },
        ], recipe: { name: 'Overnight Oats', steps: [
          'Na véspera: misture a aveia com o leite desnatado num pote com tampa.',
          'Adicione metade do mel, misture bem.',
          'Tampe e refrigere por pelo menos 8 horas (pode deixar a noite toda).',
          'Pela manhã, a aveia já estará cremosa.',
          'Cubra com os morangos picados e o restante do mel.',
          'Dica: adicione 1 colher de chia para mais fibras.',
        ]}},
        { kcal: 385, prot: 22, carbs: 42, fat: 12, ingredients: [
          { item: 'Ovo inteiro', qty: '2 unid. (100g)' },
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Queijo cottage', qty: '80g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ]},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 170, prot: 14, carbs: 18, fat: 5, ingredients: [
          { item: 'Ovo cozido', qty: '2 unid. (100g)' },
          { item: 'Frutas da estação', qty: '150g' },
        ]},
        { kcal: 180, prot: 12, carbs: 14, fat: 8, ingredients: [
          { item: 'Iogurte grego natural', qty: '150g' },
          { item: 'Castanhas-do-pará', qty: '20g' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 640, prot: 44, carbs: 64, fat: 10, ingredients: [
          { item: 'Tilápia grelhada', qty: '150g' },
          { item: 'Arroz branco cozido', qty: '100g' },
          { item: 'Feijão cozido', qty: '80g' },
          { item: 'Salada verde', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 620, prot: 46, carbs: 58, fat: 12, ingredients: [
          { item: 'Peito de frango grelhado', qty: '150g' },
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Brócolis cozido', qty: '100g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 320, prot: 12, carbs: 36, fat: 14, ingredients: [
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Pasta de amendoim', qty: '25g' },
          { item: 'Geleia sem açúcar', qty: '20g' },
        ]},
        { kcal: 310, prot: 30, carbs: 36, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Banana', qty: '120g' },
          { item: 'Aveia em flocos', qty: '30g' },
        ], recipe: { name: 'Shake Pré-treino Energético', steps: [
          'Coloque 200ml de água gelada ou leite desnatado no liquidificador.',
          'Adicione a banana, o whey protein e a aveia.',
          'Bata por 1-2 minutos até ficar homogêneo.',
          'Acrescente gelo para ficar mais gelado.',
          'Consuma 30-40 min antes do treino para ter energia.',
        ]}},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 515, prot: 42, carbs: 30, fat: 14, ingredients: [
          { item: 'Peito de frango', qty: '150g' },
          { item: 'Quinoa cozida', qty: '80g' },
          { item: 'Espinafre refogado', qty: '100g' },
          { item: 'Alho', qty: '5g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
        { kcal: 490, prot: 38, carbs: 35, fat: 12, ingredients: [
          { item: 'Atum em lata (água)', qty: '140g' },
          { item: 'Arroz integral cozido', qty: '70g' },
          { item: 'Abobrinha grelhada', qty: '120g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],

  Sáb: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 410, prot: 35, carbs: 38, fat: 10, ingredients: [
          { item: 'Goma de tapioca', qty: '2 unid. (60g)' },
          { item: 'Peito de frango desfiado', qty: '100g' },
          { item: 'Queijo mussarela light', qty: '30g' },
        ]},
        { kcal: 400, prot: 24, carbs: 40, fat: 16, ingredients: [
          { item: 'Ovo inteiro', qty: '3 unid. (150g)' },
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Abacate', qty: '50g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ]},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 200, prot: 22, carbs: 20, fat: 4, ingredients: [
          { item: 'Morango', qty: '150g' },
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Leite desnatado', qty: '150ml' },
        ]},
        { kcal: 190, prot: 14, carbs: 22, fat: 5, ingredients: [
          { item: 'Queijo cottage', qty: '150g' },
          { item: 'Granola', qty: '30g' },
          { item: 'Mel', qty: '5g' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 590, prot: 42, carbs: 52, fat: 12, ingredients: [
          { item: 'Camarão limpo grelhado', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '80g' },
          { item: 'Alface + tomate + pepino', qty: '100g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
        { kcal: 575, prot: 44, carbs: 50, fat: 12, ingredients: [
          { item: 'Filé de salmão grelhado', qty: '140g' },
          { item: 'Quinoa cozida', qty: '80g' },
          { item: 'Brócolis cozido', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 325, prot: 28, carbs: 40, fat: 6, ingredients: [
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Peito de frango desfiado', qty: '100g' },
        ]},
        { kcal: 310, prot: 30, carbs: 36, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Banana', qty: '120g' },
          { item: 'Leite desnatado', qty: '150ml' },
        ]},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 495, prot: 26, carbs: 49, fat: 16, ingredients: [
          { item: 'Clara de ovo', qty: '6 unid. (180g)' },
          { item: 'Abobrinha grelhada', qty: '100g' },
          { item: 'Pimentão colorido', qty: '80g' },
          { item: 'Cenoura', qty: '80g' },
          { item: 'Azeite de oliva', qty: '10ml' },
        ]},
        { kcal: 480, prot: 36, carbs: 44, fat: 10, ingredients: [
          { item: 'Peito de frango cozido', qty: '130g' },
          { item: 'Arroz branco cozido', qty: '80g' },
          { item: 'Cenoura + chuchu cozidos', qty: '150g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],

  Dom: [
    {
      name: 'Café da manhã', color: 'text-gold-fit',
      options: [
        { kcal: 380, prot: 12, carbs: 56, fat: 10, ingredients: [
          { item: 'Polpa de açaí', qty: '200g' },
          { item: 'Granola', qty: '40g' },
          { item: 'Banana', qty: '100g' },
          { item: 'Morango', qty: '50g' },
        ], recipe: { name: 'Bowl de Açaí Fit', steps: [
          'Retire a polpa de açaí do freezer 5 min antes para amolecer levemente.',
          'Bata a polpa no liquidificador com o mínimo de líquido (50ml de água).',
          'A consistência deve ficar bem espessa, quase sorvetada.',
          'Coloque em uma tigela gelada.',
          'Cubra com a granola, a banana em rodelas e o morango picado.',
          'Sirva imediatamente para manter a textura.',
        ]}},
        { kcal: 390, prot: 22, carbs: 42, fat: 12, ingredients: [
          { item: 'Ovo inteiro', qty: '2 unid. (100g)' },
          { item: 'Pão integral', qty: '2 fatias (60g)' },
          { item: 'Queijo cottage', qty: '80g' },
          { item: 'Café sem açúcar', qty: '200ml' },
        ]},
      ],
    },
    {
      name: 'Lanche manhã', color: 'text-blue-fit',
      options: [
        { kcal: 170, prot: 22, carbs: 12, fat: 6, ingredients: [
          { item: 'Queijo cottage', qty: '150g' },
          { item: 'Morango', qty: '100g' },
          { item: 'Nozes', qty: '15g' },
        ]},
        { kcal: 195, prot: 22, carbs: 18, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Maçã', qty: '1 unid. (150g)' },
        ]},
      ],
    },
    {
      name: 'Almoço', color: 'text-green-primary',
      options: [
        { kcal: 680, prot: 50, carbs: 68, fat: 12, ingredients: [
          { item: 'Peito de frango', qty: '150g' },
          { item: 'Arroz branco cozido', qty: '100g' },
          { item: 'Feijão cozido', qty: '80g' },
          { item: 'Farinha de mandioca torrada', qty: '20g' },
          { item: 'Salada verde', qty: '100g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
        { kcal: 650, prot: 45, carbs: 64, fat: 14, ingredients: [
          { item: 'Patinho moído', qty: '130g' },
          { item: 'Batata-doce cozida', qty: '150g' },
          { item: 'Feijão cozido', qty: '80g' },
          { item: 'Couve refogada', qty: '80g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
    {
      name: 'Lanche tarde', color: 'text-purple-fit',
      options: [
        { kcal: 290, prot: 28, carbs: 32, fat: 4, ingredients: [
          { item: 'Whey protein', qty: '30g (1 scoop)' },
          { item: 'Aveia em flocos', qty: '40g' },
          { item: 'Cacau em pó 100%', qty: '10g' },
          { item: 'Água ou leite desnatado', qty: '200ml' },
        ], recipe: { name: 'Shake de Chocolate Fit', steps: [
          'Misture o cacau em pó com o whey protein num copo.',
          'Adicione o leite ou água gelada aos poucos, mexendo bem.',
          'Acrescente a aveia e misture novamente.',
          'Bata tudo no liquidificador por 1 min para ficar cremoso.',
          'Sirva gelado. Dica: congele parte do leite em cubinhos para turbinar!',
        ]}},
        { kcal: 295, prot: 8, carbs: 32, fat: 14, ingredients: [
          { item: 'Banana', qty: '1 unid. (120g)' },
          { item: 'Pasta de amendoim', qty: '25g' },
          { item: 'Granola', qty: '20g' },
        ], recipe: { name: 'Bowl de Banana com Amendoim', steps: [
          'Corte a banana em rodelas.',
          'Aqueça a pasta de amendoim por 20 seg no micro-ondas até amolecer.',
          'Monte em uma tigela: coloque as rodelas de banana.',
          'Regue com a pasta de amendoim aquecida.',
          'Finalize com a granola por cima.',
          'Consuma imediatamente para manter a crocância.',
        ]}},
      ],
    },
    {
      name: 'Jantar', color: 'text-pink-fit',
      options: [
        { kcal: 500, prot: 41, carbs: 31, fat: 16, ingredients: [
          { item: 'Peito de frango cozido', qty: '120g' },
          { item: 'Cenoura', qty: '80g' },
          { item: 'Abobrinha', qty: '80g' },
          { item: 'Chuchu', qty: '80g' },
          { item: 'Macarrão integral', qty: '40g' },
        ]},
        { kcal: 480, prot: 38, carbs: 35, fat: 12, ingredients: [
          { item: 'Tilápia assada', qty: '150g' },
          { item: 'Arroz integral cozido', qty: '70g' },
          { item: 'Brócolis + cenoura cozidos', qty: '150g' },
          { item: 'Azeite de oliva', qty: '5ml' },
        ]},
      ],
    },
  ],
}

const shoppingList = {
  '🥩 Proteínas': [
    'Peito de frango — 2 kg', 'Patinho moído — 500g', 'Atum em lata (água) — 4 unid.',
    'Tilápia / Peixe branco — 400g', 'Filé de salmão — 300g', 'Camarão limpo — 150g',
    'Ovo inteiro — 2 dúzias', 'Clara de ovo — 1 caixa (500ml)', 'Whey protein — conforme uso',
    'Queijo cottage — 2 potes (200g)', 'Iogurte grego natural — 4 potes',
    'Iogurte natural desnatado — 1 pote', 'Queijo mussarela light — 100g',
  ],
  '🌾 Carboidratos': [
    'Arroz integral — 1 kg', 'Arroz branco — 500g', 'Batata-doce — 1,5 kg',
    'Mandioca — 500g', 'Macarrão integral — 500g', 'Aveia em flocos — 500g',
    'Pão integral — 1 pacote', 'Goma de tapioca — 500g', 'Quinoa — 250g',
    'Granola — 200g', 'Farinha de mandioca — 100g', 'Torrada integral — 1 pacote',
  ],
  '🥦 Legumes e Verduras': [
    'Brócolis — 1 cabeça (300g)', 'Espinafre — 1 maço (100g)', 'Abobrinha — 3 unid.',
    'Cenoura — 300g', 'Chuchu — 2 unid.', 'Pimentão colorido — 2 unid.',
    'Alface + rúcula — 2 pés', 'Tomate — 4 unid.', 'Tomate cereja — 1 caixinha',
    'Pepino — 2 unid.', 'Alho — 1 cabeça', 'Couve — 1 maço',
  ],
  '🍌 Frutas': [
    'Banana — 1 cacho (6 unid.)', 'Maçã — 2 unid.', 'Morango — 1 caixinha (400g)',
    'Frutas da estação — 300g', 'Abacate — 1 unid.', 'Polpa de açaí — 2 pacotes (200g)',
  ],
  '🫙 Gorduras e Outros': [
    'Pasta de amendoim s/ açúcar — 1 pote', 'Castanhas-do-pará — 100g', 'Nozes — 100g',
    'Mel — 1 frasco pequeno', 'Cacau em pó 100% — 1 embalagem', 'Geleia sem açúcar — 1 pote',
    'Azeite de oliva extra virgem — 1 frasco', 'Molho de tomate natural — 200g',
    'Leite desnatado — 1 litro', 'Sal, pimenta, ervas a gosto',
  ],
}

function RecipeModal({ recipe, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[430px] bg-dark-card rounded-t-3xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark-border shrink-0">
          <div className="flex items-center gap-2">
            <ChefHat size={18} className="text-gold-fit" />
            <h2 className="text-white font-black text-base">{recipe.name}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-dark-border flex items-center justify-center text-text-secondary">
            <X size={16} />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4 flex flex-col gap-3 scrollable">
          <p className="text-text-secondary text-xs font-semibold uppercase tracking-wide">Modo de preparo</p>
          {recipe.steps.map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="w-6 h-6 rounded-full bg-gold-fit/20 text-gold-fit text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-white text-sm leading-relaxed">{step}</p>
            </div>
          ))}
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}

function ShoppingModal({ onClose }) {
  const [checked, setChecked] = useState(new Set())
  const toggle = (item) =>
    setChecked((prev) => {
      const next = new Set(prev); next.has(item) ? next.delete(item) : next.add(item); return next
    })
  const total = Object.values(shoppingList).flat().length

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[430px] bg-dark-card rounded-t-3xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark-border shrink-0">
          <div>
            <h2 className="text-white font-black text-lg">Lista de compras</h2>
            <p className="text-text-secondary text-xs mt-0.5">{checked.size}/{total} itens marcados</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-dark-border flex items-center justify-center text-text-secondary">
            <X size={16} />
          </button>
        </div>
        <div className="px-5 pt-3 shrink-0">
          <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
            <div className="h-full bg-green-primary rounded-full transition-all duration-300" style={{ width: `${total ? (checked.size / total) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="overflow-y-auto px-5 py-4 flex flex-col gap-5 scrollable">
          {Object.entries(shoppingList).map(([category, items]) => (
            <div key={category}>
              <p className="text-white font-bold text-sm mb-2">{category}</p>
              <div className="flex flex-col gap-1.5">
                {items.map((item) => {
                  const done = checked.has(item)
                  return (
                    <button key={item} onClick={() => toggle(item)}
                      className={`flex items-center gap-3 p-2.5 rounded-xl transition-all text-left ${done ? 'bg-green-primary/10' : 'bg-dark-bg'}`}>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${done ? 'bg-green-primary border-green-primary' : 'border-dark-border'}`}>
                        {done && <Check size={10} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className={`text-sm ${done ? 'text-text-secondary line-through' : 'text-white'}`}>{item}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}

export default function Cardapio() {
  const [activeDay, setActiveDay] = useState('Seg')
  const [showShopping, setShowShopping] = useState(false)
  const [activeRecipe, setActiveRecipe] = useState(null)
  // { 'Seg-0': 1, 'Ter-2': 0, ... } — current option index per meal
  const [variants, setVariants] = useState({})

  const dayMeals = mealsData[activeDay]

  function cycleVariant(mealIdx, totalOptions) {
    const key = `${activeDay}-${mealIdx}`
    setVariants((prev) => ({ ...prev, [key]: ((prev[key] || 0) + 1) % totalOptions }))
  }

  const total = dayMeals.reduce((acc, m) => {
    const opt = m.options[variants[`${activeDay}-${dayMeals.indexOf(m)}`] || 0]
    return { kcal: acc.kcal + opt.kcal, prot: acc.prot + opt.prot, carbs: acc.carbs + opt.carbs, fat: acc.fat + opt.fat }
  }, { kcal: 0, prot: 0, carbs: 0, fat: 0 })

  return (
    <>
      <AppShell>
        <div className="px-5 py-6 animate-fade-in">
          <h1 className="text-white font-black text-2xl mb-4">Cardápio da semana</h1>

          {/* Day tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollable">
            {DAYS.map((d) => (
              <button key={d} onClick={() => setActiveDay(d)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold shrink-0 transition-all
                  ${activeDay === d ? 'bg-green-primary text-white' : 'bg-dark-card border border-dark-border text-text-secondary'}`}>
                {d}
              </button>
            ))}
          </div>

          {/* Meals */}
          <div className="flex flex-col gap-3 mb-5">
            {dayMeals.map((meal, mealIdx) => {
              const variantKey = `${activeDay}-${mealIdx}`
              const variantIdx = variants[variantKey] || 0
              const opt = meal.options[variantIdx]
              const hasMultiple = meal.options.length > 1

              return (
                <div key={meal.name} className="bg-dark-card border border-dark-border rounded-xl p-4">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <p className={`text-xs font-bold ${meal.color}`}>{meal.name}</p>
                      {hasMultiple && (
                        <span className="text-text-secondary text-[10px] bg-dark-bg px-1.5 py-0.5 rounded-full">
                          {variantIdx + 1}/{meal.options.length}
                        </span>
                      )}
                    </div>
                    {hasMultiple && (
                      <button
                        onClick={() => cycleVariant(mealIdx, meal.options.length)}
                        className="w-7 h-7 rounded-full bg-dark-bg flex items-center justify-center text-text-secondary hover:text-green-primary hover:bg-green-primary/10 transition-all active:rotate-180"
                        title="Ver outra opção"
                      >
                        <RotateCcw size={13} />
                      </button>
                    )}
                  </div>

                  {/* Ingredients */}
                  <div className="flex flex-col gap-1 mb-3">
                    {opt.ingredients.map((ing) => (
                      <div key={ing.item} className="flex items-baseline justify-between gap-2">
                        <span className="text-white text-sm">{ing.item}</span>
                        <span className="text-green-primary text-xs font-bold shrink-0">{ing.qty}</span>
                      </div>
                    ))}
                  </div>

                  {/* Recipe chip */}
                  {opt.recipe && (
                    <button
                      onClick={() => setActiveRecipe(opt.recipe)}
                      className="flex items-center gap-1.5 mb-3 px-3 py-1.5 rounded-full bg-gold-fit/10 border border-gold-fit/30 hover:bg-gold-fit/20 transition-all w-fit"
                    >
                      <ChefHat size={12} className="text-gold-fit" />
                      <span className="text-gold-fit text-xs font-semibold">Ver receita</span>
                    </button>
                  )}

                  {/* Macros */}
                  <div className="flex items-center gap-3 pt-2.5 border-t border-dark-border/60">
                    <span className="text-text-secondary text-xs">{opt.kcal} kcal</span>
                    <span className="text-green-primary text-xs font-bold">{opt.prot}g Prot</span>
                    <span className="text-purple-fit text-xs font-bold">{opt.carbs}g Carb</span>
                    <span className="text-gold-fit text-xs font-bold">{opt.fat}g Gord</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Daily total */}
          <div className="bg-dark-card border border-green-primary/30 rounded-xl p-4 mb-5">
            <p className="text-text-secondary text-xs font-semibold mb-3">Total do dia</p>
            <div className="flex items-center justify-between">
              {[
                { val: total.kcal, label: 'kcal', color: 'text-green-primary' },
                { val: `${total.prot}g`, label: 'Proteína', color: 'text-green-primary' },
                { val: `${total.carbs}g`, label: 'Carboidrato', color: 'text-purple-fit' },
                { val: `${total.fat}g`, label: 'Gordura', color: 'text-gold-fit' },
              ].map((s, i, arr) => (
                <>
                  <div key={s.label} className="text-center">
                    <p className={`${s.color} font-black text-xl`}>{s.val}</p>
                    <p className="text-text-secondary text-[10px]">{s.label}</p>
                  </div>
                  {i < arr.length - 1 && <div className="w-px h-8 bg-dark-border" />}
                </>
              ))}
            </div>
          </div>

          {/* Shopping list */}
          <button onClick={() => setShowShopping(true)}
            className="w-full py-4 rounded-2xl bg-green-primary hover:bg-green-dark font-bold text-white flex items-center justify-center gap-2 text-sm shadow-lg shadow-green-primary/20 transition-all active:scale-[0.98]">
            <ShoppingCart size={16} />
            Gerar lista de compras →
          </button>
        </div>
      </AppShell>

      {showShopping && <ShoppingModal onClose={() => setShowShopping(false)} />}
      {activeRecipe && <RecipeModal recipe={activeRecipe} onClose={() => setActiveRecipe(null)} />}
    </>
  )
}
