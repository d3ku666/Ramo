(() => {
  'use strict';
  const toggle = document.getElementById('music-toggle');
  const audio = document.getElementById('background-audio');
  if (!toggle || !audio) return;

  const labelEl = toggle.querySelector('.music-label');
  const iconEl = toggle.querySelector('.music-icon');

  function setState(playing) {
    toggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    toggle.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
    if (labelEl) labelEl.textContent = playing ? 'Pausar música' : 'Reproducir música';
    if (iconEl) iconEl.textContent = playing ? '⏸' : '🎵';
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      const p = audio.play();
      if (p && p.then) {
        p.then(() => setState(true)).catch(err => {
          console.warn('No se pudo reproducir la música:', err);
        });
      } else {
        setState(!audio.paused);
      }
    } else {
      audio.pause();
      setState(false);
    }
  });

  audio.addEventListener('play', () => setState(true));
  audio.addEventListener('pause', () => setState(false));

  setState(false);
})();