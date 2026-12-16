'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CONFIG, DEMO, type Lead } from '@/lib/config';
import { assinatura, opcao, soDigitos, uuid, validar, VAZIO, type Campo, type Estado } from '@/lib/form';
import { lerOrigem, reduzMovimento, store, track } from '@/lib/track';

export type NomeForm = 'hero' | 'final';
type Erros = Partial<Record<Campo, string>>;
type Enviado = { lead_id: string; assinatura: string } | null;

type Ctx = {
  estado: Estado;
  enviado: boolean;                         // cadastro atual já foi recebido
  enviando: NomeForm | null;                // qual formulário está enviando
  falha: { form: NomeForm; msg: string } | null;
  erros: Record<NomeForm, Erros>;
  status: Record<NomeForm, string>;         // mensagem para leitor de tela
  focoSucesso: NomeForm | null;
  setCampo: (form: NomeForm, k: keyof Estado, v: string | boolean) => void;
  setErro: (form: NomeForm, k: Campo, msg: string) => void;
  escolher: (id: string, origem: 'card' | 'formulario') => void;
  iniciou: (form: NomeForm) => void;
  enviar: (form: NomeForm) => void;
  corrigir: () => void;
  irParaForm: (nome: NomeForm, marcar?: boolean) => void;
  maisPerto: () => NomeForm;
};
const LeadCtx = createContext<Ctx | null>(null);
export const useLead = () => { const c = useContext(LeadCtx); if (!c) throw new Error('useLead fora do LeadProvider'); return c; };

/* Camada de integração: troque só o LEAD_ENDPOINT e, se precisar, o mapPayload (lib/config.ts). */
function entregar(lead: Lead): Promise<unknown> {
  if (DEMO) {
    return new Promise((ok, erro) => {
      const forcarErro = /[?&]demo=erro\b/.test(location.search) || /^erro@/i.test(lead.email);
      setTimeout(() => (forcarErro ? erro(new Error('falha simulada')) : ok({ demo: true })), 1300);
    });
  }
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), CONFIG.LEAD_TIMEOUT_MS);
  return fetch(CONFIG.LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', ...CONFIG.LEAD_HEADERS }, body: JSON.stringify(CONFIG.mapPayload(lead)), signal: ctrl.signal, keepalive: true })
    .then((r) => { clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); return r; });
}

