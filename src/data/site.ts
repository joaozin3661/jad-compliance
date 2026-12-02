// Dados centrais do site. Para trocar telefone, redes ou menu, edite só aqui.
// Fonte dos dados da empresa: cartão CNPJ emitido em 14/10/2026 e documento de informações respondido pela JAD.

export const SITE = {
  // Enquanto for protótipo, mantenha false para o Google não listar o site. Troque para true ao publicar de verdade.
  indexar: false,
  name: 'JAD Compliance',
  tagline: 'Mentoring • Controller',
  city: 'Fortaleza | CE',

  // Dados cadastrais (cartão CNPJ)
  legalName: 'Simone Brito Barros Soares',
  tradeName: 'JAD Compliance, Mentoring e Controller',
  cnpj: '33.720.892/0001-54',
  street: 'Av. Santos Dumont, 6740, sala 1012',
  district: 'Coco',
  cityName: 'Fortaleza',
  state: 'CE',
  zip: '60.192-022',

  // Contato
  whatsappNumber: '558581047181', // confirmado pela JAD: o número não tem o 9 na frente
  whatsappDisplay: '+55 85 8104-7181',
  email: 'contato@jadcompliance.com.br', // depende de o domínio estar ativo
  hours: 'Atendimento de segunda a sexta, das 9h às 17h',
  presencial: 'Atendimento presencial somente com agendamento prévio.',
  instagram: 'https://instagram.com/jad.compliance',
  instagramHandle: '@jad.compliance',
  linktree: 'https://linktr.ee/JadCompliance',
  linkedin: 'https://www.linkedin.com/in/simone-brito-barros/',
  linkedinEster: 'https://www.linkedin.com/in/ester-brito-soares-790b09356/',

  // Responsável técnica (confirmar a grafia do registro e se a empresa tem registro próprio no CRC-CE)
  accountant: 'Simone Brito Barros Soares',
  crc: 'CRC RJ 099619-0 O-T-CE',
};

export const enderecoCompleto = `${SITE.street}, ${SITE.district}, ${SITE.cityName}/${SITE.state}, CEP ${SITE.zip}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.street}, ${SITE.district}, ${SITE.cityName} - ${SITE.state}, ${SITE.zip}`,
)}`;

export const wa = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const services: NavItem[] = [
  { label: 'Mentoring e Controller', href: '/mentoring-e-controller' },
  { label: 'Abertura de empresa', href: '/abertura-de-empresa' },
  { label: 'Migrar para MEI', href: '/migrar-para-mei' },
  { label: 'Trocar de contabilidade', href: '/trocar-de-contabilidade' },
  { label: 'Certificado Digital', href: '/certificado-digital' },
  { label: 'Endereço Fiscal', href: '/endereco-fiscal' },
];

export const simples: NavItem[] = [
  { label: 'Anexo 1 · Comércio', href: '/simples-nacional/anexo-1' },
  { label: 'Anexo 2 · Indústria', href: '/simples-nacional/anexo-2' },
  { label: 'Anexo 3 · Serviços (Fator R)', href: '/simples-nacional/anexo-3' },
  { label: 'Anexo 4 · Serviços específicos', href: '/simples-nacional/anexo-4' },
  { label: 'Anexo 5 · Serviços intelectuais', href: '/simples-nacional/anexo-5' },
];

export const nav: NavItem[] = [
  { label: 'Sobre nós', href: '/sobre-nos' },
  { label: 'Serviços', href: '#', children: services },
  { label: 'Simples Nacional', href: '/simples-nacional', children: simples },
  { label: 'Calculadora CLT x PJ', href: '/calculadora-clt-pj' },
  { label: 'Planos', href: '/planos' },
];
