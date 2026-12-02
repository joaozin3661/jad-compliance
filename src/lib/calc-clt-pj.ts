import { TABELAS } from '../data/tabelas-2026.ts';

const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

// ---------- Impostos sobre o trabalho ----------

/** INSS do empregado: alíquotas progressivas, só sobre a parcela dentro de cada faixa. */
export function calcInss(base: number): number {
  const { faixas, teto } = TABELAS.inss;
  const b = Math.min(Math.max(base, 0), teto);
  let anterior = 0;
  let total = 0;
  for (const f of faixas) {
    if (b > anterior) total += (Math.min(b, f.ate) - anterior) * f.aliquota;
    anterior = f.ate;
  }
  return r2(total);
}

/**
 * IRRF mensal 2026. Usa a dedução mais vantajosa (INSS + dependentes ou desconto simplificado)
 * e aplica o redutor da Lei 15.270/2025 sobre o rendimento bruto.
 */
export function calcIrrf(bruto: number, inssPago: number, dependentes = 0): number {
  const t = TABELAS.irrf;
  const deducoes = Math.max(inssPago + dependentes * t.deducaoDependente, t.descontoSimplificado);
  const base = Math.max(bruto - deducoes, 0);
  const faixa = t.faixas.find((f) => base <= f.ate)!;
  const imposto = Math.max(base * faixa.aliquota - faixa.deduzir, 0);

  let reducao = 0;
  if (bruto <= t.redutor.isentoAte) reducao = imposto;
  else if (bruto < t.redutor.fimReducao) reducao = Math.max(t.redutor.a - t.redutor.b * bruto, 0);

  return r2(Math.max(imposto - reducao, 0));
}

// ---------- CLT ----------

export interface MesClt {
  bruto: number;
  inss: number;
  irrf: number;
  liquido: number;
}

function mesClt(bruto: number, dependentes: number): MesClt {
  const inss = calcInss(bruto);
  const irrf = calcIrrf(bruto, inss, dependentes);
  return { bruto, inss, irrf, liquido: r2(bruto - inss - irrf) };
}

export interface ResultadoClt {
  mes: MesClt;
  liquidoAnual: number;
  fgtsAnual: number;
  beneficiosAnual: number;
  pacoteAnual: number;
  pacoteMensal: number;
}

/**
 * Ano CLT: 11 meses de salário + 1 mês de férias (salário + 1/3) + 13º.
 * O 13º usa a mesma regra de INSS/IRRF do mês (simplificação).
 */
export function calcClt(salario: number, dependentes: number, beneficiosMensais: number): ResultadoClt {
  const mes = mesClt(salario, dependentes);
  const ferias = mesClt((salario * 4) / 3, dependentes);
  const liquidoAnual = r2(11 * mes.liquido + ferias.liquido + mes.liquido);
  const fgtsAnual = r2(TABELAS.fgts * salario * (13 + 1 / 3));
  const beneficiosAnual = r2(beneficiosMensais * 12);
  const pacoteAnual = r2(liquidoAnual + fgtsAnual + beneficiosAnual);
  return { mes, liquidoAnual, fgtsAnual, beneficiosAnual, pacoteAnual, pacoteMensal: r2(pacoteAnual / 12) };
}

// ---------- PJ: Simples Nacional ----------

type Anexo = 'III' | 'V';

export function aliquotaEfetiva(anexo: Anexo, rbt12: number): number {
  const tabela = anexo === 'III' ? TABELAS.simples.anexoIII : TABELAS.simples.anexoV;
  const faixa = tabela.find((f) => rbt12 <= f.ate) ?? tabela[tabela.length - 1];
  return (rbt12 * faixa.aliquota - faixa.deduzir) / rbt12;
}

export interface CenarioSimples {
  anexo: Anexo;
  proLabore: number;
  das: number;
  inssProLabore: number;
  irrfProLabore: number;
  honorario: number;
  liquido: number;
}

function cenarioSimples(
  faturamento: number,
  anexo: Anexo,
  proLabore: number,
  honorario: number,
  dependentes: number,
): CenarioSimples {
  const das = r2(faturamento * aliquotaEfetiva(anexo, faturamento * 12));
  const inssProLabore = r2(TABELAS.proLaboreInss * Math.min(proLabore, TABELAS.inss.teto));
  const irrfProLabore = calcIrrf(proLabore, inssProLabore, dependentes);
  const liquido = r2(faturamento - das - honorario - inssProLabore - irrfProLabore);
  return { anexo, proLabore, das, inssProLabore, irrfProLabore, honorario, liquido };
}

export interface ResultadoSimples {
  escolhido: CenarioSimples;
  alternativa: CenarioSimples | null;
}

/**
 * Compara, quando faz diferença, pró-labore de 28% do faturamento (Fator R atingido, Anexo III)
 * com pró-labore de um salário mínimo (Anexo V). O lucro restante é distribuído sem imposto.
 * Retorna null se o faturamento anual passar do limite do Simples.
 */
export function calcSimples(faturamento: number, honorario: number, dependentes: number): ResultadoSimples | null {
  if (faturamento * 12 > TABELAS.simples.limiteAnual) return null;
  const minimo = TABELAS.salarioMinimo;
  const proLaboreFatorR = Math.max(TABELAS.simples.fatorR * faturamento, minimo);
  const a = cenarioSimples(faturamento, 'III', proLaboreFatorR, honorario, dependentes);
  if (TABELAS.simples.fatorR * faturamento <= minimo) return { escolhido: a, alternativa: null };
  const b = cenarioSimples(faturamento, 'V', minimo, honorario, dependentes);
  return a.liquido >= b.liquido ? { escolhido: a, alternativa: b } : { escolhido: b, alternativa: a };
}

// ---------- PJ: MEI ----------

export type AtividadeMei = 'servicos' | 'comercio';

export interface ResultadoMei {
  das: number;
  liquido: number;
}

/** null se o faturamento mensal passar do limite do MEI (R$ 81 mil por ano). */
export function calcMei(faturamento: number, atividade: AtividadeMei): ResultadoMei | null {
  if (faturamento * 12 > TABELAS.mei.limiteAnual) return null;
  const das = atividade === 'servicos' ? TABELAS.mei.dasServicos : TABELAS.mei.dasComercio;
  return { das, liquido: r2(faturamento - das) };
}

// ---------- Faturamento equivalente ----------

/** Quanto o PJ (Simples) precisa faturar por mês para ter o mesmo líquido mensal do pacote CLT. */
export function faturamentoEquivalenteSimples(alvoMensal: number, honorario: number, dependentes: number): number | null {
  const maximo = TABELAS.simples.limiteAnual / 12;
  const liquidoNoMaximo = calcSimples(maximo, honorario, dependentes)!.escolhido.liquido;
  if (liquidoNoMaximo < alvoMensal) return null;
  let lo = 0;
  let hi = maximo;
  for (let i = 0; i < 60; i++) {
    const meio = (lo + hi) / 2;
    if (calcSimples(meio, honorario, dependentes)!.escolhido.liquido >= alvoMensal) hi = meio;
    else lo = meio;
  }
  return r2(hi);
}

export function faturamentoEquivalenteMei(alvoMensal: number, atividade: AtividadeMei): number | null {
  const das = atividade === 'servicos' ? TABELAS.mei.dasServicos : TABELAS.mei.dasComercio;
  const f = r2(alvoMensal + das);
  return f * 12 <= TABELAS.mei.limiteAnual ? f : null;
}
