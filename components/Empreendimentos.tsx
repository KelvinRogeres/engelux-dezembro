'use client';
import { useEffect, type CSSProperties } from 'react';
import { CONFIG } from '@/lib/config';
import { ATIVOS } from '@/lib/data';
import { Icone, Seta } from './Brilho';
import { useLead } from './LeadProvider';
import Picture from './Picture';

/* Ícone de cada fato, escolhido pelo texto; sem correspondência, a estrela da campanha */
const ICONES: [RegExp, string][] = [[/dorm|apartamento/i, 'cama'], [/piscina/i, 'piscina'], [/fitness|academia/i, 'fitness'], [/varanda/i, 'varanda'], [/esta[cç][aã]o|metr[oô]/i, 'trem'], [/decorado/i, 'sofa'], [/simula/i, 'calc']];
const icone = (f: string) => ICONES.find(([re]) => re.test(f))?.[1] || 'estrela';

/** Lista de empreendimentos da campanha, gerada de lib/data.ts. */
export default function Empreendimentos() {
  const { estado, escolher, irParaForm } = useLead();

  /* A classe é posta direto no DOM porque o <article> também recebe "is-in" do observador de entrada */
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-emp]').forEach((a) => a.classList.toggle('is-escolhido', a.dataset.emp === estado.empreendimento));
  }, [estado.empreendimento]);

  if (!ATIVOS.length) return <p className="emps__sem">Os empreendimentos participantes serão divulgados em breve.</p>;
  return (
    <>
      {ATIVOS.map((e) => (
        <article className="emp" id={`emp-${e.id}`} key={e.id} data-emp={e.id} style={{ '--cor': e.cor } as CSSProperties} aria-labelledby={`nome-${e.id}`} data-rev="">
          <div className="emp__fotos">
            <div className="emp__foto"><Picture imagem={e.foto} sizes="(min-width: 1240px) 58vw, 100vw" /></div>
            {e.fachada && <div className="emp__fachada" style={e.fachada.razao ? ({ '--razao': e.fachada.razao } as CSSProperties) : undefined}><Picture imagem={e.fachada} sizes="(min-width: 1240px) 240px, (min-width: 760px) 26vw, 31vw" /></div>}
            {e.legenda && <p className="emp__legenda">{e.legenda}</p>}
          </div>
          <div className="emp__info">
            <p className="emp__local"><span><i aria-hidden="true" />{e.bairro} · {e.regiao}</span><span className="emp__status">{e.status}</span></p>
            <h3 className="emp__nome" id={`nome-${e.id}`}>{e.nome}</h3>
          </div>
          <div className="emp__resto">
            <p className="emp__oferta">
              <span className="emp__rot">{e.oferta.prefixo}</span>
              <span className="emp__valor"><strong>{e.oferta.valor}{e.oferta.asterisco && <sup>*</sup>}</strong>{e.oferta.sufixo && <> <small>{e.oferta.sufixo}</small></>}</span>
            </p>
            {CONFIG.MOSTRAR_PRECO && e.preco && <p className="emp__preco">A partir de <strong>{e.preco.aPartirDe}</strong>* · {e.preco.ref}</p>}
            <ul className="emp__fatos">
              {e.fatos.map((f) => <li key={f}><svg className="emp__ico" aria-hidden="true"><use href={`#ico-${icone(f)}`} /></svg>{f}</li>)}
            </ul>
            <div className="emp__acao">
              <a className="btn btn--fio" href="#cadastro-final" data-escolher={e.id}
                onClick={(ev) => { ev.preventDefault(); escolher(e.id, 'card'); irParaForm('final', true); }}>
                {e.cta} <Seta />
              </a>
              <p className="emp__ok" role="status"><Icone id="check" />{e.nome} já está selecionado no seu cadastro.</p>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
