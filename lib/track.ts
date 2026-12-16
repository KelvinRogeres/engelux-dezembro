import { CONFIG, DEMO } from './config';

declare global { interface Window { dataLayer: Record<string, unknown>[] } }

/** Empilha um evento no dataLayer. Nenhum dado pessoal passa por aqui. */
export function track(evento: string, dados: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, campanha: CONFIG.CAMPANHA, ...dados });
  if (DEMO) console.info('[dataLayer]', evento, dados);
}

export const store = {
  get<T>(k: string): T | null { try { return JSON.parse(sessionStorage.getItem(k) as string) as T; } catch { return null; } },
  set(k: string, v: unknown) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* modo privado */ } },
};

/* UTMs e IDs de clique: guarda o primeiro toque da sessão e atualiza se a pessoa
   voltar por outro anúncio. Vão no payload do lead, não no analytics. */
const CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid'];
export function capturarOrigem(): Record<string, string> {
  let origem = store.get<Record<string, string>>('eng_dez_origem') || {};
  const q = new URLSearchParams(location.search);
  const novo: Record<string, string> = {};
  CHAVES.forEach((k) => { const v = q.get(k); if (v) novo[k] = v.slice(0, 200); });
  if (Object.keys(novo).length) { origem = { ...novo, landing: location.pathname }; store.set('eng_dez_origem', origem); }
  if (!origem.referrer && document.referrer) { origem.referrer = document.referrer.slice(0, 300); store.set('eng_dez_origem', origem); }
  return origem;
}
export const lerOrigem = () => store.get<Record<string, string>>('eng_dez_origem') || {};

export const reduzMovimento = () => typeof window !== 'undefined' && !!window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
