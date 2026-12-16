'use client';
import { useEffect } from 'react';
import { CONFIG } from '@/lib/config';
import { capturarOrigem, reduzMovimento, track } from '@/lib/track';

let jaContou = false;   // o modo estrito do React roda o efeito duas vezes em desenvolvimento

/** Comportamentos de página que não pertencem a um componente: mensuração da chegada, GTM,
 *  entrada dos blocos, parallax e a chamada dos botões. Não renderiza nada. */
export default function Efeitos() {
  useEffect(() => {
    /* 1. Chegada: UTMs, landing_page_view e GTM */
    if (!jaContou) {
      jaContou = true;
      const o = capturarOrigem();
      track('landing_page_view', { utm_source: o.utm_source || '(direto)', utm_medium: o.utm_medium || '(nenhum)', utm_campaign: o.utm_campaign || '(nenhuma)' });
      if (CONFIG.GTM_ID) {
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
        const g = document.createElement('script'); g.async = true;
        g.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CONFIG.GTM_ID);
        document.head.appendChild(g);
      }
    }
    const parado = reduzMovimento();
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
    const limpar: (() => void)[] = [];
    if (!('IntersectionObserver' in window)) { $$('[data-rev]').forEach((el) => el.classList.add('is-in')); return; }

    /* 2. Entrada dos blocos ([data-rev] ganha .is-in uma vez) */
    const ioRev = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); ioRev.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    $$('[data-rev]').forEach((el) => ioRev.observe(el));
    limpar.push(() => ioRev.disconnect());

    /* 3. enterprise_view: uma vez por empreendimento, com 45% visível */
    const vistos = new Set<string>();
    const ioEmp = new IntersectionObserver((ents) => ents.forEach((en) => {
      const id = (en.target as HTMLElement).dataset.emp || '';
      if (en.isIntersecting && !vistos.has(id)) { vistos.add(id); track('enterprise_view', { empreendimento: id }); ioEmp.unobserve(en.target); }
    }), { threshold: 0.45 });
    $$('[data-emp]').forEach((el) => ioEmp.observe(el));
    limpar.push(() => ioEmp.disconnect());

    if (!parado) {
      /* 4. Profundidade: cada camada com data-px anda numa fração da rolagem (teto de 64 px) */
      const camadas = $$('[data-px]').map((el) => ({ el, v: parseFloat(el.dataset.px || '0') || 0, topo: el.dataset.pxRef === 'topo', sec: (el.closest('section') || el.parentElement) as HTMLElement, y: null as number | null }));
      let marcado = false;
      const quadro = () => {
        marcado = false; const vh = window.innerHeight;
        camadas.forEach((c) => {
          const r = c.sec.getBoundingClientRect();
          if (r.bottom < -80 || r.top > vh + 80) return;
          const dist = c.topo ? Math.max(0, -r.top) : (r.top + r.height / 2 - vh / 2) * -1;
          const y = Math.round(Math.max(-64, Math.min(64, dist * c.v)) * 10) / 10;
          if (y !== c.y) { c.y = y; c.el.style.setProperty('--py', y + 'px'); }
        });
      };
      const pedir = () => { if (!marcado) { marcado = true; requestAnimationFrame(quadro); } };
      window.addEventListener('scroll', pedir, { passive: true }); window.addEventListener('resize', pedir, { passive: true }); pedir();
      limpar.push(() => { window.removeEventListener('scroll', pedir); window.removeEventListener('resize', pedir); });

      /* 5. Chamada dos botões: "acendem" ao entrar na tela, no máximo 2 vezes cada */
      const ioBtn = new IntersectionObserver((ents) => ents.forEach((en) => {
        const b = en.target as HTMLButtonElement, n = +(b.dataset.chamou || 0);
        if (!en.isIntersecting) { b.classList.remove('is-chama'); return; }
        if (n >= 2 || b.disabled || b.closest('.is-escolhido, .is-enviando')) return;
        b.dataset.chamou = String(n + 1); b.classList.add('is-chama');
      }), { rootMargin: '0px 0px -6% 0px', threshold: 0.95 });
      $$('.btn').forEach((b) => { if (!b.closest('[data-fixo]')) ioBtn.observe(b); });
      limpar.push(() => ioBtn.disconnect());
    }
    return () => limpar.forEach((f) => f());
  }, []);
  return null;
}
