// Tabelas usadas pelas calculadoras. Revisar TODO ANO (janeiro): salário mínimo, INSS, IRRF, DAS-MEI.
// Fontes:
// - IRRF: Receita Federal, tabelas 2026 (Lei 15.191/2025 e redutor da Lei 15.270/2025)
//   https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
// - INSS: Portaria Interministerial MPS/MF nº 13/2026
//   https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal
// - Simples Nacional (Anexos III e V, Fator R): Lei Complementar 123/2006
//   https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm
// - DAS-MEI: 5% do salário mínimo + R$ 1,00 (ICMS) e/ou R$ 5,00 (ISS)

export const TABELAS = {
  ano: 2026,
  salarioMinimo: 1621,

  inss: {
    teto: 8475.55,
    faixas: [
      { ate: 1621.0, aliquota: 0.075 },
      { ate: 2902.84, aliquota: 0.09 },
      { ate: 4354.27, aliquota: 0.12 },
      { ate: 8475.55, aliquota: 0.14 },
    ],
  },

  irrf: {
    faixas: [
      { ate: 2428.8, aliquota: 0, deduzir: 0 },
      { ate: 2826.65, aliquota: 0.075, deduzir: 182.16 },
      { ate: 3751.05, aliquota: 0.15, deduzir: 394.16 },
      { ate: 4664.68, aliquota: 0.225, deduzir: 675.49 },
      { ate: Infinity, aliquota: 0.275, deduzir: 908.73 },
    ],
    deducaoDependente: 189.59,
    descontoSimplificado: 607.2,
    // Redutor da Lei 15.270/2025, aplicado sobre o rendimento tributável bruto do mês:
    // até isentoAte o imposto zera; entre isentoAte e fimReducao: redução = a - b * rendimento.
    redutor: { isentoAte: 5000, fimReducao: 7350, a: 978.62, b: 0.133145 },
  },

  fgts: 0.08,
  proLaboreInss: 0.11,

  mei: {
    limiteAnual: 81000,
    dasServicos: 86.05,
    dasComercio: 82.05,
  },

  simples: {
    fatorR: 0.28,
    limiteAnual: 4_800_000,
    // Cada faixa: receita bruta acumulada em 12 meses (RBT12) até `ate`.
    anexoI: [
      { ate: 180_000, aliquota: 0.04, deduzir: 0 },
      { ate: 360_000, aliquota: 0.073, deduzir: 5_940 },
      { ate: 720_000, aliquota: 0.095, deduzir: 13_860 },
      { ate: 1_800_000, aliquota: 0.107, deduzir: 22_500 },
      { ate: 3_600_000, aliquota: 0.143, deduzir: 87_300 },
      { ate: 4_800_000, aliquota: 0.19, deduzir: 378_000 },
    ],
    anexoII: [
      { ate: 180_000, aliquota: 0.045, deduzir: 0 },
      { ate: 360_000, aliquota: 0.078, deduzir: 5_940 },
      { ate: 720_000, aliquota: 0.1, deduzir: 13_860 },
      { ate: 1_800_000, aliquota: 0.112, deduzir: 22_500 },
      { ate: 3_600_000, aliquota: 0.147, deduzir: 85_500 },
      { ate: 4_800_000, aliquota: 0.3, deduzir: 720_000 },
    ],
    anexoIV: [
      { ate: 180_000, aliquota: 0.045, deduzir: 0 },
      { ate: 360_000, aliquota: 0.09, deduzir: 8_100 },
      { ate: 720_000, aliquota: 0.102, deduzir: 12_420 },
      { ate: 1_800_000, aliquota: 0.14, deduzir: 39_780 },
      { ate: 3_600_000, aliquota: 0.22, deduzir: 183_780 },
      { ate: 4_800_000, aliquota: 0.33, deduzir: 828_000 },
    ],
    anexoIII: [
      { ate: 180_000, aliquota: 0.06, deduzir: 0 },
      { ate: 360_000, aliquota: 0.112, deduzir: 9_360 },
      { ate: 720_000, aliquota: 0.135, deduzir: 17_640 },
      { ate: 1_800_000, aliquota: 0.16, deduzir: 35_640 },
      { ate: 3_600_000, aliquota: 0.21, deduzir: 125_640 },
      { ate: 4_800_000, aliquota: 0.33, deduzir: 648_000 },
    ],
    anexoV: [
      { ate: 180_000, aliquota: 0.155, deduzir: 0 },
      { ate: 360_000, aliquota: 0.18, deduzir: 4_500 },
      { ate: 720_000, aliquota: 0.195, deduzir: 9_900 },
      { ate: 1_800_000, aliquota: 0.205, deduzir: 17_100 },
      { ate: 3_600_000, aliquota: 0.23, deduzir: 62_100 },
      { ate: 4_800_000, aliquota: 0.305, deduzir: 540_000 },
    ],
  },
};

// Valor ilustrativo do honorário contábil mensal do PJ no Simples.
// TODO: trocar pelo valor do plano inicial da JAD quando os planos forem definidos.
export const HONORARIO_PADRAO = 300;
