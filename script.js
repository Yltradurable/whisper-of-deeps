'use strict';

/* ==========================================================================
   ДАННЫЕ САЙТА — обновляйте только этот объект при выходе нового патча:
   1) положите новый архив рядом с index.html и укажите его в archive.file;
   2) добавьте новый выпуск первым в массив updates (version, codename, date, notes);
      для мелких исправлений без нового контента ставьте kind: 'patch' и title — он попадёт в ленту с меткой «патч»;
   3) при необходимости обновите archive.sizeLabel.
   Версии, даты, кнопки скачивания и лента обновлений подставятся сами.
   ========================================================================== */
const GAME_DATA = {
  archive: {
    file: 'whisper-of-deeps-v1.2.1.zip',
    platform: 'Windows 64-bit',
    sizeLabel: '42 МБ'
  },
  updates: [
    {
      version: 'v1.2.1',
      codename: 'Свет во тьме',
      kind: 'patch',
      title: 'Патч 1.2.1 — фонарь снова виден',
      date: '18 декабря 2026',
      notes: [
        'Фонарь в тёмных комнатах теперь снова видно: он крупнее, висит за спиной героя и появляется автоматически при входе в темноту.',
        'Клавиша F по-прежнему зажигает и убирает фонарь, когда вы внутри тёмной комнаты.',
        'В кооперативе у каждого игрока свой ник: хост видит ник напарника, а клиент — ник хоста.'
      ]
    },
    {
      version: 'v1.2',
      codename: 'Свет во тьме',
      date: '18 декабря 2026',
      notes: [
        'Тёмные комнаты очищены от факелов и ламп: теперь там светится только фонарь героя.',
        'Фонарь достаётся только в темноте и получил новую плавную физику — висит за спиной и аккуратно следует за героем, не перелетая через него при развороте.',
        'У каждого врага свой звук смерти (у скелета — кости), у лавки — собственный звук открытия, а наведение на кнопки стало тише и мягче.',
        'Починен ввод ника в меню и настройках; удар вниз по обычным мобам больше не подбрасывает героя.'
      ]
    },
    {
      version: 'v1.1',
      codename: 'Зов глубин',
      date: '18 декабря 2026',
      notes: [
        'Новое меню-пещера: живой фон, карточка героя и экран путешественника вместо разрозненных кнопок.',
        'Выбранный герой и прогресс теперь сохраняются — кнопка «Продолжить» возвращает на текущий биом.',
        'Скелет-воин появился в Кристальных шахтах: патрулирует, замахивается и бьёт выпадом.',
        'Атмосфера стала плотнее: новые шрифты, имена игроков в HUD и лобби, музыка для каждого биома и обновлённые звуки.'
      ]
    },
    {
      version: 'v1.0',
      codename: 'Первое погружение',
      date: '17 декабря 2026',
      notes: [
        'Четыре биома с собственными боссами, лавками, комнатами ловушек и тайниками.',
        'Шесть героев с пассивками, десять видов оружия, способности, реликвии и восемь записок лора.',
        'Кооператив на двоих по прямому подключению: локальная сеть и Radmin VPN, общие монеты и покупки.',
        '«Новая игра+» с усиленными врагами после финала и поддержка геймпадов Xbox и PlayStation.'
      ]
    }
  ]
};

