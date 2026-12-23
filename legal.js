// TERMS.txt і PRIVACY.txt — ті самі файли, що показують інсталятор і програма; тут вони перетворюються на розмітку.
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const link = s => s.replace(/https:\/\/[^\s,]+[^\s,.]/g, u => `<a href="${u}">${u}</a>`);
function render(id, text) {
  const box = document.getElementById(id), lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  box.textContent = "";
  let list = null;
  const add = (tag, s, cls) => { const el = document.createElement(tag); el.innerHTML = link(esc(s)); if (cls) el.className = cls; box.append(el); };
  add("h2", lines[0].replace("FormaDesk - ", ""));
  add("p", lines[1] || "", "muted");
  for (const raw of lines.slice(2)) {
    const s = raw.trim();
    if (s.startsWith("- ")) {
      if (!list) box.append(list = document.createElement("ul"));
      const li = document.createElement("li");
      li.innerHTML = link(esc(s.slice(2)));
      list.append(li);
      continue;
    }
    list = null;
    if (s) add(/^\d+\.\s+[A-Z][A-Z ,'-]+$/.test(s) ? "h2" : "p", s);
  }
}
for (const [id, file] of [["terms", "TERMS.txt"], ["privacy", "PRIVACY.txt"]])
  fetch(file).then(r => r.ok ? r.text() : Promise.reject()).then(t => render(id, t)).catch(() => {});
