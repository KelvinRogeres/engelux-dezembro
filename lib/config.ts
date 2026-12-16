/* ==========================================================================
   Engelux · LP Dezembro 2026 · "O brilho de uma conquista"
   CONFIGURAÇÃO: tudo o que muda entre demonstração e produção fica aqui.
   Os valores sensíveis ao ambiente vêm de variáveis NEXT_PUBLIC_* (.env.local).
   ========================================================================== */
export type Lead = {
  lead_id: string; nome: string; whatsapp: string; email: string;
  empreendimento_id: string; empreendimento: string;
  campanha: string; origem: string; formulario: string;
  consentimento: { modo: string; aceito: boolean; texto: string; data: string };
  utm: Record<string, string>; pagina: string; enviado_em: string;
};

export const CONFIG = {
  /* --- CRM / envio do lead ------------------------------------------------
     Vazio = AMBIENTE DE DEMONSTRAÇÃO: nenhum dado sai do navegador, o envio é
     simulado e o evento generate_lead NÃO é disparado.
     Em produção: URL do endpoint que recebe o lead (POST JSON) e responde 2xx
     somente quando o cadastro foi gravado de verdade. */
  LEAD_ENDPOINT: process.env.NEXT_PUBLIC_LEAD_ENDPOINT || '',
  LEAD_TIMEOUT_MS: 12000,
  /* Cabeçalhos extras do endpoint (ex.: token público do formulário). */
  LEAD_HEADERS: {} as Record<string, string>,
  /* Adapta o payload ao formato do CRM (Hypnobox, RD, etc.). */
  mapPayload: (lead: Lead): unknown => lead,

  /* --- Mensuração: vazio = só empilha os eventos em window.dataLayer ------ */
  GTM_ID: process.env.NEXT_PUBLIC_GTM_ID || '',

  /* --- Identificação da campanha (vai no payload do lead) ---------------- */
  CAMPANHA: 'dezembro-2026-o-brilho-de-uma-conquista',
  ORIGEM: 'lp-dezembro-2026',

  /* --- Jurídico: 'checkbox' = aceite obrigatório · 'aviso' = só texto ----- */
  CONSENTIMENTO: 'checkbox' as 'checkbox' | 'aviso',
  POLITICA_URL: 'https://www.engelux.com.br/politica-de-privacidade',
  TEXTO_CONSENTIMENTO: 'Aceito que a Engelux entre em contato por WhatsApp, telefone e e-mail sobre os empreendimentos e li a Política de Privacidade.',

  /* --- Faixa de urgência no topo ------------------------------------------
     FIM: último dia da campanha (AAAA-MM-DD). Com a data, a faixa ganha
     "Faltam N dias" (horário de São Paulo) e some sozinha depois do fim. */
  FAIXA: {
    ativa: true,
    itens: ['Última oportunidade com a tabela 2026', 'Descontos de até R$ 18 mil*', 'Condições especiais de dezembro'],
    FIM: process.env.NEXT_PUBLIC_CAMPANHA_FIM || '',
  },

  /* --- Comercial: false = não mostra preço, só desconto ------------------- */
  MOSTRAR_PRECO: false,

  /* --- Endereço público (Open Graph precisa de URL absoluta) -------------- */
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvinrogeres.github.io/engelux-dezembro',
  /* true só no domínio final; enquanto for endereço provisório, fica noindex */
  INDEXAR: process.env.NEXT_PUBLIC_INDEXAR === 'true',
};

export const DEMO = !CONFIG.LEAD_ENDPOINT;
