import { TABELAS } from './tabelas-2026.ts';

export interface Faixa {
  ate: number;
  aliquota: number;
  deduzir: number;
}

export interface Anexo {
  numero: number;
  slug: string;
  atividade: string;
  resumo: string;
  quem: string[];
  notas: string[];
  tabela: Faixa[];
}

const confirmarCnae =
  'O enquadramento depende do CNAE da atividade e de como a empresa é tributada. Confirme com um contador antes de decidir.';

export const ANEXOS: Anexo[] = [
  {
    numero: 1,
    slug: 'anexo-1',
    atividade: 'Comércio',
    resumo: 'Empresas que revendem mercadorias, como lojas e distribuidoras.',
    quem: ['Comércio e revenda de mercadorias, em loja física ou online.'],
    notas: [confirmarCnae],
    tabela: TABELAS.simples.anexoI,
  },
  {
    numero: 2,
    slug: 'anexo-2',
    atividade: 'Indústria',
    resumo: 'Empresas que fabricam produtos.',
    quem: ['Indústria e fabricação de produtos.'],
    notas: [confirmarCnae],
    tabela: TABELAS.simples.anexoII,
  },
  {
    numero: 3,
    slug: 'anexo-3',
    atividade: 'Serviços (com Fator R)',
    resumo: 'Parte dos serviços, e atividades do Anexo 5 que atingem o Fator R.',
    quem: [
      'Diversas atividades de prestação de serviços, como instalação, reparos e manutenção.',
      'Atividades que seriam do Anexo 5, quando a folha de pagamento (incluindo o pró-labore) chega a 28% da receita dos últimos 12 meses. É o chamado Fator R.',
    ],
    notas: [
      'O Fator R compara a folha de salários dos últimos 12 meses com a receita bruta do mesmo período. Atingindo 28% ou mais, a empresa paga pelo Anexo 3, que costuma ser mais barato.',
      confirmarCnae,
    ],
    tabela: TABELAS.simples.anexoIII,
  },
  {
    numero: 4,
    slug: 'anexo-4',
    atividade: 'Serviços específicos',
    resumo: 'Construção, vigilância, limpeza, conservação e serviços advocatícios.',
    quem: ['Construção, vigilância, limpeza e conservação, e serviços advocatícios.'],
    notas: [
      'No Anexo 4, a contribuição previdenciária patronal (CPP) não está incluída no DAS e é recolhida à parte.',
      confirmarCnae,
    ],
    tabela: TABELAS.simples.anexoIV,
  },
  {
    numero: 5,
    slug: 'anexo-5',
    atividade: 'Serviços intelectuais (sem Fator R)',
    resumo: 'Serviços técnicos e intelectuais quando a folha fica abaixo de 28% da receita.',
    quem: [
      'Atividades de serviços técnicos e intelectuais sujeitas ao Fator R, como consultoria e tecnologia, quando a folha de pagamento fica abaixo de 28% da receita dos últimos 12 meses.',
    ],
    notas: [
      'Quando o Fator R chega a 28%, a mesma atividade passa a pagar pelo Anexo 3. Por isso, o pró-labore dos sócios pode mudar o imposto devido.',
      confirmarCnae,
    ],
    tabela: TABELAS.simples.anexoV,
  },
];

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const pct = (n: number, casas = 2) =>
  `${(n * 100).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;

export function descreverFaixa(tabela: Faixa[], i: number): string {
  if (i === 0) return `Até ${brl(tabela[0].ate)}`;
  const inicio = tabela[i - 1].ate + 0.01;
  return `De ${brl(inicio)} a ${brl(tabela[i].ate)}`;
}
