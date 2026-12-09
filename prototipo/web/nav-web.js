/* VEXO Fretes · navegação da versão para computador
   As três telas web foram desenhadas como páginas soltas (1440 px de largura). Este script liga os botões
   principais entre elas, avisa quando uma ação não foi prototipada e conversa com o player (../index.html). */
(function () {
  'use strict';
  var id = (location.pathname.split('/').pop() || '').replace('.html', '');
  var embutida = window.self !== window.top;
  var css = document.createElement('style');
  css.textContent = [
    '[data-vx-ir] { cursor:pointer; }',
    '.vx-toast { position:fixed; left:50%; bottom:40px; transform:translate(-50%,12px); opacity:0; z-index:99; background:#0A2540; color:#fff;',
    '  font:600 15px/1.4 Inter,system-ui,sans-serif; padding:14px 20px; border-radius:14px; box-shadow:0 12px 28px rgba(10,37,64,.35);',
    '  transition:opacity .2s, transform .2s; pointer-events:none; text-align:center; }',
    '.vx-toast.on { opacity:1; transform:translate(-50%,0); }',
    '.vx-toast small { display:block; font-weight:500; color:#BFDBFE; margin-top:2px; }',
    '.vx-dica { animation:vxPulso 1.8s ease-out infinite; }',
    '@keyframes vxPulso { 0% { box-shadow:0 0 0 0 rgba(37,99,235,.55); } 70%,100% { box-shadow:0 0 0 14px rgba(37,99,235,0); } }',
    '.vx-sem-dicas .vx-dica { animation:none; }',
    '.vx-voltar { position:fixed; top:14px; right:14px; z-index:50; display:inline-flex; align-items:center; gap:8px; height:40px; padding:0 16px;',
    '  border-radius:999px; background:#0A2540; color:#fff; font:600 14px Inter,system-ui,sans-serif; text-decoration:none; box-shadow:0 6px 16px rgba(10,37,64,.3); }'
  ].join('\n');
  document.head.appendChild(css);

  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function texto(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function primeiro(sel, re) { return $$(sel).filter(function (el) { return re.test(texto(el)); })[0]; }

  var toastEl, toastT;
  function toast(msg, sub) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'vx-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = msg + (sub ? '<small>' + sub + '</small>' : '');
    toastEl.classList.add('on'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2200);
  }
  function ir(destino, el, dica) {
    if (!el) return;
    el.setAttribute('data-vx-ir', destino);
    if (dica) el.classList.add('vx-dica');
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); location.href = destino + '.html'; });
  }

  if (id === '01_login') ir('02_inicio', primeiro('.btn-p', /Entrar/), true);
  if (id === '02_inicio') {
    ir('03_acompanhamento', primeiro('.ni', /^Fretes/), true);
    ir('03_acompanhamento', primeiro('.btn-sol', /Solicitar/));
    ir('01_login', primeiro('.ni', /^Sair/));
  }
  if (id === '03_acompanhamento') {
    ir('02_inicio', primeiro('.ni', /^Início/));
    ir('02_inicio', document.querySelector('.back'), true);
  }

  // o que é clicável e não foi ligado avisa, em vez de não fazer nada
  document.addEventListener('click', function (e) {
    var el = e.target.closest('button, a, .ni');
    if (!el || el.hasAttribute('data-vx-ir') || el.closest('.chatbot') || el.classList.contains('vx-voltar')) return;
    if (el.classList.contains('tab') || el.classList.contains('eye')) return;
    e.preventDefault();
    toast('Esta ação não foi prototipada', 'A versão web tem 3 telas: login, início e acompanhamento');
  });

  if (embutida) {
    window.parent.postMessage({ vexo: 'tela-web', id: id }, '*');
    window.addEventListener('message', function (e) {
      if (e.data && e.data.vexo === 'dicas') document.documentElement.classList.toggle('vx-sem-dicas', !e.data.on);
    });
  } else {
    var a = document.createElement('a'); a.className = 'vx-voltar'; a.href = '../?modo=computador';
    a.textContent = '← Abrir no player do protótipo'; document.body.appendChild(a);
  }
})();
