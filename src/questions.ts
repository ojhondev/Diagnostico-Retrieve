import { Question } from './types';

export const PILARS = [
  { id: 1, name: "Clareza da Oferta", maxScore: 20 },
  { id: 2, name: "Página de Produto", maxScore: 30 },
  { id: 3, name: "Experiência de Compra", maxScore: 25 },
  { id: 4, name: "Confiança", maxScore: 15 },
  { id: 5, name: "Potencial Comercial", maxScore: 10 }
];

export interface RichQuestion extends Question {
  shortTitle: string;
  problem: string;
  solution: string;
}

export const QUESTIONS: RichQuestion[] = [
  // PILAR 1 — Clareza da Oferta (20 pts)
  {
    id: 'p1_q1',
    pilarId: 1,
    pilarName: 'Clareza da Oferta',
    text: 'Proposta de valor clara na primeira dobra',
    shortTitle: 'Proposta de valor na primeira dobra',
    questionText: 'Ao entrar na sua loja, fica claro em segundos o que você vende e por que comprar de você?',
    weight: 8,
    type: 'scale',
    options: [
      { label: 'Totalmente confuso / Não tem proposta de valor clara', value: 0 },
      { label: 'Muito genérico, focado apenas em "compre roupas"', value: 0.25 },
      { label: 'Regular, mas exige esforço para compreender', value: 0.5 },
      { label: 'Bom, destaca alguns diferenciais da marca', value: 0.75 },
      { label: 'Excelente! Clareza imediata sobre nicho e diferenciais', value: 1 }
    ],
    problem: 'Sua marca não explica rapidamente o seu diferencial ou nicho na primeira dobra do site.',
    solution: 'Crie uma frase de impacto clara no banner principal (H1) que defina seu nicho e posicionamento (ex: "Moda básica premium feita com algodão sustentável"). Garanta que um novo visitante entenda o que você vende em menos de 5 segundos.'
  },
  {
    id: 'p1_q2',
    pilarId: 1,
    pilarName: 'Clareza da Oferta',
    text: 'Banner principal comunica benefício real',
    shortTitle: 'Banners focados em benefícios',
    questionText: 'Seu banner principal comunica um benefício real do produto ou da marca?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Comunica benefícios e diferenciais claros)', value: 1 },
      { label: 'Parcialmente (Apenas mostra fotos de modelos sem texto explicativo)', value: 0.5 },
      { label: 'Não (Apenas diz "Nova Coleção" ou está sem banner principal)', value: 0 }
    ],
    problem: 'Seus banners principais são decorativos e não vendem os benefícios ou apelos da marca.',
    solution: 'Substitua chamadas vagas como "Nova Coleção" por benefícios palpáveis combinados com CTA (ex: "Peças versáteis que combinam com tudo — Garanta 10% OFF na primeira compra").'
  },
  {
    id: 'p1_q3',
    pilarId: 1,
    pilarName: 'Clareza da Oferta',
    text: 'Promoções e ofertas fáceis de entender',
    shortTitle: 'Clareza de promoções e cupons',
    questionText: 'As promoções, cupons de boas-vindas e ofertas ativas são fáceis de entender de primeira?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Cupons e regras são claros e visíveis)', value: 1 },
      { label: 'Parcialmente (Tem cupons mas estão escondidos ou com regras confusas)', value: 0.5 },
      { label: 'Não (Sem ofertas claras ou as regras são complexas e desestimulam)', value: 0 }
    ],
    problem: 'Gaps de entendimento em cupons e promoções causam abandono antes de colocar itens na sacola.',
    solution: 'Crie uma barra de aviso fixa no topo do site (Top Bar) divulgando as regras de frete grátis e o cupom de primeira compra de forma extremamente simples (ex: "Use CUPOM10 e ganhe 10% OFF").'
  },
  {
    id: 'p1_q4',
    pilarId: 1,
    pilarName: 'Clareza da Oferta',
    text: 'Diferenciais da marca aparecem rapidamente',
    shortTitle: 'Visualização de diferenciais competitivos',
    questionText: 'Os diferenciais da marca (ex: frete grátis, parcelamento sem juros, primeira troca grátis) aparecem rapidamente?',
    weight: 3,
    type: 'choice',
    options: [
      { label: 'Sim (Ícones de diferenciais visíveis no topo ou abaixo do banner)', value: 1 },
      { label: 'Parcialmente (Aparecem somente no rodapé ou de forma discreta)', value: 0.5 },
      { label: 'Não (Não há destaque para políticas de troca, frete ou parcelamento)', value: 0 }
    ],
    problem: 'Os principais fatores de decisão de compra (troca grátis, parcelamento) estão escondidos.',
    solution: 'Adicione uma régua de benefícios dinâmica logo abaixo do banner principal utilizando ícones modernos (ex: Frete Grátis, 1ª Troca Grátis, Até 6x Sem Juros).'
  },

  // PILAR 2 — Página de Produto (30 pts)
  {
    id: 'p2_q1',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'Fotos mostram bem o produto',
    shortTitle: 'Qualidade das fotos e ângulos',
    questionText: 'As fotos mostram bem os detalhes, caimento das roupas, costuras e texturas em diferentes ângulos?',
    weight: 6,
    type: 'scale',
    options: [
      { label: 'Muito ruins (Poucas fotos, sem zoom, iluminação ruim)', value: 0 },
      { label: 'Básicas (Apenas fotos de estúdio padrão, sem foco em detalhes)', value: 0.25 },
      { label: 'Aceitáveis (Mostra o produto inteiro mas faltam fotos de detalhes/costura)', value: 0.5 },
      { label: 'Boas (Vários ângulos e boa iluminação, zoom funcional)', value: 0.75 },
      { label: 'Excelentes! Fotos ricas de detalhes, texturas, vídeo do produto e provador virtual', value: 1 }
    ],
    problem: 'Falta de detalhes visuais nas peças de roupa gera insegurança sobre o caimento real e tecido.',
    solution: 'Garanta pelo menos 4 fotos por produto: 1) Corpo inteiro frente, 2) Costas, 3) Detalhe do tecido/costura de perto, 4) Foto contextualizada/estilo de rua. Se possível, inclua um vídeo curto da modelo caminhando com a peça.'
  },
  {
    id: 'p2_q2',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'Descrição vende benefícios',
    shortTitle: 'Descrições focadas em benefícios e tabela de medidas',
    questionText: 'As descrições vão além da ficha técnica fria, trazendo benefícios das fibras, sugestões de looks e tabela de medidas clara?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Descrição persuasiva, tabela de medidas e dicas de caimento)', value: 1 },
      { label: 'Parcialmente (Apenas ficha técnica simples com composição do tecido)', value: 0.5 },
      { label: 'Não (Sem descrição ou textos copiados do fornecedor sem formatação)', value: 0 }
    ],
    problem: 'Suas descrições de produto não geram desejo e faltam informações cruciais de tamanhos.',
    solution: 'Reescreva as descrições em tópicos amigáveis: explique o toque do tecido, ocasiões de uso e como combinar a peça. Torne a tabela de medidas fácil de achar e inclua a informação de qual tamanho a modelo da foto está vestindo.'
  },
  {
    id: 'p2_q3',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'CTA ("Comprar") tem destaque',
    shortTitle: 'Destaque e fixação do botão comprar',
    questionText: 'O botão de "Comprar" (CTA) tem grande destaque visual na página de produto em todas as resoluções?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Grande destaque, cor contrastante e visível logo no topo)', value: 1 },
      { label: 'Não (Botão pequeno, cor apagada ou some na rolagem do mobile)', value: 0 }
    ],
    problem: 'O botão de compra (CTA) se mistura com outros elementos, reduzindo cliques de adição à sacola.',
    solution: 'Use uma cor de forte contraste para o botão "Adicionar à Sacola" (como vermelho ou laranja vibrante) e implemente o "botão comprar fixo" no mobile, que permanece grudado no rodapé da tela durante a rolagem.'
  },
  {
    id: 'p2_q4',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'Avaliações e prova social',
    shortTitle: 'Prova social e avaliações de clientes',
    questionText: 'A página de produto possui avaliações visíveis com depoimentos e fotos enviadas por clientes reais?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Muitas avaliações reais com estrelas, texto e fotos)', value: 1 },
      { label: 'Parcialmente (Tem poucas avaliações, apenas nota sem fotos ou comentários detalhados)', value: 0.5 },
      { label: 'Não (Zero avaliações de clientes na página de produto)', value: 0 }
    ],
    problem: 'Falta de prova social gera desconfiança sobre a qualidade física e reputação da peça.',
    solution: 'Instale um aplicativo de avaliações (ex: Yourviews, Loox, Lily) e crie uma campanha automatizada de e-mail/WhatsApp pós-venda oferecendo um pequeno cupom para clientes que enviarem foto vestindo a peça avaliada.'
  },
  {
    id: 'p2_q5',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'Entrega e troca claras',
    shortTitle: 'Cálculo de frete e informações de troca na página',
    questionText: 'As condições de frete, prazos de entrega e a política de trocas e devoluções são explicadas de forma simples diretamente na página do produto?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Simulador de frete rápido e políticas de troca bem visíveis)', value: 1 },
      { label: 'Parcialmente (Tem simulador mas as informações de troca estão escondidas)', value: 0.5 },
      { label: 'Não (Sem simulador na página de produto ou sem explicar a política de trocas)', value: 0 }
    ],
    problem: 'Incerteza sobre prazos de frete e políticas de devolução gera receio no lojista de moda.',
    solution: 'Insira um simulador de frete bem visível logo abaixo do botão comprar e adicione uma micro-seção explicativa ao lado: "Troca grátis em até 7 dias após o recebimento de forma simples e rápida".'
  },
  {
    id: 'p2_q6',
    pilarId: 2,
    pilarName: 'Página de Produto',
    text: 'Produtos relacionados',
    shortTitle: 'Vitrine de recomendação e cross-sell',
    questionText: 'O site exibe sugestões de produtos relacionados ("Compre Junto" ou "Quem viu este produto também se interessou por")?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Vitrine inteligente que estimula compras combinadas)', value: 1 },
      { label: 'Não (Não há produtos recomendados ou as sugestões são de outras coleções aleatórias)', value: 0 }
    ],
    problem: 'Ausência de recomendações de produtos limita a navegação contínua e reduz o ticket médio.',
    solution: 'Adicione uma vitrine de "Compre Junto" configurando looks completos (ex: se o produto é uma calça, recomende o cropped e o cinto da foto do lookbook) para estimular a compra por impulso de peças combinadas.'
  },

  // PILAR 3 — Experiência de Compra (25 pts)
  {
    id: 'p3_q1',
    pilarId: 3,
    pilarName: 'Experiência de Compra',
    text: 'Menu intuitivo',
    shortTitle: 'Organização do menu e navegação',
    questionText: 'O menu de categorias é intuitivo, bem estruturado por tipo de peça, tamanho ou coleções, e fácil de navegar no celular?',
    weight: 5,
    type: 'scale',
    options: [
      { label: 'Muito confuso (Dificuldade extrema para achar as categorias básicas)', value: 0 },
      { label: 'Fraco (Muitas subcategorias perdidas ou nomes técnicos que ninguém busca)', value: 0.25 },
      { label: 'Regular (Menu padrão, mas visualmente poluído ou com rolagem cansativa)', value: 0.5 },
      { label: 'Bom (Estrutura clara e organizada de fácil acesso)', value: 0.75 },
      { label: 'Excelente! Menu limpo, com ícones de destaque e coleções sazonais fáceis no celular', value: 1 }
    ],
    problem: 'Menu mal categorizado ou cansativo faz o cliente abandonar a busca por novas peças.',
    solution: 'Redesenhe seu menu focando nas principais buscas das clientes (ex: "Blusas", "Vestidos", "Calças", "Best Sellers"). No celular, utilize o "Menu em Abas" ou ícones circulares no topo para as categorias mais quentes.'
  },
  {
    id: 'p3_q2',
    pilarId: 3,
    pilarName: 'Experiência de Compra',
    text: 'Busca e filtros úteis',
    shortTitle: 'Filtros avançados e busca interna',
    questionText: 'A busca interna do site funciona perfeitamente (corrige erros de digitação) e os filtros por tamanho, cor e categoria são rápidos?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Busca inteligente com auto-sugestão e filtros rápidos por tamanho/cor)', value: 1 },
      { label: 'Parcialmente (Tem busca e filtros, mas são lentos ou não trazem resultados exatos)', value: 0.5 },
      { label: 'Não (A busca erra termos simples e faltam filtros fundamentais como tamanho das peças)', value: 0 }
    ],
    problem: 'Falta de filtros por tamanho e cor gera frustração ao clicar em peças indisponíveis.',
    solution: 'O e-commerce de moda necessita de filtros instantâneos. Garanta que o filtro de "Tamanho" (P, M, G...) e "Cor" fiquem visíveis no topo da página de categoria e oculte automaticamente produtos esgotados.'
  },
  {
    id: 'p3_q3',
    pilarId: 3,
    pilarName: 'Experiência de Compra',
    text: 'Carrinho simples',
    shortTitle: 'Sacola lateral com fechamento rápido',
    questionText: 'O carrinho (sacola de compras) abre de forma rápida na lateral (gaveta) sem redirecionar o cliente, facilitando continuar comprando?',
    weight: 5,
    type: 'choice',
    options: [
      { label: 'Sim (Mini-carrinho lateral ágil, com valor de frete grátis restante visível)', value: 1 },
      { label: 'Parcialmente (Redireciona para outra página ou é lento para carregar)', value: 0.5 },
      { label: 'Não (Layout confuso, não atualiza valores em tempo real ou some com cupons)', value: 0 }
    ],
    problem: 'Redirecionar o cliente para a página de carrinho a cada item interrompe o desejo de adicionar mais peças.',
    solution: 'Substitua a página tradicional de carrinho por um "Mini-Carrinho Lateral" (gaveta). Adicione um termômetro visual de progresso para ganhar frete grátis (ex: "Faltam R$ 49 para Frete Grátis").'
  },
  {
    id: 'p3_q4',
    pilarId: 3,
    pilarName: 'Experiência de Compra',
    text: 'Checkout seguro e fácil',
    shortTitle: 'Checkout transparente e otimizado',
    questionText: 'O checkout (etapa de pagamento) é transparente, limpo, sem distrações e com login fácil (social ou apenas e-mail)?',
    weight: 7,
    type: 'scale',
    options: [
      { label: 'Péssimo (Checkout fora do domínio da loja, exige senha complexa e cadastro longo)', value: 0 },
      { label: 'Ruim (Muitas etapas, solicita dados inúteis e demora para carregar)', value: 0.25 },
      { label: 'Razoável (Checkout em 3 etapas mas limpo)', value: 0.5 },
      { label: 'Bom (Checkout de uma única página - One Page Checkout - sem distrações)', value: 0.75 },
      { label: 'Excelente! Checkout ultrarrápido, autopreenchimento de endereço e login por código por e-mail/WhatsApp', value: 1 }
    ],
    problem: 'O checkout burocrático e com distrações é o principal ralo de faturamento perdido das lojas de moda.',
    solution: 'Adote uma ferramenta de Checkout Transparente nativo e otimizado para mobile. Reduza campos obrigatórios, implemente preenchimento automático do endereço via CEP e ofereça o login sem senha por código enviado via SMS/e-mail.'
  },
  {
    id: 'p3_q5',
    pilarId: 3,
    pilarName: 'Experiência de Compra',
    text: 'Mobile',
    shortTitle: 'Velocidade e responsividade no mobile',
    questionText: 'A experiência de compra no celular é ágil, fluida e os botões são fáceis de clicar com o dedão?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Foco total no celular, carregamento rápido e navegação fluida)', value: 1 },
      { label: 'Parcialmente (Funciona mas é lento ou tem popups gigantes que travam a tela)', value: 0.5 },
      { label: 'Não (Layout quebrado, letras minúsculas ou cliques errados frequentes)', value: 0 }
    ],
    problem: 'O site foi desenhado para desktop e perde performance drástica no celular, onde ocorrem 85%+ das compras.',
    solution: 'Otimize todas as imagens para formatos modernos (WebP) e remova popups de captação invasivos no celular. Use fontes legíveis (mínimo 14px) e botões de toque com tamanho mínimo de 44px de altura.'
  },

  // PILAR 4 — Confiança (15 pts)
  {
    id: 'p4_q1',
    pilarId: 4,
    pilarName: 'Confiança',
    text: 'Credibilidade visual',
    shortTitle: 'Identidade visual e profissionalismo',
    questionText: 'O design geral da loja transmite credibilidade, profissionalismo e sofisticação visual de uma marca real?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Visual moderno, paleta de cores equilibrada e fontes elegantes)', value: 1 },
      { label: 'Parcialmente (Layout genérico feito a partir de templates grátis sem ajustes)', value: 0.5 },
      { label: 'Não (Poluição visual, cores berrantes e banners com baixa resolução/pixelados)', value: 0 }
    ],
    problem: 'Uma estética visual amadora ou confusa anula todo o esforço de atração de tráfego pago.',
    solution: 'Defina uma paleta de cores limpa (máximo 3 cores) e fontes harmônicas. Substitua banners com textos mal formatados por fotos limpas e elegantes. Menos é mais na estética de e-commerce de moda.'
  },
  {
    id: 'p4_q2',
    pilarId: 4,
    pilarName: 'Confiança',
    text: 'Contato e institucional',
    shortTitle: 'Políticas visíveis e transparência de CNPJ',
    questionText: 'As informações de CNPJ, razão social, endereço físico, telefone e link rápido para falar no WhatsApp de atendimento estão fáceis de achar no rodapé?',
    weight: 3,
    type: 'choice',
    options: [
      { label: 'Sim (Informações completas, claras e link de suporte visível)', value: 1 },
      { label: 'Não (Sem CNPJ à vista, contato difícil de achar ou links quebrados)', value: 0 }
    ],
    problem: 'A falta de dados legais e suporte explícito gera desconfiança sobre possíveis golpes em novos visitantes.',
    solution: 'Insira no rodapé (Footer) de todas as páginas de forma clara: CNPJ, Razão Social, Endereço Físico e um link direto para o WhatsApp do suporte da loja.'
  },
  {
    id: 'p4_q3',
    pilarId: 4,
    pilarName: 'Confiança',
    text: 'Selos e garantias',
    shortTitle: 'Selos de segurança e compra protegida',
    questionText: 'A loja exibe selos de segurança ativos e de proteção de dados no rodapé e no carrinho?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Selos de compra garantida, SSL e gateways de pagamento reconhecidos)', value: 1 },
      { label: 'Não (Nenhum selo de segurança ou imagens estáticas falsas que não clicam)', value: 0 }
    ],
    problem: 'Falta de reforço de segurança no rodapé gera desconfiança no momento de digitar o cartão de crédito.',
    solution: 'Adicione no rodapé os selos oficiais dos seus intermediadores de pagamento (ex: Mercado Pago, Appmax, Vindi) e o ícone de certificado de segurança ativo (SSL).'
  },
  {
    id: 'p4_q4',
    pilarId: 4,
    pilarName: 'Confiança',
    text: 'Autoridade da marca',
    shortTitle: 'Autoridade e conexão social',
    questionText: 'Sua marca demonstra autoridade real (ex: redes sociais integradas com feed ativo, fotos com influenciadores ou depoimentos visíveis)?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Feed do Instagram integrado com milhares de seguidores reais e provadores ativos)', value: 1 },
      { label: 'Parcialmente (Redes sociais paradas, sem feed visível na loja ou poucos posts)', value: 0.5 },
      { label: 'Não (Sem link para redes sociais ou perfis sem publicações recentes)', value: 0 }
    ],
    problem: 'Redes sociais inativas dão a impressão de que a loja está abandonada ou não envia os pedidos.',
    solution: 'Inclua um feed dinâmico ou fotos de looks postados no Instagram no rodapé da página inicial. Mantenha os stories ativos diariamente mostrando os bastidores do envio das caixas e os depoimentos de quem recebeu.'
  },

  // PILAR 5 — Potencial Comercial (10 pts)
  {
    id: 'p5_q1',
    pilarId: 5,
    pilarName: 'Potencial Comercial',
    text: 'Aumento de ticket (upsell/cross-sell)',
    shortTitle: 'Estratégias de aumento de ticket médio',
    questionText: 'A loja utiliza ativamente táticas como descontos progressivos (ex: Leve 3 e ganhe frete), ofertas na sacola (cross-sell) ou kits de roupas prontos?',
    weight: 4,
    type: 'choice',
    options: [
      { label: 'Sim (Kits de produtos, descontos em quantidade ou ofertas inteligentes na sacola)', value: 1 },
      { label: 'Parcialmente (Apenas sugestão básica no fim do site sem incentivo financeiro)', value: 0.5 },
      { label: 'Não (Nenhuma estratégia de cross-sell ou upsell ativa)', value: 0 }
    ],
    problem: 'Falta de ofertas combinadas faz o e-commerce deixar dinheiro na mesa, vendendo apenas 1 item por pedido.',
    solution: 'Crie "Kits Prontos" de peças básicas com desconto de quantidade (ex: "Leve 3 Camisetas Básicas por R$ 149") ou adicione um carrossel de compre junto diretamente na sacola com acessórios (ex: meias, cintos, brincos).'
  },
  {
    id: 'p5_q2',
    pilarId: 5,
    pilarName: 'Potencial Comercial',
    text: 'Recuperação de vendas',
    shortTitle: 'Recuperação ativa de carrinhos abandonados',
    questionText: 'Existe um fluxo automatizado e também humano via WhatsApp para recuperar sacolas abandonadas, boletos e PIX gerados?',
    weight: 3,
    type: 'choice',
    options: [
      { label: 'Sim (Fluxo robusto automatizado por e-mail e recuperação humana ágil via WhatsApp)', value: 1 },
      { label: 'Parcialmente (Apenas e-mail padrão do próprio sistema da plataforma de e-commerce)', value: 0.5 },
      { label: 'Não (Zero recuperação de vendas, dependendo apenas que o cliente volte sozinho)', value: 0 }
    ],
    problem: 'Deixar de contatar clientes que abandonaram o carrinho é ignorar o lead que já estava quase comprando.',
    solution: 'Configure um sistema integrado (ex: Cartpanda, Reshop, Hubfy) que envie uma mensagem automática de WhatsApp em até 15 minutos para quem abandonou a sacola, preferencialmente finalizando com uma abordagem humana de suporte para tirar dúvidas de tamanho.'
  },
  {
    id: 'p5_q3',
    pilarId: 5,
    pilarName: 'Potencial Comercial',
    text: 'Urgência (escassez, contagem regressiva, etc.)',
    shortTitle: 'Gatilhos éticos de escassez e urgência',
    questionText: 'A loja utiliza gatilhos éticos de escassez e urgência para acelerar a decisão (como "últimas 2 peças" ou cronômetro visível de ofertas limitadas)?',
    weight: 3,
    type: 'choice',
    options: [
      { label: 'Sim (Exibe estoque baixo de forma dinâmica ou contadores para cupons relâmpago)', value: 1 },
      { label: 'Não (Nenhum senso de urgência, deixando a compra para depois - o que se traduz em nunca)', value: 0 }
    ],
    problem: 'Sem incentivo de tempo ou estoque, as pessoas adiam a compra e acabam esquecendo do produto.',
    solution: 'Adicione um sinalizador dinâmico de estoque baixo na página de produto quando restarem poucas unidades (ex: "Corra! Restam apenas 3 peças deste tamanho em estoque") para incentivar a compra imediata.'
  }
];
