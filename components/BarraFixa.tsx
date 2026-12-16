'use client';
import { useEffect, useState } from 'react';
import { reduzMovimento } from '@/lib/track';
import CtaLink from './CtaLink';

/** Barra com a oferta e o botão: embaixo no celular, fina no topo a partir do tablet.
 *  Aparece quando nenhum formulário está na tela e some enquanto a pessoa preenche. */
export default function BarraFixa() {
  const [on, setOn] = useState(false);
  const [chama, setChama] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const visiveis: Record<string, boolean> = {}; let rolou = false;
    const atualizar = () => setOn(rolou && !Object.values(visiveis).some(Boolean));
    const io = new IntersectionObserver((ents) => { ents.forEach((en) => { visiveis[(en.target as HTMLElement).dataset.painel || ''] = en.isIntersecting; }); atualizar(); }, { threshold: 0.05 });
    document.querySelectorAll('[data-painel]').forEach((p) => io.observe(p));
    const aoRolar = () => { const r = window.scrollY > 120; if (r !== rolou) { rolou = r; atualizar(); } };
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', aoRolar); };
  }, []);
  useEffect(() => { setChama(on && !reduzMovimento()); }, [on]);

  return (
    <div className={`fixo${on ? ' is-on' : ''}`} data-fixo aria-hidden={!on}>
      <p className="fixo__txt"><strong>Até R$ 18 mil* de desconto</strong><span>Última oportunidade: tabela 2026</span></p>
      <CtaLink qual="fixo" className={`btn btn--luz${chama ? ' is-chama' : ''}`} tabIndex={on ? 0 : -1}>Quero conhecer</CtaLink>
    </div>
  );
}
