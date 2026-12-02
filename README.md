# JAD Compliance — site institucional

Site institucional e de captação da **JAD Compliance** (Mentoring • Controller), consultoria contábil e de compliance
de Fortaleza/CE. A conversão principal é o clique no WhatsApp.

**Site no ar:** https://jad-compliance.pages.dev/

> Projeto feito sob encomenda para a JAD Compliance, com autorização da empresa para exibição neste portfólio.
> Textos, logos e fotos pertencem à JAD e não devem ser reutilizados.

## O que tem

- Páginas institucionais e de serviço: Home, Sobre nós, Mentoring e Controller, Contato, Certificado Digital,
  Endereço Fiscal, Abertura de empresa, Migrar para MEI e Política de Privacidade (LGPD).
- Simples Nacional: visão geral e páginas dos Anexos 1 a 5.
- **Calculadora CLT x PJ**, em JavaScript/TypeScript puro e sem back-end. A lógica fica em
  [`src/lib/calc-clt-pj.ts`](src/lib/calc-clt-pj.ts) e as tabelas de INSS e IR de 2026 em
  [`src/data/tabelas-2026.ts`](src/data/tabelas-2026.ts) (precisam de revisão a cada ano).
- Botão flutuante de WhatsApp, cabeçalho com submenus, rodapé e página 404.

## Tecnologias

- [Astro](https://astro.build/) 7 (site estático)
- [Tailwind CSS](https://tailwindcss.com/) 4
- TypeScript
- Hospedagem: Cloudflare Pages

## Como rodar

Requer Node.js 20 ou mais recente.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve o build localmente
```

## Estrutura

```
src/
├── components/   Header, Footer, botão de WhatsApp, hero, faixa de CTA
├── data/         dados do site, anexos do Simples e tabelas de 2026
├── layouts/      layout base e layout de página de serviço
├── lib/          lógica da calculadora CLT x PJ
├── pages/        uma rota por arquivo
└── styles/       estilos globais e tokens da marca
public/           logos e fotos da equipe
```

## Status

Faltam a calculadora do Simples Nacional, a página de Trocar de contabilidade, Planos e Ouvidoria. As duas últimas
dependem de definições da empresa.

## Aviso

As calculadoras fornecem estimativas e não substituem a orientação de um contador.
