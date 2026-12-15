/* ==========================================================================
   Engelux · LP Dezembro 2026 · "O brilho de uma conquista"
   CONFIGURAÇÃO — tudo o que muda entre demonstração e produção fica aqui.
   ========================================================================== */
window.LP_CONFIG = {
  /* --- CRM / envio do lead ------------------------------------------------
     Vazio = AMBIENTE DE DEMONSTRAÇÃO: nenhum dado sai do navegador, o envio é
     simulado e o evento generate_lead NÃO é disparado.
     Em produção: URL do endpoint que recebe o lead (POST JSON) e responde 2xx
     somente quando o cadastro foi gravado de verdade. */
  LEAD_ENDPOINT: '',
  LEAD_TIMEOUT_MS: 12000,
  /* Cabeçalhos extras do endpoint (ex.: token público do formulário). */
  LEAD_HEADERS: {},
  /* Adapta o payload ao formato do CRM (Hypnobox, RD, etc.). Recebe o lead
     padrão da LP e devolve o corpo que será enviado. */
  mapPayload: function (lead) { return lead; },

  /* --- Mensuração ---------------------------------------------------------
     Vazio = só empilha os eventos em window.dataLayer (dá para conferir no
     console). Com o ID, a LP carrega o GTM. */
  GTM_ID: '',

  /* --- Identificação da campanha (vai no payload do lead) ---------------- */
  CAMPANHA: 'dezembro-2026-o-brilho-de-uma-conquista',
  ORIGEM: 'lp-dezembro-2026',

  /* --- Jurídico -----------------------------------------------------------
     'checkbox' = aceite explícito obrigatório (padrão até o jurídico definir)
     'aviso'    = texto informativo, sem caixa de seleção */
  CONSENTIMENTO: 'checkbox',
  POLITICA_URL: 'https://www.engelux.com.br/politica-de-privacidade',
  TEXTO_CONSENTIMENTO: 'Aceito que a Engelux entre em contato por WhatsApp, telefone e e-mail sobre os empreendimentos e li a Política de Privacidade.',

  /* --- Faixa de urgência no topo ------------------------------------------
     ativa: false tira a faixa.
     FIM: data do último dia da campanha (AAAA-MM-DD). Com a data, a faixa
     ganha "Faltam N dias" calculado no horário de São Paulo e some sozinha
     depois do fim. Deixe vazio até o comercial confirmar a vigência. */
  FAIXA: {
    ativa: true,
    itens: ['Última oportunidade com a tabela 2026', 'Descontos de até R$ 18 mil*', 'Condições especiais de dezembro'],
    FIM: ''
  },

  /* --- Comercial ----------------------------------------------------------
     false = a LP não mostra preço (só desconto), como nas peças aprovadas.
     true  = mostra "a partir de" quando o produto tiver o campo
             preco: { aPartirDe: 'R$ …', ref: 'tipologia, unidade' } em data.js.
             Os valores da planilha não estão no repositório (é público). */
  MOSTRAR_PRECO: false
};
