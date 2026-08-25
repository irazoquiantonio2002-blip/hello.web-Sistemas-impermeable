document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hide'), 400);
  });
  setTimeout(() => loader && loader.classList.add('hide'), 2500);

  /* ---------- STICKY NAV ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- MOBILE MENU ---------- */
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mob');
  const closeMobile = () => {
    ham.classList.remove('open');
    mob.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
  };
  ham.addEventListener('click', () => {
    const isOpen = mob.classList.toggle('open');
    ham.classList.toggle('open', isOpen);
    ham.setAttribute('aria-expanded', String(isOpen));
  });
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.rev');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- HERO TYPEWRITER ---------- */
  const twText = document.getElementById('twText');
  if (twText) {
    const words = ['Techos y Azoteas', 'Tinacos y Cisternas', 'Losas y Terrazas', 'Muros y Fachadas', 'Grietas y Filtraciones'];
    let wi = 0, ci = 0, deleting = false;
    const tick = () => {
      const word = words[wi];
      if (!deleting) {
        ci++;
        twText.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; setTimeout(tick, 1400); return; }
      } else {
        ci--;
        twText.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      setTimeout(tick, deleting ? 40 : 80);
    };
    tick();
  }

  /* ---------- PROJECT VIDEOS: lazy-load + tap to play/pause ---------- */
  document.querySelectorAll('.video-card').forEach(card => {
    const video = card.querySelector('.proy-video');
    const btn = card.querySelector('.video-play');
    let loaded = false;

    const loadVideo = () => {
      if (loaded) return;
      const src = video.getAttribute('data-src');
      if (src) video.src = src;
      loaded = true;
    };

    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { loadVideo(); vidObserver.unobserve(card); }
      });
    }, { rootMargin: '200px' });
    vidObserver.observe(card);

    const toggle = () => {
      loadVideo();
      if (video.paused) {
        video.play();
        card.classList.add('playing');
      } else {
        video.pause();
        card.classList.remove('playing');
      }
    };
    btn.addEventListener('click', toggle);
    video.addEventListener('click', toggle);
    video.addEventListener('ended', () => card.classList.remove('playing'));
  });

  /* ---------- CONTACT FORM -> WHATSAPP ---------- */
  const form = document.getElementById('cForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = form.nombre.value.trim();
      const telefono = form.telefono.value.trim();
      const tipo = form.tipo.value;
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !telefono || !tipo) {
        form.reportValidity();
        return;
      }

      let text = `Hola, soy ${nombre}. Me interesa una cotización de: ${tipo}.`;
      if (mensaje) text += ` Detalles: ${mensaje}.`;
      text += ` Mi teléfono es ${telefono}.`;

      const url = `https://wa.me/524428087371?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

});
