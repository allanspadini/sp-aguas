/**
 * CONFIGURAÇÃO CENTRAL DA PÁGINA DE VENDAS — SP-ÁGUAS 2026/2027 (Edição Premium v4.0)
 * -----------------------------------------------------------------------------------
 * Para ativar os links de pagamento da Kiwify:
 * 1. Cole o link de checkout individual em `kiwifyUrl` de cada volume (Vol. 00 a 08).
 * 2. Cole o link de checkout do Combo (Vol. 00 + Ênfase X) em `comboKiwifyUrl` de cada
 *    volume específico (Vol. 01 a 08) — OU cole um único link geral/Order Bump em
 *    `featuredCombo.kiwifyUrl` (o site faz fallback automático!).
 * 3. Faça commit e push para o GitHub — o GitHub Pages atualiza em ~1 minuto.
 */

window.SP_AGUAS_CONFIG = {
  siteUrl: "https://allanspadini.github.io/sp-aguas/",
  instagramLuciana: "https://www.instagram.com/luciana.bertolla/",
  instagramHandle: "@luciana.bertolla",
  linkedinAllan: "https://www.linkedin.com/in/allan-spadini/",
  whatsappSupport: "", // Opcional: ex. "https://wa.me/5511999999999?text=Oi!%20Tenho%20d%C3%BAvida%20sobre%20a%20apostila%20SP-%C3%81GUAS"
  freeKitPdfUrl: "assets/kit-reta-final-sp-aguas.pdf",
  examDate: "2027-01-31",
  examTime: "08:00:00",
  examTimeZone: "America/Sao_Paulo",
  guaranteeDays: 7,

  // Oferta em destaque: Combo Aprovação Completa (Vol. 00 + 1 Ênfase Específica)
  featuredCombo: {
    id: "combo-completo",
    badge: "Mais Escolhido na Reta Final • Economize R$ 24,10",
    title: "Combo Aprovação Completa (Vol. 00 + Sua Ênfase)",
    subtitle: "Fecha 100% da prova de 31/01/2027: Conhecimentos Gerais (20 questões, mín. 8) + sua Ênfase Específica (50 questões, mín. 20) + 6 Discursivas resolvidas com Espelho FGV.",
    defaultEmphasisCode: "01",
    oldPrice: "R$ 114,00",
    price: "R$ 89,90",
    installments: "ou 12x de R$ 9,29 na Kiwify",
    kiwifyUrl: "https://pay.kiwify.com.br/IOk9HBG" // Fallback geral caso você use um único link de Combo na Kiwify
  },

  // Catálogo das 9 Apostilas Oficiais — Edição Premium Definitiva v4.0 (Edital nº 01/2026 — FGV)
  products: [
    {
      code: "00",
      category: "comum",
      roleLabel: "Tronco Comum • Obrigatório p/ Todas as Vagas",
      title: "Conhecimentos Gerais",
      vagas: "Todas (190 vagas)",
      salary: "20 questões (mín. 8)",
      pages: 58,
      maps: 4,
      questions: 45,
      discursivas: 3,
      cover: "assets/covers/vol-00.webp",
      highlights: [
        "Pensamento Analítico, Causa-Raiz (Ishikawa/Pareto/GUT), Data Literacy (% × p.p.) e Vieses",
        "Domínio Hídrico (CF/88), Leis 9.433/97 e 7.663/91 (22 UGRHIs/FEHIDRO), LC 1.413/24 e Dec. 69.339/25",
        "Direito Administrativo (LIMPE), Ética, Compliance (3 Linhas), LAI (12.527/11) e LGPD (Art. 52, §3º)",
        "Edital Verticalizado + Vade-Mécum Grifado + 45 Questões FGV (s/ spoiler, A–E) + 3 Discursivas",
        "🎬 Bônus: Videoaulas de Revisão na área de membros (já disponível: PNRH — Lei 9.433/97 em 100 s) + novas aulas até a prova"
      ],
      oldPrice: "R$ 59,90",
      price: "R$ 47,00",
      kiwifyUrl: "https://pay.kiwify.com.br/CAE3fEM" // <-- Link Kiwify do Vol. 00 avulso
    },
    {
      code: "01",
      category: "especialista",
      roleLabel: "Especialista • Campeã de Vagas (Top 308 Discursivas)",
      title: "Gestão de Recursos Hídricos",
      vagas: "77 vagas",
      salary: "R$ 12.070,00",
      pages: 89,
      maps: 6,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-01.webp",
      highlights: [
        "Hidrologia, Balanço Hídrico, Hidráulica (Bernoulli/Manning) e Outorga SP (Q7,10 • Dec. 41.258/96)",
        "Barragens (PNSB + Res. CNRH 241/24), Cobrança/FEHIDRO (Lei 12.183/05 • Dec. 50.667/06) e Poços (6.134/88)",
        "Áreas Contaminadas SP (Lei 13.577/09), Enquadramento (CONAMA 357) e Geoprocessamento (SIRGAS 2000/NDVI)",
        "18 SVGs + Vade-Mécum Paulista Grifado + 48 Questões FGV (A–E) + 3 Discursivas c/ Espelho 20 pts"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/IOk9HBG",      // <-- Link Kiwify do Vol. 01 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/IOk9HBG"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 01 (R$ 89,90)
    },
    {
      code: "02",
      category: "especialista",
      roleLabel: "Especialista • Alta Demanda (Top 236 Discursivas)",
      title: "Gestão Ambiental e Recursos Hídricos",
      vagas: "59 vagas",
      salary: "R$ 12.070,00",
      pages: 81,
      maps: 5,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-02.webp",
      highlights: [
        "Licenciamento Ambiental, EIA/RIMA, LC 140/2011, SEAQUA (Lei SP 9.509/97) e Interface CETESB × SP-ÁGUAS",
        "Código Florestal (APPs Hídricas), Qualidade da Água (CONAMA 357/430 e Dec. SP 8.468/76) e Saneamento",
        "Áreas Contaminadas SP (GAC — Lei 13.577/09), Resíduos (PNRS), Crimes Ambientais e Clima (PEMC/SbN)",
        "12 SVGs + Vade-Mécum Paulista Grifado + 48 Questões FGV (A–E) + 3 Discursivas c/ Espelho 20 pts"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/qgq4t8T",      // <-- Link Kiwify do Vol. 02 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/qgq4t8T"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 02 (R$ 89,90)
    },
    {
      code: "03",
      category: "especialista",
      roleLabel: "Especialista • Dados & Geociências (Top 72 Discursivas)",
      title: "Monitoramento Hidrológico e Ciência de Dados",
      vagas: "18 vagas",
      salary: "R$ 12.070,00",
      pages: 74,
      maps: 4,
      questions: 46,
      discursivas: 3,
      cover: "assets/covers/vol-03.webp",
      highlights: [
        "Hidrometria, Telemetria QA/QC (PCDs), Curva-Chave com Histerese e Sala de Situação SP-ÁGUAS",
        "Modelagem Chuva-Vazão (SCS-CN, Muskingum, Puls), Extremos (Gumbel/LP-III) e Secas (SPI/SPEI)",
        "Séries Temporais Hidrológicas (Mann-Kendall, Pettitt, Sen's Slope), SIG (SIRGAS 2000/MDE D8) e Radar SAR",
        "10 SVGs + Cheat Sheet de Fórmulas + 46 Questões FGV (A–E) + 3 Discursivas c/ Espelho 20 pts"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/09ZTMle",      // <-- Link Kiwify do Vol. 03 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/09ZTMle"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 03 (R$ 89,90)
    },
    {
      code: "04",
      category: "especialista",
      roleLabel: "Especialista • Jurídico-Regulatório (Top 64 Discursivas)",
      title: "Direito e Regulação Econômica de Rec. Hídricos",
      vagas: "16 vagas",
      salary: "R$ 12.070,00",
      pages: 81,
      maps: 5,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-04.webp",
      highlights: [
        "Falhas de Mercado, Externalidades (Pigou × Coase), Bens Comuns (Ostrom) e Instrumentos Econômicos",
        "Regulação Responsiva (Ayres & Braithwaite), Risco, AIR/ARR e Processo Adm. SP (Lei 10.177/98)",
        "Outorgas Flexíveis, Alocação Negociada, Cobrança Hídrica (Lei SP 12.183/05 e Dec. 50.667/06) e PNSB",
        "Vade-Mécum Artigo por Artigo (CF/88, CE-SP, LC 1.413/24, Dec. 69.339/25) + 48 Questões + 3 Discursivas"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/XhQEBIF",      // <-- Link Kiwify do Vol. 04 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/XhQEBIF"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 04 (R$ 89,90)
    },
    {
      code: "05",
      category: "analista",
      roleLabel: "Analista de Suporte (Top 32 Discursivas)",
      title: "Administração Pública",
      vagas: "8 vagas",
      salary: "R$ 10.366,00",
      pages: 77,
      maps: 5,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-05.webp",
      highlights: [
        "Planejamento Estratégico (BSC, OKRs, SWOT), Governança SP-ÁGUAS (Dec. 69.339/25) e BPM/BPMN",
        "Processo Administrativo SP (Lei 10.177/98), Redação Oficial e Gestão Documental/Arquivologia",
        "Licitações e Contratos (Lei 14.133/2021: PCA, ETP, TR, Matriz de Riscos e Gestor × Fiscal)",
        "Gestão de Pessoas (CHA/360°), Ouvidoria (Lei 13.460/17) + 48 Questões FGV (A–E) + 3 Discursivas"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/PUaFO0o",      // <-- Link Kiwify do Vol. 05 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/PUaFO0o"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 05 (R$ 89,90)
    },
    {
      code: "06",
      category: "analista",
      roleLabel: "Analista de Suporte (Top 20 Discursivas)",
      title: "Direito",
      vagas: "5 vagas",
      salary: "R$ 10.366,00",
      pages: 79,
      maps: 5,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-06.webp",
      highlights: [
        "Direito Constitucional, Administrativo, LINDB (Arts. 20–30) e Regime Autárquico Especial da SP-ÁGUAS",
        "Improbidade Atualizada (Lei 14.230/21 — Dolo Específico e Prescrição) e Processo Paulista (10.177/98)",
        "Lei nº 14.133/21 (Mutabilidade, Sanções e Compras Sustentáveis/ESG), Bens Públicos e Mediação (13.140/15)",
        "Vade-Mécum Jurídico Grifado + 48 Questões FGV (A–E) + 3 Pareceres Discursivos c/ Espelho 20 pts"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/Gah2GV9",      // <-- Link Kiwify do Vol. 06 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/Gah2GV9"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 06 (R$ 89,90)
    },
    {
      code: "07",
      category: "analista",
      roleLabel: "Analista de Suporte (Top 16 Discursivas)",
      title: "Econômico-Financeira",
      vagas: "4 vagas",
      salary: "R$ 10.366,00",
      pages: 82,
      maps: 6,
      questions: 48,
      discursivas: 3,
      cover: "assets/covers/vol-07.webp",
      highlights: [
        "AFO, Orçamento Público (PPA, LDO, LOA), Créditos Adicionais e Receita/Despesa (Lei 4.320/64)",
        "LRF (Limites 90%/95%, RGF, Arts. 16, 17, 21 e 42) e Contabilidade Pública (MCASP: VPA/VPD e Balanços)",
        "Matemática Financeira (VPL, TIR, Payback), Custos/BDI, Pesquisa de Preços (Lei 14.133/21) e FEHIDRO (Dec. 50.667/06)",
        "12 SVGs + Cheat Sheet de Fórmulas + 48 Questões FGV (A–E) + 3 Discursivas c/ Espelho 20 pts"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/VKtsiLy",      // <-- Link Kiwify do Vol. 07 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/VKtsiLy"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 07 (R$ 89,90)
    },
    {
      code: "08",
      category: "analista",
      roleLabel: "Analista de Suporte (Top 12 Discursivas)",
      title: "Tecnologia da Informação e Ciência de Dados",
      vagas: "3 vagas + CR",
      salary: "R$ 10.366,00",
      pages: 66,
      maps: 4,
      questions: 46,
      discursivas: 3,
      cover: "assets/covers/vol-08.webp",
      highlights: [
        "Bancos Relacionais, Modelagem Dimensional (Star/Snowflake), ETL/ELT e SQL Avançado FGV (HAVING/NULL/JOINs)",
        "Python/Pandas, Estatística, Validação Cruzada e ML em Dados Desbalanceados (Precision/Recall/F1)",
        "BI, Governança de Dados (DAMA-DMBOK), LGPD no Setor Público e SIBH/SNIRH na SP-ÁGUAS",
        "APIs REST (Idempotência/OAuth2/JWT), Cloud, RPO/RTO, COBIT 2019 & ITIL 4 + 46 Questões + 3 Discursivas"
      ],
      oldPrice: "R$ 89,90",
      price: "R$ 67,00",
      kiwifyUrl: "https://pay.kiwify.com.br/zpEzfXo",      // <-- Link Kiwify do Vol. 08 avulso (R$ 67)
      comboKiwifyUrl: "https://pay.kiwify.com.br/zpEzfXo"  // <-- Link Kiwify do Combo Vol. 00 + Vol. 08 (R$ 89,90)
    }
  ]
};
