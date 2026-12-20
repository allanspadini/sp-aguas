/**
 * CONFIGURAÇÃO CENTRAL DA PÁGINA DE VENDAS — SP-ÁGUAS 2026/2027
 * -------------------------------------------------------------
 * Para ativar os links de pagamento da Kiwify:
 * 1. Cole a URL de checkout (ex: "https://pay.kiwify.com.br/SEU_CODIGO") no campo `kiwifyUrl` de cada produto.
 * 2. Ajuste os preços em `price` e `oldPrice` se desejar.
 * 3. Faça commit e push para o GitHub — a página no GitHub Pages atualiza automaticamente em ~1 minuto!
 */

window.SP_AGUAS_CONFIG = {
  siteUrl: "https://allanspadini.github.io/sp-aguas/",
  instagramLuciana: "https://www.instagram.com/luciana.bertolla/",
  instagramHandle: "@luciana.bertolla",
  whatsappSupport: "", // Opcional: ex. "https://wa.me/5511999999999?text=Oi!%20Tenho%20d%C3%BAvida%20sobre%20a%20apostila%20SP-%C3%81GUAS"
  guaranteeDays: 7,

  // Oferta em destaque: Combo Completo (Conhecimentos Gerais + 1 Ênfase Específica)
  featuredCombo: {
    id: "combo-completo",
    badge: "Mais Escolhido • Economia Inteligente",
    title: "Combo Aprovação Completa (Vol. 00 + Sua Ênfase)",
    subtitle: "Leve Conhecimentos Gerais (20 questões) + a Apostila Completa da sua vaga específica (50 questões + Guia Discursiva).",
    oldPrice: "R$ 114,00",
    price: "R$ 89,90",
    installments: "ou 12x de R$ 9,29 na Kiwify",
    kiwifyUrl: "", // <-- Cole aqui o link do Combo na Kiwify
  },

  // Catálogo das 9 Apostilas Oficiais (Edital nº 01/2026 — Banca FGV)
  products: [
    {
      code: "00",
      category: "comum",
      roleLabel: "Tronco Comum • Todas as Vagas",
      title: "Conhecimentos Gerais",
      vagas: "Todas (190 vagas)",
      salary: "Obrigatório p/ todos",
      pages: 25,
      maps: 4,
      questions: 16,
      cover: "assets/covers/vol-00.webp",
      highlights: [
        "Pensamento Analítico, Causa-Raiz, Data Literacy e Vieses",
        "Leis 9.433/97, 7.663/91, SINGREH e LC 1.413/2024 (SP-ÁGUAS)",
        "Direito Administrativo, Ética, Compliance e LAI",
        "Transformação Digital, Segurança C-I-D e LGPD no setor público"
      ],
      oldPrice: "R$ 59,90",
      price: "R$ 47,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 00
    },
    {
      code: "01",
      category: "especialista",
      roleLabel: "Especialista • Maior nº de vagas",
      title: "Gestão de Recursos Hídricos",
      vagas: "77 vagas",
      salary: "R$ 12.070,00",
      pages: 42,
      maps: 6,
      questions: 18,
      cover: "assets/covers/vol-01.webp",
      highlights: [
        "Hidrologia, Hidráulica, Balanço Hídrico e Outorga em SP",
        "Segurança de Barragens (PNSB), Cobrança e Enquadramento",
        "Gestão de Crises Hídricas, Comitês de Bacia e FEHIDRO",
        "6 Mapas Visuais Studygram + 18 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 01
    },
    {
      code: "02",
      category: "especialista",
      roleLabel: "Especialista • Alta Demanda",
      title: "Gestão Ambiental e Recursos Hídricos",
      vagas: "59 vagas",
      salary: "R$ 12.070,00",
      pages: 35,
      maps: 5,
      questions: 15,
      cover: "assets/covers/vol-02.webp",
      highlights: [
        "Licenciamento Ambiental, EIA/RIMA, Código Florestal e APPs",
        "Qualidade da Água, CONAMA 357/430, Saneamento e Drenagem",
        "Mudanças Climáticas, Soluções Baseadas na Natureza (SbN)",
        "5 Mapas Visuais Studygram + 15 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 02
    },
    {
      code: "03",
      category: "especialista",
      roleLabel: "Especialista",
      title: "Monitoramento Hidrológico e Ciência de Dados",
      vagas: "18 vagas",
      salary: "R$ 12.070,00",
      pages: 30,
      maps: 4,
      questions: 16,
      cover: "assets/covers/vol-03.webp",
      highlights: [
        "Hidrometria, Telemetria, Curva-Chave e Redes Hidrometeorológicas",
        "Estatística Aplicada, Séries Temporais, Python e Machine Learning",
        "Geoprocessamento, Sensoriamento Remoto e Modelagem Hidrológica",
        "4 Mapas Visuais Studygram + 16 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 03
    },
    {
      code: "04",
      category: "especialista",
      roleLabel: "Especialista",
      title: "Direito e Regulação Econômica de Rec. Hídricos",
      vagas: "16 vagas",
      salary: "R$ 12.070,00",
      pages: 33,
      maps: 5,
      questions: 15,
      cover: "assets/covers/vol-04.webp",
      highlights: [
        "Direito das Águas, Poder de Polícia, Fiscalização e Sanções",
        "Teoria da Regulação, Falhas de Mercado, AIR e Tarifas",
        "Contratos Públicos, Concessões, PPPs e Lei das Agências",
        "5 Mapas Visuais Studygram + 15 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 04
    },
    {
      code: "05",
      category: "analista",
      roleLabel: "Analista de Suporte",
      title: "Administração Pública",
      vagas: "8 vagas",
      salary: "R$ 10.366,00",
      pages: 38,
      maps: 5,
      questions: 15,
      cover: "assets/covers/vol-05.webp",
      highlights: [
        "Planejamento Estratégico, BSC, OKRs e Gestão por Processos (BPM)",
        "Licitações e Contratos (Lei 14.133/2021) e Gestão de Pessoas",
        "Orçamento Público (PPA, LDO, LOA), Governança e Controle",
        "5 Mapas Visuais Studygram + 15 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 05
    },
    {
      code: "06",
      category: "analista",
      roleLabel: "Analista de Suporte",
      title: "Direito",
      vagas: "5 vagas",
      salary: "R$ 10.366,00",
      pages: 38,
      maps: 5,
      questions: 15,
      cover: "assets/covers/vol-06.webp",
      highlights: [
        "Direito Constitucional, Administrativo e Processo Administrativo SP",
        "Direito Ambiental, Hídrico, Improbidade e Responsabilidade Civil",
        "Lei 14.133/21, CLT no Emprego Público e Pareceres Jurídicos",
        "5 Mapas Visuais Studygram + 15 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 06
    },
    {
      code: "07",
      category: "analista",
      roleLabel: "Analista de Suporte",
      title: "Econômico-Financeira",
      vagas: "4 vagas",
      salary: "R$ 10.366,00",
      pages: 41,
      maps: 6,
      questions: 18,
      cover: "assets/covers/vol-07.webp",
      highlights: [
        "Contabilidade Pública (MCASP/NBC TSP), AFO e LRF",
        "Análise de Investimentos, VPL, TIR, WACC e Regulação Econômica",
        "Custos, Demonstrações Contábeis e Prestação de Contas TCE-SP",
        "6 Mapas Visuais Studygram + 18 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 07
    },
    {
      code: "08",
      category: "analista",
      roleLabel: "Analista de Suporte",
      title: "Tecnologia da Informação e Ciência de Dados",
      vagas: "3 vagas",
      salary: "R$ 10.366,00",
      pages: 27,
      maps: 4,
      questions: 16,
      cover: "assets/covers/vol-08.webp",
      highlights: [
        "Engenharia de Dados, SQL, Cloud, APIs e Arquitetura de Sistemas",
        "Ciência de Dados, Estatística, ML e Governança de Dados (LGPD)",
        "Segurança da Informação (ISO 27001), DevOps e Gestão de TI (COBIT/ITIL)",
        "4 Mapas Visuais Studygram + 16 questões FGV + Guia Discursiva"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "" // <-- Cole aqui o link Kiwify do Vol. 08
    }
  ]
};