(function () {
  const root = document.documentElement;
  root.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const latest = GAME_DATA.updates[0];

  /* ---------------------------------------------------------------- data bind */
  function populateRelease() {
    document.querySelectorAll('[data-version]').forEach(function (el) {
      el.textContent = latest.version;
    });
    document.querySelectorAll('[data-codename]').forEach(function (el) {
      el.textContent = latest.codename ? '«' + latest.codename + '»' : '';
    });
    document.querySelectorAll('[data-date]').forEach(function (el) {
      el.textContent = latest.date;
    });
    document.querySelectorAll('[data-size]').forEach(function (el) {
      el.textContent = GAME_DATA.archive.sizeLabel;
    });
    document.querySelectorAll('a[download]').forEach(function (a) {
      a.setAttribute('href', GAME_DATA.archive.file);
    });
    const archiveLink = document.getElementById('archiveLink');
    if (archiveLink) {
      archiveLink.setAttribute('href', GAME_DATA.archive.file);
      archiveLink.textContent = GAME_DATA.archive.file;
    }
  }

  function renderUpdates() {
    const feed = document.getElementById('updateFeed');
    if (!feed) return;
    feed.innerHTML = '';

    GAME_DATA.updates.forEach(function (update, index) {
      const isLatest = index === 0;
      const article = document.createElement('article');
      article.className = 'update-entry reveal' + (isLatest ? ' is-latest' : '');

      const meta = document.createElement('div');
      meta.className = 'update-meta';

      const version = document.createElement('span');
      version.className = 'update-version';
      version.textContent = update.version;

      const date = document.createElement('span');
      date.className = 'update-date';
      date.textContent = update.date;

      meta.appendChild(version);
      meta.appendChild(date);

      if (update.kind === 'patch') {
        const patchTag = document.createElement('span');
        patchTag.className = 'update-patch-tag';
        patchTag.textContent = 'патч';
        meta.appendChild(patchTag);
      }

      if (isLatest) {
        const tag = document.createElement('span');
        tag.className = 'update-latest-tag';
        tag.textContent = 'сейчас в игре';
        meta.appendChild(tag);
      }

      const body = document.createElement('div');
      body.className = 'update-body';

      const title = document.createElement('h3');
      title.textContent = update.title || update.codename || update.version;
      body.appendChild(title);

      const list = document.createElement('ul');
      (update.notes || []).forEach(function (note) {
        const li = document.createElement('li');
        li.textContent = note;
        list.appendChild(li);
      });
      body.appendChild(list);

      article.appendChild(meta);
      article.appendChild(body);
      feed.appendChild(article);
    });
  }

  populateRelease();
  renderUpdates();

  /* ---------------------------------------------------------------- reveal on scroll */
  function initReveals() {
    const items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    let observer = null;

    function reveal(el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      if (observer) observer.unobserve(el);
    }

    function checkInViewport() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) reveal(el);
      });
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) reveal(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) { observer.observe(el); });

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        checkInViewport();
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    checkInViewport();
    window.setTimeout(checkInViewport, 350);
    window.setTimeout(checkInViewport, 1200);
  }

  /* ---------------------------------------------------------------- scroll progress + header */
  function initScroll() {
    const bar = document.getElementById('progressBar');
    const header = document.getElementById('top');
    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  }

  /* ---------------------------------------------------------------- hero parallax */
  function initParallax() {
    const hero = document.getElementById('hero');
    const art = document.querySelector('.hero-art');
    if (!hero || !art || reducedMotion) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let targetScroll = window.scrollY, currentScroll = window.scrollY;
    let heroVisible = true;
    let rafId = null;

    const heroObserver = new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      if (heroVisible) kick();
    }, { threshold: 0.02 });
    heroObserver.observe(hero);

    function apply() {
      const px = currentX * -18;
      const py = currentY * -12 + Math.max(0, currentScroll) * 0.16;
      art.style.transform = 'translate3d(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px, 0) scale(1.07)';
    }

    function tick() {
      rafId = null;
      if (!heroVisible) return;
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      currentScroll += (targetScroll - currentScroll) * 0.12;
      apply();

      const settled = Math.abs(targetX - currentX) < 0.001 &&
        Math.abs(targetY - currentY) < 0.001 &&
        Math.abs(targetScroll - currentScroll) < 0.1;
      if (!settled) kick();
    }

    function kick() {
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('pointermove', function (event) {
      if (!heroVisible || event.pointerType === 'touch') return;
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
      kick();
    }, { passive: true });

    window.addEventListener('scroll', function () {
      targetScroll = window.scrollY;
      kick();
    }, { passive: true });

    window.addEventListener('resize', function () { kick(); }, { passive: true });
    apply();
  }

  /* ---------------------------------------------------------------- atmospheric dust canvas */
  function initDustCanvas() {
    const canvas = document.getElementById('dustCanvas');
    const hero = document.getElementById('hero');
    if (!canvas || !hero || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0, height = 0, dpr = 1;
    let particles = [];
    let rafId = null;
    let lastTime = 0;
    let heroVisible = true;

    const colors = ['244, 197, 106', '99, 217, 210', '218, 236, 232'];

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function makeParticles() {
      const count = Math.max(18, Math.min(72, Math.round(width / 19)));
      particles = [];
      for (let i = 0; i < count; i++) {
        const ember = Math.random() < 0.32;
        particles.push({
          x: rand(0, width),
          y: rand(0, height),
          r: rand(0.7, ember ? 2.1 : 1.7),
          vx: ember ? rand(-0.08, 0.08) : rand(0.06, 0.22),
          vy: ember ? rand(-0.28, -0.08) : rand(-0.08, 0.05),
          alpha: rand(0.16, 0.58),
          phase: rand(0, Math.PI * 2),
          wobble: rand(0.25, 0.85),
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
    }

    function draw(time) {
      rafId = null;
      if (!heroVisible || document.hidden) return;
      if (!lastTime) lastTime = time;
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += dt * p.wobble;
        p.x += (p.vx + Math.sin(p.phase) * 0.12) * dt * 60;
        p.y += p.vy * dt * 60;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        const twinkle = 0.72 + Math.sin(p.phase * 1.6) * 0.28;
        const alpha = p.alpha * twinkle;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + p.color + ', ' + (alpha * 0.22).toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + p.color + ', ' + alpha.toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    function start() {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(draw);
      }
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const heroObserver = new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      if (heroVisible) start(); else stop();
    }, { threshold: 0.02 });
    heroObserver.observe(hero);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (heroVisible) start();
    });

    let resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        if (!raffActive()) start();
      }, 120);
    }, { passive: true });

    function raffActive() {
      return rafId !== null;
    }

    resize();
    start();
  }

  /* ---------------------------------------------------------------- magnetic CTA */
  function initMagnetic() {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (event) {
        const rect = el.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const max = 8;
        const tx = Math.max(-max, Math.min(max, dx * 0.14));
        const ty = Math.max(-max, Math.min(max, dy * 0.2));
        el.classList.add('is-following');
        el.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0)';
      });

      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-following');
        el.style.transform = '';
      });

      el.addEventListener('blur', function () {
        el.classList.remove('is-following');
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------------- gallery lightbox */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const image = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCap');
    const counter = document.getElementById('lightboxCount');
    const prevBtn = document.getElementById('lbPrev');
    const nextBtn = document.getElementById('lbNext');
    const triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!lightbox || !image || !caption || !counter || !triggers.length) return;

    const items = triggers.map(function (trigger) {
      const img = trigger.querySelector('img');
      const strong = trigger.querySelector('.frame-cap strong');
      const small = trigger.querySelector('.frame-cap small');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        title: strong ? strong.textContent : '',
        note: small ? small.textContent : ''
      };
    });

    let current = 0;
    let lastFocus = null;

    function render() {
      const item = items[current];
      image.setAttribute('src', item.src);
      image.setAttribute('alt', item.alt);
      caption.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      const small = document.createElement('small');
      small.textContent = item.note;
      caption.appendChild(strong);
      caption.appendChild(small);
      counter.textContent = (current + 1) + ' / ' + items.length;
    }

    function open(index, trigger) {
      current = (index + items.length) % items.length;
      lastFocus = trigger || document.activeElement;
      render();
      lightbox.hidden = false;
      document.body.classList.add('is-locked');
      const closeBtn = lightbox.querySelector('.lb-close');
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove('is-locked');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function step(delta) {
      current = (current + delta + items.length) % items.length;
      render();
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function () {
        open(index, trigger);
      });
    });

    lightbox.querySelectorAll('[data-lb-close]').forEach(function (el) {
      el.addEventListener('click', close);
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'Tab') {
        const focusable = lightbox.querySelectorAll('button');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  initReveals();
  initScroll();
  initParallax();
  initDustCanvas();
  initMagnetic();
  initLightbox();
})();
