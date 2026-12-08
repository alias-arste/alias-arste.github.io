/* orologio */
(function () {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => { el.textContent = new Date().toLocaleTimeString("it-IT"); };
  tick(); setInterval(tick, 1000);
})();

/* Su desktop il rettangolo bianco sostituisce la barra nativa in ogni pagina. */
(function () {
  const rail = document.createElement('div');
  rail.className = 'scroll-indicator';
  rail.setAttribute('role', 'scrollbar');
  rail.setAttribute('aria-label', 'Scorri la pagina');
  rail.setAttribute('aria-orientation', 'vertical');
  rail.setAttribute('aria-valuemin', '0');
  rail.setAttribute('aria-valuemax', '100');
  rail.tabIndex = 0;
  const thumb = document.createElement('div');
  thumb.className = 'scroll-indicator-thumb';
  rail.append(thumb);
  document.body.append(rail);

  const desktop = window.matchMedia('(min-width: 821px) and (pointer: fine)');
  let maxScroll = 0;
  let travel = 0;
  let grabOffset = 0;
  let dragging = false;
  let pending = false;
  function update() {
    pending = false;
    if (!desktop.matches) { rail.hidden = true; return; }
    const height = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    maxScroll = Math.max(0, height - window.innerHeight);
    rail.hidden = !desktop.matches || maxScroll <= 1;
    if (rail.hidden) return;
    const track = rail.clientHeight;
    const size = Math.min(track, Math.max(32, track * window.innerHeight / height));
    travel = track - size;
    thumb.style.height = `${size}px`;
    thumb.style.top = `${travel * Math.min(1, Math.max(0, window.scrollY / maxScroll))}px`;
    const thumbBounds = thumb.getBoundingClientRect();
    const beneath = document.elementFromPoint(window.innerWidth - 18,
      Math.max(0, Math.min(window.innerHeight - 1, thumbBounds.top + thumbBounds.height / 2)));
    thumb.style.background = beneath && beneath.closest('.inspo-light') ? '#111' : '#fff';
    rail.setAttribute('aria-valuenow', String(Math.round(window.scrollY / maxScroll * 100)));
  }
  function schedule() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(update);
  }
  function move(clientY) {
    if (!travel || !maxScroll) return;
    const top = rail.getBoundingClientRect().top;
    const position = Math.max(0, Math.min(travel, clientY - top - grabOffset));
    window.scrollTo({ top: position / travel * maxScroll, behavior: 'instant' });
    schedule();
  }
  rail.addEventListener('pointerdown', (event) => {
    if (rail.hidden) return;
    const bounds = thumb.getBoundingClientRect();
    grabOffset = event.clientY >= bounds.top && event.clientY <= bounds.bottom
      ? event.clientY - bounds.top : bounds.height / 2;
    dragging = true;
    rail.setPointerCapture(event.pointerId);
    move(event.clientY);
  });
  rail.addEventListener('pointermove', (event) => {
    if (dragging) move(event.clientY);
  });
  const stop = () => { dragging = false; };
  rail.addEventListener('pointerup', stop);
  rail.addEventListener('pointercancel', stop);
  rail.addEventListener('keydown', (event) => {
    const steps = {
      ArrowDown: 48, ArrowUp: -48,
      PageDown: window.innerHeight * .85, PageUp: -window.innerHeight * .85,
      Home: -Infinity, End: Infinity
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    const step = steps[event.key];
    const target = step === Infinity ? maxScroll : step === -Infinity ? 0 : window.scrollY + step;
    window.scrollTo({ top: Math.max(0, Math.min(maxScroll, target)), behavior: 'instant' });
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  if (desktop.addEventListener) desktop.addEventListener('change', schedule);
  else desktop.addListener(schedule);
  update();
})();

/* Su ARSTE i tre ritagli sono RGB; su FAV i tre ritagli sono YMC. */
(function () {
  const marks = document.querySelectorAll('.arste-mark, .fav-glitch');
  if (!marks.length) return;
  const shuffle = (values) => {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  function glitch(mark) {
    const slices = Array.from(mark.querySelectorAll('.rgb-slice'));
    const colors = mark.classList.contains('fav-glitch')
      ? ['#ffff00', '#ff00ff', '#00ffff']
      : ['#ff3b30', '#00ff5a', '#1d5bff'];
    const bands = slices.map((_, index) => {
      const top = 100 * index / slices.length;
      const bottom = 100 * (slices.length - index - 1) / slices.length;
      return [top, bottom];
    });
    let frame = 0;
    function paint() {
      if (frame === 16) {
        mark.classList.remove('glitching');
        return;
      }
      const frameColors = shuffle(colors);
      const frameBands = shuffle(bands);
      slices.forEach((slice, index) => {
        const [top, bottom] = frameBands[index];
        const left = Math.floor(Math.random() * 12);
        const right = Math.floor(Math.random() * 12);
        const x = Math.floor(Math.random() * 37) - 18;
        const y = Math.floor(Math.random() * 11) - 5;
        slice.style.color = frameColors[index];
        slice.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${left}%)`;
        slice.style.transform = `translate(${x}px, ${y}px)`;
      });
      mark.classList.add('glitching');
      frame += 1;
      window.setTimeout(paint, 50);
    }
    paint();
    window.setTimeout(() => glitch(mark), 20_000);
  }
  marks.forEach((mark) => window.setTimeout(
    () => glitch(mark), mark.classList.contains('fav-glitch') ? 1_500 : 2_500
  ));
})();

/* linee sottili che collegano i riquadri al titolo (home) */
(function () {
  const hero = document.querySelector(".hero");
  const svg = hero && hero.querySelector(".lines");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  function draw() {
    svg.innerHTML = "";
    if (window.innerWidth <= 820) return;
    const h = hero.getBoundingClientRect();
    const parts = hero.querySelectorAll("h1 .stretch");
    let l = 1e9, t = 1e9, r = -1e9, b = -1e9;
    parts.forEach((p) => {
      const q = p.getBoundingClientRect();
      l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom);
    });
    const pts = { tl: [l, t], tr: [r, t], br: [r, b - 8], bl: [l, b - 8], mr: [r, (t + b) / 2] };
    hero.querySelectorAll("[data-lines]").forEach((box) => {
      const q = box.getBoundingClientRect();
      const cx = q.left + q.width / 2, cy = q.top + q.height / 2;
      box.dataset.lines.split(",").forEach((a) => {
        const p = pts[a.trim()]; if (!p) return;
        const ln = document.createElementNS(NS, "line");
        ln.setAttribute("x1", cx - h.left); ln.setAttribute("y1", cy - h.top);
        ln.setAttribute("x2", p[0] - h.left); ln.setAttribute("y2", p[1] - h.top);
        svg.appendChild(ln);
      });
    });
  }
  window.addEventListener("load", draw);
  window.addEventListener("resize", draw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
})();

/* glitch a blocchi di pixel (stile datamosh) */
(function () {
  if (document.body.classList.contains("arste-home") || document.body.classList.contains("fav-page")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas");
  cv.id = "mosh";
  const ctx = cv.getContext("2d");
  if (ctx) document.body.appendChild(cv);
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
  if (ctx) { fit(); addEventListener("resize", fit); }
  const pal = ["#ff3b30", "#ff8a1f", "#1d5bff", "#00e1ff", "#00ff5a", "#ffffff", "#0a0a2e"];

  function burst(cx, cy, spread) {
    if (!ctx) return;
    let frames = 6;
    const run = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (frames-- <= 0) return;
      for (let i = 0; i < 40; i++) {
        const w = 6 + Math.random() * 46, h = 4 + Math.random() * 24;
        ctx.fillStyle = pal[Math.floor(Math.random() * pal.length)];
        ctx.fillRect(cx + (Math.random() - .5) * spread, cy + (Math.random() - .5) * spread * .5, w, h);
      }
      setTimeout(run, 55);
    };
    run();
  }
  const titles = document.querySelectorAll(".stretch");
  function auto() {
    if (titles.length) {
      const t = titles[Math.floor(Math.random() * titles.length)];
      const q = t.getBoundingClientRect();
      if (q.bottom > 0 && q.top < innerHeight) {
        t.classList.add("burst"); setTimeout(() => t.classList.remove("burst"), 320);
        burst(q.left + q.width / 2, q.top + q.height / 2, Math.max(120, q.width * .8));
      }
    }
    setTimeout(auto, 4000 + Math.random() * 5000);
  }
  setTimeout(auto, 1800);
  document.querySelectorAll(".go, .work").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      const q = el.getBoundingClientRect();
      burst(q.left + q.width / 2, q.top + q.height / 2, q.width * .7);
    });
  });
})();

/* Parallasse della home: il gradiente sale con la pagina; i tre elementi
   scendono al movimento del dito, a velocità diverse. */
(function () {
  const stage = document.querySelector('.antenna-stage');
  const sticky = stage && stage.querySelector('.antenna-sticky');
  const aboutWindow = document.querySelector('.about-index');
  if (!sticky) return;
  const ascii = sticky.querySelector('.antenna-ascii');
  const alias = sticky.querySelector('.arste-alias');
  const mark = sticky.querySelector('.arste-mark');
  const aboutAscii = aboutWindow && aboutWindow.querySelector('.about-ascii');
  let stageTop = 0;
  let stageBottom = 0;
  let aboutTop = 0;
  function measure() {
    stageTop = stage.getBoundingClientRect().top + window.scrollY;
    stageBottom = stageTop + stage.offsetHeight;
    aboutTop = aboutWindow ? aboutWindow.getBoundingClientRect().top + window.scrollY : 0;
    requestUpdate();
  }
  let pending = false;
  function update() {
    pending = false;
    const scrollY = window.scrollY;
    const scroll = Math.max(0, Math.min(scrollY, stageBottom) - stageTop);
    if (scrollY <= stageBottom) {
      if (ascii) ascii.style.setProperty('--ascii-shift', `${(scroll * .06).toFixed(1)}px`);
      if (alias) alias.style.setProperty('--alias-shift', `${(scroll * .19).toFixed(1)}px`);
      if (mark) mark.style.setProperty('--arste-shift', `${(scroll * .14).toFixed(1)}px`);
    }
    if (aboutAscii) {
      const inside = Math.max(0, window.innerHeight + scrollY - aboutTop);
      aboutAscii.style.setProperty('--about-ascii-shift', `${Math.min(inside * .12, 160).toFixed(1)}px`);
    }
  }
  function requestUpdate() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(update);
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();

/* lavori bloccati: messaggio temporaneo */
(function () {
  const toast = document.getElementById("toast");
  if (!toast) return;
  let timer;
  document.querySelectorAll(".work.locked").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      toast.classList.remove("show"); void toast.offsetWidth; toast.classList.add("show");
      clearTimeout(timer); timer = setTimeout(() => toast.classList.remove("show"), 2800);
      card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      setTimeout(() => card.classList.remove("shake"), 450);
    });
  });
})();

/* Home ARSTE: l'ora locale HH:MM:SS decide la prima foto. Ogni 23 s
   24 fotogrammi da 50 ms precedono la foto che rimane in pausa. */
(function () {
  const photo = document.getElementById('antenna-photo');
  if (!photo) return;

  // Le 14 fotografie fornite sono in antenne/01.webp ... antenne/14.webp.
  const sources = Array.from({ length: 14 }, (_, n) => `antenne/${String(n + 1).padStart(2, '0')}.webp`);
  const digits = new Date().toLocaleTimeString('it-IT', { hour12: false }).match(/\d/g) || [];
  const digitSum = digits.reduce((sum, digit) => sum + Number(digit), 0);
  let current = digitSum % sources.length; // resto 0 = foto 01; resto 13 = foto 14.
  const show = () => {
    photo.style.backgroundImage = `url("${sources[current]}")`;
    photo.classList.add('has-photo');
    photo.setAttribute('aria-label', `Fotografia di un'antenna, ${current + 1} di ${sources.length}`);
  };
  sources.forEach((source) => {
    const image = new Image();
    image.src = source;
  });
  show();

  function burst() {
    let displayed = 1; // La foto corrente è il primo dei 24 fotogrammi rapidi.
    function next() {
      current = (current + 1) % sources.length;
      show();
      if (displayed < 24) {
        displayed += 1;
        window.setTimeout(next, 50);
      } else {
        window.setTimeout(burst, 23_000 - 24 * 50);
      }
    }
    window.setTimeout(next, 50);
  }
  burst();
})();

/* Le frasi si digitano e si cancellano a intervalli di dieci secondi. */
(function () {
  const el = document.getElementById('transmission-text');
  if (!el) return;
  // La prima frase dipende dalle cifre di HH:MM:SS; la stessa somma
  // genera sempre lo stesso ordine casuale delle frasi successive.
  const phrases = [
    { number: 1, text: 'maybe we should both make real friends!' },
    { number: 2, text: 'heaven has forsaken the masturbator' },
    { number: 3, text: 'i will dislocate my jaw to fit it all in' },
    { number: 4, text: 'i was in brooklyn' },
    { number: 5, text: 'a stranger in the streets... could you tell me you love me???' },
    { number: 6, text: 'i love my computer' },
    { number: 7, text: 'j\'ai envie de baiser mon ordinateur' },
    { number: 8, text: 'hard times call for love crimes' },
    { number: 9, text: 'pop rock electronic rap rock n roll bass bomb supersonic won\'t you take me home??' },
    { number: 10, text: 'is my face too disgusting for open casket?' },
    { number: 11, text: 'i\'m playing it tough' },
    { number: 12, text: 'unlimited love' },
    { number: 13, text: 'this is going to make you freak' },
    { number: 14, text: 'electra rex knife sex' },
    { number: 15, text: 'my gaze is never going to settle' },
    { number: 16, text: 'my awareness is the same as fainting' },
    { number: 17, text: 'counsciousness demolished' },
    { number: 18, text: 'the rape of everything decent' },
    { number: 19, text: 'where did you learn such a bold wink' },
    { number: 20, text: 'me and my computer hanging out until late' },
    { number: 21, text: 'LDF, I\'ll Always Love You' },
    { number: 22, text: 'bomba latina' },
    { number: 23, text: 'Come to Daddy' },
    { number: 24, text: 'Windowlicker' },
    { number: 25, text: 'Cock|ver10' },
    { number: 26, text: 'cotton candy majin buu soft pink matter close my eyes and fall into you pleasure over matter' },
    { number: 27, text: '@@@@@' },
    { number: 28, text: 'all the scars you can see they\'re permanent i am not' },
    { number: 29, text: 'quelqu\'un qui a la même écriture qu\'elle' },
    { number: 30, text: 'I\'d kill them I\'D KILL THEM' },
    { number: 31, text: 'you are the girl the one I want I would never do anything to bring you harm get a little closer to me I\'ll keep you warm candle in the dark I can take you through the storm' },
    { number: 32, text: 'we shouldn\'t fight, eeeeeeembrace you tight' },
    { number: 33, text: 'ARABEST' },
    { number: 34, text: 'Digeridoo' },
    { number: 35, text: 'the way it melts, i want to melt into you' },
    { number: 36, text: 'msmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsmsms' },
  ];
  const timeDigits = new Date().toLocaleTimeString('it-IT', { hour12: false }).match(/\d/g) || [];
  const digitSum = timeDigits.reduce((sum, digit) => sum + Number(digit), 0);
  let index = digitSum % phrases.length;
  function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }
  const random = seededRandom(digitSum);
  let remaining = [];
  function chooseNextIndex() {
    if (!remaining.length) {
      remaining = phrases.map((_, position) => position).filter((position) => position !== index);
      for (let position = remaining.length - 1; position > 0; position--) {
        const other = Math.floor(random() * (position + 1));
        [remaining[position], remaining[other]] = [remaining[other], remaining[position]];
      }
    }
    index = remaining.pop();
  }

  function currentText() {
    return phrases[index].text;
  }
  function type(text, delay, position = 0) {
    el.textContent = text.slice(0, position);
    if (position < text.length) window.setTimeout(() => type(text, delay, position + 1), delay);
  }
  function erase(text, delay, position = text.length) {
    el.textContent = text.slice(0, position);
    if (position > 0) window.setTimeout(() => erase(text, delay, position - 1), delay);
    else {
      chooseNextIndex();
      startPhrase();
    }
  }
  function startPhrase() {
    const text = currentText();
    const typeDelay = Math.max(1, Math.min(43, Math.floor(3500 / text.length)));
    const eraseDelay = Math.max(1, Math.min(34, Math.floor(1500 / text.length)));
    type(text, typeDelay);
    window.setTimeout(() => erase(text, eraseDelay), 10_000 - text.length * eraseDelay);
  }
  el.textContent = '';
  startPhrase();
})();

/* Le due voci compaiono digitandosi quando entrano nello schermo. */
(function () {
  const links = Array.from(document.querySelectorAll('.arste-links .directory[data-type]'));
  if (!links.length || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const link = entry.target;
      observer.unobserve(link);
      const target = link.querySelector('.type-target');
      const label = link.dataset.type;
      let position = 0;
      target.textContent = '';
      link.classList.add('is-typing');
      function tick() {
        position += 1;
        target.textContent = label.slice(0, position);
        if (position < label.length) window.setTimeout(tick, 65);
        else link.classList.remove('is-typing');
      }
      window.setTimeout(tick, link === links[0] ? 100 : 400);
    });
  }, { threshold: .35 });
  links.forEach((link) => observer.observe(link));
})();

/* La foto personale entra dolcemente quando si raggiunge il riquadro. */
(function () {
  const portrait = document.getElementById('about-portrait');
  if (!portrait) return;
  const img = portrait.querySelector('img');
  function revealWhenReady() {
    if (!img.naturalWidth) return; // Aspetta che venga aggiunta mia-foto.webp.
    portrait.classList.add('is-loaded');
    if (!('IntersectionObserver' in window)) {
      portrait.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      portrait.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: .25 });
    observer.observe(portrait.closest('.about-panel'));
  }
  if (img.complete) revealWhenReady();
  else img.addEventListener('load', revealWhenReady, { once: true });
})();

