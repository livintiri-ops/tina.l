var TINA_WORKS = [
  {
    cat: 'auto',
    catLabel: 'Автосалон',
    title: 'Перешив и реставрация автосалонов',
    shortDesc: 'Перетяжка сидений, рулей, дверных карт и потолков кожей Nappa, алькантарой и натуральной кожей.',
    fullDesc: 'Выполненные работы автоателье Tina. L: восстановление геометрии кресел, замена просевшего поролона, пошив по заводским и индивидуальным лекалам с ровной декоративной строчкой.',
    folder: 'img/auto/',
    count: 6
  },
  {
    cat: 'mebel',
    catLabel: 'Мягкая мебель',
    title: 'Перетяжка и реставрация мягкой мебели',
    shortDesc: 'Обновление диванов, кресел, стульев и изголовий кроватей в антивандальный велюр, флок и кожу.',
    fullDesc: 'Выполненные работы мебельной мастерской Tina. L: полная замена обивки, укрепление каркаса, замена наполнителя ППУ высокой плотности и пошив декоративных подушек.',
    folder: 'img/mebel/',
    count: 6
  }
];

document.addEventListener('DOMContentLoaded', function () {
  var grid = document.getElementById('works-grid');
  var modal = document.getElementById('tina-modal');
  var activePhotos = [];
  var activeIdx = 0;

  function buildPhotoList(item) {
    var list = [];
    for (var i = 1; i <= item.count; i++) {
      list.push({
        src: item.folder + i + '.jpg',
        caption: item.title + ' — Фото № ' + i
      });
    }
    return list;
  }

  function renderWorks(filterCat) {
    if (!grid) return;
    grid.innerHTML = '';

    TINA_WORKS.forEach(function (item) {
      if (filterCat !== 'all' && item.cat !== filterCat) return;

      var card = document.createElement('div');
      card.className = 'work-card';
      var cover = item.folder + '1.jpg';

      card.innerHTML =
        '<div style="position:relative;">' +
          '<img src="' + cover + '" alt="' + item.title + '" style="height:260px;">' +
          '<span style="position:absolute; bottom:12px; right:12px; background:rgba(18,20,23,0.9); color:#d6c7b2; border:1px solid rgba(214,199,178,0.45); padding:5px 12px; border-radius:999px; font-size:12.5px; font-weight:600;">Смотреть все фото →</span>' +
        '</div>' +
        '<div class="work-info">' +
          '<div class="work-cat">' + item.catLabel + '</div>' +
          '<h4>' + item.title + '</h4>' +
          '<p>' + item.shortDesc + '</p>' +
        '</div>';

      card.addEventListener('click', function () {
        openWork(item);
      });

      grid.appendChild(card);
    });
  }

  function updateModalPhoto() {
    if (!activePhotos.length) return;
    var p = activePhotos[activeIdx];
    document.getElementById('tm-img').src = p.src;
    document.getElementById('tm-caption').textContent = p.caption;

    var thumbs = document.getElementById('tm-thumbs').querySelectorAll('img');
    thumbs.forEach(function (t, i) {
      t.style.borderColor = (i === activeIdx) ? '#d6c7b2' : 'transparent';
      t.style.opacity = (i === activeIdx) ? '1' : '0.55';
    });
  }

  function openWork(item) {
    activePhotos = buildPhotoList(item);
    activeIdx = 0;

    document.getElementById('tm-cat').textContent = item.catLabel;
    document.getElementById('tm-title').textContent = item.title;
    document.getElementById('tm-desc').textContent = item.fullDesc;

    var thumbsBox = document.getElementById('tm-thumbs');
    thumbsBox.innerHTML = '';

    activePhotos.forEach(function (p, i) {
      var img = document.createElement('img');
      img.src = p.src;
      img.style.cssText = 'width:76px; height:56px; object-fit:cover; border-radius:6px; cursor:pointer; border:2px solid transparent; flex-shrink:0;';
      // Если фото с таким номером нет в папке, миниатюра аккуратно скроется
      img.onerror = function () {
        this.style.display = 'none';
      };
      img.addEventListener('click', function () {
        activeIdx = i;
        updateModalPhoto();
      });
      thumbsBox.appendChild(img);
    });

    updateModalPhoto();
    modal.style.display = 'flex';
  }

  document.getElementById('tm-prev').addEventListener('click', function () {
    if (!activePhotos.length) return;
    activeIdx = (activeIdx - 1 + activePhotos.length) % activePhotos.length;
    updateModalPhoto();
  });

  document.getElementById('tm-next').addEventListener('click', function () {
    if (!activePhotos.length) return;
    activeIdx = (activeIdx + 1) % activePhotos.length;
    updateModalPhoto();
  });

  document.getElementById('tm-close').addEventListener('click', function () {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.style.display = 'none';
  });

  document.addEventListener('keydown', function (e) {
    if (modal.style.display !== 'flex') return;
    if (e.key === 'Escape') modal.style.display = 'none';
    if (e.key === 'ArrowRight') document.getElementById('tm-next').click();
    if (e.key === 'ArrowLeft') document.getElementById('tm-prev').click();
  });

  document.querySelectorAll('.fbtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.fbtn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderWorks(btn.getAttribute('data-cat'));
    });
  });

  renderWorks('all');
});
