/* ==========================================================================
   Engelux · LP Dezembro 2026 · comportamento
   1. Mensuração (dataLayer, GTM, UTMs)      4. Formulário (máscara, validação,
   2. Empreendimentos (render de data.js)       persistência, envio, estados)
   3. Entradas e brilho                      5. CTA fixo no celular
   Nenhum dado pessoal vai para o dataLayer.
   ========================================================================== */
(function () {
  'use strict';
  var CFG = window.LP_CONFIG || {};
  var EMPS = (window.LP_EMPREENDIMENTOS || []).filter(function (e) { return e.ativo; });
  var DEMO = !CFG.LEAD_ENDPOINT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var reduzMovimento = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. MENSURAÇÃO
     ------------------------------------------------------------------------ */
  window.dataLayer = window.dataLayer || [];
  function track(evento, dados) {
    var p = { event: evento, campanha: CFG.CAMPANHA };
    for (var k in dados || {}) p[k] = dados[k];
    window.dataLayer.push(p);
    if (DEMO && window.console) console.info('[dataLayer]', evento, dados || '');
  }
  if (CFG.GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CFG.GTM_ID);
    document.head.appendChild(g);
  }

  /* UTMs e IDs de clique: guarda o primeiro toque da sessão e atualiza se a
     pessoa voltar por outro anúncio. Vão no payload do lead, não no analytics. */
  var CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid'];
  var origem = store.get('eng_dez_origem') || {};
  (function () {
    var q; try { q = new URLSearchParams(location.search); } catch (e) { return; }
    var novo = {}, tem = false;
    CHAVES.forEach(function (k) { var v = q.get(k); if (v) { novo[k] = v.slice(0, 200); tem = true; } });
    if (tem) { origem = novo; origem.landing = location.pathname; store.set('eng_dez_origem', origem); }
    if (!origem.referrer && document.referrer) { origem.referrer = document.referrer.slice(0, 300); store.set('eng_dez_origem', origem); }
  })();
  track('landing_page_view', { utm_source: origem.utm_source || '(direto)', utm_medium: origem.utm_medium || '(nenhum)', utm_campaign: origem.utm_campaign || '(nenhuma)' });

  /* ------------------------------------------------------------------------
     1b. FAIXA DE URGÊNCIA
     ------------------------------------------------------------------------ */
  (function () {
    var el = $('[data-faixa]'); if (!el) return;
    var F = CFG.FAIXA || {};
    var itens = (F.itens || []).slice(), fora = F.ativa === false;
    if (F.FIM) {
      /* dias corridos até o fim, pelo calendário de São Paulo */
      var hoje; try { hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()); } catch (e) { hoje = new Date().toISOString().slice(0, 10); }
      var dias = Math.round((Date.parse(F.FIM + 'T00:00:00Z') - Date.parse(hoje + 'T00:00:00Z')) / 864e5);
      if (isNaN(dias)) dias = null;
      if (dias !== null && dias < 0) fora = true;
      else if (dias === 0) itens.unshift('Último dia da campanha');
      else if (dias === 1) itens.unshift('Só até amanhã');
      else if (dias !== null) itens.unshift('Faltam ' + dias + ' dias');
    }
    if (fora || !itens.length) { el.remove(); document.documentElement.style.setProperty('--faixa', '0px'); return; }
    var estrela = '<svg viewBox="-352 -264 704 528"><use href="#estrela"/></svg>';
    var grupo = '<span class="faixa__grupo">' + itens.map(function (t) { return '<span>' + esc(t) + '</span>' + estrela; }).join('') + '</span>';
    var trilho = $('.faixa__trilho', el);
    trilho.innerHTML = grupo;
    /* repete até cobrir duas telas, em número par de grupos, para o laço de -50% não ter emenda */
    var larg = trilho.firstChild.getBoundingClientRect().width || 600;
    var n = Math.max(2, Math.ceil((Math.max(window.innerWidth, 1920) * 2) / larg)); if (n % 2) n++;
    trilho.innerHTML = new Array(n + 1).join(grupo);
    trilho.style.animationDuration = Math.round(larg * n / 2 / 42) + 's';      /* ~42 px por segundo */
    $('[data-faixa-sr]', el).textContent = itens.join('. ').replace(/\*/g, '') + '. Ir para o cadastro.';
    el.classList.add('is-on');
  })();

  /* ------------------------------------------------------------------------
     2. EMPREENDIMENTOS
     ------------------------------------------------------------------------ */
  var AVIF = !document.documentElement.hasAttribute('data-sem-avif');
  function picture(img, sizes, cls) {
    var set = function (ext) { return img.larguras.map(function (w) { return 'assets/img/' + img.base + '-' + w + '.' + ext + ' ' + w + 'w'; }).join(', '); };
    var meio = img.larguras[Math.min(1, img.larguras.length - 1)];
    return '<picture>' +
      (AVIF ? '<source type="image/avif" srcset="' + set('avif') + '" sizes="' + sizes + '">' : '') +
      '<source type="image/webp" srcset="' + set('webp') + '" sizes="' + sizes + '">' +
      '<img src="assets/img/' + img.base + '-' + meio + '.jpg" srcset="' + set('jpg') + '" sizes="' + sizes + '" width="' + img.w + '" height="' + img.h + '" alt="' + esc(img.alt) + '" loading="lazy" decoding="async" style="object-position:' + (img.pos || '50% 50%') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' +
      '</picture>';
  }
  /* Ícone de cada fato, escolhido pelo texto; sem correspondência, a estrela da campanha */
  var ICONES = [[/dorm|apartamento/i, 'cama'], [/piscina/i, 'piscina'], [/fitness|academia/i, 'fitness'], [/varanda/i, 'varanda'], [/esta[cç][aã]o|metr[oô]/i, 'trem'], [/decorado/i, 'sofa'], [/simula/i, 'calc']];
  function icone(f) {
    var id = 'estrela';
    for (var i = 0; i < ICONES.length; i++) if (ICONES[i][0].test(f)) { id = ICONES[i][1]; break; }
    return '<svg class="emp__ico" aria-hidden="true"><use href="#ico-' + id + '"/></svg>';
  }
  var lista = $('[data-emps]');
  if (lista) {
    lista.innerHTML = EMPS.map(function (e) {
      var o = e.oferta || {};
      return '<article class="emp" id="emp-' + e.id + '" data-emp="' + e.id + '" style="--cor:' + (e.cor || '#D38D61') + '" aria-labelledby="nome-' + e.id + '" data-rev>' +
        '<div class="emp__fotos">' +
          '<div class="emp__foto">' + picture(e.foto, '(min-width: 1240px) 58vw, 100vw') + '</div>' +
          (e.fachada ? '<div class="emp__fachada"' + (e.fachada.razao ? ' style="--razao:' + e.fachada.razao + '"' : '') + '>' + picture(e.fachada, '(min-width: 1240px) 240px, (min-width: 760px) 26vw, 31vw') + '</div>' : '') +
          (e.legenda ? '<p class="emp__legenda">' + esc(e.legenda) + '</p>' : '') +
        '</div>' +
        '<div class="emp__info">' +
          '<p class="emp__local"><span><i aria-hidden="true"></i>' + esc(e.bairro) + ' · ' + esc(e.regiao) + '</span><span class="emp__status">' + esc(e.status) + '</span></p>' +
          '<h3 class="emp__nome" id="nome-' + e.id + '">' + esc(e.nome) + '</h3>' +
        '</div>' +
        '<div class="emp__resto">' +
          '<p class="emp__oferta"><span class="emp__rot">' + esc(o.prefixo) + '</span><span class="emp__valor"><strong>' + esc(o.valor) + (o.asterisco ? '<sup>*</sup>' : '') + '</strong>' + (o.sufixo ? ' <small>' + esc(o.sufixo) + '</small>' : '') + '</span></p>' +
          (CFG.MOSTRAR_PRECO && e.preco ? '<p class="emp__preco">A partir de <strong>' + esc(e.preco.aPartirDe) + '</strong>* · ' + esc(e.preco.ref) + '</p>' : '') +
          '<ul class="emp__fatos">' + e.fatos.map(function (f) { return '<li>' + icone(f) + esc(f) + '</li>'; }).join('') + '</ul>' +
          '<div class="emp__acao">' +
            '<a class="btn btn--fio" href="#cadastro-final" data-escolher="' + e.id + '">' + esc(e.cta) + ' <svg class="seta" aria-hidden="true"><use href="#seta"/></svg></a>' +
            '<p class="emp__ok" role="status"><svg width="16" height="16" aria-hidden="true"><use href="#check"/></svg>' + esc(e.nome) + ' já está selecionado no seu cadastro.</p>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('') || '<p class="emps__sem">Os empreendimentos participantes serão divulgados em breve.</p>';
  }

  /* ------------------------------------------------------------------------
     3. ENTRADAS E BRILHO
     ------------------------------------------------------------------------ */
  var vistos = {};
  if ('IntersectionObserver' in window) {
    var ioRev = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ioRev.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    $$('[data-rev]').forEach(function (el) { ioRev.observe(el); });

    var ioEmp = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var id = en.target.getAttribute('data-emp');
        if (en.isIntersecting && !vistos[id]) { vistos[id] = 1; track('enterprise_view', { empreendimento: id }); ioEmp.unobserve(en.target); }
      });
    }, { threshold: 0.45 });
    $$('[data-emp]').forEach(function (el) { ioEmp.observe(el); });
  } else {
    $$('[data-rev]').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Profundidade: cada camada com data-px anda numa fração da rolagem (teto de 64 px).
     Só transform, uma escrita por quadro; desligado com prefers-reduced-motion. */
  (function () {
    var camadas = $$('[data-px]').map(function (el) {
      return { el: el, v: parseFloat(el.getAttribute('data-px')) || 0, topo: el.getAttribute('data-px-ref') === 'topo', sec: el.closest('section') || el.parentNode, y: null };
    });
    if (reduzMovimento || !camadas.length || !window.requestAnimationFrame) return;
    var marcado = false;
    function quadro() {
      marcado = false;
      var vh = window.innerHeight;
      camadas.forEach(function (c) {
        var r = c.sec.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;                 /* fora da tela: não mexe */
        var d = c.topo ? Math.max(0, -r.top) : (r.top + r.height / 2 - vh / 2) * -1;
        var y = Math.max(-64, Math.min(64, d * c.v));
        y = Math.round(y * 10) / 10;
        if (y !== c.y) { c.y = y; c.el.style.setProperty('--py', y + 'px'); }
      });
    }
    function pedir() { if (!marcado) { marcado = true; requestAnimationFrame(quadro); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir, { passive: true });
    pedir();
  })();

  /* ------------------------------------------------------------------------
     4. FORMULÁRIO
     ------------------------------------------------------------------------ */
  var OPCOES = EMPS.map(function (e) { return { id: e.id, rotulo: e.nome + ' · ' + e.bairro, curto: e.nome, detalhe: e.oferta ? (e.oferta.prefixo + ' ' + e.oferta.valor + (e.oferta.sufixo ? ' ' + e.oferta.sufixo : '')) : '' }; })
    .concat([{ id: 'ainda-escolhendo', rotulo: 'Ainda estou escolhendo', curto: '', detalhe: 'A gente ajuda você a comparar', sep: true }]);
  var opcao = function (id) { return OPCOES.filter(function (o) { return o.id === id; })[0]; };

  var estado = store.get('eng_dez_form') || {};
  estado = { nome: estado.nome || '', whatsapp: estado.whatsapp || '', email: estado.email || '', empreendimento: estado.empreendimento || '', consentimento: !!estado.consentimento };
  if (estado.empreendimento && !opcao(estado.empreendimento)) estado.empreendimento = '';
  var enviado = store.get('eng_dez_enviado') || null;   /* { lead_id, assinatura } */
  var enviando = false, comecou = false;
  var salvar = function () { store.set('eng_dez_form', estado); };

  /* Clona o formulário do topo para o fechamento, com ids próprios */
  var painelHero = $('[data-painel="hero"]');
  $$('[data-form-clone]').forEach(function (alvo) {
    var nome = alvo.getAttribute('data-form-clone');
    var c = painelHero.cloneNode(true);
    c.setAttribute('data-painel', nome);
    c.innerHTML = c.innerHTML.replace(/-hero\b/g, '-' + nome);
    $('form', c).setAttribute('data-form', nome);
    var rot = alvo.getAttribute('data-cta');
    if (rot) { $('[data-rotulo]', c).textContent = rot; $('form', c).setAttribute('data-rotulo-padrao', rot); }
    $('.painel__titulo', c).innerHTML = 'Conte o que você <em>procura.</em>';
    $('.painel__sub', c).textContent = 'Preencha e receba as condições de dezembro. Se você já começou lá em cima, seus dados estão aqui.';
    alvo.replaceWith(c);
  });
  var paineis = $$('[data-painel]');
  var forms = $$('form[data-form]');

  /* Consentimento e listas */
  var politica = esc(CFG.POLITICA_URL || '#');
  $$('[data-politica]').forEach(function (a) { a.href = CFG.POLITICA_URL || a.href; });
  forms.forEach(function (f) {
    var nome = f.getAttribute('data-form');
    var cons = $('[data-consentimento]', f);
    var txt = esc(CFG.TEXTO_CONSENTIMENTO || '').replace('Política de Privacidade', '<a href="' + politica + '" target="_blank" rel="noopener">Política de Privacidade</a>');
    if (CFG.CONSENTIMENTO === 'checkbox') {
      cons.innerHTML = '<label class="check"><input type="checkbox" name="consentimento" id="consentimento-' + nome + '" required><span>' + txt + '</span></label>';
    } else {
      cons.innerHTML = '<p class="aviso">Ao enviar, você concorda em receber contato da Engelux e com a <a href="' + politica + '" target="_blank" rel="noopener">Política de Privacidade</a>.</p>';
    }
    $('.select__list', f).innerHTML = OPCOES.map(function (o, i) {
      return '<li role="option" id="opt-' + nome + '-' + i + '" data-value="' + o.id + '" aria-selected="false"' + (o.sep ? ' class="is-sep"' : '') + '><span>' + esc(o.rotulo) + (o.detalhe ? '<small>' + esc(o.detalhe) + '</small>' : '') + '</span><svg width="16" height="16" aria-hidden="true"><use href="#check"/></svg></li>';
    }).join('');
  });

  /* Máscara de celular brasileiro: (11) 90000-0000 */
  function soDigitos(v) { return String(v || '').replace(/\D/g, ''); }
  function mascara(v) {
    var d = soDigitos(v);
    if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);   /* colou com +55 */
    if (d.length > 11 && d.charAt(0) === '0') d = d.slice(1);     /* colou com 0 do DDD */
    d = d.slice(0, 11);
    if (!d) return '';
    if (d.length < 3) return '(' + d;
    if (d.length < 7) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length < 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  /* Validação: mensagens dizem o que falta e como resolver */
  var DOMINIOS = { 'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmai.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.com.br': 'gmail.com', 'hotmail.con': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'outlook.con': 'outlook.com', 'outlok.com': 'outlook.com', 'yahoo.con': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.com.b': 'yahoo.com.br', 'icloud.con': 'icloud.com', 'uol.com': 'uol.com.br', 'bol.com': 'bol.com.br' };
  function sugestaoEmail(v) {
    var m = String(v).trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+)$/);
    return m && DOMINIOS[m[2]] ? m[1] + '@' + DOMINIOS[m[2]] : '';
  }
  var regras = {
    nome: function (v) {
      v = v.trim();
      if (!v) return 'Digite seu nome para a gente saber como te chamar.';
      if (v.length < 2 || !/[A-Za-zÀ-ÿ]{2}/.test(v)) return 'Esse nome parece incompleto. Pode conferir?';
      return '';
    },
    whatsapp: function (v) {
      var d = soDigitos(v);
      if (!d) return 'Digite seu WhatsApp com DDD para o especialista te chamar.';
      if (d.length < 11) return 'Faltam ' + (11 - d.length) + (11 - d.length === 1 ? ' número' : ' números') + '. Use DDD + os 9 dígitos do celular.';
      if (!/^[1-9][1-9]/.test(d)) return 'Esse DDD não existe. Confira os dois primeiros números.';
      if (d.charAt(2) !== '9') return 'Celular começa com 9 depois do DDD. Pode conferir?';
      if (/^(\d)\1+$/.test(d.slice(2))) return 'Esse número não parece válido. Pode conferir?';
      return '';
    },
    email: function (v) {
      v = v.trim();
      if (!v) return 'Digite seu e-mail para receber as condições.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return v.indexOf('@') < 0 ? 'Falta o @ no e-mail. Exemplo: voce@email.com' : 'Esse e-mail parece incompleto. Exemplo: voce@email.com';
      return '';
    },
    consentimento: function (v) {
      return CFG.CONSENTIMENTO === 'checkbox' && !v ? 'Marque o aceite para a Engelux poder falar com você.' : '';
    }
  };

  function campo(form, nome) { return $('[data-field="' + nome + '"]', form); }
  function mostrarErro(form, nome, msg, extraHTML) {
    var f = campo(form, nome); if (!f) return;
    var alvo = $('input:not([type=hidden]), .select__btn', f);
    var idErr = 'err-' + nome + '-' + form.getAttribute('data-form');
    var el = $('.field__error', f);
    f.classList.toggle('has-error', !!msg);
    f.classList.remove('is-ok');
    if (!msg) { if (el) el.remove(); if (alvo) { alvo.removeAttribute('aria-invalid'); alvo.removeAttribute('aria-describedby'); } return; }
    if (!el) { el = document.createElement('p'); el.className = 'field__error'; el.id = idErr; f.appendChild(el); }
    el.innerHTML = '<svg width="14" height="14" aria-hidden="true"><use href="#alerta"/></svg><span>' + esc(msg) + (extraHTML || '') + '</span>';
    if (alvo) { alvo.setAttribute('aria-invalid', 'true'); alvo.setAttribute('aria-describedby', idErr); }
  }
  function mostrarSugestao(form) {
    var f = campo(form, 'email'); var s = sugestaoEmail(estado.email); var el = $('.field__sugestao', f);
    if (!s || f.classList.contains('has-error')) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('p'); el.className = 'field__sugestao'; f.appendChild(el); }
    el.innerHTML = 'Você quis dizer <button type="button" data-usar-email="' + esc(s) + '">' + esc(s) + '</button>?';
  }

  /* Pinta os dois formulários a partir do estado único */
  function pintar(menos) {
    forms.forEach(function (f) {
      ['nome', 'whatsapp', 'email'].forEach(function (k) {
        var i = f.elements[k];
        if (i && i !== menos && i.value !== estado[k]) i.value = estado[k];
      });
      var c = f.elements.consentimento; if (c) c.checked = estado.consentimento;
      var o = opcao(estado.empreendimento);
      var val = $('.select__btn > span', f);
      val.textContent = o ? o.rotulo : 'Escolha um ou deixe para depois';
      val.classList.toggle('is-placeholder', !o);
      f.elements.empreendimento.value = estado.empreendimento;
      $$('.select__list li', f).forEach(function (li) { li.setAttribute('aria-selected', String(li.getAttribute('data-value') === estado.empreendimento)); });
    });
    $$('[data-emp]').forEach(function (a) { a.classList.toggle('is-escolhido', a.getAttribute('data-emp') === estado.empreendimento); });
  }

  function escolher(id, origemEscolha) {
    if (estado.empreendimento === id) return;
    estado.empreendimento = id; salvar(); pintar();
    if (id) track('enterprise_select', { empreendimento: id, origem: origemEscolha });
  }

  /* Select do DS (listbox acessível) */
  function fecharSelects(menos) {
    $$('[data-select]').forEach(function (f) {
      if (f === menos) return;
      $('.select__list', f).hidden = true;
      $('.select__btn', f).setAttribute('aria-expanded', 'false');
      $$('.is-active', f).forEach(function (li) { li.classList.remove('is-active'); });
    });
  }
  function ativar(lista, li) {
    $$('.is-active', lista).forEach(function (x) { x.classList.remove('is-active'); });
    if (!li) return;
    li.classList.add('is-active'); lista.setAttribute('aria-activedescendant', li.id);
    if (li.scrollIntoView) li.scrollIntoView({ block: 'nearest' });
  }
  function abrirSelect(f) {
    if (enviando) return;
    fecharSelects(f);
    var l = $('.select__list', f), b = $('.select__btn', f);
    l.hidden = false; b.setAttribute('aria-expanded', 'true');
    ativar(l, $('[aria-selected="true"]', l) || l.firstElementChild);
    l.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t.closest && t.closest('.select__btn');
    if (btn) { var f = btn.closest('[data-select]'); $('.select__list', f).hidden ? abrirSelect(f) : (fecharSelects(), 0); return; }
    var li = t.closest && t.closest('.select__list li');
    if (li) { var fs = li.closest('[data-select]'); escolher(li.getAttribute('data-value'), 'formulario'); fecharSelects(); $('.select__btn', fs).focus(); iniciou(fs.closest('form')); return; }
    if (!(t.closest && t.closest('[data-select]'))) fecharSelects();

    var usar = t.closest && t.closest('[data-usar-email]');
    if (usar) { estado.email = usar.getAttribute('data-usar-email'); salvar(); pintar(); forms.forEach(function (f) { mostrarErro(f, 'email', ''); mostrarSugestao(f); }); return; }

    var esc1 = t.closest && t.closest('[data-escolher]');
    if (esc1) {
      e.preventDefault();
      var id = esc1.getAttribute('data-escolher');
      estado.empreendimento = ''; escolher(id, 'card');
      irParaForm('final', true);
      return;
    }
    var cta = t.closest && t.closest('[data-cta]');
    if (cta && cta.tagName === 'A') {
      e.preventDefault();
      var qual = cta.getAttribute('data-cta');
      if (qual === 'hero') track('hero_cta_click', { posicao: 'hero' });
      if (qual === 'fixo') track('hero_cta_click', { posicao: 'cta_fixo' });
      if (qual === 'faixa') track('hero_cta_click', { posicao: 'faixa_topo' });
      irParaForm(qual === 'fixo' ? maisPerto() : 'hero');
      return;
    }
    var corr = t.closest && t.closest('[data-corrigir]');
    if (corr) { enviado = null; store.set('eng_dez_enviado', null); paineis.forEach(function (p) { verFormulario(p); }); pintar(); var pf = corr.closest('[data-painel]'); var pi = $('input', pf); if (pi) pi.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    var l = e.target.closest && e.target.closest('.select__list');
    var b = e.target.closest && e.target.closest('.select__btn');
    if (b && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); abrirSelect(b.closest('[data-select]')); return; }
    if (!l) return;
    var itens = $$('li', l), atual = $('.is-active', l), i = itens.indexOf(atual);
    var f = l.closest('[data-select]');
    if (e.key === 'ArrowDown') { e.preventDefault(); ativar(l, itens[Math.min(i + 1, itens.length - 1)]); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); ativar(l, itens[Math.max(i - 1, 0)]); }
    else if (e.key === 'Home') { e.preventDefault(); ativar(l, itens[0]); }
    else if (e.key === 'End') { e.preventDefault(); ativar(l, itens[itens.length - 1]); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (atual) { escolher(atual.getAttribute('data-value'), 'formulario'); iniciou(f.closest('form')); } fecharSelects(); $('.select__btn', f).focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); fecharSelects(); $('.select__btn', f).focus(); }
    else if (e.key === 'Tab') { fecharSelects(); }
  });

  function iniciou(form) {
    if (comecou) return; comecou = true;
    track('form_start', { formulario: form.getAttribute('data-form') });
  }

  forms.forEach(function (form) {
    form.addEventListener('input', function (e) {
      var i = e.target, k = i.name;
      if (!k || !(k in estado)) return;
      iniciou(form);
      if (k === 'whatsapp') {
        var fim = i.selectionStart === i.value.length;
        i.value = mascara(i.value);
        if (fim) try { i.setSelectionRange(i.value.length, i.value.length); } catch (er) {}
      }
      estado[k] = i.type === 'checkbox' ? i.checked : i.value;
      salvar(); pintar(i);
      var f = campo(form, k);
      if (f && f.classList.contains('has-error')) { var m = regras[k] ? regras[k](estado[k]) : ''; if (!m) forms.forEach(function (ff) { mostrarErro(ff, k, ''); }); }
      if (k === 'email') { var s = $('.field__sugestao', f); if (s) s.remove(); }
    });
    form.addEventListener('focusout', function (e) {
      var k = e.target.name;
      if (!regras[k] || k === 'consentimento') return;
      if (!String(estado[k]).trim()) return;               /* campo vazio só acusa erro ao enviar */
      var m = regras[k](estado[k]);
      mostrarErro(form, k, m);
      if (!m) campo(form, k).classList.add('is-ok');
      if (k === 'email') mostrarSugestao(form);
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); enviar(form); });
  });

  /* Estados do painel */
  function travar(form, sim) {
    enviando = sim;
    forms.forEach(function (f) {
      $$('input:not([type=hidden]), .select__btn', f).forEach(function (el) { el.disabled = sim; });
      var b = $('button[type=submit]', f); b.disabled = sim; b.setAttribute('aria-busy', String(sim));
      f.classList.toggle('is-enviando', sim && f === form);
      var padrao = f.getAttribute('data-rotulo-padrao') || 'Quero receber as condições';
      b.innerHTML = sim && f === form ? '<span class="gira" aria-hidden="true"></span><span data-rotulo>Enviando seu cadastro…</span>' : '<span data-rotulo>' + esc(f.hasAttribute('data-falhou') ? 'Tentar de novo' : padrao) + '</span>';
    });
  }
  function falha(form, msg) {
    var el = $('.form__falha', form);
    if (!msg) { el.hidden = true; el.innerHTML = ''; return; }
    el.innerHTML = '<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><use href="#alerta"/></svg><p><strong>Não conseguimos enviar agora.</strong>' + esc(msg) + '</p>';
    el.hidden = false;
  }
  function primeiroNome() { var n = estado.nome.trim().split(/\s+/)[0] || ''; return n.charAt(0).toUpperCase() + n.slice(1); }
  function verSucesso(painel) {
    var o = opcao(estado.empreendimento);
    var foco = o && o.curto ? 'as condições do <strong>' + esc(o.curto) + '</strong>' : 'as opções que combinam com você';
    var nome = painel.getAttribute('data-painel');
    $('.painel__titulo', painel).hidden = true; $('.painel__sub', painel).hidden = true; $('form', painel).hidden = true;
    var s = $('.sucesso', painel); if (s) s.remove();
    s = document.createElement('div'); s.className = 'sucesso'; s.setAttribute('tabindex', '-1');
    s.innerHTML =
      '<svg class="sucesso__estrela" viewBox="-352 -264 704 528" aria-hidden="true"><use href="#estrela"/></svg>' +
      '<h3 id="ok-' + nome + '">Pronto, ' + esc(primeiroNome()) + '. <em>Recebemos seu cadastro.</em></h3>' +
      '<p>Um especialista da Engelux vai chamar você no WhatsApp para apresentar ' + foco + ' em dezembro.</p>' +
      '<dl><div><dt>WhatsApp</dt><dd>' + esc(estado.whatsapp) + '</dd></div><div><dt>E-mail</dt><dd>' + esc(estado.email) + '</dd></div><div><dt>Interesse</dt><dd>' + esc(o ? o.rotulo : 'Ainda estou escolhendo') + '</dd></div></dl>' +
      (DEMO ? '<p class="demo"><strong>Ambiente de demonstração</strong>Envio simulado: nenhum dado saiu deste navegador. Em produção, configure LEAD_ENDPOINT em assets/js/config.js.</p>' : '') +
      '<button type="button" class="sucesso__link" data-corrigir>Algum dado errado? Corrigir</button>';
    painel.appendChild(s);
  }
  function verFormulario(painel) {
    var s = $('.sucesso', painel); if (s) s.remove();
    $('.painel__titulo', painel).hidden = false; $('.painel__sub', painel).hidden = false; $('form', painel).hidden = false;
  }

  function assinatura() { return [estado.nome.trim().toLowerCase(), soDigitos(estado.whatsapp), estado.email.trim().toLowerCase(), estado.empreendimento].join('|'); }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  }

  /* Camada de integração: troque só o LEAD_ENDPOINT e, se precisar, o mapPayload */
  function entregar(lead) {
    if (DEMO) {
      return new Promise(function (ok, erro) {
        var forcarErro = /[?&]demo=erro\b/.test(location.search) || /^erro@/i.test(lead.email);
        setTimeout(function () { forcarErro ? erro(new Error('falha simulada')) : ok({ demo: true }); }, 1300);
      });
    }
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = ctrl && setTimeout(function () { ctrl.abort(); }, CFG.LEAD_TIMEOUT_MS || 12000);
    var headers = { 'Content-Type': 'application/json' };
    for (var h in CFG.LEAD_HEADERS || {}) headers[h] = CFG.LEAD_HEADERS[h];
    return fetch(CFG.LEAD_ENDPOINT, { method: 'POST', headers: headers, body: JSON.stringify((CFG.mapPayload || function (x) { return x; })(lead)), signal: ctrl ? ctrl.signal : undefined, keepalive: true })
      .then(function (r) { if (t) clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); return r; });
  }

  function enviar(form) {
    if (enviando) return;                                 /* evita envio duplicado */
    fecharSelects();
    var erros = [];
    ['nome', 'whatsapp', 'email', 'consentimento'].forEach(function (k) {
      var m = regras[k](estado[k]); mostrarErro(form, k, m); if (m) erros.push(k);
    });
    var sug = $('.field__sugestao', form); if (sug && erros.indexOf('email') >= 0) sug.remove();
    if (erros.length) {
      track('form_error', { formulario: form.getAttribute('data-form'), campos: erros.join(','), tipo: 'validacao' });
      var alvo = $('.has-error input', form); if (alvo) alvo.focus();
      $('[data-status]', form.closest('[data-painel]')).textContent = erros.length === 1 ? 'Um campo precisa de atenção.' : erros.length + ' campos precisam de atenção.';
      return;
    }
    var sig = assinatura();
    if (enviado && enviado.assinatura === sig) { paineis.forEach(verSucesso); return; }   /* mesmo cadastro: não reenvia */

    var o = opcao(estado.empreendimento) || opcao('ainda-escolhendo');
    var lead = {
      lead_id: uuid(),
      nome: estado.nome.trim().replace(/\s+/g, ' '),
      whatsapp: '+55' + soDigitos(estado.whatsapp),
      email: estado.email.trim().toLowerCase(),
      empreendimento_id: o.id,
      empreendimento: o.rotulo,
      campanha: CFG.CAMPANHA, origem: CFG.ORIGEM,
      formulario: form.getAttribute('data-form'),
      consentimento: { modo: CFG.CONSENTIMENTO, aceito: CFG.CONSENTIMENTO === 'checkbox' ? !!estado.consentimento : true, texto: CFG.TEXTO_CONSENTIMENTO, data: new Date().toISOString() },
      utm: origem,
      pagina: location.origin + location.pathname,
      enviado_em: new Date().toISOString()
    };
    form.removeAttribute('data-falhou'); falha(form, ''); travar(form, true);
    var painel = form.closest('[data-painel]');
    $('[data-status]', painel).textContent = 'Enviando seu cadastro.';

    entregar(lead).then(function () {
      enviado = { lead_id: lead.lead_id, assinatura: sig }; store.set('eng_dez_enviado', enviado);
      travar(form, false);
      paineis.forEach(verSucesso);
      var s = $('.sucesso', painel); if (s) s.focus({ preventScroll: true });
      $('[data-status]', painel).textContent = 'Cadastro recebido.';
      /* generate_lead só depois da confirmação real do CRM. Em demonstração,
         o evento tem outro nome para não contaminar a conversão. */
      track(DEMO ? 'demo_lead_simulado' : 'generate_lead', { formulario: lead.formulario, empreendimento: lead.empreendimento_id, lead_id: lead.lead_id });
    }).catch(function (err) {
      form.setAttribute('data-falhou', '');
      travar(form, false);
      falha(form, navigator.onLine === false ? 'Parece que a internet caiu. Seus dados continuam aqui: é só tentar de novo quando voltar.' : 'Seus dados continuam aqui. Tente de novo em instantes.');
      track('form_error', { formulario: lead.formulario, tipo: 'envio', detalhe: String(err && err.name === 'AbortError' ? 'timeout' : (err && err.message) || 'erro').slice(0, 60) });
      $('button[type=submit]', form).focus();
    });
  }

  /* Rolagem até o formulário, sem perder o que já foi preenchido */
  function maisPerto() {
    var y = window.scrollY + window.innerHeight / 2, melhor = 'hero', d = Infinity;
    paineis.forEach(function (p) { var r = p.getBoundingClientRect(); var c = r.top + window.scrollY + r.height / 2; if (Math.abs(c - y) < d) { d = Math.abs(c - y); melhor = p.getAttribute('data-painel'); } });
    return melhor;
  }
  function irParaForm(nome, marcar) {
    var painel = $('[data-painel="' + nome + '"]') || paineis[0];
    var topo = painel.getBoundingClientRect().top + window.scrollY - Math.max(16, (window.innerHeight - painel.offsetHeight) / 2);
    window.scrollTo({ top: Math.max(0, topo), behavior: reduzMovimento ? 'auto' : 'smooth' });
    var f = $('form', painel);
    if (marcar) { var fs = campo(f, 'empreendimento'); fs.classList.remove('is-marcado'); void fs.offsetWidth; fs.classList.add('is-marcado'); }
    var vazio = ['nome', 'whatsapp', 'email'].filter(function (k) { return !String(estado[k]).trim(); })[0];
    var alvo = f.hidden ? null : (vazio ? f.elements[vazio] : $('button[type=submit]', f));
    if (alvo) setTimeout(function () { alvo.focus({ preventScroll: true }); }, reduzMovimento ? 0 : 520);
  }

  pintar();
  if (enviado && enviado.assinatura === assinatura()) paineis.forEach(verSucesso);

  /* ------------------------------------------------------------------------
     5. CTA FIXO (celular): aparece quando nenhum formulário está na tela e
        some enquanto a pessoa preenche
     ------------------------------------------------------------------------ */
  /* Chamada dos botões: quando o botão entra na tela ele "acende" (brilho que
     atravessa + halo; a seta dá um toque nos de contorno). Toca no máximo 2
     vezes por botão para não virar ruído. Desligado com redução de movimento. */
  var semMov = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!semMov && 'IntersectionObserver' in window) {
    var ioBtn = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var b = en.target, n = +(b.getAttribute('data-chamou') || 0);
        if (!en.isIntersecting) { b.classList.remove('is-chama'); return; }
        if (n >= 2 || b.disabled || b.closest('.is-escolhido, .is-enviando')) return;
        b.setAttribute('data-chamou', n + 1);
        b.classList.add('is-chama');
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.95 });
    $$('.btn').forEach(function (b) { if (!b.closest('[data-fixo]')) ioBtn.observe(b); });
  }

  var fixo = $('[data-fixo]');
  if (fixo && 'IntersectionObserver' in window) {
    var visiveis = {}, rolou = false;
    var atualizar = function () {
      var on = rolou && !Object.keys(visiveis).some(function (k) { return visiveis[k]; });   /* formulário na tela (inclusive em preenchimento) = CTA oculto */
      fixo.classList.toggle('is-on', on);
      $('a', fixo).classList.toggle('is-chama', on && !semMov);
      fixo.setAttribute('aria-hidden', String(!on));
      $('a', fixo).tabIndex = on ? 0 : -1;
    };
    var ioForm = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { visiveis[en.target.getAttribute('data-painel')] = en.isIntersecting; });
      atualizar();
    }, { threshold: 0.05 });
    paineis.forEach(function (p) { ioForm.observe(p); });
    window.addEventListener('scroll', function () { var r = window.scrollY > 120; if (r !== rolou) { rolou = r; atualizar(); } }, { passive: true });
  }
})();
