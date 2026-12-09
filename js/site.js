/* VEXO Fretes · estudo de caso
   Topo com o caminhão da leitura, cinco cenas entre as seções (reboque, rastreio, carregamento, frete noturno, entrega), personas com jornada, visor de diagramas,
   casos de uso interativos, evolução das telas, laudo da avaliação, simulador do GEM e quadro da equipe. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 1800);
  }

  /* ---------- veículos (vista lateral, frente para a esquerda) ---------- */
  function roda(cx, cy, r) {
    return '<g class="roda"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#111827"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .45) + '" fill="#9CA3AF"/>' +
      '<rect x="' + (cx - 1) + '" y="' + (cy - r * .45) + '" width="2" height="' + (r * .9) + '" fill="#4B5563"/></g>';
  }
  var VEICULOS = {
    fiorino: { w:150, h:64, alt:40, svg:
      '<path d="M6 50V34q2-10 12-12l22-8q4-2 10-2h92q4 0 4 4v34z" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>' +
      '<path d="M20 30l20-14h12v14z" fill="#93C5FD"/><rect x="6" y="40" width="140" height="5" fill="#2563EB"/>' +
      '<text x="100" y="33" font-family="Inter,sans-serif" font-weight="900" font-size="13" letter-spacing="2" fill="#0A2540" text-anchor="middle">VEXO</text>' +
      '<rect x="2" y="44" width="8" height="4" rx="1" fill="#FDE68A"/>' + roda(30, 52, 9) + roda(120, 52, 9) },
    van: { w:180, h:70, alt:50, svg:
      '<path d="M6 56V36q2-14 18-18l28-10q4-2 10-2h110q4 0 4 4v46z" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>' +
      '<path d="M20 34l28-20h14v20z" fill="#93C5FD"/><rect x="70" y="14" width="22" height="16" rx="2" fill="#E2E8F0"/>' +
      '<rect x="6" y="44" width="170" height="6" fill="#2563EB"/>' +
      '<text x="126" y="36" font-family="Inter,sans-serif" font-weight="900" font-size="15" letter-spacing="2" fill="#0A2540" text-anchor="middle">VEXO</text>' +
      '<rect x="2" y="48" width="8" height="4" rx="1" fill="#FDE68A"/>' + roda(34, 58, 10) + roda(148, 58, 10) },
    vuc: { w:230, h:78, alt:60, svg:
      '<rect x="60" y="4" width="166" height="58" rx="4" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>' +
      '<path d="M6 62V40q2-12 14-14h38v36z" fill="#2563EB"/><path d="M14 40l8-9h28v11H14z" fill="#BFDBFE"/>' +
      '<rect x="60" y="44" width="166" height="6" fill="#2563EB"/>' +
      '<text x="143" y="34" font-family="Inter,sans-serif" font-weight="900" font-size="18" letter-spacing="3" fill="#0A2540" text-anchor="middle">VEX<tspan fill="#2563EB">O</tspan></text>' +
      '<rect x="4" y="60" width="222" height="6" rx="2" fill="#374151"/><rect x="2" y="52" width="8" height="5" rx="1" fill="#FDE68A"/>' + roda(32, 68, 10) + roda(192, 68, 10) },
    toco: { w:292, h:84, alt:68, svg:
      '<rect x="66" y="2" width="222" height="64" rx="4" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>' +
      '<path d="M6 66V40q2-14 16-16h42v42z" fill="#1E40AF"/><path d="M14 40l9-10h33v13H14z" fill="#BFDBFE"/>' +
      '<rect x="66" y="48" width="222" height="7" fill="#2563EB"/>' +
      '<text x="177" y="36" font-family="Inter,sans-serif" font-weight="900" font-size="21" letter-spacing="3" fill="#0A2540" text-anchor="middle">VEX<tspan fill="#2563EB">O</tspan> <tspan font-size="12" font-weight="700" letter-spacing="1" fill="#64748B">FRETES</tspan></text>' +
      '<rect x="4" y="64" width="284" height="7" rx="2" fill="#374151"/><rect x="2" y="56" width="8" height="5" rx="1" fill="#FDE68A"/>' + roda(36, 73, 11) + roda(226, 73, 11) + roda(254, 73, 11) }
  };
  function svgVeiculo(tipo, classe) {
    var v = VEICULOS[tipo];
    return '<svg class="' + classe + '" viewBox="0 0 ' + v.w + ' ' + v.h + '" style="height:' + v.alt + 'px" xmlns="http://www.w3.org/2000/svg">' + v.svg + '</svg>';
  }

  var mini = $('#miniCaminhao');
  mini.innerHTML = '<svg viewBox="0 0 292 84" style="transform:scaleX(-1)">' + VEICULOS.toco.svg + '</svg>';
  var lim = function (v) { return Math.max(0, Math.min(1, v)); };
  var suave = function (v) { return 1 - Math.pow(1 - v, 3); };
  var acel = function (v) { return v * v * v; };
  function faixa(el) { var r = el.getBoundingClientRect(); return { r:r, q:lim((innerHeight - r.top) / (innerHeight + r.height)), visivel:r.bottom > -60 && r.top < innerHeight + 60 }; }
  function rodaG(cx, cy, r) {
    return '<g class="roda-g"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#111827"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .55) + '" fill="#6B7280"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .2) + '" fill="#D1D5DB"/><rect x="' + (cx - 2) + '" y="' + (cy - r * .55) + '" width="4" height="' + (r * 1.1) + '" fill="#374151"/>' +
      '<rect x="' + (cx - r * .55) + '" y="' + (cy - 2) + '" width="' + (r * 1.1) + '" height="4" fill="#374151"/></g>';
  }

  /* ---------- 1. reboque: cavalo mecânico gigante que traz a seção do problema ---------- */
  var CAVALO = '<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="282" y="0" width="12" height="230" rx="5" fill="#94A3B8"/><rect x="280" y="0" width="16" height="10" rx="3" fill="#64748B"/>' +
    '<rect x="16" y="278" width="284" height="26" rx="5" fill="#1F2937"/>' +
    '<path d="M28 290V96q2-56 58-62l166-6q32 0 32 32v230z" fill="#1E40AF"/>' +
    '<path d="M38 104q2-40 46-44l40-2v94H38z" fill="#BFDBFE"/><path d="M44 110q2-30 34-34l14-1-46 60z" fill="#fff" opacity=".5"/>' +
    '<rect x="136" y="60" width="96" height="82" rx="10" fill="#93C5FD"/><rect x="132" y="54" width="3" height="226" fill="#1E3A8A" opacity=".5"/>' +
    '<rect x="206" y="168" width="28" height="7" rx="3" fill="#1E3A8A"/>' +
    '<rect x="28" y="198" width="256" height="16" fill="#2563EB"/>' +
    '<text x="208" y="256" font-family="Inter,sans-serif" font-weight="900" font-size="36" letter-spacing="4" fill="#fff" text-anchor="middle">VEX<tspan fill="#93C5FD">O</tspan></text>' +
    '<rect x="10" y="236" width="32" height="64" rx="7" fill="#0F172A"/><rect x="14" y="214" width="22" height="16" rx="4" fill="#FDE68A"/>' +
    '<rect x="44" y="230" width="60" height="8" rx="3" fill="#1E3A8A"/><rect x="44" y="244" width="60" height="8" rx="3" fill="#1E3A8A"/>' +
    '<rect x="150" y="266" width="70" height="22" rx="8" fill="#9CA3AF"/>' +
    rodaG(96, 312, 44) + rodaG(244, 312, 44) + '</svg>';
  var reboque = $('#reboque'), carreta = $('#carreta'), escala = $('#carretaEscala'), cavalo = $('#cavalo'), bau = $('#bau');
  var aviso = $('.reboque-aviso', reboque), rodasBau = $('.bau-rodas', reboque);
  cavalo.innerHTML = CAVALO;
  rodasBau.innerHTML = ['left:5%', 'right:190px', 'right:96px'].map(function (p) { return '<svg style="' + p + '" viewBox="0 0 58 58">' + rodaG(29, 29, 28) + '</svg>'; }).join('');
  var R = { on:false, s:1, bw:0, H:0, ini:0, fim:0 }, rodasCav = $$('.roda-g', cavalo), rodasB = $$('.roda-g', rodasBau);
  function medirReboque() {
    var pode = !calmo && innerWidth >= 1020;
    reboque.classList.toggle('ligado', pode); R.on = false;
    if (!pode) { escala.style.transform = carreta.style.transform = ''; return; }
    var topo = $('#topo').offsetHeight;
    R.bw = Math.min(1160, innerWidth - 80); reboque.style.setProperty('--bau-w', R.bw + 'px');
    R.H = innerHeight - topo;
    var bh = bau.offsetHeight + 88;
    R.s = Math.min(1, (R.H - 46 - 24) / bh);
    if (R.s < .6) { reboque.classList.remove('ligado'); escala.style.transform = carreta.style.transform = ''; return; }
    escala.style.transform = 'scale(' + R.s + ')';
    R.fim = (innerWidth - R.bw * R.s) / 2; R.ini = innerWidth + 450 * R.s;
    R.topo = topo; R.on = true;
  }
  function rolarReboque() {
    if (!R.on) return;
    var r = reboque.getBoundingClientRect(), faixaRol = r.height - R.H;
    var p = lim(-(r.top - R.topo) / faixaRol);
    var a = suave(lim(p / .55)), x = R.ini + (R.fim - R.ini) * a;
    carreta.style.transform = 'translateX(' + x + 'px)';
    var d = acel(lim((p - .6) / .25)), saida = d * (x / R.s + 430 + 160);
    cavalo.style.transform = 'translateX(' + (-saida) + 'px)';
    var andou = (R.ini - x) / R.s;
    rodasB.forEach(function (g) { g.style.transform = 'rotate(' + (-andou / (2 * Math.PI * 40) * 360) + 'deg)'; });
    rodasCav.forEach(function (g) { g.style.transform = 'rotate(' + (-(andou + saida) / (2 * Math.PI * 44) * 360) + 'deg)'; });
    aviso.style.opacity = lim(1 - a * 2.5);
    reboque.classList.toggle('solto', p > .6);
    reboque.classList.toggle('entregue', p > .86);
  }
  // links para o problema levam ao baú já entregue
  $$('a[href="#problema"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!R.on) return; e.preventDefault();
      var r = reboque.getBoundingClientRect();
      scrollTo({ top:scrollY + r.top - R.topo + (r.height - R.H) * .9, behavior:calmo ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 2. rastreamento ---------- */
  var rastreio = $('#rastreio'), rotaMapa = $('#rotaMapa'), freteIcone = $('#freteIcone'), etaMin = $('#etaMin'), eta = $('.eta', rastreio);
  (function ruas() {
    var s = '';
    for (var x = 40; x < 1200; x += 120) s += '<line ' + (x % 240 === 40 ? '' : 'class="fina" ') + 'x1="' + x + '" y1="0" x2="' + (x + 40) + '" y2="260"/>';
    [50, 135, 225].forEach(function (y, k) { s += '<line ' + (k === 1 ? '' : 'class="fina" ') + 'x1="0" y1="' + y + '" x2="1200" y2="' + (y + (k - 1) * 12) + '"/>'; });
    $('.ruas', rastreio).innerHTML = '<rect x="0" y="0" width="1200" height="260" opacity="0"/>' + s;
  })();
  var Lrota = rotaMapa.getTotalLength();
  rotaMapa.style.strokeDasharray = Lrota; rotaMapa.style.strokeDashoffset = Lrota;
  function rolarRastreio() {
    var f = faixa(rastreio); if (!f.visivel) return;
    var q = calmo ? 1 : lim((f.q - .2) / .5), pt = rotaMapa.getPointAtLength(Lrota * q);
    rotaMapa.style.strokeDashoffset = Lrota * (1 - q);
    freteIcone.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
    var m = Math.round(8 * (1 - q));
    if (q >= .999) { if (!eta.classList.contains('chegou')) { eta.classList.add('chegou'); eta.querySelector('span').innerHTML = 'Chegou: conheça as <b>personas</b>'; } }
    else { if (eta.classList.contains('chegou')) { eta.classList.remove('chegou'); eta.querySelector('span').innerHTML = 'Chegando em <b id="etaMin"></b> min'; } $('#etaMin').textContent = m; }
  }

  /* ---------- 3. carregamento do baú ---------- */
  var carga = $('#carga'), cena = $('#cargaCena'), caixas = $$('.cx', carga), cubBarra = $('#cubBarra'), cubPct = $('#cubPct'), cargaOk = $('#cargaOk');
  function medirCarga() { var s = Math.min(1, (innerWidth - 24) / 860); cena.style.transform = 'scale(' + s + ')'; carga.style.height = (400 * s + 40) + 'px'; }
  function rolarCarga() {
    var f = faixa(carga); if (!f.visivel) return;
    var q = calmo ? 1 : f.q, cheias = 0;
    caixas.forEach(function (c, i) {
      var k = lim((q - (.2 + i * .07)) / .1);
      c.style.setProperty('--cai', (-480 * Math.pow(1 - k, 2)) + 'px');
      c.style.setProperty('--gira', ((1 - k) * (i % 2 ? 9 : -9)) + 'deg');
      if (k >= 1) cheias++;
    });
    var pct = Math.round(cheias / caixas.length * 87);
    cubBarra.style.width = pct + '%'; cubPct.textContent = pct + '%';
    cargaOk.classList.toggle('on', cheias === caixas.length);
  }

  /* ---------- 4. frete noturno ---------- */
  var noite = $('#noite'), noiteCam = $('#noiteCaminhao'), placa = $('.placa-verde', noite);
  noiteCam.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 292 84">' + VEICULOS.toco.svg + '</svg>');
  var rodasNoite = $$('.roda', noiteCam);
  function rolarNoite() {
    var f = faixa(noite); if (!f.visivel) return;
    var n = calmo ? 1 : lim((f.q - .12) / .3), w = noiteCam.offsetWidth;
    noite.style.setProperty('--n', n); noite.classList.toggle('escura', n > .5);
    var k = calmo ? .5 : lim((f.q - .2) / .7), x = innerWidth + 40 - k * (innerWidth + w + 520);
    noiteCam.style.transform = 'translateX(' + x + 'px)';
    rodasNoite.forEach(function (g) { g.style.transform = 'rotate(' + (-(innerWidth - x) / 50 * 57) + 'deg)'; });
    var pr = placa.getBoundingClientRect(), cx = pr.left + pr.width / 2, feixe = x - 200;
    var perto = lim(1 - Math.abs(cx - feixe) / 320);
    placa.style.setProperty('--luz', (1 - .5 * n + .75 * n * perto).toFixed(3));
    placa.style.setProperty('--luz-b', (n * perto).toFixed(3));
  }

  /* ---------- 5. entrega ---------- */
  var entrega = $('#entrega'), bauTras = $('.bau-tras', entrega), avs = $$('.av-e', entrega), ass = $('#assPath'), compOk = $('#compOk');
  var Lass = ass.getTotalLength(); ass.style.strokeDasharray = Lass;
  function rolarEntrega() {
    var f = faixa(entrega); if (!f.visivel) return;
    var q = calmo ? 1 : f.q;
    bauTras.style.setProperty('--abre', suave(lim((q - .22) / .22)));
    avs.forEach(function (a, i) { a.style.setProperty('--s', q > .4 + i * .035 ? 1 : 0); });
    ['ck1', 'ck2', 'ck3'].forEach(function (id, i) { $('#' + id).classList.toggle('ok', q > .46 + i * .06); });
    ass.style.strokeDashoffset = Lass * (1 - lim((q - .6) / .14));
    compOk.classList.toggle('on', q > .74);
  }

  /* ---------- rolagem ---------- */
  var feita = $('#rotaFeita');
  function rolar() {
    var y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, y / max) : 0;
    feita.style.transform = 'scaleX(' + p + ')';
    mini.style.transform = 'translateX(' + (p * innerWidth) + 'px)';
    rolarReboque(); rolarRastreio(); rolarCarga(); rolarNoite(); rolarEntrega();
  }
  function medir() { medirReboque(); medirCarga(); rolar(); }
  addEventListener('scroll', rolar, { passive:true });
  addEventListener('resize', medir);
  medir();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
  addEventListener('load', medir);

  /* ---------- menu: seção ativa ---------- */
  var links = $$('.menu a'), menu = $('.menu');
  var porId = {}; links.forEach(function (a) { porId[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var obsMenu = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('ativo'); });
        var a = porId[en.target.id]; if (!a) return;
        a.classList.add('ativo');
        if (menu.scrollWidth > menu.clientWidth) menu.scrollTo({ left:a.offsetLeft - menu.clientWidth / 2 + a.clientWidth / 2, behavior:'smooth' });
      });
    }, { rootMargin:'-45% 0px -50% 0px' });
    Object.keys(porId).forEach(function (id) { var s = document.getElementById(id); if (s) obsMenu.observe(s); });
  }

  /* ---------- capa: celulares acompanham o mouse ---------- */
  var vitrine = $('#vitrine');
  if (vitrine && !calmo && matchMedia('(pointer:fine)').matches) {
    var f1 = $('.f1', vitrine), f2 = $('.f2', vitrine);
    $('.capa').addEventListener('mousemove', function (e) {
      var dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
      f1.style.transform = 'translate(' + dx * -14 + 'px,' + dy * -10 + 'px)';
      f2.style.transform = 'translate(' + dx * 22 + 'px,' + dy * 14 + 'px)';
    });
  }

  /* ---------- problema: conversa ↔ dores ---------- */
  function acenderDor(n, on) {
    $$('[data-dor="' + n + '"]').forEach(function (el) { el.classList.toggle('aceso', on); });
  }
  $$('.dores li, .marca-dor').forEach(function (el) {
    el.addEventListener('mouseenter', function () { acenderDor(el.dataset.dor, true); });
    el.addEventListener('mouseleave', function () { acenderDor(el.dataset.dor, false); });
  });

  /* ---------- personas e jornada (relatório de Interface, seção 7) ---------- */
  var PERSONAS = {
    maria: { frase:'Quero ter certeza de que quem vai pegar minha mercadoria é uma pessoa séria.', conforto:3, usa:'De vez em quando, para estoque e móveis', precisa:'Motorista confiável e preço antes de fechar', j:[
      ['Descoberta', 'Ouve de uma amiga sobre o VEXO', 'Curiosidade misturada com desconfiança.', 'Resistência a baixar mais um app', 'Onboarding simples e depoimentos de confiança'],
      ['Cadastro', 'Baixa o app e cria a conta', 'Espero que seja seguro colocar meus dados.', 'Formulário longo e confuso', 'Cadastro em 3 etapas com linguagem acessível'],
      ['Pedido', 'Informa origem, destino e carga', 'Onde coloco o endereço certo?', 'Interface pouco intuitiva', 'Mapa com a localização atual como padrão'],
      ['Motoristas', 'Analisa perfis e avaliações', 'Esse motorista tem boa nota, parece confiável.', 'Muita informação na tela', 'Cards simples com foto, nota e documentos verificados'],
      ['Durante', 'Acompanha no mapa', 'Estou vendo onde está minha carga!', 'Ansiedade por falta de atualização', 'Rastreamento em tempo real e notificações de status'],
      ['Entrega', 'Confirma o recebimento', 'Alívio e satisfação.', 'Nenhum comprovante gerado', 'Contrato digital e comprovante automático'],
      ['Avaliação', 'Avalia o motorista', 'Gostei do serviço, vou indicar para as amigas.', 'Não sabe como avaliar', 'Avaliação por estrelas, simples e rápida']] },
    carlos: { frase:'Preciso de um frete rápido e sem complicação. Não quero ficar ligando para várias pessoas.', conforto:4, usa:'Algumas vezes por ano, em mudanças e compras', precisa:'Pedir pelo celular, sem ligar para ninguém', j:[
      ['Descoberta', 'Vê um anúncio no Instagram ou busca no Google', 'Preciso levar esse sofá hoje. Tomara que esse app resolva logo.', 'Anúncios irrelevantes e promessas vagas', 'Chamada clara: preço na hora e agilidade'],
      ['Cadastro', 'Baixa o app e entra com o Google', 'Espero que não peçam informação desnecessária.', 'Cadastro manual longo', 'Login social em um toque e dados preenchidos'],
      ['Pedido', 'Informa os dados e busca orçamento', 'Quero ver o preço final logo.', 'Esperar o motorista responder para saber o valor', 'Estimativa instantânea por km e carga'],
      ['Motoristas', 'Compara avaliações e fotos dos veículos', 'Vou pegar o de melhor avaliação e preço justo.', 'Não saber se o móvel cabe no veículo', 'Selo de verificado e medidas do baú'],
      ['Durante', 'Segue o trajeto enquanto faz outras coisas', 'Ótimo, não precisei ligar para saber onde ele está.', 'App travando ou localização imprecisa', 'Rastreamento preciso e chat para ajustes'],
      ['Entrega', 'Confirma a entrega e paga pelo app', 'Rápido e prático, paguei direto pelo app.', 'Cobranças extras por fora', 'Pagamento pelo app com preço fixo'],
      ['Avaliação', 'Dá 5 estrelas e fecha o app', 'Valeu a pena.', 'Avaliação longa ou obrigatória', 'Avaliação em um toque, elogio opcional']] },
    rafael: { frase:'Preciso saber exatamente onde está meu pedido para repassar para o meu cliente.', conforto:5, usa:'Toda semana, para entregar estoque', precisa:'Agilidade, preço justo e rastreio para repassar', j:[
      ['Agendamento', 'Agenda o frete da próxima semana', 'Preciso de motorista entre 14h e 15h.', 'Sem janelas de horário precisas', 'Agendamento por janela de horário'],
      ['Confirmação', 'Recebe a confirmação do motorista', 'Certo, confirmado no sistema.', 'Sem contrato formal', 'Contrato digital gerado automaticamente'],
      ['Dia do frete', 'Acompanha a localização em tempo real', 'Meu cliente acabou de perguntar onde está.', 'Sem link para compartilhar', 'Link de rastreamento para o comprador'],
      ['Entrega', 'Motorista entrega e encerra', 'Chegou no horário, perfeito.', 'Sem confirmação formal', 'Confirmação digital da entrega'],
      ['Pagamento', 'Paga via Pix pelo app', 'Rápido e sem WhatsApp.', 'Sem recibo automático', 'Comprovante com o detalhe do serviço'],
      ['Histórico', 'Consulta os fretes do mês', 'Aqui estão todos os meus fretes.', 'Sem exportação de dados', 'Histórico com filtros e resumo financeiro']] }
  };
  var pAtual = 'maria', jAtual = 0;
  var jornada = $('#jornada'), det = $('#jornadaDet');
  function persona(id) {
    pAtual = id; var p = PERSONAS[id];
    $('#pFrase').textContent = p.frase;
    $('#pConforto').innerHTML = '<span class="conforto" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (n) { return '<i' + (n <= p.conforto ? ' class="on"' : '') + '></i>'; }).join('') + '</span>' + p.conforto + ' de 5';
    $('#pUsa').textContent = p.usa; $('#pPrecisa').textContent = p.precisa;
    jornada.innerHTML = p.j.map(function (s, i) { return '<li><button type="button" data-j="' + i + '"><i>' + (i + 1) + '</i><span>' + s[0] + '</span></button></li>'; }).join('');
    etapaJ(0);
    $$('.quem-lista button').forEach(function (b) { var sel = b.dataset.p === id; b.setAttribute('aria-selected', sel); b.tabIndex = sel ? 0 : -1; });
  }
  function etapaJ(i) {
    jAtual = i; var s = PERSONAS[pAtual].j[i];
    $$('button', jornada).forEach(function (b, k) { b.classList.toggle('feito', k < i); if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    det.innerHTML = '<div class="pensa"><small>' + (i + 1) + '. ' + s[0] + ' · o que pensa</small>“' + s[2] + '”</div>' +
      '<div class="acao"><small>O que faz</small>' + s[1] + '</div><div class="atrito"><small>Atrito</small>' + s[3] + '</div><div class="oport"><small>O VEXO responde com</small>' + s[4] + '</div>';
    det.style.animation = 'none'; void det.offsetWidth; det.style.animation = '';
  }
  jornada.addEventListener('click', function (e) { var b = e.target.closest('button[data-j]'); if (b) etapaJ(+b.dataset.j); });
  jornada.addEventListener('mouseover', function (e) { var b = e.target.closest('button[data-j]'); if (b && matchMedia('(pointer:fine)').matches) etapaJ(+b.dataset.j); });
  $$('.quem-lista button').forEach(function (b, i, todos) {
    b.addEventListener('click', function () { persona(b.dataset.p); });
    b.addEventListener('keydown', function (e) {
      var n = { ArrowDown:i + 1, ArrowRight:i + 1, ArrowUp:i - 1, ArrowLeft:i - 1 }[e.key];
      if (n == null) return; e.preventDefault(); var alvo = todos[(n + todos.length) % todos.length]; persona(alvo.dataset.p); alvo.focus();
    });
  });
  persona('maria');

  /* ---------- visor de diagramas ---------- */
  // Casos de uso: posições medidas no PNG original (1638 × 1248) e ligações como estão no desenho.
  var UC = {
    1:['Cadastrar usuário',674,169], 3:['Recuperar senha',943,157], 27:['Enviar notificações em tempo real',1165,167], 6:['Solicitar frete',357,315,'Inclui UC07 e UC08'],
    7:['Calcular estimativa de preço',825,324,'Incluído por UC06'], 8:['Buscar motoristas disponíveis',764,401,'Incluído por UC06'], 10:['Solicitar ajudante',1006,393],
    11:['Aceitar ou recusar frete',983,467], 14:['Acompanhar frete em tempo real',570,452], 15:['Verificar itens transportados',530,527], 20:['Avaliar cliente',1042,578],
    16:['Confirmar entrega',438,617,'Inclui UC18'], 18:['Registrar problema na entrega',780,627,'Incluído por UC16'], 17:['Realizar pagamento',430,694,'Inclui UC25'],
    25:['Aplicar comissão automaticamente',702,710,'Incluído por UC17'], 12:['Chat cliente × motorista',966,777], 19:['Avaliar motorista',440,773],
    22:['Aplicar taxa de cancelamento',679,855,'Estende UC21'], 21:['Cancelar frete',361,889,'Estendido por UC22'], 28:['Gerenciar usuários da plataforma',439,962],
    29:['Configurar regras da plataforma',795,962], 30:['Resolver ocorrências e disputas',1158,955]
  };
  var ATORES = {
    cliente:['Cliente',[52,500,62,112],[1,3,6,14,15,16,17,19,20,21,12]], ajudante:['Ajudante',[22,738,66,106],[15,19]],
    motorista:['Motorista',[1512,452,72,122],[1,3,27,10,11,15,20,12]], pagamento:['Sistema de pagamento',[1494,620,104,126],[25]],
    admin:['Administrador',[748,1112,96,112],[28,29,30]]
  };
  function camadaUC() {
    var s = '<svg class="uc-camada" viewBox="0 0 1638 1248" width="1638" height="1248" xmlns="http://www.w3.org/2000/svg">';
    Object.keys(ATORES).forEach(function (k) { var a = ATORES[k], r = a[1]; s += '<rect class="ator" data-ator="' + k + '" x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="10"/>'; });
    Object.keys(UC).forEach(function (k) { var u = UC[k]; s += '<ellipse data-uc="' + k + '" cx="' + u[1] + '" cy="' + u[2] + '" rx="104" ry="32"/>'; });
    return s + '</svg>';
  }

  function Visor(el, opcoes) {
    opcoes = opcoes || {};
    this.el = el; this.s = 1; this.x = 0; this.y = 0; this.w = 1; this.h = 1; this.ativo = !!opcoes.ativo;
    el.innerHTML = '<div class="palco-v"></div><div class="visor-ferr"><button type="button" data-a="menos" aria-label="Diminuir zoom">−</button><button type="button" data-a="mais" aria-label="Aumentar zoom">+</button>' +
      '<button type="button" data-a="ajustar" aria-label="Ajustar à área" title="Ajustar">⤢</button>' + (opcoes.semCheia ? '' : '<button type="button" data-a="cheia" aria-label="Abrir em tela cheia" title="Tela cheia">⛶</button>') + '</div>' +
      '<p class="visor-dica">' + (matchMedia('(pointer:coarse)').matches ? 'Toque para ativar · arraste e use dois dedos para o zoom' : (this.ativo ? 'Arraste para mover · role para dar zoom' : 'Arraste para mover · clique e role para dar zoom')) + '</p><div class="visor-carregando">Carregando…</div>';
    this.palco = $('.palco-v', el);
    if (this.ativo) el.classList.add('ativo');
    var self = this, ptrs = {}, ini = null;
    $('.visor-ferr', el).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var r = el.getBoundingClientRect();
      if (b.dataset.a === 'mais') self.zoom(1.35, r.width / 2, r.height / 2);
      if (b.dataset.a === 'menos') self.zoom(1 / 1.35, r.width / 2, r.height / 2);
      if (b.dataset.a === 'ajustar') self.ajustar();
      if (b.dataset.a === 'cheia') telaCheia(el.dataset.src, el.dataset.tipo, el.dataset.legenda);
    });
    el.addEventListener('wheel', function (e) {
      if (!self.ativo && !e.ctrlKey) return;
      e.preventDefault();
      var r = el.getBoundingClientRect();
      self.zoom(Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top);
    }, { passive:false });
    el.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.visor-ferr')) return;
      self.ativar(true);
      ptrs[e.pointerId] = { x:e.clientX, y:e.clientY };
      el.setPointerCapture(e.pointerId); el.classList.add('arrastando');
      ini = null;
    });
    el.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      var ids = Object.keys(ptrs);
      if (ids.length === 2) {
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        ptrs[e.pointerId] = { x:e.clientX, y:e.clientY };
        var a2 = ptrs[ids[0]], b2 = ptrs[ids[1]];
        var d1 = Math.hypot(a.x - b.x, a.y - b.y), d2 = Math.hypot(a2.x - b2.x, a2.y - b2.y), r = el.getBoundingClientRect();
        if (d1 > 0) self.zoom(d2 / d1, (a2.x + b2.x) / 2 - r.left, (a2.y + b2.y) / 2 - r.top);
        return;
      }
      var p = ptrs[e.pointerId];
      self.x += e.clientX - p.x; self.y += e.clientY - p.y; self.aplicar();
      ptrs[e.pointerId] = { x:e.clientX, y:e.clientY };
    });
    function soltar(e) { delete ptrs[e.pointerId]; if (!Object.keys(ptrs).length) el.classList.remove('arrastando'); }
    el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
    el.addEventListener('dblclick', function (e) { var r = el.getBoundingClientRect(); self.zoom(2, e.clientX - r.left, e.clientY - r.top); });
    if (!opcoes.ativo) document.addEventListener('pointerdown', function (e) { if (!el.contains(e.target)) self.ativar(false); });
  }
  Visor.prototype.ativar = function (on) { this.ativo = on; this.el.classList.toggle('ativo', on); };
  Visor.prototype.aplicar = function () { this.palco.style.transform = 'translate(' + this.x + 'px,' + this.y + 'px) scale(' + this.s + ')'; };
  Visor.prototype.ajustar = function () {
    var r = this.el.getBoundingClientRect(); if (!r.width) return;
    this.s = Math.min((r.width - 24) / this.w, (r.height - 24) / this.h);
    this.x = (r.width - this.w * this.s) / 2; this.y = (r.height - this.h * this.s) / 2; this.aplicar();
  };
  Visor.prototype.zoom = function (f, cx, cy) {
    var r = this.el.getBoundingClientRect(), min = Math.min((r.width - 24) / this.w, (r.height - 24) / this.h) * .6, max = 6;
    var ns = Math.max(min, Math.min(max, this.s * f)); f = ns / this.s;
    this.x = cx - (cx - this.x) * f; this.y = cy - (cy - this.y) * f; this.s = ns; this.aplicar();
  };
  Visor.prototype.carregar = function (src, tipo) {
    var self = this, el = this.el, carregando = $('.visor-carregando', el);
    el.dataset.src = src; el.dataset.tipo = tipo; carregando.style.display = '';
    function pronto(w, h) { self.w = w; self.h = h; carregando.style.display = 'none'; self.ajustar(); if (self.aoCarregar) self.aoCarregar(); }
    if (tipo === 'svg') {
      return fetch(src).then(function (r) { return r.text(); }).then(function (txt) {
        self.palco.innerHTML = txt.replace(/^[\s\S]*?(<svg)/, '$1');
        var svg = $('svg', self.palco), vb = (svg.getAttribute('viewBox') || '0 0 1000 600').split(/[\s,]+/).map(Number);
        svg.setAttribute('width', vb[2]); svg.setAttribute('height', vb[3]); svg.removeAttribute('style');
        pronto(vb[2], vb[3]);
      }).catch(function () { carregando.textContent = 'Não foi possível carregar o diagrama.'; });
    }
    var img = new Image();
    img.onload = function () {
      self.palco.innerHTML = ''; self.palco.appendChild(img);
      if (tipo === 'uc') self.palco.insertAdjacentHTML('beforeend', camadaUC());
      pronto(img.naturalWidth, img.naturalHeight);
    };
    img.alt = el.dataset.legenda || ''; img.src = src;
  };

  // casos de uso: dica ao passar o mouse e destaque por ator
  function ligarUC(visor) {
    var el = visor.el, dica = document.createElement('div'); dica.className = 'uc-dica'; el.appendChild(dica);
    function marcar(ator) {
      var camada = $('.uc-camada', el); if (!camada) return;
      $$('.aceso', camada).forEach(function (n) { n.classList.remove('aceso'); });
      $$('#atores button').forEach(function (b) { b.classList.toggle('aceso', b.dataset.ator === ator); });
      camada.classList.toggle('foco', !!ator);
      if (!ator) return;
      $('[data-ator="' + ator + '"]', camada).classList.add('aceso');
      ATORES[ator][2].forEach(function (n) { var e = $('[data-uc="' + n + '"]', camada); if (e) e.classList.add('aceso'); });
    }
    visor.marcar = marcar;
    el.addEventListener('mousemove', function (e) {
      var alvo = e.target.closest('[data-uc], [data-ator]'), r = el.getBoundingClientRect();
      if (!alvo || el.classList.contains('arrastando')) { dica.classList.remove('on'); return; }
      if (alvo.dataset.uc) { var u = UC[alvo.dataset.uc]; dica.innerHTML = 'UC' + ('0' + alvo.dataset.uc).slice(-2) + ' · ' + u[0] + (u[3] ? '<small>' + u[3] + '</small>' : ''); }
      else { var a = ATORES[alvo.dataset.ator]; dica.innerHTML = a[0] + '<small>' + a[2].length + ' casos de uso</small>'; }
      dica.style.left = Math.min(r.width - 250, e.clientX - r.left + 14) + 'px'; dica.style.top = (e.clientY - r.top + 14) + 'px';
      dica.classList.add('on');
    });
    el.addEventListener('mouseover', function (e) { var a = e.target.closest('[data-ator]'); if (a) marcar(a.dataset.ator); });
    el.addEventListener('mouseout', function (e) { var a = e.target.closest('[data-ator]'); if (a && !(e.relatedTarget && a.contains(e.relatedTarget))) marcar(null); });
    el.addEventListener('mouseleave', function () { dica.classList.remove('on'); });
  }

  var visores = [];
  function visorDe(painel) {
    if (painel._visor) return painel._visor;
    var el = $('.visor', painel); if (!el) return null;
    var v = new Visor(el); visores.push(v); painel._visor = v;
    if (el.dataset.tipo === 'uc') ligarUC(v);
    v.carregar(el.dataset.src, el.dataset.tipo);
    return v;
  }
  var dlg = $('#telaCheia');
  function telaCheia(src, tipo, leg) {
    $('#tcLeg').textContent = leg || '';
    var corpo = $('#tcCorpo'); corpo.innerHTML = '<div class="visor" data-legenda="' + (leg || '') + '"></div>';
    dlg.showModal();
    var v = new Visor($('.visor', corpo), { ativo:true, semCheia:true });
    if (tipo === 'uc') ligarUC(v);
    v.carregar(src, tipo);
  }
  $('#tcFechar').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('close', function () { $('#tcCorpo').innerHTML = ''; });

  $$('#atores button').forEach(function (b) {
    var v = function () { return $('#pa-uc')._visor; };
    b.addEventListener('mouseenter', function () { if (v() && v().marcar) v().marcar(b.dataset.ator); });
    b.addEventListener('mouseleave', function () { if (v() && v().marcar) v().marcar(null); });
    b.addEventListener('click', function () { if (v() && v().marcar) v().marcar(b.classList.contains('aceso') ? null : b.dataset.ator); });
  });
  $$('.perspectivas button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.perspectivas button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      var el = $('#visorDfd'); el.dataset.legenda = 'DFD nível 1, perspectiva: ' + b.textContent;
      var v = $('#pa-dfd')._visor; if (v) v.carregar(b.dataset.dfd, 'svg');
    });
  });

  /* ---------- abas dos artefatos ---------- */
  var abas = $$('.abas [role=tab]');
  function escolher(aba, foco) {
    abas.forEach(function (a) {
      var sel = a === aba, painel = document.getElementById(a.getAttribute('aria-controls'));
      a.setAttribute('aria-selected', sel); a.tabIndex = sel ? 0 : -1; painel.hidden = !sel;
      if (sel) { var v = visorDe(painel); if (v) requestAnimationFrame(function () { v.ajustar(); }); }
    });
    if (foco) aba.focus();
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { escolher(a); });
    a.addEventListener('keydown', function (e) {
      var n = { ArrowRight:i + 1, ArrowLeft:i - 1, Home:0, End:abas.length - 1 }[e.key];
      if (n == null) return; e.preventDefault(); escolher(abas[(n + abas.length) % abas.length], true);
    });
  });
  addEventListener('resize', function () { visores.forEach(function (v) { v.ajustar(); }); });

  /* ---------- canvas: destaque do bloco ---------- */
  var canvas = $('#canvas');
  $$('.cv', canvas).forEach(function (b) {
    b.addEventListener('mouseenter', function () { canvas.classList.add('foco'); b.classList.add('aceso'); });
    b.addEventListener('mouseleave', function () { canvas.classList.remove('foco'); b.classList.remove('aceso'); });
    b.addEventListener('click', function () { var on = !b.classList.contains('aceso'); $$('.cv', canvas).forEach(function (o) { o.classList.remove('aceso'); }); canvas.classList.toggle('foco', on); b.classList.toggle('aceso', on); });
  });

  /* ---------- evolução: papel → média → alta ---------- */
  $$('.ev').forEach(function (ev) {
    var q = $('.ev-quadro', ev), r = $('input', ev);
    q.dataset.v = r.value;
    r.addEventListener('input', function () { q.dataset.v = r.value; });
    $$('.ev-rot span', ev).forEach(function (s, i) { s.style.cursor = 'pointer'; s.addEventListener('click', function () { r.value = i; q.dataset.v = i; }); });
  });
  // quando a seção aparece, a primeira tela mostra a evolução sozinha uma vez
  var evoDemo = $('.ev');
  if (evoDemo && !calmo && 'IntersectionObserver' in window) {
    var oe = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; oe.disconnect();
      var r = $('input', evoDemo), q = $('.ev-quadro', evoDemo), passo = 0;
      r.value = 0; q.dataset.v = 0;
      var t = setInterval(function () { passo++; r.value = passo; q.dataset.v = passo; if (passo >= 2) clearInterval(t); }, 1100);
    }, { threshold:.6 });
    oe.observe($('.ev-quadro', evoDemo));
  }

  /* ---------- paleta: copiar a cor ---------- */
  $$('.paleta button').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.dataset.cor;
      if (navigator.clipboard) navigator.clipboard.writeText(c).then(function () { toast(c + ' copiado'); }, function () { toast(c); }); else toast(c);
    });
  });

  /* ---------- janela da versão web ---------- */
  var jan = $('#janela');
  if (jan) {
    var imgs = $$('.janela-telas img', jan), pts = $$('.janela-pontos button', jan), jAt = 0, jT;
    function telaWeb(i) {
      jAt = i; imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      pts.forEach(function (p, k) { p.setAttribute('aria-pressed', k === i); });
      $('#janelaUrl').textContent = pts[i].dataset.url;
    }
    pts.forEach(function (p, i) { p.addEventListener('click', function () { telaWeb(i); clearInterval(jT); }); });
    if (!calmo) jT = setInterval(function () { telaWeb((jAt + 1) % imgs.length); }, 3600);
  }

  /* ---------- laudo: prévia da tela ao passar o mouse ---------- */
  var laudo = $('#laudo'), previa = $('#laudoPrevia'), pImg = $('img', previa);
  $$('.linha', laudo).forEach(function (l) {
    l.tabIndex = 0; l.setAttribute('role', 'button'); l.setAttribute('aria-label', $('b', l).textContent + ': ver a tela marcada');
    l.addEventListener('mouseenter', function () { pImg.src = l.dataset.img; previa.classList.add('on'); });
    l.addEventListener('mousemove', function (e) {
      var r = laudo.getBoundingClientRect(), x = e.clientX - r.left + 24, y = e.clientY - r.top - 90;
      if (x + 200 > r.width) x = e.clientX - r.left - 214;
      previa.style.left = x + 'px'; previa.style.top = Math.max(-40, y) + 'px';
    });
    l.addEventListener('mouseleave', function () { previa.classList.remove('on'); });
    function abrir() { telaCheia(l.dataset.img, 'img', $('b', l).textContent); }
    l.addEventListener('click', abrir);
    l.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });

  /* ---------- simulador do GEM (tabela_precos_vexo_avancada.csv e dicionário de cubagem) ---------- */
  var FROTA = [
    { n:'Fiorino / Saveiro', kg:650, m3:3.2, saida:95, urb:2.8, rod:2.2, franq:10, aj:90, not:.25, gr:15 },
    { n:'Van de carga', kg:1500, m3:10.5, saida:180, urb:4.1, rod:3.5, franq:15, aj:110, not:.25, gr:25 },
    { n:'VUC (3/4)', kg:3500, m3:22, saida:320, urb:5.8, rod:4.9, franq:20, aj:140, not:.30, gr:45 },
    { n:'Caminhão toco', kg:7000, m3:42, saida:550, urb:8.2, rod:7.1, franq:30, aj:160, not:.30, gr:75 },
    { n:'Caminhão truck', kg:14000, m3:60, saida:850, urb:10.5, rod:8.9, franq:40, aj:180, not:.30, gr:110 },
    { n:'Carreta / baú longo', kg:25000, m3:105, saida:1400, urb:14, rod:12, franq:50, aj:200, not:.35, gr:250 }
  ];
  var ITENS = [['Sofá de 3 lugares', 2.2, 1], ['Mesa de jantar (6 cadeiras)', 2.0, 1], ['Geladeira', 0.8, 0], ['Cama box casal', 1.6, 0],
    ['Guarda-roupa 6 portas', 2.4, 0], ['Máquina de lavar', 0.7, 0], ['Fogão 4 bocas', 0.4, 0], ['Caixa de papelão média', 0.1, 10]];
  var sim = { q:ITENS.map(function (i) { return i[2]; }), km:12, traj:'urb', aj:1, noturno:false };
  var brl = function (v) { return v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' }); };
  var m3 = function (v) { return v.toLocaleString('pt-BR', { minimumFractionDigits:1, maximumFractionDigits:2 }) + ' m³'; };
  var simItens = $('#simItens'), simRes = $('#simRes');
  simItens.innerHTML = ITENS.map(function (it, i) {
    return '<div class="sim-item"><span>' + it[0] + '<small>' + m3(it[1]) + '</small></span><div class="cont"><button type="button" data-i="' + i + '" data-d="-1" aria-label="Menos ' + it[0] + '">−</button><output id="q' + i + '">' + it[2] + '</output><button type="button" data-i="' + i + '" data-d="1" aria-label="Mais ' + it[0] + '">+</button></div></div>';
  }).join('');
  simItens.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    var i = +b.dataset.i; sim.q[i] = Math.max(0, Math.min(99, sim.q[i] + +b.dataset.d)); $('#q' + i).textContent = sim.q[i]; calcular();
  });
  $('#km').addEventListener('input', function (e) { sim.km = +e.target.value; $('#kmVal').textContent = sim.km + ' km'; calcular(); });
  $$('[data-traj]').forEach(function (b) { b.addEventListener('click', function () { sim.traj = b.dataset.traj; $$('[data-traj]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); calcular(); }); });
  $$('[data-aj]').forEach(function (b) { b.addEventListener('click', function () { sim.aj = Math.max(0, Math.min(6, sim.aj + +b.dataset.aj)); $('#ajVal').textContent = sim.aj; calcular(); }); });
  $('#noturno').addEventListener('change', function (e) { sim.noturno = e.target.checked; calcular(); });
  function calcular() {
    var bruto = ITENS.reduce(function (s, it, i) { return s + it[1] * sim.q[i]; }, 0);
    if (!bruto) { simRes.innerHTML = '<p class="vol">Adicione pelo menos um item à carga.</p>'; return; }
    var vol = bruto * 1.15, k = FROTA.findIndex(function (v) { return vol <= v.m3; });
    if (k < 0) { simRes.innerHTML = '<p class="vol">Volume com margem: <b>' + m3(vol) + '</b></p><p class="alerta-cap">Passa da capacidade de uma carreta (105 m³). O GEM sugeriria dividir em mais de uma viagem.</p>'; return; }
    var v = FROTA[k], ocup = vol / v.m3, prox = FROTA[k + 1];
    var kmExc = Math.max(0, sim.km - v.franq), custoKm = sim.traj === 'urb' ? v.urb : v.rod;
    var desloc = v.saida + kmExc * custoKm, ajud = sim.aj * v.aj, not = sim.noturno ? desloc * v.not : 0, total = desloc + ajud + v.gr + not;
    simRes.innerHTML =
      '<p class="vol">Volume ' + m3(bruto) + ' + 15% de margem = <b>' + m3(vol) + '</b></p>' +
      '<div class="cap' + (ocup >= .9 ? ' cheio' : '') + '" aria-hidden="true"><i style="width:' + Math.min(100, ocup * 100) + '%"></i></div>' +
      '<p class="vol">' + Math.round(ocup * 100) + '% do baú ocupado</p>' +
      '<p class="veic">' + v.n + '</p>' +
      (ocup >= .9 && prox ? '<p class="alerta-cap">Alerta de capacidade: acima de 90%. O GEM recomendaria upgrade para ' + prox.n + '.</p>' : '') +
      '<dl><dt>Taxa de saída</dt><dd>' + brl(v.saida) + '</dd>' +
      '<dt>Km além da franquia (' + kmExc + ' × ' + brl(custoKm) + ')</dt><dd>' + brl(kmExc * custoKm) + '</dd>' +
      '<dt>Ajudantes (' + sim.aj + ' × ' + brl(v.aj) + ')</dt><dd>' + brl(ajud) + '</dd>' +
      '<dt>Gerenciamento de risco</dt><dd>' + brl(v.gr) + '</dd>' +
      (sim.noturno ? '<dt>Adicional noturno (' + Math.round(v.not * 100) + '%)</dt><dd>' + brl(not) + '</dd>' : '') + '</dl>' +
      '<p class="total"><span>Estimativa</span><b>' + brl(total) + '</b></p>' +
      '<p class="obs">Franquia de ' + v.franq + ' km incluída. O peso não entra nesta versão simplificada.</p>';
  }
  calcular();

  /* ---------- equipe: destacar pessoa ou etapa ---------- */
  var matriz = $('#matriz');
  function limparM() { $$('.acesa', matriz).forEach(function (c) { c.classList.remove('acesa'); }); }
  matriz.addEventListener('mouseover', function (e) {
    var cel = e.target.closest('th, td'); if (!cel) return; limparM();
    if (cel.dataset.c != null) $$('[data-c="' + cel.dataset.c + '"]', matriz).forEach(function (c) { c.classList.add('acesa'); });
    else if (cel.closest('tbody')) $$('th, td', cel.parentNode).forEach(function (c) { c.classList.add('acesa'); });
  });
  matriz.addEventListener('mouseleave', limparM);

  /* ---------- contadores e entrada suave ---------- */
  function contar(el) {
    var alvo = +el.dataset.conta, t0 = null;
    if (calmo) return;
    function passo(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); }
    requestAnimationFrame(passo);
  }
  $$('[data-conta]').forEach(contar);

  var itens = $$('.surge');
  if (!('IntersectionObserver' in window)) { itens.forEach(function (el) { el.classList.add('visivel'); }); return; }
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); } });
  }, { rootMargin:'0px 0px -8% 0px' });
  itens.forEach(function (el) { obs.observe(el); });
})();
