/* orologio nella barra in alto */
(function () {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => {
    el.textContent = new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  tick();
  setInterval(tick, 1000);
})();

/* piccoli "scatti" glitch casuali sui titoli */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const titles = document.querySelectorAll(".glitch");
  if (!titles.length) return;
  const fire = () => {
    const t = titles[Math.floor(Math.random() * titles.length)];
    t.classList.add("burst");
    setTimeout(() => t.classList.remove("burst"), 400);
    setTimeout(fire, 2500 + Math.random() * 4500);
  };
  setTimeout(fire, 1500);
})();

/* lavori bloccati: messaggio temporaneo al click */
(function () {
  const toast = document.getElementById("toast");
  if (!toast) return;
  let timer;
  document.querySelectorAll(".work.locked").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();

      toast.classList.remove("show");
      void toast.offsetWidth; // riavvia l'animazione
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), 2800);

      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
      setTimeout(() => card.classList.remove("shake"), 450);
    });
  });
})();
