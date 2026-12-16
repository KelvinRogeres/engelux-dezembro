/* ==========================================================================
   EMPREENDIMENTOS DA CAMPANHA
   Para incluir, tirar ou atualizar um produto, edite só esta lista.
   - ativo: false  → some da página e do formulário (os dados ficam guardados)
   - a ordem da lista é a ordem na página
   Fontes de cada dado estão no README (seção "Informações comerciais").
   ========================================================================== */
export type Imagem = { base: string; larguras: number[]; w: number; h: number; alt: string; pos?: string; razao?: string };
export type Empreendimento = {
  id: string; ativo: true; nome: string; bairro: string; regiao: string; status: string; cor: string;
  oferta: { prefixo: string; valor: string; sufixo?: string; asterisco?: boolean };
  nota?: string; fatos: string[]; cta: string;
  foto: Imagem; fachada?: Imagem; legenda?: string;
  preco?: { aPartirDe: string; ref: string };
};

/** Fora da campanha: ficam guardados só com o básico. Para ativar, complete os campos de Empreendimento. */
export type Inativo = { ativo: false } & Partial<Omit<Empreendimento, 'ativo'>>;

export const EMPREENDIMENTOS: (Empreendimento | Inativo)[] = [
  {
    id: 'terranoa-lapa',
    ativo: true,
    nome: 'Terranoá',
    bairro: 'Lapa',
    regiao: 'Zona Oeste',
    status: 'Em construção',
    cor: '#C4573F',                         /* acento do produto */
    oferta: { prefixo: 'Dezembro com até', valor: 'R$ 18 mil', sufixo: 'de desconto', asterisco: true },
    nota: 'Desconto máximo em unidades selecionadas.',
    fatos: [
      'Mais de 25 itens de lazer',
      '2 dorms. com varanda e vaga de garagem',
      'Piscina, campo gramado e quadra de beach tennis',
      'Área fitness equipada'
    ],
    cta: 'Tenho interesse no Terranoá',
    foto: { base: 'terranoa-beach', larguras: [640, 1000, 1600, 2400], w: 2400, h: 1350, alt: 'Perspectiva artística da quadra de beach tennis do Terranoá, com jardins e as torres ao fundo.', pos: '50% 60%' },
    fachada: { base: 'terranoa-fachada', larguras: [420, 700, 1100], w: 1100, h: 1729, alt: 'Perspectiva artística da fachada da torre do Terranoá.', pos: '50% 30%' },
    legenda: 'Perspectivas artísticas da quadra de beach tennis e da fachada.'
  },
  {
    id: 'aura-jacana',
    ativo: true,
    nome: 'Aura',
    bairro: 'Jaçanã',
    regiao: 'Zona Norte',
    status: 'Lançamento',
    cor: '#9A6BD0',
    oferta: { prefixo: 'Dezembro com', valor: 'R$ 2 mil', sufixo: 'de desconto', asterisco: true },
    nota: '',
    fatos: [
      'Apartamentos de 1 e 2 dormitórios',
      'Opções com varanda',
      'Decorado para você conhecer',
      'Simulação gratuita'
    ],
    cta: 'Tenho interesse no Aura',
    foto: { base: 'aura-praca', larguras: [560, 800, 1200], w: 1200, h: 759, alt: 'Perspectiva ilustrada da praça contemplativa do Aura, com árvores floridas e bancos.', pos: '50% 55%' },
    fachada: { base: 'aura-fachada', larguras: [420, 700, 1200, 1511], w: 1511, h: 1080, alt: 'Perspectiva ilustrada da fachada do Aura Jaçanã.', pos: '52% 50%', razao: '6 / 5' },
    legenda: 'Perspectivas ilustradas da praça contemplativa e da fachada.'
  },
  {
    id: 'solaris-jd-guedala',
    ativo: true,
    nome: 'Solaris',
    bairro: 'Jardim Guedala',
    regiao: 'Zona Sul',
    status: 'Lançamento',
    cor: '#E9B44C',
    oferta: { prefixo: 'Dezembro com', valor: 'R$ 10 mil', sufixo: 'de desconto', asterisco: true },
    nota: '',
    fatos: [
      'Ao lado da Estação São Paulo-Morumbi',
      'Apartamentos de 1 e 2 dormitórios com varanda',
      'Piscina, quadra e lounge no rooftop',
      'Simulação gratuita'
    ],
    cta: 'Tenho interesse no Solaris',
    foto: { base: 'solaris-piscina', larguras: [640, 1000, 1600, 2400], w: 2400, h: 1446, alt: 'Perspectiva ilustrada da piscina do Solaris, com deck e espreguiçadeiras.', pos: '50% 55%' },
    fachada: { base: 'solaris-fachada', larguras: [420, 700, 1100], w: 1100, h: 1158, alt: 'Perspectiva ilustrada da fachada do Solaris ao entardecer.', pos: '60% 45%' },
    legenda: 'Perspectivas ilustradas da piscina e da fachada.'
  },

  /* ----------------------------------------------------------------------
     Na planilha "Fluxos e valores de anúncio - DEZEMBRO" também há abas de
     Marco, Vitto, Golden e Ayna. Ficam desligados até o comercial confirmar
     se entram na campanha (faltam fotos tratadas e textos de cada um).
     ---------------------------------------------------------------------- */
  { id: 'marco-butanta', ativo: false, nome: 'Marco', bairro: 'Butantã', regiao: 'Zona Oeste', status: 'Em construção' },
  { id: 'vitto-santa-cecilia', ativo: false, nome: 'Vitto', bairro: 'Santa Cecília', regiao: 'Centro', status: 'Em construção' },
  { id: 'golden-life-tatuape', ativo: false, nome: 'Golden Life', bairro: 'Tatuapé', regiao: 'Zona Leste', status: 'Em construção' },
  { id: 'ayna-ipiranga', ativo: false, nome: 'Ayna', bairro: 'Ipiranga', regiao: 'Zona Sul', status: 'Em construção' }
];

/** Só os que estão na campanha, na ordem da página. */
export const ATIVOS = EMPREENDIMENTOS.filter((e): e is Empreendimento => e.ativo === true && !!e.foto);
