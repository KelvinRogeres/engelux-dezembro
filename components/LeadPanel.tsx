'use client';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CONFIG, DEMO } from '@/lib/config';
import { mascara, opcao, OPCOES, sugestaoEmail, validar, type Campo } from '@/lib/form';
import { Icone } from './Brilho';
import { useLead, type NomeForm } from './LeadProvider';

type Props = { nome: NomeForm; titulo: ReactNode; sub: string; rotulo?: string };

function Erro({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return <p className="field__error" id={id}><Icone id="alerta" tam={14} /><span>{msg}</span></p>;
}

/** Painel de cadastro. Há dois na página (hero e fechamento) lendo o mesmo estado do LeadProvider. */
export default function LeadPanel({ nome, titulo, sub, rotulo = 'Quero receber as condições' }: Props) {
  const L = useLead();
  const { estado } = L;
  const erros = L.erros[nome];
  const [ok, setOk] = useState<Partial<Record<Campo, boolean>>>({});
  const [sugestao, setSugestao] = useState('');
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const selectRef = useRef<HTMLDivElement>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const sucessoRef = useRef<HTMLDivElement>(null);
  const travado = L.enviando !== null;
  const enviandoAqui = L.enviando === nome;
  const falhou = L.falha?.form === nome;
  const id = (s: string) => `${s}-${nome}`;
  const escolhida = opcao(estado.empreendimento);

  /* fecha o select ao clicar fora ou quando o envio começa */
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => { if (!selectRef.current?.contains(e.target as Node)) setAberto(false); };
    document.addEventListener('click', fora);
    return () => document.removeEventListener('click', fora);
  }, [aberto]);
  useEffect(() => { if (travado) setAberto(false); }, [travado]);
  useEffect(() => { if (aberto) listaRef.current?.focus({ preventScroll: true }); }, [aberto]);
  useEffect(() => { if (L.enviado && L.focoSucesso === nome) sucessoRef.current?.focus({ preventScroll: true }); }, [L.enviado, L.focoSucesso, nome]);

  const abrir = () => { if (travado) return; setAtivo(Math.max(0, OPCOES.findIndex((o) => o.id === estado.empreendimento))); setAberto(true); };
  const escolher = (valor: string) => { L.escolher(valor, 'formulario'); L.iniciou(nome); setAberto(false); btnRef.current?.focus(); };
  const teclaLista = (e: KeyboardEvent) => {
    const fim = OPCOES.length - 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); setAtivo((i) => Math.min(i + 1, fim)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAtivo((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); setAtivo(0); }
    else if (e.key === 'End') { e.preventDefault(); setAtivo(fim); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(OPCOES[ativo].id); }
    else if (e.key === 'Escape') { e.preventDefault(); setAberto(false); btnRef.current?.focus(); }
    else if (e.key === 'Tab') setAberto(false);
  };
  useEffect(() => { if (aberto) document.getElementById(`opt-${nome}-${ativo}`)?.scrollIntoView({ block: 'nearest' }); }, [aberto, ativo, nome]);

  /* erro só aparece ao sair do campo (se tiver algo digitado) ou ao enviar */
  const aoSair = (k: 'nome' | 'whatsapp' | 'email') => {
    if (!estado[k].trim()) return;
    const m = validar(k, estado);
    L.setErro(nome, k, m);
    setOk((o) => ({ ...o, [k]: !m }));
    if (k === 'email') setSugestao(m ? '' : sugestaoEmail(estado.email));
  };
  const classe = (k: Campo) => `field${erros[k] ? ' has-error' : ok[k] ? ' is-ok' : ''}`;
  const aria = (k: Campo) => (erros[k] ? { 'aria-invalid': true as const, 'aria-describedby': id(`err-${k}`) } : {});

  const primeiroNome = (() => { const n = estado.nome.trim().split(/\s+/)[0] || ''; return n.charAt(0).toUpperCase() + n.slice(1); })();
  const politica = <a href={CONFIG.POLITICA_URL} target="_blank" rel="noopener">Política de Privacidade</a>;
  const [antes, depois] = CONFIG.TEXTO_CONSENTIMENTO.split('Política de Privacidade');

  return (
    <div className="painel" data-painel={nome}>
      <h2 className="painel__titulo" hidden={L.enviado}>{titulo}</h2>
      <p className="painel__sub" hidden={L.enviado}>{sub}</p>

      <form className={`form${enviandoAqui ? ' is-enviando' : ''}`} noValidate hidden={L.enviado} data-form={nome} aria-label="Cadastro para receber as condições de dezembro"
        onSubmit={(e) => { e.preventDefault(); setAberto(false); setSugestao(''); L.enviar(nome); }}>
        <div className={classe('nome')} data-field="nome">
          <label className="field__label" htmlFor={id('nome')}>Nome</label>
          <input className="input" id={id('nome')} name="nome" type="text" autoComplete="name" autoCapitalize="words" spellCheck={false} placeholder="Como podemos te chamar?" maxLength={80} required
            disabled={travado} value={estado.nome} onChange={(e) => L.setCampo(nome, 'nome', e.target.value)} onBlur={() => aoSair('nome')} {...aria('nome')} />
          <Erro id={id('err-nome')} msg={erros.nome} />
        </div>
        <div className={classe('whatsapp')} data-field="whatsapp">
          <label className="field__label" htmlFor={id('whatsapp')}>WhatsApp com DDD</label>
          <input className="input input--num" id={id('whatsapp')} name="whatsapp" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="(11) 90000-0000" maxLength={15} required
            disabled={travado} value={estado.whatsapp} onChange={(e) => L.setCampo(nome, 'whatsapp', mascara(e.target.value))} onBlur={() => aoSair('whatsapp')} {...aria('whatsapp')} />
          <Erro id={id('err-whatsapp')} msg={erros.whatsapp} />
        </div>
        <div className={classe('email')} data-field="email">
          <label className="field__label" htmlFor={id('email')}>E-mail</label>
          <input className="input" id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="voce@email.com" maxLength={120} required
            disabled={travado} value={estado.email} onChange={(e) => { setSugestao(''); L.setCampo(nome, 'email', e.target.value); }} onBlur={() => aoSair('email')} {...aria('email')} />
          <Erro id={id('err-email')} msg={erros.email} />
          {sugestao && !erros.email && (
            <p className="field__sugestao">Você quis dizer <button type="button" onClick={() => { L.setCampo(nome, 'email', sugestao); setSugestao(''); }}>{sugestao}</button>?</p>
          )}
        </div>

        {/* Select do DS Engelux: listbox acessível, não é o <select> nativo */}
        <div className="field" data-field="empreendimento" data-select ref={selectRef}>
          <span className="field__label" id={id('lbl-emp')}>Empreendimento de interesse</span>
          <button type="button" className="select__btn" id={id('emp')} ref={btnRef} aria-haspopup="listbox" aria-expanded={aberto} aria-labelledby={`${id('lbl-emp')} ${id('val-emp')}`} disabled={travado}
            onClick={() => (aberto ? setAberto(false) : abrir())}
            onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); abrir(); } }}>
            <span id={id('val-emp')} className={escolhida ? undefined : 'is-placeholder'}>{escolhida ? escolhida.rotulo : 'Escolha um ou deixe para depois'}</span>
            <Icone id="chevron" />
          </button>
          <ul className="select__list" role="listbox" aria-labelledby={id('lbl-emp')} aria-activedescendant={aberto ? `opt-${nome}-${ativo}` : undefined} tabIndex={-1} hidden={!aberto} ref={listaRef} onKeyDown={teclaLista}>
            {OPCOES.map((o, i) => (
              <li key={o.id} role="option" id={`opt-${nome}-${i}`} aria-selected={o.id === estado.empreendimento}
                className={[o.sep ? 'is-sep' : '', aberto && i === ativo ? 'is-active' : ''].filter(Boolean).join(' ') || undefined} onClick={() => escolher(o.id)}>
                <span>{o.rotulo}{o.detalhe && <small>{o.detalhe}</small>}</span><Icone id="check" />
              </li>
            ))}
          </ul>
          <input type="hidden" name="empreendimento" value={estado.empreendimento} readOnly />
        </div>

        <div className={classe('consentimento')} data-field="consentimento">
          {CONFIG.CONSENTIMENTO === 'checkbox' ? (
            <label className="check">
              <input type="checkbox" name="consentimento" id={id('consentimento')} required disabled={travado} checked={estado.consentimento} onChange={(e) => L.setCampo(nome, 'consentimento', e.target.checked)} {...aria('consentimento')} />
              <span>{antes}{politica}{depois}</span>
            </label>
          ) : (
            <p className="aviso">Ao enviar, você concorda em receber contato da Engelux e com a {politica}.</p>
          )}
          <Erro id={id('err-consentimento')} msg={erros.consentimento} />
        </div>

        <div className="form__falha" role="alert" hidden={!falhou}>
          {falhou && <><Icone id="alerta" viewBox="0 0 14 14" /><p><strong>Não conseguimos enviar agora.</strong>{L.falha!.msg}</p></>}
        </div>
        <button className="btn btn--luz btn--bloco" type="submit" disabled={travado} aria-busy={travado}>
          {enviandoAqui && <span className="gira" aria-hidden="true" />}
          <span data-rotulo>{enviandoAqui ? 'Enviando seu cadastro…' : falhou ? 'Tentar de novo' : rotulo}</span>
        </button>
        <p className="form__micro">Um especialista da Engelux entrará em contato para apresentar as opções disponíveis.</p>
      </form>

      {L.enviado && (
        <div className="sucesso" tabIndex={-1} ref={sucessoRef}>
          <svg className="sucesso__estrela" viewBox="-352 -264 704 528" aria-hidden="true"><use href="#estrela" /></svg>
          <h3 id={id('ok')}>Pronto, {primeiroNome}. <em>Recebemos seu cadastro.</em></h3>
          <p>Um especialista da Engelux vai chamar você no WhatsApp para apresentar {escolhida?.curto ? <>as condições do <strong>{escolhida.curto}</strong></> : 'as opções que combinam com você'} em dezembro.</p>
          <dl>
            <div><dt>WhatsApp</dt><dd>{estado.whatsapp}</dd></div>
            <div><dt>E-mail</dt><dd>{estado.email}</dd></div>
            <div><dt>Interesse</dt><dd>{escolhida ? escolhida.rotulo : 'Ainda estou escolhendo'}</dd></div>
          </dl>
          {DEMO && <p className="demo"><strong>Ambiente de demonstração</strong>Envio simulado: nenhum dado saiu deste navegador. Em produção, defina NEXT_PUBLIC_LEAD_ENDPOINT (veja lib/config.ts).</p>}
          <button type="button" className="sucesso__link" onClick={() => { L.corrigir(); setTimeout(() => document.getElementById(id('nome'))?.focus(), 0); }}>Algum dado errado? Corrigir</button>
        </div>
      )}
      <div className="sr" aria-live="polite" data-status>{L.status[nome]}</div>
    </div>
  );
}
