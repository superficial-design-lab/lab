(function () {
  'use strict';

  /* ── Leer parámetros de la URL ──────────────────────────
     Formato esperado:
     project.html?title=ARKHAM.TECH&industry=AI&color=%231a1a2e
  ─────────────────────────────────────────────────────── */
  var params   = new URLSearchParams(window.location.search);
  var title    = params.get('title')    || 'PROYECTO';
  var industry = params.get('industry') || '—';
  var color    = params.get('color')    || '#111111';
  var client   = params.get('client')   || params.get('title') || '—';
  var summary  = params.get('summary')  || 'Diseño de experiencia digital orientado a resultados. Cada decisión responde a una necesidad real del usuario y del negocio, combinando rigor técnico con sensibilidad visual.';
  var imgSrc   = params.get('img')      || '';

  /* ── Poblar contenido dinámico ──────────────────────── */
  var elTitle    = document.getElementById('proj-title');
  var elIndustry = document.getElementById('proj-industry');
  var elClient   = document.getElementById('credit-client');
  var elCreditInd= document.getElementById('credit-industry');
  var elSummary  = document.getElementById('proj-summary');

  if (elTitle)    elTitle.textContent    = title;
  if (elIndustry) elIndustry.textContent = industry;
  if (elClient)   elClient.textContent   = client;
  if (elCreditInd)elCreditInd.textContent= industry;
  if (elSummary)  elSummary.textContent  = summary;

  /* Aplicar color del proyecto como fondo de página y header */
  document.body.style.background = color;
  var header = document.querySelector('.header');
  if (header) header.style.background = color;
  var footer = document.querySelector('.footer');
  if (footer) footer.style.background = color;

  /* Colorear placeholders de imagen con el color del proyecto */
  var accent     = color;
  var accentDim  = color + '33'; /* ~20% opacity */
  var imgBlocks  = document.querySelectorAll('.proj-img-block');
  imgBlocks.forEach(function (el, i) {
    el.style.background = i === 0 ? accent : accentDim;
    el.style.borderColor = accent + '55';
  });

  /* Imágenes específicas por proyecto (bloque → src) */
  var PROJECT_IMAGES = {
    'ARKHAM.TECH': {
      hero:   'images/arkham_hero.jpg',
      duoA:   'images/arkham_worker.jpg',
      duoB:   'images/arkham_platform.jpg',
      wide:   'images/arkham_team.jpg',
      lottie:  'images/arkham_lottie.json',
      lottie2: 'images/arkham_lottie2.json'
    },
    'COMETAEDU.COM': {
      hero:  'images/cometa_hero.jpg',
      duoA:  'images/cometa_dashboard.jpg',
      duoB:  'images/cometa_personas.jpg',
      wide:  'images/cometa_cobranzas.jpg'
    }
  };

  /* Lottie module */
  var pKey = title.toUpperCase();
  var lottieSrc = (PROJECT_IMAGES[pKey] || {}).lottie;
  if (lottieSrc) {
    var modLottie = document.getElementById('mod-lottie');
    if (modLottie) {
      modLottie.removeAttribute('hidden');
      modLottie.style.background = '#ffffff';
      var player = document.createElement('lottie-player');
      player.setAttribute('src', lottieSrc);
      player.setAttribute('background', 'transparent');
      player.setAttribute('speed', '1');
      player.setAttribute('loop', '');
      player.setAttribute('autoplay', '');
      player.style.width  = '100%';
      player.style.height = 'auto';
      modLottie.appendChild(player);
    }
  }

  var lottie2Src = (PROJECT_IMAGES[pKey] || {}).lottie2;
  if (lottie2Src) {
    var modLottie2 = document.getElementById('mod-lottie2');
    if (modLottie2) {
      modLottie2.removeAttribute('hidden');
      modLottie2.style.background = '#ffffff';
      var player2 = document.createElement('lottie-player');
      player2.setAttribute('src', lottie2Src);
      player2.setAttribute('background', 'transparent');
      player2.setAttribute('speed', '1');
      player2.setAttribute('loop', '');
      player2.setAttribute('autoplay', '');
      player2.style.width  = '100%';
      player2.style.height = 'auto';
      modLottie2.appendChild(player2);
    }
  }

  /* Insertar imagen en todos los bloques */
  var pImgs = PROJECT_IMAGES[title.toUpperCase()] || {};
  var imgSlots = [
    { id: 'mod-hero',  src: pImgs.hero || imgSrc, pos: 'center center' },
    { id: 'mod-duo-a', src: pImgs.duoA || imgSrc, pos: '30% center'    },
    { id: 'mod-duo-b', src: pImgs.duoB || imgSrc, pos: '70% center'    },
    { id: 'mod-wide',  src: pImgs.wide || imgSrc, pos: 'center 40%'    }
  ];
  imgSlots.forEach(function (slot) {
    if (!slot.src) return;
    var block = document.getElementById(slot.id);
    if (!block) return;
    var img = document.createElement('img');
    img.src = slot.src;
    img.alt = title;
    img.className = 'proj-hero-img';
    if (!pImgs.hero) img.style.objectPosition = slot.pos; /* crop fallback */
    block.appendChild(img);
  });

  /* Actualizar título del documento */
  document.title = title + ' — Superficial Design Lab';

  /* ── Overlay de transición — siempre blanco ─────────────
     El exit overlay en index ya cubrió la pantalla con blanco.
     Aquí solo retractamos hacia arriba.
  ─────────────────────────────────────────────────────── */
  var overlay = document.getElementById('page-overlay');
  sessionStorage.removeItem('proj-transition-color');

  if (overlay) {
    overlay.style.background = '#ffffff';
  }

  /* Retractar overlay hacia arriba después de un frame */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (overlay) overlay.classList.add('is-out');
    });
  });

  /* ── Secuencia de entrada ──────────────────────────────
     Timing relativo a la retracción del overlay (720ms)
  ─────────────────────────────────────────────────────── */
  var ENTRY_START = 200; /* ms — el overlay aún no terminó, pero el contenido ya empieza a asomar */

  /* 1. Title h1 — slide up */
  setTimeout(function () {
    var h1 = document.querySelector('.proj-h1');
    if (h1) h1.classList.add('is-revealed');
  }, ENTRY_START);

  /* 2. Industry tag — fade in */
  setTimeout(function () {
    var tag = document.querySelector('.proj-tag');
    if (tag) tag.classList.add('is-revealed');
  }, ENTRY_START + 60);

  /* 3. Sidebar blocks + testimonial — slide in from left */
  setTimeout(function () {
    var blocks = document.querySelectorAll('.sidebar-block');
    blocks.forEach(function (el, i) {
      setTimeout(function () {
        el.setAttribute('data-open', 'true');
        el.classList.add('is-in');
      }, i * 90);
    });
    /* Testimonial card — staggered after sidebar blocks */
    var testimonial = document.querySelector('.sidebar-testimonial');
    if (testimonial) {
      setTimeout(function () {
        testimonial.classList.add('is-in');
      }, blocks.length * 90 + 60);
    }
  }, ENTRY_START + 180);

  /* 4. Modules — fade up */
  setTimeout(function () {
    var modules = document.querySelectorAll('.proj-module');
    modules.forEach(function (el) {
      el.classList.add('is-in');
    });
  }, ENTRY_START + 260);


  /* ── Sidebar — siempre desplegado ───────────────────── */
  var sidebarBlocks = document.querySelectorAll('.sidebar-block');

  sidebarBlocks.forEach(function (block) {
    var head = block.querySelector('.sidebar-block__head');
    var body = block.querySelector('.sidebar-block__body');
    if (!head || !body) return;

    /* Siempre abierto */
    block.setAttribute('data-open', 'true');
    head.setAttribute('aria-expanded', 'true');
    body.classList.remove('sidebar-block__body--collapsed');
    body.style.opacity = '1';
  });


  /* ── Otros Proyectos ────────────────────────────────────
     Populated dynamically from PROJECTS data, excluding
     the current project (matched by title param).
  ─────────────────────────────────────────────────────── */
  var PROJECTS = [
    {
      title: 'arkham.tech', key: 'ARKHAM.TECH', industry: 'Artificial Intelligence', client: 'Arkham Technologies', color: '#000000', image: 'images/arkham_hero.jpg',
      testimonial: { quote: 'Superficial transformed how we present our platform. The precision and vision they brought to our brand is simply unmatched.', name: 'Alex Chen', role: 'CEO, Arkham Technologies' }
    },
    {
      title: 'cometaedu.com', key: 'COMETAEDU.COM', industry: 'Education', color: '#000000', image: 'images/cometa_hero.jpg',
      testimonial: { quote: 'The experience they designed made our platform feel intuitive from day one. Students navigate with confidence.', name: 'María Fernández', role: 'Head of Product, CometaEdu' }
    },
    {
      title: 'peregrinocompany.com', key: 'PEREGRINOCOMPANY.COM', industry: 'Hospitality', color: '#000000', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'Our guests now book with confidence. The redesign drove a 40% increase in direct reservations within the first month.', name: 'Carlos Peregrino', role: 'Founder, Peregrino Company' }
    },
    {
      title: 'delta.com', key: 'DELTA.COM', industry: 'Cibersecurity', color: '#000000', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'Clean, authoritative, and secure by design. Superficial understood our industry before we explained a single brief.', name: 'Sarah Mitchell', role: 'CMO, Delta' }
    },
    {
      title: 'airbag.com', key: 'AIRBAG.COM', industry: 'Software as a Service', color: '#000000', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'They turned a complex product into a story anyone can understand. Our demos have never felt more compelling.', name: 'Jordan Park', role: 'VP Marketing, Airbag' }
    },
    {
      title: 'numaris.com', key: 'NUMARIS.COM', industry: 'Fleet Management', color: '#000000', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'From dashboard to landing page, every pixel serves a purpose. Exactly the level of craft our platform needed.', name: 'Tomás Aguirre', role: 'CTO, Numaris' }
    },
    {
      title: 'tomasegura.com', key: 'TOMASEGURA.COM', industry: 'Water Utilities', color: '#000000', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'Superficial brought clarity to a sector that rarely gets thoughtful design. The result exceeded all expectations.', name: 'Elena Ruiz', role: 'Director of Communications, TomaSegura' }
    },
    {
      title: 'efexpay.com', key: 'EFEXPAY.COM', industry: 'Fintech', color: '#000000', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80&fit=crop&auto=format',
      testimonial: { quote: 'Trust is everything in fintech. Their design made our brand feel credible and serious from the very first scroll.', name: 'David Kim', role: 'CEO, EfexPay' }
    }
  ];

  /* ── Populate testimonial card ───────────────────────── */
  var currentProj = PROJECTS.filter(function (p) { return p.key === pKey; })[0];
  if (currentProj && currentProj.testimonial) {
    var t = currentProj.testimonial;
    var elTQ = document.getElementById('proj-testimonial-quote');
    var elTN = document.getElementById('proj-testimonial-name');
    var elTR = document.getElementById('proj-testimonial-role');
    if (elTQ) elTQ.textContent = '\u201c' + t.quote + '\u201d';
    if (elTN) elTN.textContent = t.name;
    if (elTR) elTR.textContent = t.role;
  }

  var otrosTrack = document.getElementById('otros-track');
  var otrosPrev  = document.getElementById('otros-prev');
  var otrosNext  = document.getElementById('otros-next');

  if (otrosTrack) {
    /* Filter out current project */
    var currentKey = title.toUpperCase();
    var others = PROJECTS.filter(function (p) {
      return p.key !== currentKey;
    });

    /* Build cards */
    others.forEach(function (p) {
      var card = document.createElement('div');
      card.className = 'otros-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', p.title);

      var img = document.createElement('img');
      img.className = 'otros-card__img';
      img.src = p.image;
      img.alt = '';
      img.setAttribute('draggable', 'false');

      var info = document.createElement('div');
      info.className = 'otros-card__info';

      var nameEl = document.createElement('span');
      nameEl.className = 'otros-card__name';
      nameEl.textContent = p.title;

      var tagEl = document.createElement('span');
      tagEl.className = 'otros-card__tag';
      tagEl.textContent = p.industry;

      var bar = document.createElement('div');
      bar.className = 'otros-card__bar';
      bar.style.background = p.color;

      info.appendChild(nameEl);
      info.appendChild(tagEl);
      card.appendChild(img);
      card.appendChild(info);
      card.appendChild(bar);
      otrosTrack.appendChild(card);

      /* Navigate on click */
      function goToProject() {
        sessionStorage.setItem('proj-transition-color', p.color);
        var dest = 'project.html?' + [
          'title='    + encodeURIComponent(p.title.toUpperCase()),
          'industry=' + encodeURIComponent(p.industry),
          'color='    + encodeURIComponent(p.color),
          'client='   + encodeURIComponent(p.client || p.title),
          'img='      + encodeURIComponent(p.image)
        ].join('&');
        window.location.href = dest;
      }

      card.addEventListener('click', goToProject);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToProject(); }
      });
    });

    /* ── Arrow buttons: direct translateX on track ────────── */
    var otrosWrap = otrosTrack.parentElement;
    var currentX  = 0;

    /* Block any native horizontal scroll on the wrap */
    otrosWrap.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > 0) e.preventDefault();
    }, { passive: false });
    otrosWrap.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
    otrosWrap.addEventListener('touchmove',  function (e) { e.preventDefault(); }, { passive: false });

    function getCardW() {
      var first = otrosTrack.querySelector('.otros-card');
      return first ? first.offsetWidth + 16 : 300;
    }

    function getMaxX() {
      return -(otrosTrack.scrollWidth - otrosWrap.offsetWidth);
    }

    function updateNav() {
      if (otrosPrev) otrosPrev.disabled = currentX >= 0;
      if (otrosNext) otrosNext.disabled = currentX <= getMaxX() + 1;
    }

    function moveTo(x) {
      currentX = Math.min(0, Math.max(getMaxX(), x));
      otrosTrack.style.transform = 'translateX(' + currentX + 'px)';
      otrosTrack.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      updateNav();
    }

    if (otrosPrev) otrosPrev.addEventListener('click', function () {
      moveTo(currentX + getCardW());
    });
    if (otrosNext) otrosNext.addEventListener('click', function () {
      moveTo(currentX - getCardW());
    });

    updateNav();
  }


  /* ── Hamburger (mobile) ─────────────────────────────── */
  var burger = document.querySelector('.hamburger');
  var nav    = document.querySelector('.header__nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !burger.contains(e.target)) {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  /* ── Transición de salida de vuelta al homepage ─────────
     Al hacer clic en el logo, cortinilla blanca cubre la
     pantalla y luego navega al index con la flag seteada.
  ─────────────────────────────────────────────────────── */
  var logoLink    = document.querySelector('a.logo[href="index.html"]');
  var exitOverlay = document.getElementById('proj-exit-overlay');

  if (logoLink && exitOverlay) {
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();
      exitOverlay.getBoundingClientRect();
      exitOverlay.style.transform = 'scaleY(1)';
      sessionStorage.setItem('index-entry', 'covered');
      setTimeout(function () {
        window.location.href = 'index.html';
      }, 520);
    });
  }

}());
