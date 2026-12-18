(() => {
  'use strict';

  const LETTER_PARAGRAPHS = [
    "Selene",
    "Espero que este detalle lo veas con buenos ojos",
    "¿Por qué hago esta carta? Quiero dar a agradecimiento a tu persona",
    "Me es dificil expresar de una manera sencilla, siempre busco algo más allá",
    "No quiero que te espantes, no es nada de lo que estas pensando, ya lo he mencionado antes, conocer antes de idealizar",
    "Sé que eres alguien que olvida mucho las cosas, espero que esto no lo olvides jajaja",
    "Hago la carta porque probablemente no te vea de aqui hasta pasando año nuevo, ya sabe, el trabajo y las cosas de adultos que se atraviesan en nuestra verdadera pasión de explorar la cultura y algunos lugares que tiktok nos ha traido",
    "Este año no fue facil, tampoco dificil, algo intermedio",
    "En estos ultimos meses del año, has sido alguien que me ha dado un gran apoyo, y no solo eso, sino que me has dado una gran amistad, y eso es algo que no se encuentra todos los días",
    "Haz cambiado la forma en la que puedo ver las situaciones, el como puedo analizar mi contexto, en la forma de eschuchar la musica, y eso le da mucho valor al haber coincidido este año contigo",
    "Como te daras cuenta no soy el mejor con las palabras, lo habras notado esta vez que nos vimos, puedo llegar a ser alguien que repíte mucho las cosas, pero, creeme que cada vez que me has contado algo de tu persona, soy el más atento a tus palabras",
    "Siento que esto puede ser muy raro, y lamento si es asi, nada más dime y bajo la pagina",
    "Espero que el plan de las vacaciones se pueda dar, el compartir un espacio con las personas es unas de mis cosas más preciadas, y aún sin conocerte del todo en aquel momento, algo me hizo tomar la valentia para invitarte",
    "Espero que tengas un buena navidad y un gran año nuevo, mis mejores deseos para ti y tu familia, y que todo lo que te propongas se pueda cumplir",
    "(Releyendo esto parece una carta muy rara en varios sentidos, perdoname jajajaja)",
       "Con cariño,\nEmeric"
  ];
  // ============================================================

  const bodyEl = document.getElementById('letter-body');
  const cursorEl = document.getElementById('letter-cursor');
  const hintEl = document.getElementById('letter-hint');
  const endEl = document.getElementById('letter-end');
  const restartBtn = document.getElementById('restart-btn');
  const sheetEl = document.getElementById('letter-sheet');

  if (!bodyEl || !cursorEl) return;

  const SLOW_SPEED = 38;
  const FAST_SPEED = 6;
  const PUNCT_PAUSE = 150;
  const PARA_PAUSE = 350;

  let state = null;

  function init() {
    if (state && state.timer) clearTimeout(state.timer);
    state = { started: false, finished: false, fast: false, pIdx: 0, cIdx: 0, timer: null };
  }

  function reset() {
    init();
    bodyEl.innerHTML = '';
    cursorEl.classList.remove('hidden');
    endEl.classList.remove('visible');
    hintEl.classList.remove('visible');
  }

  function buildParagraphs() {
    bodyEl.innerHTML = '';
    LETTER_PARAGRAPHS.forEach((text, i) => {
      const p = document.createElement('p');
      if (i === LETTER_PARAGRAPHS.length - 1) p.className = 'signature';
      bodyEl.appendChild(p);
    });
  }

  function typeNext() {
    if (!state || state.finished) return;

    if (state.pIdx >= LETTER_PARAGRAPHS.length) { finish(); return; }

    const text = LETTER_PARAGRAPHS[state.pIdx];
    const pEl = bodyEl.children[state.pIdx];

    if (state.cIdx >= text.length) {
      state.pIdx++;
      state.cIdx = 0;
      if (state.pIdx >= LETTER_PARAGRAPHS.length) { finish(); return; }
      state.timer = setTimeout(typeNext, state.fast ? FAST_SPEED : PARA_PAUSE);
      return;
    }

    const ch = text[state.cIdx];
    if (ch === '\n') pEl.appendChild(document.createElement('br'));
    else pEl.appendChild(document.createTextNode(ch));
    state.cIdx++;

    let delay = state.fast ? FAST_SPEED : SLOW_SPEED;
    if (!state.fast && /[.,;:!?]/.test(ch)) delay += PUNCT_PAUSE;

    state.timer = setTimeout(typeNext, delay);
  }

  function start() {
    if (!state || state.started) return;
    state.started = true;
    buildParagraphs();
    cursorEl.classList.remove('hidden');
    hintEl.classList.add('visible');
    typeNext();
  }

  function finish() {
    if (!state) return;
    state.finished = true;
    cursorEl.classList.add('hidden');
    hintEl.classList.remove('visible');
    endEl.classList.add('visible');
  }

  if (sheetEl) {
    sheetEl.addEventListener('click', () => {
      if (!state || state.finished) return;
      if (!state.started) start();
      else {
        state.fast = true;
        if (state.timer) {
          clearTimeout(state.timer);
          state.timer = setTimeout(typeNext, FAST_SPEED);
        }
      }
    });
  }

  if (hintEl) {
    hintEl.addEventListener('click', () => {
      if (state && state.started && !state.finished) state.fast = true;
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      reset();
      setTimeout(start, 300);
    });
  }

  init();
  const boot = () => setTimeout(start, 400);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();