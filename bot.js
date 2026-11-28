(function () {
  var GOOGLE_SCRIPT_URL = 'ВСТАВЬТЕ_СЮДА_ССЫЛКУ_ОТ_GOOGLE_SCRIPT';

  var style = document.createElement('style');
  style.textContent = [
    '#tina-bot-btn { position:fixed; right:20px; bottom:24px; z-index:990; background:#d6c7b2; color:#121417; border:none; border-radius:999px; padding:12px 18px; font-weight:700; font-size:13.5px; cursor:pointer; box-shadow:0 8px 24px rgba(0,0,0,0.5); display:flex; align-items:center; gap:8px; transition:0.2s; }',
    '#tina-bot-btn:hover { background:#c2b097; transform:translateY(-2px); }',
    '#tina-bot-box { display:none; position:fixed; right:20px; bottom:82px; z-index:995; width:340px; max-width:calc(100vw - 28px); background:#191c21; border:1px solid #d6c7b2; border-radius:14px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.7); flex-direction:column; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }',
    '.tb-head { background:#121417; padding:13px 16px; border-bottom:1px solid #2f3540; display:flex; align-items:center; justify-content:space-between; }',
    '.tb-title { color:#d6c7b2; font-family:Georgia,serif; font-style:italic; font-size:18px; font-weight:700; }',
    '.tb-sub { color:#9ca3af; font-size:11.5px; display:block; }',
    '.tb-close { background:none; border:none; color:#9ca3af; font-size:24px; cursor:pointer; line-height:1; }',
    '.tb-msgs { padding:14px; height:250px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; background:#121417; }',
    '.tb-msg { max-width:85%; padding:9px 12px; border-radius:10px; font-size:13.5px; line-height:1.45; }',
    '.tb-bot { background:#21252c; color:#f3f4f6; align-self:flex-start; border-bottom-left-radius:3px; }',
    '.tb-user { background:#d6c7b2; color:#121417; align-self:flex-end; font-weight:500; border-bottom-right-radius:3px; }',
    '.tb-quick { padding:8px 12px; background:#191c21; border-top:1px solid #2f3540; display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; }',
    '.tb-quick::-webkit-scrollbar { display:none; }',
    '.tb-qbtn { background:#21252c; color:#f3f4f6; border:1px solid #2f3540; border-radius:999px; padding:5px 11px; font-size:12px; white-space:nowrap; cursor:pointer; }',
    '.tb-qbtn:hover { border-color:#d6c7b2; color:#d6c7b2; }',
    '.tb-form { display:flex; border-top:1px solid #2f3540; background:#191c21; padding:8px; gap:8px; }',
    '.tb-input { flex:1; background:#121417; border:1px solid #2f3540; border-radius:6px; padding:9px 11px; color:#f3f4f6; font-size:14px; outline:none; }',
    '.tb-send { background:#d6c7b2; color:#121417; border:none; border-radius:6px; padding:0 14px; font-weight:700; cursor:pointer; }',
    '@media (max-width:840px) { #tina-bot-btn { bottom:72px; right:14px; padding:10px 15px; font-size:13px; } #tina-bot-box { bottom:122px; right:14px; } .tb-input { font-size:16px; } }'
  ].join('\n');
  document.head.appendChild(style);

  var wrap = document.createElement('div');
  wrap.innerHTML =
    '<button type="button" id="tina-bot-btn">✂ Консультант Tina. L</button>' +
    '<div id="tina-bot-box">' +
      '<div class="tb-head">' +
        '<div><span class="tb-title">Tina. L</span><span class="tb-sub">● Помощник ателье</span></div>' +
        '<button type="button" class="tb-close" id="tb-close">×</button>' +
      '</div>' +
      '<div class="tb-msgs" id="tb-msgs"></div>' +
      '<div class="tb-quick" id="tb-quick">' +
        '<button type="button" class="tb-qbtn" data-q="Цены на автосалон">Цены: Авто</button>' +
        '<button type="button" class="tb-qbtn" data-q="Цены на мебель">Цены: Мебель</button>' +
        '<button type="button" class="tb-qbtn" data-q="Какие сроки работы?">Сроки</button>' +
        '<button type="button" class="tb-qbtn" data-q="Оценка по фото">Оценка по фото</button>' +
      '</div>' +
      '<form class="tb-form" id="tb-form">' +
        '<input type="text" class="tb-input" id="tb-input" placeholder="Напишите вопрос или номер..." autocomplete="off">' +
        '<button type="submit" class="tb-send">➤</button>' +
      '</form>' +
    '</div>';
  document.body.appendChild(wrap);

  var btn = document.getElementById('tina-bot-btn');
  var box = document.getElementById('tina-bot-box');
  var msgs = document.getElementById('tb-msgs');
  var form = document.getElementById('tb-form');
  var input = document.getElementById('tb-input');
  var greeted = false;

  function addMsg(html, who) {
    var d = document.createElement('div');
    d.className = 'tb-msg ' + (who === 'user' ? 'tb-user' : 'tb-bot');
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendLead(text) {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.indexOf('http') !== 0) return;
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        type: 'Чат-бот Tina. L',
        name: 'Клиент из чата',
        phone: text,
        details: 'Сообщение: ' + text
      })
    });
  }

  function reply(text) {
    var q = text.toLowerCase();
    var digits = text.replace(/\D/g, '');

    setTimeout(function () {
      if (digits.length >= 7) {
        sendLead(text);
        addMsg('✓ Спасибо! Передал ваш номер мастеру Tina. L — свяжемся с вами в ближайшее время.', 'bot');
        return;
      }

      if (q.indexOf('авто') !== -1 || q.indexOf('рул') !== -1 || q.indexOf('салон') !== -1) {
        addMsg('Ориентиры по автосалону:<br>• Руль — от 1 300 MDL<br>• Боковина сиденья — от 1 100 MDL<br>• 2 передних кресла — от 5 500 MDL<br>• Потолок и стойки — от 3 500 MDL', 'bot');
      } else if (q.indexOf('мебел') !== -1 || q.indexOf('диван') !== -1 || q.indexOf('стул') !== -1) {
        addMsg('Ориентиры по мягкой мебели:<br>• Стул / пуф — от 500 MDL<br>• Кресло — от 2 000 MDL<br>• Прямой диван — от 4 800 MDL<br>• Угловой диван — от 7 200 MDL', 'bot');
      } else if (q.indexOf('срок') !== -1) {
        addMsg('Руль или локальный ремонт боковины делаем за 1 день. Полный салон авто или перетяжка дивана занимают в среднем 3–5 рабочих дней.', 'bot');
      } else if (q.indexOf('фото') !== -1 || q.indexOf('оцен') !== -1) {
        addMsg('Оставьте ваш <b>номер телефона (Viber / WhatsApp)</b> прямо здесь в чате — мастер напишет вам, чтобы вы могли скинуть фото для точного расчёта.', 'bot');
      } else {
        addMsg('Подскажу! Напишите ваш <b>номер телефона (+373 ...)</b> или позвоните мастеру напрямую: <a href="tel:+37300000000" style="color:#d6c7b2;">+373 (00) 000-000</a>.', 'bot');
      }
    }, 400);
  }

  btn.addEventListener('click', function () {
    var open = box.style.display === 'flex';
    box.style.display = open ? 'none' : 'flex';
    if (!greeted) {
      greeted = true;
      addMsg('Здравствуйте! Я помощник ателье <b>Tina. L</b>. Подскажу по ценам в MDL, срокам и подбору кожи или ткани. Что нужно перешить?', 'bot');
    }
  });

  document.getElementById('tb-close').addEventListener('click', function () {
    box.style.display = 'none';
  });

  document.getElementById('tb-quick').addEventListener('click', function (e) {
    if (e.target.classList.contains('tb-qbtn')) {
      var t = e.target.getAttribute('data-q');
      addMsg(t, 'user');
      reply(t);
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    addMsg(t, 'user');
    input.value = '';
    reply(t);
  });
})();
