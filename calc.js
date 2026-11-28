function fixDomStructure() {
  var container = document.getElementById('calc-section');
  if (!container) return;

  // Переносим все панели калькуляторов и справочников напрямую в #calc-section,
  // если они случайно оказались вложены друг в друга из-за незакрытых тегов
  var panels = container.querySelectorAll('.calc-panel');
  var refs = container.querySelectorAll('.ref-panel');

  panels.forEach(function (p) {
    if (p.parentElement !== container) {
      container.appendChild(p);
    }
  });

  refs.forEach(function (r) {
    if (r.parentElement !== container) {
      container.appendChild(r);
    }
  });
}

function openCalcTab(name) {
  document.querySelectorAll('.calc-panel').forEach(function (p) {
    p.style.display = 'none';
  });
  document.querySelectorAll('.ref-panel').forEach(function (r) {
    r.style.display = 'none';
  });
  document.querySelectorAll('.ctab').forEach(function (b) {
    b.classList.remove('active');
  });

  var panel = document.getElementById('panel-' + name);
  var ref = document.getElementById('ref-' + name);
  var btn = document.getElementById('btn-' + name);

  if (panel) panel.style.display = 'block';
  if (ref) ref.style.display = 'block';
  if (btn) btn.classList.add('active');
    if (btn) {
    btn.classList.add('active');
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

}

// 1. Электрика (сечение + метраж кабеля + автомат)
function calcElectro() {
  var power = parseFloat(document.getElementById('el-power').value) || 0;
  var lengthEl = document.getElementById('el-length');
  var length = lengthEl ? (parseFloat(lengthEl.value) || 0) : 0;
  var volt = parseFloat(document.getElementById('el-volt').value) || 220;
  var install = document.getElementById('el-install').value;

  var amp = volt === 220 ? (power / 220) : (power / (1.732 * 380 * 0.95));
  var calcAmp = amp * (install === 'hidden' ? 1.15 : 1.0);

  var cable = '3×1.5 мм²';
  var breaker = '10 А';

  if (calcAmp <= 10) {
    cable = volt === 220 ? '3×1.5 мм²' : '5×1.5 мм²';
    breaker = '10 А';
  } else if (calcAmp <= 16) {
    cable = volt === 220 ? '3×2.5 мм²' : '5×2.5 мм²';
    breaker = '16 А';
  } else if (calcAmp <= 25) {
    cable = volt === 220 ? '3×4.0 мм²' : '5×4.0 мм²';
    breaker = '25 А';
  } else if (calcAmp <= 32) {
    cable = volt === 220 ? '3×6.0 мм²' : '5×6.0 мм²';
    breaker = '32 А';
  } else {
    cable = volt === 220 ? '3×10.0 мм²' : '5×10.0 мм²';
    breaker = '40–50 А';
  }

  var totalMeters = Math.ceil(length * 1.1);

  document.getElementById('el-res-amp').textContent = amp.toFixed(1) + ' А';
  document.getElementById('el-res-cable').textContent = cable + ' — ' + totalMeters + ' м';
  document.getElementById('el-res-breaker').textContent = breaker;
}


// 2. Стяжка пола
function calcScreed() {
  var area = parseFloat(document.getElementById('sc-area').value) || 0;
  var thick = parseFloat(document.getElementById('sc-thick').value) || 0;
  var bagWeight = parseFloat(document.getElementById('sc-bag').value) || 40;

  var volume = area * (thick / 1000);
  var weight = Math.ceil(area * (thick / 10) * 20 * 1.05);
  var bags = Math.ceil(weight / bagWeight);

  document.getElementById('sc-res-vol').textContent = volume.toFixed(2) + ' м³';
  document.getElementById('sc-res-weight').textContent = String(weight).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' кг';
  document.getElementById('sc-res-bags').textContent = bags + ' шт.';
}

// 3. Штукатурка стен
function calcPlaster() {
  var area = parseFloat(document.getElementById('pl-area').value) || 0;
  var thick = parseFloat(document.getElementById('pl-thick').value) || 0;
  var rate = parseFloat(document.getElementById('pl-type').value) || 8.5;

  var weight = Math.ceil(area * (thick / 10) * rate * 1.05);
  var bags = Math.ceil(weight / 30);
  var beacons = Math.ceil((area / 2.7) / 1.3) + 2;

  document.getElementById('pl-res-weight').textContent = String(weight).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' кг';
  document.getElementById('pl-res-bags').textContent = bags + ' мешков';
  document.getElementById('pl-res-beacons').textContent = beacons + ' шт.';
}

// 4. Шпаклёвка
function calcPutty() {
  var area = parseFloat(document.getElementById('pt-area').value) || 0;
  var val = document.getElementById('pt-type').value;
  var sep = val.indexOf('|');
  var rate = parseFloat(val.substring(0, sep)) || 1.1;
  var bagWeight = parseFloat(val.substring(sep + 1)) || 20;

  var weight = Math.ceil(area * rate * 1.05);
  var packs = Math.ceil(weight / bagWeight);

  document.getElementById('pt-res-weight').textContent = String(weight).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' кг';
  document.getElementById('pt-res-packs').textContent = packs + ' шт.';
}

// 5. Грунтовка
function calcPrimer() {
  var area = parseFloat(document.getElementById('pr-area').value) || 0;
  var rate = parseFloat(document.getElementById('pr-type').value) || 0.15;
  var layers = parseFloat(document.getElementById('pr-layers').value) || 1;

  var liters = area * rate * layers * 1.05;
  var cans = Math.ceil(liters / 10);

  document.getElementById('pr-res-liters').textContent = liters.toFixed(1) + ' л';
  document.getElementById('pr-res-cans').textContent = cans + ' канистр (по 10 л)';
}

// 6. Обои и клей
function calcWallpaper() {
  var perim = parseFloat(document.getElementById('wp-perim').value) || 0;
  var height = parseFloat(document.getElementById('wp-height').value) || 2.7;
  var rollVal = document.getElementById('wp-roll').value;
  var rapport = parseFloat(document.getElementById('wp-rapport').value) || 0.05;

  var sep = rollVal.indexOf('|');
  var rollWidth = parseFloat(rollVal.substring(0, sep)) || 1.06;
  var rollLen = parseFloat(rollVal.substring(sep + 1)) || 10.05;

  var totalStrips = Math.ceil(perim / rollWidth);
  var stripHeight = height + rapport;
  var stripsPerRoll = Math.floor(rollLen / stripHeight);
  if (stripsPerRoll < 1) stripsPerRoll = 1;

  var rolls = Math.ceil(totalStrips / stripsPerRoll);
  var gluePacks = Math.ceil(rolls / 4);

  document.getElementById('wp-res-rolls').textContent = rolls + ' рулонов';
  document.getElementById('wp-res-glue').textContent = gluePacks + ' пачек';
}

// 7. Краска
function calcPaint() {
  var area = parseFloat(document.getElementById('pn-area').value) || 0;
  var layers = parseFloat(document.getElementById('pn-layers').value) || 2;
  var rate = parseFloat(document.getElementById('pn-rate').value) || 0.12;

  var liters = area * layers * rate * 1.05;
  var cans10 = Math.ceil(liters / 9);

  document.getElementById('pn-res-liters').textContent = liters.toFixed(1) + ' л';
  document.getElementById('pn-res-cans').textContent = cans10 + ' ведер (по 9–10 л)';
}

// 8. Плитка и клей
function calcTile() {
  var area = parseFloat(document.getElementById('tl-area').value) || 0;
  var tileArea = parseFloat(document.getElementById('tl-size').value) || 0.36;
  var reserve = parseFloat(document.getElementById('tl-reserve').value) || 1.1;

  var totalArea = area * reserve;
  var pcs = Math.ceil(totalArea / tileArea);
  var glueBags = Math.ceil((area * 5) / 25);

  document.getElementById('tl-res-area').textContent = totalArea.toFixed(1) + ' м²';
  document.getElementById('tl-res-pcs').textContent = pcs + ' шт.';
  document.getElementById('tl-res-glue').textContent = glueBags + ' мешков';
}

// 9. Ламинат
function calcLaminate() {
  var area = parseFloat(document.getElementById('lm-area').value) || 0;
  var reserve = parseFloat(document.getElementById('lm-reserve').value) || 1.07;
  var perim = parseFloat(document.getElementById('lm-perim').value) || 0;

  var totalArea = area * reserve;
  var packs = Math.ceil(totalArea / 2.13);
  var plinth = Math.ceil((perim * 1.05) / 2.5);

  document.getElementById('lm-res-area').textContent = totalArea.toFixed(1) + ' м²';
  document.getElementById('lm-res-packs').textContent = packs + ' уп.';
  document.getElementById('lm-res-plinth').textContent = plinth + ' шт.';
}

// 10. Радиаторы отопления
function calcHeating() {
  var area = parseFloat(document.getElementById('ht-area').value) || 0;
  var wattPerSqm = parseFloat(document.getElementById('ht-type').value) || 100;
  var secWatt = parseFloat(document.getElementById('ht-sec').value) || 175;

  var totalWatt = Math.round(area * wattPerSqm);
  var sections = Math.ceil(totalWatt / secWatt);

  document.getElementById('ht-res-watt').textContent = String(totalWatt).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Вт';
  document.getElementById('ht-res-sec').textContent = sections + ' секций';
}

// 11. Тёплый пол
function calcWarmFloor() {
  var area = parseFloat(document.getElementById('wf-area').value) || 0;
  var wattSqm = parseFloat(document.getElementById('wf-power').value) || 150;

  var totalWatt = Math.round(area * wattSqm);
  var amp = totalWatt / 220;
  var breaker = amp <= 10 ? '10 А' : (amp <= 16 ? '16 А' : '25 А');

  document.getElementById('wf-res-watt').textContent = String(totalWatt).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Вт';
  document.getElementById('wf-res-amp').textContent = amp.toFixed(1) + ' А (Автомат ' + breaker + ' + УЗО 30 мА)';
}

document.addEventListener('DOMContentLoaded', function () {
  fixDomStructure();
  calcElectro();
  calcScreed();
  calcPlaster();
  calcPutty();
  calcPrimer();
  calcWallpaper();
  calcPaint();
  calcTile();
  calcLaminate();
  calcHeating();
  calcWarmFloor();
  openCalcTab('electro');
});
var shoppingItems = [];

function renderShoppingList() {
  var ul = document.getElementById('shop-list');
  if (!ul) return;
  if (shoppingItems.length === 0) {
    ul.innerHTML = '<li style="color:#94a3b8;">Пока пусто. Нажмите «+ В список» после расчёта в любом калькуляторе.</li>';
    return;
  }
  ul.innerHTML = shoppingItems.map(function (item, idx) {
    return '<li style="background:#fff; border:1px solid #e2e8f0; padding:6px 8px; border-radius:6px; display:flex; justify-content:space-between; align-items:center; gap:6px;">' +
      '<span>' + item + '</span>' +
      '<button type="button" onclick="removeShopItem(' + idx + ')" style="background:none; border:none; color:#94a3b8; font-size:15px; cursor:pointer;">×</button>' +
    '</li>';
  }).join('');
}

function removeShopItem(idx) {
  shoppingItems.splice(idx, 1);
  renderShoppingList();
}

function clearShoppingList() {
  shoppingItems = [];
  renderShoppingList();
}

function copyShoppingList() {
  if (shoppingItems.length === 0) return;
  var text = 'Список материалов (Сам себе прораб):\n' + shoppingItems.map(function (it, i) {
    return (i + 1) + '. ' + it;
  }).join('\n');

  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
  }
  var btn = document.getElementById('copy-shop-btn');
  if (btn) {
    btn.textContent = '✓ Скопировано!';
    setTimeout(function () { btn.textContent = 'Скопировать список'; }, 2000);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.calc-panel').forEach(function (panel) {
    var titleEl = panel.querySelector('h2');
    var resBox = panel.querySelector('.result-box');
    if (!titleEl || !resBox) return;

    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.textContent = '+ Добавить расчёт в список закупки';
    addBtn.style.cssText = 'margin-top:12px; padding:8px 14px; border-radius:6px; border:1px solid #2563eb; background:#ffffff; color:#2563eb; font-size:13px; font-weight:600; cursor:pointer;';

    addBtn.addEventListener('click', function () {
      var shortTitle = titleEl.textContent.replace('Расчёт ', '').split('(')[0].trim();
      var parts = [];
      resBox.querySelectorAll('.res-item strong').forEach(function (st) {
        parts.push(st.textContent);
      });
      shoppingItems.push(shortTitle + ': ' + parts.join(', '));
      renderShoppingList();

      addBtn.textContent = '✓ Добавлено в список';
      setTimeout(function () { addBtn.textContent = '+ Добавить расчёт в список закупки'; }, 1200);
    });

    panel.appendChild(addBtn);
  });
});