export default function LeadProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(VAZIO);
  const [registro, setRegistro] = useState<Enviado>(null);
  const [enviando, setEnviando] = useState<NomeForm | null>(null);
  const [falha, setFalha] = useState<Ctx['falha']>(null);
  const [erros, setErros] = useState<Record<NomeForm, Erros>>({ hero: {}, final: {} });
  const [status, setStatus] = useState<Record<NomeForm, string>>({ hero: '', final: '' });
  const [focoSucesso, setFocoSucesso] = useState<NomeForm | null>(null);
  const comecou = useRef(false);
  const pronto = useRef(false);
  const ref = useRef(estado); ref.current = estado;
  const travado = useRef(false);

  /* Recupera o que a pessoa já digitou nesta sessão (depois da hidratação, para o HTML estático bater) */
  useEffect(() => {
    const s = store.get<Partial<Estado>>('eng_dez_form') || {};
    const e: Estado = { nome: s.nome || '', whatsapp: s.whatsapp || '', email: s.email || '', empreendimento: s.empreendimento && opcao(s.empreendimento) ? s.empreendimento : '', consentimento: !!s.consentimento };
    setEstado(e); setRegistro(store.get<Enviado>('eng_dez_enviado')); pronto.current = true;
  }, []);
  useEffect(() => { if (pronto.current) store.set('eng_dez_form', estado); }, [estado]);

  const iniciou = useCallback((form: NomeForm) => { if (comecou.current) return; comecou.current = true; track('form_start', { formulario: form }); }, []);

  const setErro = useCallback((form: NomeForm, k: Campo, msg: string) => setErros((a) => ({ ...a, [form]: { ...a[form], [k]: msg } })), []);

  const setCampo = useCallback((form: NomeForm, k: keyof Estado, v: string | boolean) => {
    iniciou(form);
    const novo = { ...ref.current, [k]: v } as Estado;
    setEstado(novo);
    /* erro some dos dois formulários assim que o valor fica válido */
    if (k !== 'empreendimento' && !validar(k as Campo, novo)) setErros((a) => ({ hero: { ...a.hero, [k]: '' }, final: { ...a.final, [k]: '' } }));
  }, [iniciou]);

  const escolher = useCallback((id: string, origem: 'card' | 'formulario') => {
    if (ref.current.empreendimento === id && origem !== 'card') return;
    setEstado({ ...ref.current, empreendimento: id });
    if (id) track('enterprise_select', { empreendimento: id, origem });
  }, []);

  const irParaForm = useCallback((nome: NomeForm, marcar?: boolean) => {
    const painel = document.querySelector<HTMLElement>(`[data-painel="${nome}"]`) || document.querySelector<HTMLElement>('[data-painel]');
    if (!painel) return;
    const parado = reduzMovimento();
    const topo = painel.getBoundingClientRect().top + window.scrollY - Math.max(16, (window.innerHeight - painel.offsetHeight) / 2);
    window.scrollTo({ top: Math.max(0, topo), behavior: parado ? 'auto' : 'smooth' });
    const f = painel.querySelector<HTMLFormElement>('form');
    if (!f) return;
    if (marcar) { const fs = f.querySelector<HTMLElement>('[data-field="empreendimento"]'); if (fs) { fs.classList.remove('is-marcado'); void fs.offsetWidth; fs.classList.add('is-marcado'); } }
    const e = ref.current;
    const vazio = (['nome', 'whatsapp', 'email'] as const).find((k) => !e[k].trim());
    const alvo = f.hidden ? null : vazio ? (f.elements.namedItem(vazio) as HTMLElement | null) : f.querySelector<HTMLElement>('button[type=submit]');
    if (alvo) setTimeout(() => alvo.focus({ preventScroll: true }), parado ? 0 : 520);
  }, []);

  const maisPerto = useCallback((): NomeForm => {
    const y = window.scrollY + window.innerHeight / 2; let melhor: NomeForm = 'hero', dist = Infinity;
    document.querySelectorAll<HTMLElement>('[data-painel]').forEach((p) => { const r = p.getBoundingClientRect(); const c = r.top + window.scrollY + r.height / 2; if (Math.abs(c - y) < dist) { dist = Math.abs(c - y); melhor = p.dataset.painel as NomeForm; } });
    return melhor;
  }, []);

  const enviar = useCallback((form: NomeForm) => {
    if (travado.current) return;                              // evita envio duplicado
    const e = ref.current;
    const novos: Erros = {}; const com: Campo[] = [];
    (['nome', 'whatsapp', 'email', 'consentimento'] as Campo[]).forEach((k) => { const m = validar(k, e); novos[k] = m; if (m) com.push(k); });
    setErros((a) => ({ ...a, [form]: novos }));
    if (com.length) {
      track('form_error', { formulario: form, campos: com.join(','), tipo: 'validacao' });
      setStatus((s) => ({ ...s, [form]: com.length === 1 ? 'Um campo precisa de atenção.' : `${com.length} campos precisam de atenção.` }));
      setTimeout(() => document.querySelector<HTMLElement>(`[data-painel="${form}"] .has-error input`)?.focus(), 0);
      return;
    }
    const sig = assinatura(e);
    if (registro && registro.assinatura === sig) return;      // mesmo cadastro: não reenvia (o painel já mostra o resumo)

    const o = opcao(e.empreendimento) || opcao('ainda-escolhendo')!;
    const agora = new Date().toISOString();
    const lead: Lead = {
      lead_id: uuid(),
      nome: e.nome.trim().replace(/\s+/g, ' '),
      whatsapp: '+55' + soDigitos(e.whatsapp),
      email: e.email.trim().toLowerCase(),
      empreendimento_id: o.id, empreendimento: o.rotulo,
      campanha: CONFIG.CAMPANHA, origem: CONFIG.ORIGEM, formulario: form,
      consentimento: { modo: CONFIG.CONSENTIMENTO, aceito: CONFIG.CONSENTIMENTO === 'checkbox' ? !!e.consentimento : true, texto: CONFIG.TEXTO_CONSENTIMENTO, data: agora },
      utm: lerOrigem(), pagina: location.origin + location.pathname, enviado_em: agora,
    };
    travado.current = true; setFalha(null); setEnviando(form);
    setStatus((s) => ({ ...s, [form]: 'Enviando seu cadastro.' }));

    entregar(lead).then(() => {
      const reg = { lead_id: lead.lead_id, assinatura: sig };
      store.set('eng_dez_enviado', reg); setRegistro(reg);
      travado.current = false; setEnviando(null); setFocoSucesso(form);
      setStatus((s) => ({ ...s, [form]: 'Cadastro recebido.' }));
      /* generate_lead só depois da confirmação real do CRM. Em demonstração,
         o evento tem outro nome para não contaminar a conversão. */
      track(DEMO ? 'demo_lead_simulado' : 'generate_lead', { formulario: lead.formulario, empreendimento: lead.empreendimento_id, lead_id: lead.lead_id });
    }).catch((err: Error) => {
      travado.current = false; setEnviando(null);
      setFalha({ form, msg: navigator.onLine === false ? 'Parece que a internet caiu. Seus dados continuam aqui: é só tentar de novo quando voltar.' : 'Seus dados continuam aqui. Tente de novo em instantes.' });
      track('form_error', { formulario: form, tipo: 'envio', detalhe: String(err?.name === 'AbortError' ? 'timeout' : err?.message || 'erro').slice(0, 60) });
      setTimeout(() => document.querySelector<HTMLElement>(`[data-painel="${form}"] button[type=submit]`)?.focus(), 0);
    });
  }, [registro]);

  const corrigir = useCallback(() => { store.set('eng_dez_enviado', null); setRegistro(null); setFocoSucesso(null); }, []);

  const enviado = !!registro && registro.assinatura === assinatura(estado);
  const valor = useMemo<Ctx>(() => ({ estado, enviado, enviando, falha, erros, status, focoSucesso, setCampo, setErro, escolher, iniciou, enviar, corrigir, irParaForm, maisPerto }),
    [estado, enviado, enviando, falha, erros, status, focoSucesso, setCampo, setErro, escolher, iniciou, enviar, corrigir, irParaForm, maisPerto]);
  return <LeadCtx.Provider value={valor}>{children}</LeadCtx.Provider>;
}