/* I pulsanti 01/02 digitano un messaggio temporaneo in alto a sinistra. */
(function () {
  const toast = document.getElementById('home-toast');
  if (!toast) return;
  const text = toast.querySelector('.home-toast-text');
  let typingTimer;
  let hideTimer;
  let generation = 0;
  document.querySelectorAll('.arste-links button[data-message], .fav-work-trigger[data-message]').forEach((button) => {
    button.addEventListener('click', () => {
      clearTimeout(typingTimer);
      clearTimeout(hideTimer);
      const current = ++generation;
      const message = button.dataset.message;
      text.textContent = '';
      toast.setAttribute('aria-label', message);
      toast.hidden = false;
      let position = 0;
      function typeMessage() {
        if (generation !== current) return;
        position += 1;
        text.textContent = message.slice(0, position);
        if (position < message.length) typingTimer = setTimeout(typeMessage, 24);
      }
      typingTimer = setTimeout(typeMessage, 24);
      hideTimer = setTimeout(() => {
        toast.hidden = true;
        generation++;
      }, 3000);
    });
  });
})();

/* FAV: metadati in inspo/, contenuto locale oppure URL di immagini/YouTube. */
(function () {
  const list = document.getElementById('inspo-list');
  if (!list) return;
  const filenamePattern = /\.txt$/i;
  const base = new URL('inspo/', document.baseURI);
  function normalizeFiles(files) {
    if (!Array.isArray(files)) return [];
    return [...new Set(files.map((item) => {
      const path = typeof item === 'string' ? item : item && item.type === 'file' ? item.name : '';
      return String(path || '').replace(/^\/?inspo\//, '');
    }).filter((name) => filenamePattern.test(name) &&
      !name.includes('/') && !name.includes('\\') && name.toLowerCase() !== 'esempio.txt'))];
  }
  async function fetchInspo(url, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(url, { ...options, cache: 'no-store', signal: controller.signal });
      const text = await response.text();
      return { ok: response.ok, text: async () => text, json: async () => JSON.parse(text) };
    } finally { clearTimeout(timer); }
  }

  async function discoverFiles() {
    // Nella pubblicazione con GitHub Actions questo elenco nasce dai file .txt.
    try {
      const response = await fetchInspo(new URL('files.json', base));
      if (response.ok) {
        const files = normalizeFiles(await response.json());
        if (files.length) return files;
      }
    } catch (_) { /* La pubblicazione da branch usa Jekyll. */ }
    // Jekyll pubblica l'elenco automaticamente nello stesso build dei file .txt.
    try {
      const response = await fetchInspo(new URL('files.html', base));
      if (response.ok) {
        const files = normalizeFiles(JSON.parse(await response.text()));
        if (files.length) return files;
      }
    } catch (_) { /* Sito senza Jekyll: usa l'elenco pubblico del repository. */ }
    try {
      const response = await fetchInspo('https://api.github.com/repos/alias-arste/alias-arste.github.io/contents/inspo', {
        headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store'
      });
      if (!response.ok) throw new Error('Elenco non disponibile');
      const entries = await response.json();
      return normalizeFiles(entries);
    } catch (error) {
      console.warn('Impossibile scoprire le ispirazioni: verifica che GitHub Pages elabori inspo/files.html o che il repository sia pubblico.', error);
    }
    return [];
  }

  function parseMetadata(text) {
    const data = { sections: [] };
    let section = {};
    let field = '';
    for (const line of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
      const match = line.match(/^(TITLE|AUTHOR|DESCRIPTION|CONTENTS|CONTENT)\s*:\s*(.*)$/i);
      if (match) {
        field = match[1].toUpperCase();
        if (field === 'TITLE' || field === 'AUTHOR') {
          data[field] = match[2].trim();
        } else {
          if (field === 'DESCRIPTION' && (section.CONTENT || section.CONTENTS)) {
            data.sections.push(section);
            section = {};
          }
          if ((field === 'CONTENT' || field === 'CONTENTS') && (section.CONTENT || section.CONTENTS)) {
            throw new Error('Ogni CONTENT o CONTENTS aggiuntivo deve avere prima la sua DESCRIPTION.');
          }
          section[field] = match[2].trim();
        }
      } else if (field === 'DESCRIPTION' && line.trim()) {
        section.DESCRIPTION += `\n${line.trim()}`;
      } else if (field === 'CONTENTS' && line.trim()) {
        section.CONTENTS += `\n${line.trim()}`;
      }
    }
    if (section.DESCRIPTION || section.CONTENT || section.CONTENTS) data.sections.push(section);
    if (!data.TITLE || !data.sections.length) throw new Error('Servono TITLE e almeno una coppia DESCRIPTION / CONTENT.');
    for (const [index, item] of data.sections.entries()) {
      if (item.CONTENTS) {
        item.SOURCES = item.CONTENTS.split(/[\n,]+/).map((name) => name.trim().replace(/^[-*]\s+/, '')).filter(Boolean);
        if (!item.DESCRIPTION || !item.SOURCES.length) throw new Error(`Blocco ${index + 1}: servono DESCRIPTION e almeno un'immagine in CONTENTS.`);
        for (const source of item.SOURCES) {
          const external = /^https?:\/\//i.test(source);
          const local = /^[^/\\?#]+\.[^/\\?#]+$/.test(source) && !source.startsWith('.');
          const path = external ? new URL(source).pathname : source;
          if ((!external && !local) || !/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(path)) {
            throw new Error(`CONTENTS richiede file immagine o URL diretti: ${source}`);
          }
        }
        continue;
      }
      const external = /^https?:\/\//i.test(item.CONTENT || '');
      const localFile = /^[^/\\?#]+\.[^/\\?#]+$/.test(item.CONTENT || '') && !item.CONTENT.startsWith('.');
      if (!item.DESCRIPTION || !item.CONTENT || (!external && !localFile)) {
        throw new Error(`Blocco ${index + 1}: servono DESCRIPTION e CONTENT (nome file o URL https).`);
      }
    }
    return data;
  }

  async function contentElement(data) {
    if (data.SOURCES) {
      const slideshow = document.createElement('div');
      slideshow.className = 'inspo-slideshow';
      slideshow.setAttribute('role', 'group');
      slideshow.setAttribute('aria-label', data.TITLE);
      const slides = data.SOURCES.map((source, index) => {
        const slide = document.createElement('img');
        slide.alt = `${data.TITLE} — ${index + 1} di ${data.SOURCES.length}`;
        slide.decoding = 'async';
        slide.referrerPolicy = 'no-referrer';
        slide.hidden = index !== 0;
        if (index === 0) slide.addEventListener('load', () => {
          if (slide.naturalWidth && slide.naturalHeight) {
            slideshow.style.aspectRatio = `${slide.naturalWidth} / ${slide.naturalHeight}`;
          }
        });
        slide.src = /^https?:\/\//i.test(source) ? source : new URL(`content/${encodeURIComponent(source)}`, base).href;
        slideshow.append(slide);
        return slide;
      });
      let active = 0;
      let timer;
      function stop() { clearInterval(timer); timer = undefined; }
      function start() {
        if (timer || slides.length < 2) return;
        timer = setInterval(() => {
          if (document.hidden) return;
          let next = active;
          for (let offset = 1; offset < slides.length; offset++) {
            const candidate = (active + offset) % slides.length;
            if (slides[candidate].complete && slides[candidate].naturalWidth) { next = candidate; break; }
          }
          if (next === active) return;
          slides[active].hidden = true;
          slides[next].hidden = false;
          active = next;
        }, 3000);
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) start(); else stop();
        }).observe(slideshow);
      } else start();
      return slideshow;
    }
    const name = data.CONTENT;
    const external = /^https?:\/\//i.test(name);
    const address = external ? new URL(name) : new URL(`content/${encodeURIComponent(name)}`, base);
    const url = address.href;
    const extension = address.pathname.split('.').pop().toLowerCase();
    let node;
    const hostname = address.hostname.replace(/^(www|m)\./, '').toLowerCase();
    if (external && ['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(hostname)) {
      const parts = address.pathname.split('/').filter(Boolean);
      const id = hostname === 'youtu.be' ? parts[0]
        : parts[0] === 'watch' ? address.searchParams.get('v')
        : ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : null;
      if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error(`Link YouTube non valido: ${name}`);
      const wrapper = document.createElement('div');
      wrapper.className = 'youtube-embed';
      const iframe = document.createElement('iframe');
      iframe.title = data.TITLE;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}`;
      wrapper.append(iframe);
      return wrapper;
    }
    const localFormats = ['mp4', 'webm', 'mov', 'mp3', 'ogg', 'wav', 'm4a', 'pdf', 'html', 'htm', 'txt'];
    if ((external && !localFormats.includes(extension)) ||
        ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg'].includes(extension)) {
      node = document.createElement('img');
      node.alt = data.TITLE;
      node.loading = 'lazy';
      node.decoding = 'async';
      node.referrerPolicy = 'no-referrer';
      node.src = url;
      if (external) node.addEventListener('error', () => {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'apri immagine ↗';
        node.replaceWith(link);
      }, { once: true });
    } else if (['mp4', 'webm', 'mov'].includes(extension)) {
      node = document.createElement('video');
      node.controls = true;
      node.preload = 'metadata';
      node.playsInline = true;
      node.src = url;
    } else if (['mp3', 'ogg', 'wav', 'm4a'].includes(extension)) {
      node = document.createElement('audio');
      node.controls = true;
      node.preload = 'metadata';
      node.src = url;
    } else if (extension === 'pdf') {
      node = document.createElement('object');
      node.type = 'application/pdf';
      node.data = url;
      const link = document.createElement('a');
      link.href = url;
      link.textContent = 'apri il PDF';
      node.append(link);
    } else if (extension === 'html' || extension === 'htm') {
      node = document.createElement('iframe');
      node.title = data.TITLE;
      node.loading = 'lazy';
      node.setAttribute('sandbox', 'allow-scripts allow-popups');
      node.src = url;
    } else if (extension === 'txt') {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Contenuto non trovato: ${name}`);
      node = document.createElement('pre');
      node.className = 'inspo-text-file';
      node.textContent = await response.text();
    } else {
      node = document.createElement('a');
      node.href = url;
      node.textContent = `apri ${name}`;
    }
    return node;
  }

  async function makeEntry(filename) {
    let response;
    try {
      response = await fetchInspo(new URL(encodeURIComponent(filename), base));
    } catch (_) { /* Prova la copia presente nel repository. */ }
    if (!response || !response.ok) {
      response = await fetchInspo(
        `https://api.github.com/repos/alias-arste/alias-arste.github.io/contents/inspo/${encodeURIComponent(filename)}`,
        {
          headers: { Accept: 'application/vnd.github.raw+json' },
          cache: 'no-store'
        }
      );
    }
    if (!response.ok) throw new Error(`File non trovato: ${filename}`);
    const data = parseMetadata(await response.text());
    const group = document.createElement('article');
    group.className = 'inspo-group';
    const rows = await Promise.all(data.sections.map((section, index) => makeSection(data, section, index)));
    group.append(...rows);
    return group;
  }

  async function makeSection(data, section, index) {
    const entry = document.createElement('section');
    entry.className = 'inspo-entry' + (index % 2 ? ' inspo-light' : '');
    if (index % 2) {
      const frame = document.createElement('span');
      frame.className = 'inspo-frame-stroke';
      frame.setAttribute('aria-hidden', 'true');
      entry.append(frame);
    }
    const media = document.createElement('div');
    media.className = 'inspo-media';
    media.append(await contentElement({ ...section, TITLE: data.TITLE }));
    const copy = document.createElement('div');
    copy.className = 'inspo-copy' + (index > 0 ? ' inspo-copy-secondary' : '');
    if (index === 0) {
      const heading = document.createElement('h2');
      heading.textContent = data.TITLE;
      copy.append(heading);
      if (data.AUTHOR) {
        const author = document.createElement('p');
        author.className = 'inspo-author';
        author.textContent = data.AUTHOR;
        copy.append(author);
      }
    }
    const description = document.createElement('p');
    description.className = 'inspo-description';
    description.textContent = section.DESCRIPTION;
    copy.append(description);
    entry.append(media, copy);
    function alignLines() {
      const content = media.firstElementChild;
      if (!entry.isConnected || !content) return;
      const bounds = entry.getBoundingClientRect();
      const image = content.getBoundingClientRect();
      const onRight = entry.closest('.inspo-group').matches(':nth-of-type(even)');
      const left = onRight ? 0 : image.right - bounds.left;
      const width = onRight ? image.left - bounds.left : bounds.right - image.right;
      entry.style.setProperty('--line-left', `${Math.max(0, left)}px`);
      entry.style.setProperty('--line-width', `${Math.max(0, width)}px`);
      entry.style.setProperty('--line-top', `${image.top - bounds.top}px`);
      entry.style.setProperty('--line-bottom', `${image.bottom - bounds.top}px`);
    }
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(alignLines);
      observer.observe(entry);
      observer.observe(media);
      if (media.firstElementChild) observer.observe(media.firstElementChild);
    }
    media.addEventListener('load', alignLines, true);
    return entry;
  }

  async function start() {
    const files = (await discoverFiles()).filter((name) =>
      typeof name === 'string' && filenamePattern.test(name) &&
      !name.includes('/') && !name.includes('\\') && name.toLowerCase() !== 'esempio.txt')
      .sort((a, b) => {
        const aNumber = a.match(/^(\d+)\s*-/);
        const bNumber = b.match(/^(\d+)\s*-/);
        if (aNumber && bNumber) return Number(bNumber[1]) - Number(aNumber[1]) || b.localeCompare(a);
        if (aNumber) return -1;
        if (bNumber) return 1;
        return b.localeCompare(a);
      });
    if (!files.length) {
      const notice = document.createElement('p');
      notice.className = 'inspo-empty';
      notice.textContent = 'Le ispirazioni non sono ancora disponibili. Riprova tra poco.';
      list.append(notice);
      return;
    }
    const results = await Promise.allSettled(files.map(makeEntry));
    const fragment = document.createDocumentFragment();
    let failed = 0;
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') fragment.append(result.value);
      else {
        failed += 1;
        const warning = document.createElement('p');
        warning.className = 'inspo-empty';
        warning.textContent = `${files[index]}: ${result.reason.message}`;
        fragment.append(warning);
      }
    });
    list.append(fragment);
    if (failed) console.warn(`${failed} file inspo non caricati.`);
  }
  start();
})();

