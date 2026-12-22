// =====================================================================
// Blog Seu Gramado: menu, orçamento, índice do artigo, busca, filtros,
// calculadora de placas, vídeos e compartilhar.
// =====================================================================
(function () {
  const SG = window.SG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const num = v => parseFloat(String(v || '').replace(',', '.'));
  const fmt = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

  // ---------- Menu do celular ----------
  const ab = $('.abre'), gav = $('#gaveta');
  if (ab && gav) {
    ab.addEventListener('click', () => { const a = gav.classList.toggle('aberta'); ab.setAttribute('aria-expanded', a); });
    gav.addEventListener('click', e => { if (e.target.closest('a')) { gav.classList.remove('aberta'); ab.setAttribute('aria-expanded', 'false'); } });
  }

  // ---------- Janela de orçamento ----------
  const jan = $('#janela'), form = $('#orc');
  const abrir = (m2) => {
    if (!jan) return;
    if (m2 && form) form.m2.value = m2;
    jan.hidden = false; form && form.nome.focus();
  };
  const fechar = () => { if (jan) jan.hidden = true; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-orc]');
    if (!b) return;
    e.preventDefault();
    let m2 = '';
    if (b.hasAttribute('data-calc-orc')) { const c = b.closest('[data-calc]'); m2 = c && c.dataset.compra || ''; }
    abrir(m2);
  });
  if (jan) {
    jan.addEventListener('click', e => { if (e.target === jan || e.target.closest('.x')) fechar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !jan.hidden) fechar(); });
  }
  if (form) {
    form.m2.addEventListener('input', () => {
      const m = num(form.m2.value);
      $('#avisoOrc').textContent = m > 0 && m < 100 ? 'O pedido mínimo é de 100 m² em Sorocaba e região e de 500 m² no resto do Brasil.' : m >= 100 && m < 500 ? 'Entregamos essa metragem em Sorocaba e região. No resto do Brasil, o pedido mínimo é de 500 m².' : '';
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.botcheck.checked) return;
      const f = Object.fromEntries(new FormData(form));
      const msg = `Oi, Seu Gramado! Vim pelo blog (${SG.origem}) e quero um orçamento.\nNome ${f.nome}\nEntrega em ${f.cidade}\nMetragem ${f.m2} m²\nGrama ${f.grama}\nPrazo ${f.prazo}\nÉ para ${f.para}`;
      const link = 'https://wa.me/' + SG.whatsapp + '?text=' + encodeURIComponent(msg);
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Enviando...';
      const envio = SG.web3forms ? fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: SG.web3forms, subject: 'Novo pedido de orçamento pelo blog: ' + f.nome, from_name: 'Blog Seu Gramado',
          'Nome': f.nome, 'Cidade e CEP': f.cidade, 'Metragem (m²)': f.m2, 'Tipo de grama': f.grama, 'Para quando': f.prazo, 'É para': f.para,
          'Origem': 'Blog · ' + SG.origem, 'Página': SG.url })
      }).catch(() => null) : Promise.resolve(null);
      window.open(link, '_blank', 'noopener');
      await envio;
      form.outerHTML = `<p class="ok">Prontinho! Recebemos o seu pedido.</p><p class="apoio" style="margin:8px 0 0">Abrimos o WhatsApp com a mensagem pronta. É só apertar enviar que a gente responde com o valor. Se não abriu, <a href="${link}" target="_blank" rel="noopener">clique aqui</a>.</p>`;
    });
  }

  // ---------- Índice automático do artigo ----------
  const texto = $('#texto'), lista = $('#listaIndice');
  if (texto && lista) {
    const titulos = $$('h2', texto).concat($$('#perguntas-frequentes > h2'));
    if (titulos.length < 2) { const ind = $('#indice'); ind && ind.remove(); }
    titulos.forEach((h, i) => {
      if (!h.id) h.id = 'secao-' + (i + 1);
      const li = document.createElement('li');
      li.innerHTML = `<a href="#${h.id}">${h.textContent.replace(/^\d+\.\s*/, '')}</a>`;
      lista.appendChild(li);
    });
    if (window.matchMedia('(max-width:1020px)').matches) { const ind = $('#indice'); ind && ind.removeAttribute('open'); }
    const links = $$('a', lista);
    if ('IntersectionObserver' in window && links.length) {
      const io = new IntersectionObserver(ents => {
        ents.forEach(en => {
          if (en.isIntersecting) {
            links.forEach(a => a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id));
          }
        });
      }, { rootMargin: '-140px 0px -65% 0px' });
      titulos.forEach(h => io.observe(h));
    }
  }

  // ---------- Busca e filtros da página do blog ----------
  const cards = $$('#listaArtigos .card');
  if (cards.length) {
    const campo = $('#campoBusca'), vazio = $('#semResultado');
    let etapa = 'todas';
    const tira = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const aplicar = () => {
      const termos = tira(campo ? campo.value : '').split(/\s+/).filter(Boolean);
      let vis = 0;
      cards.forEach(c => {
        const okE = etapa === 'todas' || c.dataset.etapa === etapa;
        const base = tira(c.dataset.busca);
        const okB = termos.every(t => base.includes(t));
        c.hidden = !(okE && okB); if (!c.hidden) vis++;
      });
      vazio && vazio.classList.toggle('mostra', vis === 0);
    };
    const marcar = id => { etapa = id; $$('.filtros .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.etapa === id)); aplicar(); };
    $$('.filtros .chip').forEach(b => b.addEventListener('click', () => marcar(b.dataset.etapa)));
    $$('[data-ir-etapa]').forEach(a => a.addEventListener('click', () => marcar(a.dataset.irEtapa)));
    if (campo) {
      campo.addEventListener('input', aplicar);
      campo.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#artigos').scrollIntoView(); } });
      const bb = $('#botaoBusca'); bb && bb.addEventListener('click', () => { aplicar(); $('#artigos').scrollIntoView(); });
      $$('[data-termo]').forEach(a => a.addEventListener('click', () => { campo.value = a.dataset.termo; marcar('todas'); }));
      const q = new URLSearchParams(location.search).get('q');
      if (q) { campo.value = q; aplicar(); }
    }
  }

  // ---------- Calculadora de placas ----------
  $$('[data-calc]').forEach(c => {
    const comp = $('[name=comp]', c), larg = $('[name=larg]', c), marg = $('[name=margem]', c);
    const r = k => $(`[data-r=${k}]`, c);
    const calc = () => {
      const a = num(comp.value) * num(larg.value);
      if (!(a > 0)) { r('area').textContent = r('compra').textContent = r('placas').textContent = '0'; r('aviso').textContent = ''; c.dataset.compra = ''; return; }
      const compra = Math.ceil(a * (1 + num(marg.value)));
      const placas = compra * 4;
      r('area').textContent = fmt(a);
      r('compra').textContent = fmt(compra);
      r('placas').textContent = placas.toLocaleString('pt-BR');
      c.dataset.compra = compra;
      r('aviso').textContent = compra < 100
        ? 'Atenção! O pedido mínimo é de 100 m² em Sorocaba e região e de 500 m² no resto do Brasil. Se tiver outra área para gramar, some as medidas e refaça a conta.'
        : compra < 500
        ? 'Entregamos essa metragem em Sorocaba e região. No resto do Brasil, o pedido mínimo é de 500 m².'
        : 'Boa! Com essa metragem nós entregamos na sua cidade. Peça o orçamento com o frete.';
    };
    [comp, larg, marg].forEach(i => i.addEventListener('input', calc));
  });

  // ---------- Vídeos do YouTube (carregam só no clique) ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-yt]'); if (!b) return;
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0';
    f.title = b.getAttribute('aria-label') || 'Vídeo';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    const caixa = document.createElement('div'); caixa.className = 'tela'; caixa.style.cursor = 'default';
    caixa.appendChild(f); b.replaceWith(caixa);
  });

  // ---------- Copiar link ----------
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copiar]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copiar); const s = $('span', b); if (s) { s.textContent = 'Link copiado!'; setTimeout(() => s.textContent = 'Copiar link', 2200); } } catch (_) {}
  });
})();
