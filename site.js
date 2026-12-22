// Посилання на інсталятор: одне місце для обох кнопок.
const DOWNLOAD_URL = "https://github.com/didukhroman21-web/scanforma-site/releases/download/v1.0.2/FormaDesk_Setup_1.0.2.exe";
if (DOWNLOAD_URL) for (const id of ["dl-hero", "dl-main"]) {
  const a = document.getElementById(id); a.href = DOWNLOAD_URL; a.target = "_blank"; a.rel = "noopener";
}

// Вікно програми в героях лежить трохи нахилено й вирівнюється, щойно сторінку почали гортати.
(function () {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const flat = () => { if (scrollY > 40) { stage.classList.remove("tilt"); removeEventListener("scroll", flat); } };
  addEventListener("scroll", flat, { passive: true });
  setTimeout(() => stage.classList.remove("tilt"), 1600);  // і без прокрутки — за мить після завантаження
})();

// Тур: три кроки, як у шапці екрана OCR; кожен показує свій екран програми.
(function () {
  // знімки у світлій і темній темі програми: показуємо ту, що й у Windows відвідувача
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const STEPS = [
    { img: "ocr", title: "Додайте документи",
      alt: "Екран «Розпізнавання документів»: кроки, поля паспорта й анкети, праворуч місце для оригіналу документа.",
      points: ["Скан зі сканера, фото з телефону або PDF.", "Нові файли з папки сканера програма бачить сама.",
               "Паспорт, карта побиту й довідка студента розпізнаються одразу."] },
    { img: "ocr-todo", title: "Звірте й допишіть",
      alt: "Анкета, у якій поля паспорта вже заповнено, а вгорі видно «Заповнено полів 8 з 41».",
      points: ["Дані паспорта вже в полях, лишається звірити їх з оригіналом.",
               "Вгорі видно, скільки полів заповнено, внизу скільки обов’язкових лишилось.",
               "Адресу підкаже пошук: вулиця, індекс і Urząd Skarbowy підставляються самі."] },
    { img: "dashboard", title: "Прийміть і друкуйте",
      alt: "Головна сторінка: скільки людей перевірити, у кого спливають документи, працівники за містами.",
      points: ["Після «Прийняти» бланки Word заповнюються самі й друкуються одним натисканням.",
               "Підписаний скан за кодом SF сам іде в папку людини.",
               "На головній видно, кого перевірити і в кого спливають документи."] },
  ];
  const src = (name) => "img/" + name + (dark.matches ? "-dark" : "") + ".webp";
  const tabs = [...document.querySelectorAll(".step")];
  const img = document.getElementById("tour-img"), text = document.getElementById("tour-text");
  const panel = document.getElementById("tour-panel");
  if (!tabs.length || !img || !text) return;
  const tick = '<svg class="ic s" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  let current = 0;
  dark.addEventListener("change", () => { img.src = src(STEPS[current].img); });
  function show(i, focus) {
    const s = STEPS[i];
    tabs.forEach((t, n) => { t.setAttribute("aria-selected", String(n === i)); t.tabIndex = n === i ? 0 : -1; });
    panel.setAttribute("aria-labelledby", tabs[i].id);
    img.src = src(s.img); img.alt = s.alt; current = i;
    text.innerHTML = "<h3></h3><ul>" + s.points.map(() => "<li>" + tick + "<span></span></li>").join("") + "</ul>";
    text.querySelector("h3").textContent = s.title;
    text.querySelectorAll("li span").forEach((el, n) => { el.textContent = s.points[n]; });
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); }
    });
  });
  show(0);
})();

// Контрольна сума: «Копіювати»; якщо буфер обміну недоступний — виділити текст.
(function () {
  const btn = document.getElementById("copy-sha"), code = document.getElementById("sha");
  if (!btn || !code) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      btn.textContent = "Скопійовано";
    } catch {
      const r = document.createRange(); r.selectNodeContents(code);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      btn.textContent = "Виділено — Ctrl+C";
    }
    setTimeout(() => { btn.textContent = "Копіювати"; }, 2200);
  });
})();
