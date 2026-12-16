import { CONFIG } from '@/lib/config';
import { img } from '@/lib/asset';

/* Rodapé do site engelux.com.br (mesma estrutura, textos, links e cores do site no ar). */
export default function SiteFooter() {
  return (
<footer className="ft" aria-label="Engelux">
  <div className="ft__dentro">
    <div className="ft__topo">
      <div className="ft__marca">
        <a href="https://www.engelux.com.br/" target="_blank" rel="noopener"><img src={img("engelux-branco.svg")} width="206" height="32" alt="Engelux" loading="lazy" /></a>
        <div className="ft__fones">
          <p>Atendimento ao cliente: <a href="tel:+551138973337">(11) 3897-3337</a></p>
          <p>Fale com a Engelux: <a href="tel:+551138973333">(11) 3897-3333</a></p>
        </div>
        <div className="ft__redes ft__redes--desk"><a href="https://www.instagram.com/engeluxconstrutora/" target="_blank" rel="noopener" aria-label="Instagram da Engelux (abre em nova aba)"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a><a href="https://www.facebook.com/engeluxoficial/" target="_blank" rel="noopener" aria-label="Facebook da Engelux (abre em nova aba)"><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"/></svg></a><a href="https://www.youtube.com/c/EngeluxConstrutora" target="_blank" rel="noopener" aria-label="YouTube da Engelux (abre em nova aba)"><svg viewBox="0 0 576 512" aria-hidden="true"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg></a><a href="https://www.tiktok.com/@engeluxconstrutora" target="_blank" rel="noopener" aria-label="TikTok da Engelux (abre em nova aba)"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg></a></div>
      </div>
      <nav className="ft__nav" aria-label="Site da Engelux">
        <ul>
          <li><a className="ft__t" href="https://www.engelux.com.br/imoveis-a-venda" target="_blank" rel="noopener">Imóveis à venda</a>
            <ul>
              <li><a href="https://www.engelux.com.br/imoveis-a-venda" target="_blank" rel="noopener">Todos</a></li>
              <li><a href="https://www.engelux.com.br/imoveis-a-venda/lancamento" target="_blank" rel="noopener">Lançamento</a></li>
              <li><a href="https://www.engelux.com.br/imoveis-a-venda/em-construcao" target="_blank" rel="noopener">Em construção</a></li>
              <li><a href="https://www.engelux.com.br/imoveis-a-venda/pronto-para-morar" target="_blank" rel="noopener">Pronto para morar</a></li>
              <li><a href="https://www.engelux.com.br/his-hmp" target="_blank" rel="noopener">Unidades HIS-HMP</a></li>
            </ul>
          </li>
          <li><a className="ft__t" href="https://www.engelux.com.br/simulador" target="_blank" rel="noopener">Simulador</a></li>
          <li><a className="ft__t" href="https://www.engelux.com.br/a-engelux" target="_blank" rel="noopener">Quem somos</a>
            <ul>
              <li><a href="https://www.engelux.com.br/a-engelux" target="_blank" rel="noopener">A Engelux</a></li>
              <li><a href="https://www.engelux.com.br/portfolio" target="_blank" rel="noopener">Portfólio</a></li>
            </ul>
          </li>
          <li><a className="ft__t" href="https://www.engelux.com.br/parcerias" target="_blank" rel="noopener">Parcerias</a></li>
          <li><a className="ft__t" href="https://www.engelux.com.br/fale-conosco" target="_blank" rel="noopener">Fale conosco</a></li>
          <li><a className="ft__t" href="https://www.engelux.com.br/blog" target="_blank" rel="noopener">Blog</a></li>
          <li><a className="ft__cliente" href="https://engelux.multidadosti.com.br/login.php" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Área do cliente</a></li>
        </ul>
      </nav>
      <div className="ft__redes ft__redes--mob"><a href="https://www.instagram.com/engeluxconstrutora/" target="_blank" rel="noopener" aria-label="Instagram da Engelux (abre em nova aba)"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a><a href="https://www.facebook.com/engeluxoficial/" target="_blank" rel="noopener" aria-label="Facebook da Engelux (abre em nova aba)"><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"/></svg></a><a href="https://www.youtube.com/c/EngeluxConstrutora" target="_blank" rel="noopener" aria-label="YouTube da Engelux (abre em nova aba)"><svg viewBox="0 0 576 512" aria-hidden="true"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg></a><a href="https://www.tiktok.com/@engeluxconstrutora" target="_blank" rel="noopener" aria-label="TikTok da Engelux (abre em nova aba)"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg></a></div>
    </div>
    <hr />
    <p className="ft__base">© 2026 Engelux. Todos os direitos reservados. <a href={CONFIG.POLITICA_URL} target="_blank" rel="noopener">Política de Privacidade.</a></p>
  </div>
</footer>
  );
}
