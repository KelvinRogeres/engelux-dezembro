'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import { CONFIG } from '@/lib/config';
import { track } from '@/lib/track';
import { useLead } from './LeadProvider';

/** Faixa de urgência do topo: letreiro contínuo. Textos e data final em lib/config.ts (FAIXA). */
export default function Faixa() {
  const F = CONFIG.FAIXA;
  const { irParaForm } = useLead();
  const [itens, setItens] = useState<string[]>(F.itens);
  const [fora, setFora] = useState(F.ativa === false || !F.itens.length);
  const [rep, setRep] = useState(1);
  const [dur, setDur] = useState<number>();
  const [on, setOn] = useState(false);
  const trilho = useRef<HTMLSpanElement>(null);

  /* "Faltam N dias", pelo calendário de São Paulo */
  useEffect(() => {
    if (!F.FIM) return;
    const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
    const dias = Math.round((Date.parse(F.FIM + 'T00:00:00Z') - Date.parse(hoje + 'T00:00:00Z')) / 864e5);
    if (Number.isNaN(dias)) return;
    if (dias < 0) setFora(true);
    else setItens([dias === 0 ? 'Último dia da campanha' : dias === 1 ? 'Só até amanhã' : `Faltam ${dias} dias`, ...F.itens]);
  }, [F.FIM, F.itens]);

  /* repete o grupo até cobrir duas telas, em número par, para o laço de -50% não ter emenda */
  useEffect(() => {
    const larg = trilho.current?.firstElementChild?.getBoundingClientRect().width || 600;
    let n = Math.max(2, Math.ceil((Math.max(window.innerWidth, 1920) * 2) / larg)); if (n % 2) n++;
    setRep(n); setDur(Math.round((larg * n) / 2 / 42)); setOn(true);          // ~42 px por segundo
  }, [itens]);

  useEffect(() => { document.documentElement.style.setProperty('--faixa', fora ? '0px' : ''); }, [fora]);
  if (fora) return null;

  return (
    <a className={`faixa${on ? ' is-on' : ''}`} href="#cadastro" data-cta="faixa"
      onClick={(e) => { e.preventDefault(); track('hero_cta_click', { posicao: 'faixa_topo' }); irParaForm('hero'); }}>
      <span className="sr">{itens.join('. ').replace(/\*/g, '')}. Ir para o cadastro.</span>
      <span className="faixa__trilho" aria-hidden="true" ref={trilho} style={dur ? { animationDuration: `${dur}s` } : undefined}>
        {Array.from({ length: rep }, (_, g) => (
          <span className="faixa__grupo" key={g}>
            {itens.map((t) => <Fragment key={t}><span>{t}</span><svg viewBox="-352 -264 704 528"><use href="#estrela" /></svg></Fragment>)}
          </span>
        ))}
      </span>
    </a>
  );
}
