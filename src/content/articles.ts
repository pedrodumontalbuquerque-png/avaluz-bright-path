// Conteúdo editorial do blog /recursos. Cada artigo mira uma palavra-chave principal.
// Links internos usam a sintaxe [texto](/caminho); negrito usa **texto**.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  /** H1 da página */
  title: string;
  /** <title> (até ~60 caracteres) */
  seoTitle: string;
  /** meta description (até ~155 caracteres) */
  description: string;
  keyword: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  icon: "home" | "chart" | "file" | "book" | "key" | "scale" | "users" | "ruler";
  related: string[];
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "o-que-e-cma",
    title: "O que é CMA (Análise Comparativa de Mercado) e como usar na venda de imóveis",
    seoTitle: "O que é CMA? Análise Comparativa de Mercado",
    description:
      "Entenda o que é CMA (Análise Comparativa de Mercado), como fazer passo a passo e como usar o estudo de mercado para justificar o preço de um imóvel.",
    keyword: "o que é CMA imobiliário",
    readTime: "7 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "chart",
    related: ["como-precificar-um-imovel", "preco-por-metro-quadrado", "relatorio-de-avaliacao-imobiliaria-pdf"],
    blocks: [
      {
        type: "p",
        text: "**CMA** significa *Comparative Market Analysis*, ou **Análise Comparativa de Mercado**. É o método mais usado por corretores para estimar quanto um imóvel vale: em vez de chutar um preço, você compara o imóvel com outros parecidos, na mesma região, que estão à venda ou foram vendidos recentemente.",
      },
      {
        type: "p",
        text: "No Brasil, o CMA também aparece com o nome de **estudo de mercado imobiliário** ou **análise de mercado**. O objetivo é sempre o mesmo: transformar uma opinião em um argumento baseado em dados que o proprietário consiga entender e aceitar.",
      },
      { type: "h2", text: "Para que serve um CMA" },
      {
        type: "ul",
        items: [
          "**Definir o preço de anúncio** com base no que o mercado realmente paga, e não no que o proprietário gostaria de receber.",
          "**Conquistar a captação**: chegar à reunião com um estudo pronto mostra preparo e diferencia você de outros corretores.",
          "**Negociar com segurança**: com comparáveis em mãos, fica mais fácil responder a propostas e contraofertas.",
          "**Acompanhar o mercado**: se o imóvel não vende, o CMA atualizado mostra se o problema é preço, concorrência ou momento.",
        ],
      },
      { type: "h2", text: "Como fazer um CMA, passo a passo" },
      {
        type: "ol",
        items: [
          "**Levante os dados do imóvel**: endereço ou CEP, área útil em m², número de quartos, suítes, vagas, andar, idade e estado de conservação.",
          "**Escolha os comparáveis**: imóveis do mesmo tipo, no mesmo bairro ou condomínio, com metragem e padrão semelhantes. Quanto mais parecidos, mais confiável o resultado.",
          "**Separe por situação**: imóveis vendidos recentemente mostram o preço que o mercado pagou; imóveis à venda mostram a concorrência e o preço pedido.",
          "**Calcule o preço por m²** de cada comparável (preço dividido pela área). Veja como no guia de [preço por metro quadrado](/recursos/preco-por-metro-quadrado).",
          "**Ajuste as diferenças**: andar mais alto, vista, vaga extra, reforma recente ou imóvel desatualizado justificam mais ou menos valor em relação à média.",
          "**Defina uma faixa de valor**: apresente um valor mínimo, um valor provável e um valor máximo, em vez de um número único e inflexível.",
        ],
      },
      { type: "h2", text: "O que um bom CMA precisa ter" },
      {
        type: "table",
        head: ["Elemento", "Por que importa"],
        rows: [
          ["Dados do imóvel avaliado", "Deixa claro o que foi considerado na análise"],
          ["Lista de comparáveis", "Dá transparência e permite que o cliente confira"],
          ["Preço por m² da região", "Torna a comparação justa entre imóveis de tamanhos diferentes"],
          ["Faixa de valor sugerida", "Mostra o intervalo realista de negociação"],
          ["Data e fonte dos dados", "Mercado muda; um CMA sem data perde credibilidade"],
        ],
      },
      {
        type: "callout",
        title: "Erro comum",
        text: "Usar como comparável apenas imóveis anunciados. Preço de anúncio não é preço de venda: sempre que possível, inclua imóveis vendidos e desconte a margem de negociação.",
      },
      { type: "h2", text: "CMA, avaliação e laudo: qual a diferença?" },
      {
        type: "p",
        text: "O CMA é uma análise de mercado feita pelo corretor para precificar e negociar. Já o parecer formal e o laudo de avaliação seguem regras próprias e têm outras finalidades, como processos judiciais e financiamentos. Entenda a diferença em [PTAM: o que é, quem pode fazer e como elaborar](/recursos/ptam-parecer-tecnico-de-avaliacao-mercadologica).",
      },
      { type: "h2", text: "Como a AvaLuz ajuda a fazer o CMA em segundos" },
      {
        type: "p",
        text: "Montar um CMA manualmente consome horas de pesquisa em portais e planilhas. Na AvaLuz você informa os dados do imóvel e recebe em segundos o valor estimado, o valor de aluguel, os comparativos da região e um [relatório em PDF](/recursos/relatorio-de-avaliacao-imobiliaria-pdf) pronto para enviar ao cliente. [Crie sua conta grátis](https://avaluz.app/auth/signin) e teste com um imóvel real.",
      },
    ],
  },
  {
    slug: "como-avaliar-um-imovel",
    title: "Como avaliar um imóvel: passo a passo para corretores",
    seoTitle: "Como Avaliar um Imóvel: Passo a Passo para Corretores",
    description:
      "Aprenda como avaliar um imóvel na prática: métodos de avaliação, dados que você precisa levantar, ajustes de valor e como apresentar o resultado ao cliente.",
    keyword: "como avaliar um imóvel",
    readTime: "9 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "home",
    related: ["o-que-e-cma", "como-precificar-um-imovel", "ptam-parecer-tecnico-de-avaliacao-mercadologica"],
    blocks: [
      {
        type: "p",
        text: "Saber **como avaliar um imóvel** é a base do trabalho do corretor. Uma avaliação bem feita define o preço de anúncio, protege a relação com o proprietário e acelera a venda. Uma avaliação ruim gera imóvel parado, desgaste e perda de captação.",
      },
      { type: "h2", text: "Principais métodos de avaliação de imóveis" },
      {
        type: "ul",
        items: [
          "**Método comparativo direto de dados de mercado**: compara o imóvel com outros semelhantes. É o mais usado e a base do [CMA](/recursos/o-que-e-cma).",
          "**Método de renda (capitalização)**: estima o valor a partir do aluguel que o imóvel gera. É útil para investidores e imóveis comerciais.",
          "**Método do custo**: soma o valor do terreno ao custo de reconstrução, descontando a depreciação. É mais comum em imóveis atípicos ou sem comparáveis.",
        ],
      },
      { type: "h2", text: "Passo a passo para avaliar um imóvel" },
      { type: "h3", text: "1. Reúna as informações do imóvel" },
      {
        type: "p",
        text: "Colete endereço completo, tipo de imóvel, área útil e área total, quartos, suítes, banheiros, vagas, andar, posição solar, idade do prédio, valor de condomínio e IPTU. Peça a matrícula atualizada para confirmar metragem e eventuais ônus.",
      },
      { type: "h3", text: "2. Visite e registre o estado de conservação" },
      {
        type: "p",
        text: "Faça fotos e anote acabamentos, reformas, infiltrações, necessidade de pintura e itens de lazer do condomínio. O estado do imóvel é o principal fator de ajuste entre dois imóveis parecidos.",
      },
      { type: "h3", text: "3. Pesquise comparáveis na mesma região" },
      {
        type: "p",
        text: "Busque imóveis do mesmo tipo no mesmo bairro ou condomínio, com metragem próxima. Prefira vendas recentes (últimos 6 a 12 meses) e complemente com anúncios ativos para entender a concorrência.",
      },
      { type: "h3", text: "4. Calcule o preço por m²" },
      {
        type: "p",
        text: "Divida o preço de cada comparável pela área. A média e a mediana do [preço por m²](/recursos/preco-por-metro-quadrado) da região servem de referência inicial para o seu imóvel.",
      },
      { type: "h3", text: "5. Aplique os ajustes" },
      {
        type: "table",
        head: ["Característica", "Efeito típico no valor"],
        rows: [
          ["Andar alto e boa vista", "Tende a valorizar"],
          ["Vaga de garagem extra", "Tende a valorizar"],
          ["Reforma recente e bom acabamento", "Tende a valorizar"],
          ["Imóvel desatualizado ou com problemas", "Tende a desvalorizar"],
          ["Térreo, de frente para rua barulhenta", "Tende a desvalorizar"],
        ],
      },
      { type: "h3", text: "6. Defina a faixa de valor" },
      {
        type: "p",
        text: "Em vez de um número único, apresente uma faixa: valor para venda rápida, valor de mercado e valor de teste (mais alto, com prazo maior). Isso dá ao proprietário opções e uma estratégia clara.",
      },
      { type: "h2", text: "Erros que fazem o corretor errar o preço" },
      {
        type: "ul",
        items: [
          "Comparar com imóveis de padrão ou localização diferentes.",
          "Confiar só em preço de anúncio, sem considerar a negociação real.",
          "Ceder à expectativa do proprietário para conquistar a captação.",
          "Usar dados antigos em um mercado que mudou.",
        ],
      },
      { type: "h2", text: "Como apresentar a avaliação ao cliente" },
      {
        type: "p",
        text: "O proprietário confia mais em números do que em opiniões. Leve a faixa de valor, a lista de comparáveis e o preço por m² em um documento organizado. Veja o que incluir em um [relatório de avaliação em PDF](/recursos/relatorio-de-avaliacao-imobiliaria-pdf) e como [justificar o preço ao proprietário](/recursos/como-justificar-o-preco-ao-proprietario).",
      },
      {
        type: "callout",
        title: "Ganhe tempo com a AvaLuz",
        text: "Com a [AvaLuz](https://avaluz.app/auth/signin) você informa os dados do imóvel e recebe a avaliação, o valor de aluguel e os comparativos da região em segundos, com relatório em PDF pronto para o cliente.",
      },
    ],
  },
  {
    slug: "como-precificar-um-imovel",
    title: "Como precificar um imóvel para venda sem errar o preço",
    seoTitle: "Como Precificar um Imóvel para Venda: Guia Prático",
    description:
      "Veja como precificar um imóvel para venda: análise de mercado, preço por m², fatores que mudam o valor e como evitar o preço alto que deixa o imóvel parado.",
    keyword: "como precificar um imóvel",
    readTime: "8 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "chart",
    related: ["o-que-e-cma", "preco-por-metro-quadrado", "como-justificar-o-preco-ao-proprietario"],
    blocks: [
      {
        type: "p",
        text: "Precificar um imóvel é encontrar o ponto de equilíbrio entre **vender rápido** e **vender bem**. Preço acima do mercado afasta compradores; preço abaixo faz o proprietário perder dinheiro. A solução é decidir com dados.",
      },
      { type: "h2", text: "Por que o preço de anúncio é tão decisivo" },
      {
        type: "p",
        text: "As primeiras semanas de anúncio concentram o maior volume de interessados. Quem anuncia caro desperdiça esse período, e depois precisa reduzir o preço com o imóvel já “queimado” nos portais. Por isso, o preço inicial deve nascer de uma [análise comparativa de mercado (CMA)](/recursos/o-que-e-cma).",
      },
      { type: "h2", text: "Fatores que influenciam o valor de um imóvel" },
      {
        type: "ul",
        items: [
          "**Localização**: bairro, proximidade de transporte, comércio, escolas e segurança.",
          "**Tamanho e planta**: área útil, número de quartos e aproveitamento dos espaços.",
          "**Padrão e estado**: acabamento, reformas, idade do prédio e conservação.",
          "**Vagas e lazer**: garagem, área de lazer e infraestrutura do condomínio.",
          "**Andar, vista e posição solar**: costumam diferenciar unidades do mesmo prédio.",
          "**Momento do mercado**: juros, oferta e demanda na região influenciam o ritmo de vendas.",
          "**Situação documental**: matrícula regular, sem ônus, facilita a venda.",
        ],
      },
      { type: "h2", text: "Passo a passo para definir o preço" },
      {
        type: "ol",
        items: [
          "Levante imóveis comparáveis vendidos e à venda na mesma região.",
          "Calcule o [preço por m²](/recursos/preco-por-metro-quadrado) de cada um e encontre a média e a mediana.",
          "Aplique os ajustes de andar, vista, vagas e estado de conservação.",
          "Defina uma faixa: preço de venda rápida, preço de mercado e preço de teste.",
          "Combine com o proprietário uma regra de revisão, por exemplo reavaliar o preço se não houver propostas em 30 a 60 dias.",
        ],
      },
      { type: "h2", text: "Sinais de que o preço está errado" },
      {
        type: "table",
        head: ["Sintoma", "Possível causa"],
        rows: [
          ["Muitas visualizações e poucas visitas", "Preço acima do mercado ou fotos fracas"],
          ["Muitas visitas e nenhuma proposta", "Preço alto para o estado do imóvel"],
          ["Propostas muito abaixo do pedido", "Anúncio acima da faixa que o mercado aceita"],
          ["Venda em poucos dias com várias ofertas", "Preço possivelmente abaixo do potencial"],
        ],
      },
      { type: "h2", text: "Precificação para venda e para aluguel" },
      {
        type: "p",
        text: "O raciocínio é parecido, mas os comparáveis são diferentes: para aluguel, compare valores de locação de imóveis semelhantes. Veja como em [como calcular o valor do aluguel de um imóvel](/recursos/como-calcular-valor-do-aluguel).",
      },
      {
        type: "callout",
        title: "Atalho",
        text: "Na [AvaLuz](https://avaluz.app/auth/signin) você obtém valor de venda, valor de aluguel e comparativos da região em segundos, e já sai com o argumento pronto para a conversa de preço.",
      },
    ],
  },
  {
    slug: "preco-por-metro-quadrado",
    title: "Preço por metro quadrado: como calcular e usar na avaliação de imóveis",
    seoTitle: "Preço por Metro Quadrado: Como Calcular em Imóveis",
    description:
      "Saiba como calcular o preço por metro quadrado (m²) de um imóvel, qual área usar e como aplicar o valor médio da região na avaliação e na precificação.",
    keyword: "preço por metro quadrado imóvel",
    readTime: "6 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "ruler",
    related: ["o-que-e-cma", "como-avaliar-um-imovel", "como-precificar-um-imovel"],
    blocks: [
      {
        type: "p",
        text: "O **preço por metro quadrado (m²)** é a medida que permite comparar imóveis de tamanhos diferentes na mesma régua. É um dos números mais importantes de qualquer [CMA](/recursos/o-que-e-cma) e a primeira referência para saber se um imóvel está caro ou barato para a região.",
      },
      { type: "h2", text: "Fórmula do preço por m²" },
      {
        type: "callout",
        title: "Cálculo",
        text: "Preço por m² = preço do imóvel ÷ área do imóvel (em m²).",
      },
      {
        type: "p",
        text: "Exemplo ilustrativo: um apartamento de 80 m² anunciado por R$ 640.000 tem preço de R$ 8.000 por m² (640.000 ÷ 80). Os números são apenas um exemplo; cada região tem seus próprios valores.",
      },
      { type: "h2", text: "Qual área usar: útil, privativa ou total?" },
      {
        type: "p",
        text: "Use sempre a mesma medida em todos os comparáveis. Em apartamentos, a **área privativa** (ou útil) é a mais usada. A área total inclui a parcela das áreas comuns e pode distorcer a comparação. Confira a metragem na matrícula ou na documentação do condomínio, porque anúncios nem sempre informam a mesma medida.",
      },
      { type: "h2", text: "Como usar o preço por m² na avaliação" },
      {
        type: "ol",
        items: [
          "Reúna de 5 a 10 comparáveis semelhantes, vendidos ou à venda na mesma região.",
          "Calcule o preço por m² de cada um.",
          "Descarte valores muito fora da curva, que podem ser erros de anúncio ou imóveis atípicos.",
          "Encontre a média e a mediana. A mediana é menos sensível a valores extremos.",
          "Multiplique o preço por m² de referência pela área do seu imóvel e aplique os ajustes de padrão, andar, vista e conservação.",
        ],
      },
      { type: "h2", text: "Cuidados ao comparar" },
      {
        type: "ul",
        items: [
          "**Imóveis menores costumam ter preço por m² mais alto** que imóveis maiores no mesmo prédio.",
          "**Prédios novos e usados** têm patamares diferentes; compare só dentro do mesmo grupo.",
          "**Preço de anúncio não é preço de venda**: considere a margem de negociação.",
          "**O mercado muda**: dados antigos podem não refletir a realidade atual.",
        ],
      },
      { type: "h2", text: "Do preço por m² ao valor final" },
      {
        type: "p",
        text: "O preço por m² é ponto de partida, não resposta final. Depois dele, vêm os ajustes e a definição da faixa de valor, como mostramos em [como avaliar um imóvel](/recursos/como-avaliar-um-imovel) e em [como precificar um imóvel](/recursos/como-precificar-um-imovel). A [AvaLuz](https://avaluz.app/auth/signin) calcula o preço por m² da região automaticamente e o inclui no relatório do cliente.",
      },
    ],
  },
  {
    slug: "relatorio-de-avaliacao-imobiliaria-pdf",
    title: "Relatório de avaliação imobiliária em PDF: o que incluir para convencer o cliente",
    seoTitle: "Relatório de Avaliação Imobiliária em PDF",
    description:
      "Descubra o que um relatório de avaliação imobiliária em PDF precisa ter: dados do imóvel, comparativos, preço por m², faixa de valor e identidade do corretor.",
    keyword: "relatório de avaliação imobiliária",
    readTime: "6 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "file",
    related: ["o-que-e-cma", "como-justificar-o-preco-ao-proprietario", "ptam-parecer-tecnico-de-avaliacao-mercadologica"],
    blocks: [
      {
        type: "p",
        text: "O **relatório de avaliação imobiliária** é o documento que transforma a sua análise em algo concreto nas mãos do cliente. Ele organiza os números, mostra o raciocínio por trás do preço e passa profissionalismo. Em PDF, pode ser enviado por WhatsApp ou e-mail na hora.",
      },
      { type: "h2", text: "Por que entregar um relatório em PDF" },
      {
        type: "ul",
        items: [
          "**Credibilidade**: um documento organizado mostra que o preço foi calculado, não improvisado.",
          "**Argumento na negociação**: o proprietário pode reler, mostrar à família e comparar com outras opiniões.",
          "**Diferenciação**: poucos corretores chegam à captação com um estudo pronto.",
          "**Registro**: fica documentada a data e a base de dados usada na análise.",
        ],
      },
      { type: "h2", text: "O que um bom relatório precisa conter" },
      {
        type: "table",
        head: ["Seção", "O que mostrar"],
        rows: [
          ["Identificação", "Endereço, tipo, área, quartos, vagas e fotos do imóvel"],
          ["Valor estimado", "Faixa de valor de venda e, quando aplicável, de aluguel"],
          ["Comparativos", "Imóveis semelhantes da região, com preço e preço por m²"],
          ["Análise de mercado", "Tendências, oferta e posicionamento do imóvel"],
          ["Estratégia", "Preço sugerido, prazo esperado e plano de divulgação"],
          ["Identidade do corretor", "Nome, CRECI, logo e contatos, para fortalecer sua marca"],
          ["Data da análise", "Garante que o cliente saiba até quando os dados valem"],
        ],
      },
      { type: "h2", text: "Boas práticas de apresentação" },
      {
        type: "ul",
        items: [
          "Use linguagem simples: o proprietário não precisa dominar termos técnicos.",
          "Priorize gráficos e tabelas curtas em vez de blocos de texto.",
          "Apresente uma faixa de valor, não um número único.",
          "Seja transparente sobre as limitações: o relatório é uma estimativa de mercado.",
        ],
      },
      {
        type: "callout",
        title: "Relatório não é laudo",
        text: "O relatório do corretor é uma análise mercadológica. Documentos formais, como o PTAM e o laudo de engenharia de avaliações, têm regras próprias. Veja a diferença em [PTAM: o que é e quem pode fazer](/recursos/ptam-parecer-tecnico-de-avaliacao-mercadologica).",
      },
      { type: "h2", text: "Gere o relatório em segundos com a AvaLuz" },
      {
        type: "p",
        text: "A [AvaLuz](https://avaluz.app/auth/signin) gera automaticamente um PDF profissional com os dados do imóvel, valor estimado, valor de aluguel e comparativos da região. Você baixa ou compartilha direto com o cliente. O plano grátis permite testar com um imóvel real.",
      },
    ],
  },
  {
    slug: "ptam-parecer-tecnico-de-avaliacao-mercadologica",
    title: "PTAM: o que é, quem pode fazer e como elaborar um parecer de avaliação mercadológica",
    seoTitle: "PTAM: o que é e como fazer Parecer de Avaliação",
    description:
      "Entenda o que é PTAM (Parecer Técnico de Avaliação Mercadológica), quem pode emitir, o que deve conter e qual a diferença para o laudo de avaliação e o CMA.",
    keyword: "PTAM parecer técnico de avaliação mercadológica",
    readTime: "8 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "scale",
    related: ["o-que-e-cma", "relatorio-de-avaliacao-imobiliaria-pdf", "como-avaliar-um-imovel"],
    blocks: [
      {
        type: "p",
        text: "O **PTAM** (Parecer Técnico de Avaliação Mercadológica) é o documento em que o corretor de imóveis registra, de forma fundamentada, a sua opinião sobre o valor de mercado de um imóvel. É uma ferramenta de comercialização imobiliária e pode ser a base de uma negociação, de uma captação ou de uma partilha de bens, dependendo do caso.",
      },
      {
        type: "callout",
        title: "Aviso",
        text: "Este artigo é informativo e não substitui orientação do seu CRECI nem de um profissional jurídico. Normas mudam: confirme sempre a regulamentação vigente do COFECI.",
      },
      { type: "h2", text: "Quem pode elaborar um PTAM" },
      {
        type: "p",
        text: "A Lei nº 6.530/1978, que regulamenta a profissão, prevê que o corretor de imóveis pode opinar quanto à comercialização imobiliária. A elaboração do PTAM é regulamentada por resolução do COFECI (Resolução nº 1.066/2007). Em geral, o corretor precisa estar regular no CRECI e seguir os requisitos mínimos de conteúdo definidos pela norma.",
      },
      { type: "h2", text: "O que o PTAM costuma conter" },
      {
        type: "ul",
        items: [
          "Identificação do solicitante e do profissional (nome, CRECI).",
          "Finalidade do parecer e data de referência.",
          "Identificação e descrição do imóvel avaliado.",
          "Metodologia utilizada, normalmente o método comparativo de dados de mercado.",
          "Amostra de imóveis comparáveis, com fontes e valores.",
          "Fundamentação, ajustes aplicados e conclusão com o valor de mercado indicado.",
          "Local, data e assinatura do responsável.",
        ],
      },
      { type: "h2", text: "PTAM, laudo de avaliação e CMA: qual a diferença?" },
      {
        type: "table",
        head: ["Documento", "Quem faz", "Uso mais comum"],
        rows: [
          ["CMA / estudo de mercado", "Corretor", "Precificar, captar e negociar um imóvel"],
          ["PTAM", "Corretor habilitado", "Parecer formal de valor para comercialização, partilhas e outras finalidades"],
          ["Laudo de avaliação (NBR 14653)", "Engenheiro ou arquiteto habilitado", "Finalidades que exigem rigor técnico, como processos judiciais e algumas operações financeiras"],
        ],
      },
      {
        type: "p",
        text: "Em resumo: o [CMA](/recursos/o-que-e-cma) é a análise de mercado que você usa no dia a dia; o PTAM é a forma documentada e padronizada dessa opinião de valor; e o laudo da ABNT NBR 14653 é uma avaliação de engenharia, exigida em situações específicas. Em caso de dúvida sobre qual documento o cliente precisa, consulte o destinatário (banco, cartório ou juízo).",
      },
      { type: "h2", text: "Como a AvaLuz entra nesse processo" },
      {
        type: "p",
        text: "A parte mais demorada de qualquer parecer é levantar e organizar comparáveis. A [AvaLuz](https://avaluz.app/auth/signin) entrega em segundos a avaliação, o valor de aluguel, os comparativos da região e um [relatório em PDF](/recursos/relatorio-de-avaliacao-imobiliaria-pdf) que serve de base para o seu trabalho. A responsabilidade técnica do parecer continua sendo do corretor que o assina.",
      },
    ],
  },
  {
    slug: "como-calcular-valor-do-aluguel",
    title: "Como calcular o valor do aluguel de um imóvel",
    seoTitle: "Como Calcular o Valor do Aluguel de um Imóvel",
    description:
      "Aprenda como calcular o valor do aluguel de um imóvel: comparação com anúncios da região, rentabilidade sobre o valor do imóvel e fatores que mudam o preço.",
    keyword: "como calcular valor do aluguel",
    readTime: "7 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "key",
    related: ["como-precificar-um-imovel", "preco-por-metro-quadrado", "como-avaliar-um-imovel"],
    blocks: [
      {
        type: "p",
        text: "Definir o valor do aluguel exige o mesmo cuidado de precificar uma venda. Aluguel alto demais deixa o imóvel vago; aluguel baixo demais reduz o retorno do proprietário. Dois caminhos se complementam: **comparar com imóveis parecidos** e **verificar a rentabilidade** sobre o valor do imóvel.",
      },
      { type: "h2", text: "Método 1: comparar com aluguéis da região" },
      {
        type: "ol",
        items: [
          "Levante imóveis semelhantes (tipo, área, padrão, vagas) alugados ou anunciados para locação no mesmo bairro.",
          "Calcule o **aluguel por m²** de cada um (aluguel dividido pela área).",
          "Encontre a média ou a mediana e multiplique pela área do seu imóvel.",
          "Ajuste por estado de conservação, mobília, andar, vista e itens do condomínio.",
        ],
      },
      { type: "h2", text: "Método 2: rentabilidade sobre o valor do imóvel" },
      {
        type: "p",
        text: "A rentabilidade mensal bruta mostra quanto o aluguel representa em relação ao valor do imóvel.",
      },
      {
        type: "callout",
        title: "Cálculo",
        text: "Rentabilidade mensal = aluguel ÷ valor do imóvel × 100. Rentabilidade anual aproximada = aluguel × 12 ÷ valor do imóvel × 100.",
      },
      {
        type: "p",
        text: "Exemplo ilustrativo: um imóvel avaliado em R$ 500.000 e alugado por R$ 2.500 tem rentabilidade bruta de 0,5% ao mês (2.500 ÷ 500.000), ou 6% ao ano. Os valores variam muito entre cidades e bairros; use a rentabilidade como conferência, não como regra fixa.",
      },
      { type: "h2", text: "Fatores que mudam o valor do aluguel" },
      {
        type: "ul",
        items: [
          "Localização e proximidade de transporte, comércio e universidades.",
          "Imóvel mobiliado ou vazio.",
          "Vagas de garagem, varanda, lazer e segurança do condomínio.",
          "Estado de conservação e idade do prédio.",
          "Perfil do inquilino-alvo (estudante, família, executivo, temporada).",
        ],
      },
      { type: "h2", text: "Custos que o proprietário precisa considerar" },
      {
        type: "p",
        text: "Para o proprietário, o aluguel bruto não é o ganho líquido. Desconte períodos de vacância, taxa de administração (quando há imobiliária), manutenção, IPTU e condomínio, se não forem repassados ao inquilino. O reajuste costuma seguir o índice previsto em contrato.",
      },
      { type: "h2", text: "Avalie venda e aluguel juntos" },
      {
        type: "p",
        text: "Para investidores, comparar o valor de venda com o de aluguel mostra se compensa comprar para renda. A [AvaLuz](https://avaluz.app/auth/signin) calcula o valor de venda e o valor de aluguel estimado do imóvel, além da rentabilidade, tudo no mesmo relatório. Entenda a lógica de venda em [como precificar um imóvel](/recursos/como-precificar-um-imovel).",
      },
    ],
  },
  {
    slug: "como-justificar-o-preco-ao-proprietario",
    title: "Como justificar o preço de um imóvel ao proprietário e conquistar a captação",
    seoTitle: "Como Justificar o Preço do Imóvel ao Proprietário",
    description:
      "Técnicas para justificar o preço de um imóvel ao proprietário com dados: CMA, comparáveis, faixa de valor e como lidar com expectativas acima do mercado.",
    keyword: "como convencer proprietário preço do imóvel",
    readTime: "7 min",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    icon: "users",
    related: ["o-que-e-cma", "relatorio-de-avaliacao-imobiliaria-pdf", "como-precificar-um-imovel"],
    blocks: [
      {
        type: "p",
        text: "Um dos momentos mais difíceis da captação é quando o proprietário quer um preço acima do que o mercado paga. Aceitar o valor errado para fechar a captação costuma terminar em imóvel parado e relação desgastada. O caminho é **conduzir a conversa com dados**.",
      },
      { type: "h2", text: "Por que o proprietário pede um preço alto" },
      {
        type: "ul",
        items: [
          "**Valor afetivo**: ele conhece a história do imóvel e as melhorias que fez.",
          "**Âncora de preço**: lembra do que pagou ou do valor que ouviu de um vizinho.",
          "**Anúncios inflados**: vê preços pedidos, mas não os valores de venda reais.",
          "**Necessidade financeira**: precisa de um valor mínimo para outro objetivo.",
        ],
      },
      { type: "h2", text: "Como conduzir a conversa de preço" },
      { type: "h3", text: "1. Chegue com o estudo pronto" },
      {
        type: "p",
        text: "Leve um [CMA](/recursos/o-que-e-cma) e um [relatório em PDF](/recursos/relatorio-de-avaliacao-imobiliaria-pdf) já organizados. O proprietário percebe preparo e entende que o preço vem de uma análise, não de um palpite.",
      },
      { type: "h3", text: "2. Mostre os comparáveis, não a sua opinião" },
      {
        type: "p",
        text: "Em vez de dizer “seu imóvel vale menos”, mostre imóveis parecidos, o que pedem e o que foi vendido. Deixe que os números falem e pergunte: “Se você fosse comprador, pagaria mais por qual deles?”.",
      },
      { type: "h3", text: "3. Apresente uma faixa, não um único preço" },
      {
        type: "p",
        text: "Ofereça três cenários: venda rápida, valor de mercado e valor de teste. O proprietário escolhe a estratégia, e você mantém a credibilidade.",
      },
      { type: "h3", text: "4. Combine uma regra de revisão" },
      {
        type: "p",
        text: "Se ele insiste no preço alto, aceite testar por um período definido (por exemplo, 30 a 60 dias) e acorde antes que, sem propostas, o preço será revisto. Isso protege a captação e evita discussão depois.",
      },
      { type: "h2", text: "Frases que ajudam a responder objeções" },
      {
        type: "table",
        head: ["Objeção", "Resposta baseada em dados"],
        rows: [
          ["“Meu vizinho anunciou por mais.”", "Anúncio não é venda. Vamos olhar o que foi efetivamente vendido na região."],
          ["“Fiz uma reforma cara.”", "A reforma entra como ajuste de valor, mas o mercado tem um teto para cada região."],
          ["“Prefiro esperar, não tenho pressa.”", "Imóvel parado perde atratividade. Vamos testar o preço por um prazo e revisar com dados."],
        ],
      },
      { type: "h2", text: "Prepare a conversa em minutos com a AvaLuz" },
      {
        type: "p",
        text: "Com a [AvaLuz](https://avaluz.app/auth/signin) você gera a avaliação, o valor de aluguel, os comparativos da região e o PDF pronto para mostrar ao proprietário, com tempo de sobra antes da visita. Veja também [como precificar um imóvel para venda](/recursos/como-precificar-um-imovel).",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
