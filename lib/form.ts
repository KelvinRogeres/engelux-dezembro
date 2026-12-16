import { CONFIG } from './config';
import { ATIVOS } from './data';

export type Estado = { nome: string; whatsapp: string; email: string; empreendimento: string; consentimento: boolean };
export type Campo = 'nome' | 'whatsapp' | 'email' | 'consentimento';
export const VAZIO: Estado = { nome: '', whatsapp: '', email: '', empreendimento: '', consentimento: false };

export type Opcao = { id: string; rotulo: string; curto: string; detalhe: string; sep?: boolean };
export const OPCOES: Opcao[] = [
  ...ATIVOS.map((e) => ({ id: e.id, rotulo: `${e.nome} · ${e.bairro}`, curto: e.nome, detalhe: `${e.oferta.prefixo} ${e.oferta.valor}${e.oferta.sufixo ? ' ' + e.oferta.sufixo : ''}` })),
  { id: 'ainda-escolhendo', rotulo: 'Ainda estou escolhendo', curto: '', detalhe: 'A gente ajuda você a comparar', sep: true },
];
export const opcao = (id: string) => OPCOES.find((o) => o.id === id);

export const soDigitos = (v: string) => String(v || '').replace(/\D/g, '');

/** Máscara de celular brasileiro: (11) 90000-0000 */
export function mascara(v: string) {
  let d = soDigitos(v);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);   // colou com +55
  if (d.length > 11 && d.charAt(0) === '0') d = d.slice(1);  // colou com 0 do DDD
  d = d.slice(0, 11);
  if (!d) return '';
  if (d.length < 3) return '(' + d;
  if (d.length < 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length < 11) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const DOMINIOS: Record<string, string> = { 'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmai.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.com.br': 'gmail.com', 'hotmail.con': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'outlook.con': 'outlook.com', 'outlok.com': 'outlook.com', 'yahoo.con': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.com.b': 'yahoo.com.br', 'icloud.con': 'icloud.com', 'uol.com': 'uol.com.br', 'bol.com': 'bol.com.br' };
export function sugestaoEmail(v: string) {
  const m = String(v).trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+)$/);
  return m && DOMINIOS[m[2]] ? `${m[1]}@${DOMINIOS[m[2]]}` : '';
}

/** Validação: as mensagens dizem o que falta e como resolver. Vazio = sem erro. */
export function validar(k: Campo, e: Estado): string {
  if (k === 'nome') {
    const v = e.nome.trim();
    if (!v) return 'Digite seu nome para a gente saber como te chamar.';
    if (v.length < 2 || !/[A-Za-zÀ-ÿ]{2}/.test(v)) return 'Esse nome parece incompleto. Pode conferir?';
    return '';
  }
  if (k === 'whatsapp') {
    const d = soDigitos(e.whatsapp);
    if (!d) return 'Digite seu WhatsApp com DDD para o especialista te chamar.';
    if (d.length < 11) return `Faltam ${11 - d.length}${11 - d.length === 1 ? ' número' : ' números'}. Use DDD + os 9 dígitos do celular.`;
    if (!/^[1-9][1-9]/.test(d)) return 'Esse DDD não existe. Confira os dois primeiros números.';
    if (d.charAt(2) !== '9') return 'Celular começa com 9 depois do DDD. Pode conferir?';
    if (/^(\d)\1+$/.test(d.slice(2))) return 'Esse número não parece válido. Pode conferir?';
    return '';
  }
  if (k === 'email') {
    const v = e.email.trim();
    if (!v) return 'Digite seu e-mail para receber as condições.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return v.indexOf('@') < 0 ? 'Falta o @ no e-mail. Exemplo: voce@email.com' : 'Esse e-mail parece incompleto. Exemplo: voce@email.com';
    return '';
  }
  return CONFIG.CONSENTIMENTO === 'checkbox' && !e.consentimento ? 'Marque o aceite para a Engelux poder falar com você.' : '';
}

export const assinatura = (e: Estado) => [e.nome.trim().toLowerCase(), soDigitos(e.whatsapp), e.email.trim().toLowerCase(), e.empreendimento].join('|');

export function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); });
}
