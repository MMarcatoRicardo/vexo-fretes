/* VEXO Fretes · navegação do protótipo
   As 14 telas foram desenhadas como páginas soltas (cópia fiel do Figma). Este script liga os botões
   seguindo o mapa de transições do relatório de Interface (seção 18.1), avisa quando uma ação não foi
   prototipada e conversa com o player (prototipo/index.html) quando a tela abre dentro dele.
   Duas correções da avaliação heurística (seção 21.3) foram aplicadas aqui e estão sinalizadas: */
(function () {
  'use strict';
  var id = (location.pathname.split('/').pop() || '').replace('.html', '');
  var embutida = window.self !== window.top;
  var html = document.documentElement;
  if (embutida) html.classList.add('vx-embed');

  // ---------- estilos do script (telas continuam com o CSS original) ----------
  var css = document.createElement('style');
  css.textContent = [
    '.vx-embed, .vx-embed body { padding:0 !important; background:#fff !important; display:block !important; min-height:0 !important; }',
    '.vx-embed body { overflow-x:hidden; scrollbar-width:none; }',
    '.vx-embed body::-webkit-scrollbar { display:none; }',
    '.vx-embed .device { width:402px !important; border-radius:0 !important; box-shadow:none !important; margin:0 !important; min-height:100vh; }',
    '.vx-embed .tab-bar { position:sticky; bottom:0; z-index:20; }',
    '[data-vx-ir] { cursor:pointer; }',
    '.vx-dica { position:relative; z-index:6; animation:vxPulso 1.8s ease-out infinite; }',
    '@keyframes vxPulso { 0% { box-shadow:0 0 0 0 rgba(37,99,235,.55); } 70%,100% { box-shadow:0 0 0 12px rgba(37,99,235,0); } }',
    '.vx-sem-dicas .vx-dica { animation:none; }',
    '.vx-toast { position:fixed; left:50%; bottom:96px; transform:translate(-50%,12px); opacity:0; z-index:99; max-width:340px; width:max-content;',
    '  background:#0A2540; color:#fff; font:600 13px/1.35 Inter,system-ui,sans-serif; padding:11px 16px; border-radius:12px;',
    '  box-shadow:0 12px 28px rgba(10,37,64,.35); transition:opacity .2s, transform .2s; pointer-events:none; text-align:center; }',
    '.vx-toast.on { opacity:1; transform:translate(-50%,0); }',
    '.vx-toast small { display:block; font-weight:500; color:#BFDBFE; margin-top:2px; }',
    '.vx-modal { position:fixed; inset:0; z-index:100; background:rgba(10,37,64,.55); display:flex; align-items:flex-end; justify-content:center; padding:16px; }',
    '.vx-modal .caixa { background:#fff; width:100%; max-width:370px; border-radius:20px; padding:22px 20px 18px; font-family:Inter,system-ui,sans-serif; color:#0A2540; }',
    '.vx-modal h3 { font-size:18px; font-weight:800; letter-spacing:-.3px; }',
    '.vx-modal p { font-size:14px; color:#475569; line-height:1.5; margin-top:8px; }',
    '.vx-modal .acoes { display:flex; flex-direction:column; gap:8px; margin-top:18px; }',
    '.vx-modal button { height:48px; border-radius:14px; border:0; font:700 15px Inter,system-ui,sans-serif; cursor:pointer; }',
    '.vx-modal .sim { background:#DC2626; color:#fff; } .vx-modal .nao { background:#F1F5F9; color:#0A2540; }',
    '.vx-selo { display:inline-block; margin-top:12px; font-size:11px; font-weight:700; color:#16A34A; background:#DCFCE7; padding:4px 8px; border-radius:6px; }',
    '.vx-chegou { position:fixed; left:12px; right:12px; bottom:28px; z-index:30; background:#0A2540; color:#fff; border-radius:18px; padding:14px 14px 14px 16px;',
    '  display:flex; align-items:center; gap:12px; font-family:Inter,system-ui,sans-serif; box-shadow:0 16px 32px rgba(10,37,64,.35);',
    '  transform:translateY(140%); transition:transform .45s cubic-bezier(.2,.7,.2,1); }',
    '.vx-chegou.on { transform:none; }',
    '.vx-chegou b { display:block; font-size:14px; } .vx-chegou span { font-size:12px; color:#BFDBFE; }',
    '.vx-chegou button { margin-left:auto; height:40px; padding:0 14px; border:0; border-radius:12px; background:#2563EB; color:#fff; font:700 13px Inter,sans-serif; cursor:pointer; white-space:nowrap; }',
    '.vx-voltar { position:fixed; top:12px; left:12px; z-index:50; display:inline-flex; align-items:center; gap:8px; height:38px; padding:0 14px;',
    '  border-radius:999px; background:#0A2540; color:#fff; font:600 13px Inter,system-ui,sans-serif; text-decoration:none; box-shadow:0 6px 16px rgba(10,37,64,.3); }',
    '.vx-embed .vx-voltar { display:none; }'
  ].join('\n');
  document.head.appendChild(css);

  // ---------- utilidades ----------
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function texto(el) { return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function porTexto(sel, re) { return $$(sel).filter(function (el) { return re.test(texto(el)); }); }

  var toastEl, toastT;
  function toast(msg, sub) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'vx-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = msg + (sub ? '<small>' + sub + '</small>' : '');
    toastEl.classList.add('on'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 1900);
  }
  function ir(destino) { location.href = destino + '.html'; }

  function ligar(els, destino, dica) {
    els.forEach(function (el, i) {
      el.setAttribute('data-vx-ir', destino);
      if (!/^(BUTTON|A)$/.test(el.tagName)) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'link'); }
      if (dica && i === 0) el.classList.add('vx-dica');
    });
  }
  function acao(els, fn) { els.forEach(function (el) { el.setAttribute('data-vx-acao', ''); el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); fn(el); }); }); }

  // ---------- mapa de transições ----------
  var VOLTAR = { '03_descricao_carga': '02_home', '04_agendamento': '03_descricao_carga', '05_escolha_motorista': '04_agendamento',
    '06_perfil_motorista': '05_escolha_motorista', '07_pagamento': '06_perfil_motorista', '08_aguardando_frete': '07_pagamento',
    '09_rastreamento': '08_aguardando_frete', '10_chat': '08_aguardando_frete', '11_confirmacao_entrega': '09_rastreamento',
    '14_chatbot': '13_perfil_usuario' };
  var ABAS = { 'Início': '02_home', 'Fretes': '12_historico_fretes', 'Chat': '10_chat', 'Perfil': '13_perfil_usuario' };

  if (VOLTAR[id]) ligar(porTexto('button', /^Voltar$/), VOLTAR[id]);
  $$('.tab').forEach(function (t) { var d = ABAS[texto(t)]; if (d && d !== id) ligar([t], d); });

  var primario = $$('.btn-primary');
  switch (id) {
    case '01_login':
      ligar(primario, '02_home', true);
      ligar(porTexto('button', /Google|Apple/), '02_home');
      break;
    case '02_home': ligar(primario, '03_descricao_carga', true); break;
    case '03_descricao_carga': ligar(primario, '04_agendamento', true); break;
    case '04_agendamento': ligar(primario, '05_escolha_motorista', true); break;
    case '05_escolha_motorista': ligar($$('.d-card'), '06_perfil_motorista', true); break;
    case '06_perfil_motorista':
      ligar(primario, '07_pagamento', true);
      ligar(porTexto('button', /^Mensagem$/), '10_chat');
      break;
    case '07_pagamento':
      ligar(primario, '08_aguardando_frete', true);
      // Correção da avaliação heurística (Nielsen 1, gravidade 2): "Copiar" não dava retorno nenhum.
      acao(porTexto('button', /^Copiar$/), function (b) {
        try { navigator.clipboard && navigator.clipboard.writeText('00020126580014BR.GOV.BCB.PIX-VEXO-DEMONSTRACAO'); } catch (e) { /* sem área de transferência: tudo bem */ }
        b.textContent = 'Copiado ✓';
        toast('Código Pix copiado!', 'Correção da avaliação heurística · Nielsen 1');
      });
      break;
    case '08_aguardando_frete':
      ligar($$('.driver-card'), '09_rastreamento', true);
      ligar(porTexto('button', /^Mensagem$/), '10_chat');
      // Correção da avaliação heurística (Nielsen 5, gravidade 3): cancelava na hora, sem confirmação.
      acao($$('.btn-danger'), function () {
        var m = document.createElement('div'); m.className = 'vx-modal';
        m.innerHTML = '<div class="caixa" role="alertdialog" aria-modal="true" aria-labelledby="vx-t"><h3 id="vx-t">Cancelar este frete?</h3>' +
          '<p>O pagamento de R$ 91,20 já foi feito. Cancelando agora, o valor volta para você em até 2 dias úteis.</p>' +
          '<span class="vx-selo">Correção da avaliação heurística · Nielsen 5</span>' +
          '<div class="acoes"><button class="nao">Não, manter o frete</button><button class="sim">Sim, cancelar</button></div></div>';
        document.body.appendChild(m); m.querySelector('.nao').focus();
        m.addEventListener('click', function (e) {
          if (e.target.classList.contains('sim')) ir('02_home');
          else if (e.target === m || e.target.classList.contains('nao')) m.remove();
        });
      });
      break;
    case '09_rastreamento':
      ligar(porTexto('button', /^Mensagem$/), '10_chat');
      // No Figma a troca era automática ("chegou ao destino"); aqui um aviso aparece depois de alguns segundos.
      setTimeout(function () {
        var c = document.createElement('div'); c.className = 'vx-chegou';
        c.innerHTML = '<div><b>Sua carga chegou</b><span>Carlos está no endereço de entrega</span></div><button>Confirmar entrega</button>';
        document.body.appendChild(c); ligar([c.querySelector('button')], '11_confirmacao_entrega', true);
        requestAnimationFrame(function () { c.classList.add('on'); });
      }, 2600);
      break;
    case '11_confirmacao_entrega': ligar(primario, '12_historico_fretes', true); break;
    case '13_perfil_usuario':
      ligar(porTexto('.t', /^Central de ajuda$/).map(function (t) { return t.parentElement.parentElement; }), '14_chatbot', true);
      ligar(porTexto('button', /Sair da conta/), '01_login');
      break;
  }

  // seleção visual em grupos (categoria, modo, horário, filtros): troca o "ativo" entre irmãos
  $$('.cat-card, .mode-card, .slot, .f-chip, .d-cell, .switch').forEach(function (el) {
    el.setAttribute('data-vx-acao', '');
    el.addEventListener('click', function () {
      if (el.classList.contains('switch')) { el.classList.toggle('on'); return; }
      var marca = el.classList.contains('d-cell') ? 'selected' : 'active';
      if (el.classList.contains('muted')) return;
      $$('.' + el.classList[0]).forEach(function (s) { if (s.parentElement === el.parentElement) s.classList.remove(marca); });
      el.classList.add(marca);
    });
  });

  // cliques: segue a rota, ou avisa que a ação ficou fora do protótipo
  document.addEventListener('click', function (e) {
    var alvo = e.target.closest('[data-vx-ir]');
    if (alvo) { e.preventDefault(); ir(alvo.getAttribute('data-vx-ir')); return; }
    if (e.target.closest('[data-vx-acao], .vx-modal, .vx-chegou')) return;
    var b = e.target.closest('button, a, [role=button]');
    if (b) { e.preventDefault(); toast('Esta ação não foi prototipada', 'Siga o botão que pisca para continuar o fluxo'); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-vx-ir][role=link]')) { e.preventDefault(); ir(e.target.getAttribute('data-vx-ir')); }
  });

  // ---------- conversa com o player ----------
  function avisar() {
    var d = document.querySelector('.device');
    window.parent.postMessage({ vexo: 'tela', id: id, altura: d ? Math.ceil(d.getBoundingClientRect().height) : 874 }, '*');
  }
  if (embutida) {
    window.addEventListener('message', function (e) {
      if (e.data && e.data.vexo === 'dicas') html.classList.toggle('vx-sem-dicas', !e.data.on);
    });
    if (/[?&]dicas=0/.test(location.search)) html.classList.add('vx-sem-dicas');
    avisar(); window.addEventListener('load', avisar);
  } else {
    // aberta sozinha: um atalho para o protótipo guiado
    var a = document.createElement('a'); a.className = 'vx-voltar'; a.href = '../index.html#' + id.slice(0, 2);
    a.innerHTML = '<span aria-hidden="true">←</span> Protótipo guiado';
    document.body.appendChild(a);
  }
})();
