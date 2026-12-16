'use client';
import type { CSSProperties, ReactNode } from 'react';
import { track } from '@/lib/track';
import { useLead } from './LeadProvider';

const POSICAO = { hero: 'hero', fixo: 'cta_fixo', faixa: 'faixa_topo' } as const;

/** Link que leva ao formulário (o mais próximo, no caso da barra fixa) e registra hero_cta_click. */
export default function CtaLink({ qual, className, children, tabIndex, style, rev }: { qual: keyof typeof POSICAO; className?: string; children: ReactNode; tabIndex?: number; style?: CSSProperties; rev?: boolean }) {
  const { irParaForm, maisPerto } = useLead();
  return (
    <a className={className} href="#cadastro" data-cta={qual} tabIndex={tabIndex} style={style} {...(rev ? { 'data-rev': '' } : {})}
      onClick={(e) => { e.preventDefault(); track('hero_cta_click', { posicao: POSICAO[qual] }); irParaForm(qual === 'fixo' ? maisPerto() : 'hero'); }}>
      {children}
    </a>
  );
}
