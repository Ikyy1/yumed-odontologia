(() => {
  const intro = document.querySelector('#hero-intro');
  const loop = document.querySelector('#hero-loop');
  const toggle = document.querySelector('#hero-motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = intro;
  let enabled = !reducedMotion.matches && !navigator.connection?.saveData;
  let inView = true;

  function updateControl() {
    const playing = enabled && !active.paused;
    const label = playing ? 'Pausar animação' : 'Reproduzir animação';
    toggle.classList.toggle('is-playing', playing);
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  function prepare(video) {
    if (!video.hasAttribute('src')) {
      video.preload = 'auto';
      video.src = video.dataset.src;
    }
  }

  function syncPlayback() {
    if (enabled && inView && !document.hidden) {
      prepare(active);
      const video = active;
      video.play().catch(error => {
        if (video !== active || error.name === 'AbortError') return;
        enabled = false;
        updateControl();
      });
    } else {
      active.pause();
    }
    updateControl();
  }

  for (const video of [intro, loop]) {
    video.addEventListener('playing', () => {
      if (video !== active) return;
      video.classList.add('is-visible');
      if (video === intro) prepare(loop);
      else intro.classList.remove('is-visible');
      updateControl();
    });
    video.addEventListener('pause', updateControl);
    video.addEventListener('error', () => {
      if (video !== active) return;
      enabled = false;
      video.classList.remove('is-visible');
      toggle.hidden = true;
    });
  }

  intro.addEventListener('ended', () => {
    active = loop;
    syncPlayback();
  });
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    syncPlayback();
  });
  reducedMotion.addEventListener('change', () => {
    enabled = !reducedMotion.matches && !navigator.connection?.saveData;
    if (!enabled) {
      active.pause();
      intro.classList.remove('is-visible');
      loop.classList.remove('is-visible');
    }
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }).observe(intro.parentElement);
  }

  toggle.hidden = false;
  syncPlayback();
})();
