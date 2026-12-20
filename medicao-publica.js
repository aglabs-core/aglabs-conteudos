// Aquisição em páginas editoriais. ID vazio desliga tudo. Não usar nos pixels de lojistas.
// Ao publicar outro artigo, inclua só sua rota canônica em paths e no teste.
// Manter a medição otimizada do fluxo Web desligada. Os eventos abaixo são manuais.
(() => {
  'use strict';
  // O código de instalação vem do Google. As ações ficam restritas ao fluxo Web desta marca.
  const containerId = "GTM-57BNFTG3";
  const measurementId = "G-6BD9XVGYQP";
  const site = {
    "brand": "Biblioteca AG LABS",
    "host": "conteudo.aglabs.ia.br",
    "policy": "https://aglabs.ia.br/politica-de-privacidade",
    "prefix": "agbib",
    "paths": [
      "/",
      "/conteudos/anuncios",
      "/conteudos/arquivo",
      "/conteudos/ausencia",
      "/conteudos/automacoes",
      "/conteudos/avaliar",
      "/conteudos/black-friday",
      "/conteudos/bolsa",
      "/conteudos/caixinha",
      "/conteudos/cardapio",
      "/conteudos/carrossel",
      "/conteudos/casos",
      "/conteudos/chatgpt",
      "/conteudos/chrome",
      "/conteudos/cinema",
      "/conteudos/claw",
      "/conteudos/colagem",
      "/conteudos/compara",
      "/conteudos/configura",
      "/conteudos/contexto",
      "/conteudos/cria",
      "/conteudos/criativos",
      "/conteudos/desktop",
      "/conteudos/dicionario",
      "/conteudos/direcao",
      "/conteudos/edita",
      "/conteudos/elegante",
      "/conteudos/ensaio",
      "/conteudos/especifico",
      "/conteudos/estetica",
      "/conteudos/estilos",
      "/conteudos/estudio",
      "/conteudos/europa",
      "/conteudos/fachada",
      "/conteudos/fluxo",
      "/conteudos/fragmentos",
      "/conteudos/game",
      "/conteudos/gif",
      "/conteudos/gpt",
      "/conteudos/hermes",
      "/conteudos/humano",
      "/conteudos/loop",
      "/conteudos/luxo",
      "/conteudos/luz",
      "/conteudos/marca",
      "/conteudos/mini",
      "/conteudos/motion",
      "/conteudos/motion/claro",
      "/conteudos/motion/completos",
      "/conteudos/motion/negocio",
      "/conteudos/motion/prompts",
      "/conteudos/mundos",
      "/conteudos/natal",
      "/conteudos/nod",
      "/conteudos/obvio",
      "/conteudos/omni",
      "/conteudos/operacao",
      "/conteudos/orquestra",
      "/conteudos/perfil",
      "/conteudos/perfil-estudio",
      "/conteudos/perfume",
      "/conteudos/perguntas",
      "/conteudos/poster",
      "/conteudos/potes",
      "/conteudos/respeito",
      "/conteudos/robots",
      "/conteudos/rotina",
      "/conteudos/servicos",
      "/conteudos/skills",
      "/conteudos/splash",
      "/conteudos/stack",
      "/conteudos/style",
      "/conteudos/surpresa",
      "/conteudos/tarefa",
      "/conteudos/termos",
      "/conteudos/vigia"
    ]
  };
  const framePath = '/ag-estatisticas.html';
  const { host, paths, policy, brand, prefix } = site;
  if (location.origin !== 'https://' + host || !/^GTM-[A-Z0-9]{6,14}$/.test(containerId) || !/^G-[A-Z0-9]{6,14}$/.test(measurementId)) return;
  const key = prefix + '.medicao.v1';
  const days = 90;
  const expiry = days * 86400;
  const disallow = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const route = path => path.replace(/\/$/, '') || '/';
  function permission() {
    if (disallow()) return 'no';
    try {
      const [value, at] = (localStorage.getItem(key) || '').split('|');
      const age = Date.now() - Number(at);
      return age >= 0 && age < expiry * 1000 && (value === 'yes' || value === 'no') ? value : '';
    } catch { return 'no'; }
  }
  function approvedPath(url) {
    const path = route(url.pathname);
    if (!paths.includes(path)) return '';
    // Não aceitar retornos de autenticação, links de convite ou parâmetros de pesquisa.
    if (/token|access_token|code=|credential|[a-z0-9]@|%40|[?&](email|q|search|session|invite|auth|key|redirect|cpf|phone)=/i.test(url.search + url.hash)) return '';
    return path;
  }
  function section(path) {
    if (path.startsWith('/blog/')) return 'artigo';
    if (path === '/blog') return 'blog';
    if (path.startsWith('/conteudos/')) return 'biblioteca';
    if (path.startsWith('/docs') || path.startsWith('/ajuda')) return 'ajuda';
    if (path.startsWith('/recursos') || path.startsWith('/modelos')) return 'recursos';
    if (path === '/planos' || path === '/politica-de-taxas') return 'precos';
    return 'site';
  }

  // Documento próprio, sem formulários, histórico do app, pixel de produtor ou URL do visitante.
  // O documento principal chama esta função na mesma origem. Não há canal postMessage.
  if (window.parent !== window) {
    if (![framePath, '/ag-estatisticas'].includes(location.pathname) || location.search || location.hash) return;
    if (permission() !== 'yes' || window.top !== window.parent) return;
    const knownEvents = new Set(['page_view', 'leitura_10s', 'ver_modelos', 'ver_planos', 'abrir_cadastro',
      'abrir_estudio', 'iniciar_roteiro', 'abrir_painel', 'abrir_produto', 'abrir_contato',
      'abrir_material', 'abrir_motion', 'abrir_guia', 'abrir_entrar', 'guia_do_produtor', 'ajuda_da_compra', 'ver_vitrine', 'ver_prompts']);
    const sources = ['instagram','facebook','youtube','whatsapp','linkedin','newsletter','google','aglabs','ag_labs','mecard_card'];
    const media = ['social','organic','email','referral','social-organico','social_organico','cpc','paid_social'];
    const campaigns = ['motion','motion_oficina','cartao_digital','viajeki','mecard','members',
      'criacao_com_ia','roteiro_3_dias','ag_labs','biblioteca','guias_de_criacao'];
    const referrers = new Set(['www.google.com','www.google.com.br','google.com','google.com.br','www.bing.com',
      'instagram.com','www.instagram.com','l.instagram.com','m.facebook.com','facebook.com','www.facebook.com',
      'linkedin.com','www.linkedin.com','www.youtube.com','youtube.com','t.co','duckduckgo.com',
      'mecard.com.br','members.ia.br','viajeki.com.br','aglabs.app.br','barberias.com.br','aglabs.ia.br','conteudo.aglabs.ia.br','bio.aglabs.ia.br','templates.aglabs.ia.br']);
    function referrer() {
      try {
        const prev = new URL(parent.document.referrer);
        if (prev.protocol === 'https:' && referrers.has(prev.hostname)) return 'https://' + prev.hostname + '/';
      } catch { /* Acesso direto ou origem indisponível. */ }
      return '';
    }
    function campaign(url) {
      const p = url.searchParams;
      const src = p.get('utm_source'), medium = p.get('utm_medium'), name = p.get('utm_campaign');
      if (!sources.includes(src) || !media.includes(medium)) return {};
      const props = { campaign_source: src, campaign_medium: medium };
      if (campaigns.includes(name)) props.campaign_name = name;
      return props;
    }
    let previous = '';
    let active = false;
    window.dataLayer = [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    window.agPublicEvent = (event, path, destination) => {
      if (!knownEvents.has(event) || !paths.includes(path) || permission() !== 'yes') return;
      const current = new URL(parent.location.href);
      if (current.origin !== location.origin || approvedPath(current) !== path || parent.document.visibilityState !== 'visible') return;
      if (event !== 'page_view' && previous !== path) return;
      if (event === 'page_view' && previous === path) return;
      const url = location.origin + path;
      const safe = { page_location: url, page_title: brand + ' | ' + path, origem_interface: section(path) };
      if (event === 'page_view') safe.page_referrer = previous ? location.origin + previous : referrer();
      if (['mecard','viajeki','members','barberias','ag_app','motion','biblioteca','contato','vibekit','ag_site'].includes(destination)) safe.destino = destination;
      if (!active) {
        gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
          ad_user_data: 'denied', ad_personalization: 'denied' });
        const settings = { send_page_view: false, cookie_domain: 'none', cookie_prefix: prefix,
          cookie_expires: expiry, cookie_update: false, allow_google_signals: false,
          allow_ad_personalization_signals: false, ...campaign(current) };
        for (const [k,v] of Object.entries(settings)) gtag('set', k, v);
        for (const [k,v] of Object.entries(safe)) gtag('set', k, v);
        gtag('js', new Date());
        const script = document.createElement('script');
        script.async = true;
        script.referrerPolicy = 'no-referrer';
        script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
        document.head.append(script);
        active = true;
      } else if (event === 'page_view') {
        for (const [k,v] of Object.entries(safe)) gtag('set', k, v);
      }
      previous = path;
      gtag('event', event, { ...safe, send_to: measurementId });
    };
    return;
  }
  if (window.__agPublicReady || disallow()) return;
  window.__agPublicReady = true;
  let frame = null, panel = null, current = '', last = '', timer = 0, elapsed = 0, start = 0;
  let read = false;
  const pending = [];
  let expiryTimer = 0;
  function send(event, path, dest) {
    if (!frame || !path || path !== current || permission() !== 'yes' || document.visibilityState !== 'visible') return;
    try {
      const deliver = frame.contentWindow?.agPublicEvent;
      if (deliver) deliver(event, path, dest);
      else if (pending.length < 8) pending.push([event, path, dest]);
    } catch { /* Uma proteção do navegador nunca deve impedir a navegação. */ }
  }
  function stopClock() {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    elapsed += performance.now() - start;
  }
  function removeFrame() {
    stopClock();
    pending.length = 0;
    if (frame) {
      try { frame.contentWindow['ga-disable-' + measurementId] = true; } catch { /* já removido */ }
      frame.remove();
      frame = null;
    }
    last = '';
    read = false;
    elapsed = 0;
  }
  function eraseOwnCookies() {
    try {
      // Não ler a lista de cookies da sessão. Apagar só os nomes reservados deste fluxo.
      for (const suffix of ['_ga', '__ga']) {
        for (const ending of ['', '_' + measurementId.slice(2)]) {
          document.cookie = prefix + suffix + ending + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
        }
      }
    } catch { /* Armazenamento bloqueado. */ }
  }
  function saveChoice(value) {
    try { localStorage.setItem(key, value + '|' + Date.now()); }
    catch { removeFrame(); eraseOwnCookies(); return false; }
    if (value === 'no') { removeFrame(); eraseOwnCookies(); }
    return true;
  }

  // A faixa faz parte da página. Depois da decisão não fica nenhum controle flutuante.
  function notice(choice, onSelect) {
    const shell = document.createElement('div');
    shell.id = 'ag-escolha';
    if (!current) shell.classList.add('privacidade');
    shell.className = 'escuro';
    const root = shell.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = [
      ':host{all:initial;display:block;flex:none;box-sizing:border-box;min-width:0;color-scheme:inherit}',
      'section{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 14px;padding:5px 10px;background:#f5f6f8;color:#333942;border-bottom:1px solid #1018281a;font:13px/1.4 system-ui,sans-serif;text-align:center}',
      ':host(.escuro) section{background:#181a1f;color:#e1e4e9;border-color:#ffffff20}',
      ':host-context(.dark) section{background:#181a1f;color:#e1e4e9;border-color:#ffffff20}',
      'span{overflow-wrap:anywhere}a{color:inherit;text-underline-offset:3px;margin-left:6px}',
      'div{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}',
      'button{cursor:pointer;border:1px solid currentColor;background:transparent;color:inherit;border-radius:7px;min-width:82px;min-height:32px;padding:4px 12px;font:inherit;font-weight:550}',
      'button{border-color:color-mix(in srgb,currentColor 36%,transparent)}button:hover{background:color-mix(in srgb,currentColor 9%,transparent)}',
      'button:focus-visible,a:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
      '@media(pointer:coarse){button{min-height:40px}}',
      '@media(max-width:540px){section{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:9px;text-align:left;padding:6px 12px}span{text-wrap:balance}a{margin:0;white-space:nowrap}div{gap:6px}button{min-height:40px;min-width:72px;padding:4px 8px}}',
      '@media(max-width:339px){section{display:flex;text-align:center;gap:4px;padding:5px 8px}button{min-width:92px}}',
      ':host(.privacidade) section{display:flex;text-align:center}',
      '@media print{:host{display:none}}'
    ].join('');
    const box = document.createElement('section');
    box.setAttribute('aria-label', 'Cookies de análise do Google Analytics por até 90 dias');
    const text = document.createElement('span');
    text.textContent = choice === 'yes' ? 'Cookies de análise ativados.' :
      choice === 'no' ? 'Cookies de análise desativados.' : 'Usar cookies para medir visitas?';
    if (current) {
      const link = document.createElement('a');
      link.href = policy;
      link.textContent = 'Privacidade';
      link.target = '_blank';
      link.rel = 'noreferrer';
      text.append(' ', link);
    }
    const buttons = document.createElement('div');
    for (const [value, label] of [['no', 'Recusar'], ['yes', 'Aceitar']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => onSelect(value));
      buttons.append(button);
    }
    box.append(text, buttons);
    root.append(style, box);
    return shell;
  }

  function preferences() {
    clearTimeout(expiryTimer);
    panel?.remove();
    panel = null;
    if (!current || disallow()) return;
    try { localStorage.getItem(key); } catch { return; }
    const choice = permission();
    // A política da AG LABS aponta explicitamente para a escolha nesta origem.
    const review = current === '/' && location.hash === '#preferencias-de-cookies';
    if (choice && !review) {
      const until = Number((localStorage.getItem(key) || '').split('|')[1]) + expiry * 1000;
      const check = () => {
        if (permission() === choice) {
          expiryTimer = setTimeout(check, Math.max(1000, Math.min(until - Date.now(), 86400000)));
        } else {
          if (permission() !== 'yes') { removeFrame(); eraseOwnCookies(); }
          preferences();
          sync();
        }
      };
      check();
      return;
    }
    panel = notice(choice, value => {
      const saved = saveChoice(value);
      if (review) history.replaceState(history.state, '', location.pathname + location.search);
      panel?.remove();
      panel = null;
      if (saved) { preferences(); sync(); }
    });
    document.body.prepend(panel);
    if (review) panel.scrollIntoView({ block: 'start' });
  }
  function sync() {
    const path = approvedPath(location);
    if (path !== current) {
      stopClock();
      read = false;
      elapsed = 0;
      current = path;
      pending.length = 0;
      preferences();
    }
    if (!current || (current === '/' && location.hash === '#preferencias-de-cookies') || permission() !== 'yes') {
      removeFrame();
      return;
    }
    if (document.visibilityState !== 'visible') { stopClock(); return; }
    if (!frame) {
      const node = document.createElement('iframe');
      node.hidden = true;
      node.setAttribute('aria-hidden', 'true');
      node.tabIndex = -1;
      node.title = 'Medição de páginas públicas';
      node.referrerPolicy = 'no-referrer';
      node.src = framePath;
      node.addEventListener('load', () => {
        if (frame !== node) return;
        if (document.visibilityState !== 'visible') { last = ''; pending.length = 0; return; }
        const queue = pending.splice(0);
        for (const args of queue) if (args[1] === current) send(...args);
      }, { once: true });
      frame = node;
      document.body.append(node);
    }
    if (last !== current) { last = current; send('page_view', current); }
    if (!timer && !read && ['artigo','biblioteca','ajuda'].includes(section(current))) {
      start = performance.now();
      timer = setTimeout(() => {
        timer = 0;
        if (document.visibilityState === 'visible' && current === approvedPath(location)) {
          read = true;
          send('leitura_10s', current);
        }
      }, Math.max(0, 10000 - elapsed));
    }
  }
  function intent(a) {
    const url = new URL(a.href);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    const path = route(url.pathname);
    if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') return ['abrir_contato', 'contato'];
    if (url.hostname === 'fabrica-videos-motion.pages.dev' && path === '/') return ['abrir_motion','motion'];
    if (url.hostname === 'conteudo.aglabs.ia.br' && (host !== url.hostname || (path.startsWith('/conteudos/') && path !== current))) return ['abrir_material','biblioteca'];
    if (url.origin !== location.origin) {
      const apps = { 'mecard.com.br': 'mecard', 'members.ia.br': 'members', 'viajeki.com.br': 'viajeki', 'barberias.com.br': 'barberias', 'aglabs.app.br': 'ag_app', 'templates.aglabs.ia.br': 'vibekit', 'aglabs.ia.br': 'ag_site' };
      return Object.hasOwn(apps,url.hostname) ? ['abrir_produto',apps[url.hostname]] : null;
    }
    if (host === 'viajeki.com.br' && url.hash === '#precos' && path === '/') return ['ver_planos'];
    if (current === path) return null;
    if (host === 'members.ia.br') {
      if (path === '/ajuda/criar-produto') return ['guia_do_produtor'];
      if (path === '/ajuda/minhas-compras') return ['ajuda_da_compra'];
      if (path === '/marketplace') return ['ver_vitrine'];
    }
    if (host === 'aglabs.app.br' && path === '/prompts') return ['ver_prompts'];
    if (path === '/sign-up' || (path === '/login' && url.searchParams.get('mode') === 'signup')) return ['abrir_cadastro'];
    if (['/entrar','/sign-in','/login'].includes(path)) return ['abrir_entrar'];
    if (['/modelos','/app/modelos'].includes(path)) return ['ver_modelos'];
    if (['/planos','/politica-de-taxas','/app/plano'].includes(path)) return ['ver_planos'];
    if (path === '/studio' || path.startsWith('/studio/')) return ['abrir_painel'];
    if (path === '/trips/new') return ['iniciar_roteiro'];
    if (path === '/app' || path === '/create' || path.startsWith('/create/') || path.startsWith('/guided/')) return ['abrir_estudio'];
    if (path.startsWith('/blog/') || path.startsWith('/recursos/') || path.startsWith('/docs/') || path.startsWith('/ajuda/')) return ['abrir_guia'];
    return null;
  }
  document.addEventListener('click', e => {
    if (!frame || !e.isTrusted || (e.button !== undefined && e.button !== 0)) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    const a = target.closest('a[href]');
    if (!a) return;
    try {
      const action = intent(a);
      if (action) send(action[0], current, action[1]);
    } catch { /* Link não elegível. */ }
  }, { capture: true, passive: true });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      if (permission() !== 'yes') { removeFrame(); eraseOwnCookies(); }
      preferences();
      sync();
    }
  });
  window.addEventListener('pagehide', () => { clearTimeout(expiryTimer); removeFrame(); current = ''; panel?.remove(); panel = null; });
  window.addEventListener('pageshow', sync);
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', () => {
    if (current === '/') { preferences(); sync(); }
  });
  document.addEventListener('visibilitychange', sync);
  if (window.navigation?.addEventListener) window.navigation.addEventListener('currententrychange', sync);
  else new MutationObserver(sync).observe(document.head, { childList: true, subtree: true, characterData: true });
  sync();
})();
