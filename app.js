document.addEventListener('DOMContentLoaded', function () {
  var mode = 'auto';
  var tabAuto = document.getElementById('tab-auto');
  var tabMebel = document.getElementById('tab-mebel');
  var selAuto = document.getElementById('select-auto');
  var selMebel = document.getElementById('select-mebel');
  var selCoef = document.getElementById('calc-mat-coef');
  var selExtra = document.getElementById('calc-extra');
  var sumDisplay = document.getElementById('calc-sum-display');

  function updateCalc() {
    var activeSel = (mode === 'auto') ? selAuto : selMebel;
    var base = parseFloat(activeSel.value) || 0;
    var coef = parseFloat(selCoef.value) || 1;
    var extra = parseFloat(selExtra.value) || 0;
    var total = Math.round((base * coef + extra) / 50) * 50;
    sumDisplay.textContent = 'от ' + String(total).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' MDL';
  }

  tabAuto.addEventListener('click', function () {
    mode = 'auto';
    tabAuto.classList.add('active');
    tabMebel.classList.remove('active');
    selAuto.style.display = 'block';
    selMebel.style.display = 'none';
    updateCalc();
  });

  tabMebel.addEventListener('click', function () {
    mode = 'mebel';
    tabMebel.classList.add('active');
    tabAuto.classList.remove('active');
    selMebel.style.display = 'block';
    selAuto.style.display = 'none';
    updateCalc();
  });

  selAuto.addEventListener('change', updateCalc);
  selMebel.addEventListener('change', updateCalc);
  selCoef.addEventListener('change', updateCalc);
  selExtra.addEventListener('change', updateCalc);

  document.getElementById('apply-calc-btn').addEventListener('click', function () {
    var activeSel = (mode === 'auto') ? selAuto : selMebel;
    var itemText = activeSel.options[activeSel.selectedIndex].text;
    var matText = selCoef.options[selCoef.selectedIndex].text;
    document.getElementById('work-category').selectedIndex = (mode === 'auto') ? 0 : 1;
    document.getElementById('work-desc').value = itemText + ' | ' + matText + ' | Итого: ' + sumDisplay.textContent;
    document.getElementById('estimate').scrollIntoView({ behavior: 'smooth' });
  });

  var matButtons = document.querySelectorAll('.swatch-btn');
  matButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      matButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var type = btn.getAttribute('data-mat');

      if (type === 'nappa') {
        document.getElementById('mat-title').textContent = 'Автомобильная экокожа Nappa (микрофибра)';
        document.getElementById('mat-desc').textContent = 'Гладкая матовая текстура, визуально неотличимая от натуральной кожи. Высокая прочность на разрыв и устойчивость к морозам до -35 °C.';
        document.getElementById('mat-pills').innerHTML = '<span class="spec-pill">Износостойкость: > 100 000 циклов</span><span class="spec-pill">Морозостойкость: до -35 °C</span>';
        document.getElementById('mat-use').textContent = 'Сидений автомобилей, дверных карт, подлокотников и изголовий кроватей.';
      } else if (type === 'leather') {
        document.getElementById('mat-title').textContent = 'Натуральная кожа КРС';
        document.getElementById('mat-desc').textContent = 'Натуральная кожа премиальной выделки со специальным защитным лаком от истирания и окрашивания одеждой. Служит 10+ лет.';
        document.getElementById('mat-pills').innerHTML = '<span class="spec-pill">100% натуральная кожа</span><span class="spec-pill">Срок службы 10+ лет</span>';
        document.getElementById('mat-use').textContent = 'Перетяжки рулей, салонов бизнес-класса, классических диванов и кресел.';
      } else if (type === 'alcantara') {
        document.getElementById('mat-title').textContent = 'Оригинальная итальянская алькантара';
        document.getElementById('mat-desc').textContent = 'Бархатистая искусственная замша. Не выгорает на солнце, не лоснится со временем, дарит комфорт зимой и не нагревается летом.';
        document.getElementById('mat-pills').innerHTML = '<span class="spec-pill">Не выгорает на солнце</span><span class="spec-pill">Акустический комфорт</span>';
        document.getElementById('mat-use').textContent = 'Потолков, стоек, козырьков и центральных вставок автомобильных кресел.';
      } else if (type === 'velour') {
        document.getElementById('mat-title').textContent = 'Антивандальный мебельный велюр и шенилл';
        document.getElementById('mat-desc').textContent = 'Плотные интерьерные ткани с мягким ворсом и водоотталкивающей пропиткой. Не образуют затяжек от когтей домашних животных.';
        document.getElementById('mat-pills').innerHTML = '<span class="spec-pill">Тест Мартиндейла: 70 000+ циклов</span><span class="spec-pill">Защита «Антикоготь»</span>';
        document.getElementById('mat-use').textContent = 'Прямых и угловых диванов, кухонных уголков, стульев и стеновых панелей.';
      }
    });
  });

  var filterButtons = document.querySelectorAll('.fbtn');
  var workCards = document.querySelectorAll('.work-card');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-cat');
      workCards.forEach(function (card) {
        card.style.display = (cat === 'all' || card.getAttribute('data-cat') === cat) ? 'block' : 'none';
      });
    });
  });

  updateCalc();
});