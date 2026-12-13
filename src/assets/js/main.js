// Mobile Navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("hauptnav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const offen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!offen));
    nav.classList.toggle("offen", !offen);
  });
}

// Vergangene Termine im Browser ausblenden bzw. markieren
const heute = new Date(); heute.setHours(0, 0, 0, 0);
document.querySelectorAll("[data-termin-datum]").forEach((el) => {
  const datum = new Date(el.dataset.terminDatum + "T00:00:00");
  if (datum < heute) {
    if (el.closest("[data-nur-kommend]")) el.remove();
    else el.classList.add("vergangen");
  }
});
document.querySelectorAll("[data-nur-kommend]").forEach((liste) => {
  if (!liste.querySelector("[data-termin-datum]")) {
    const hinweis = liste.parentElement.querySelector("[data-leer-hinweis]");
    if (hinweis) hinweis.hidden = false;
  }
});

// IBAN kopieren
document.querySelectorAll("[data-kopieren]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.kopieren.replace(/\s/g, ""));
      const alt = btn.textContent; btn.textContent = "Kopiert ✓";
      setTimeout(() => (btn.textContent = alt), 1800);
    } catch { /* Zwischenablage nicht verfügbar */ }
  });
});

// Kontaktformular -> E-Mail-Programm öffnen (keine Daten auf fremden Servern)
const form = document.getElementById("kontaktformular");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const betreff = `[Webseite] ${f.get("betreff") || "Anfrage"}`;
    const text = `${f.get("nachricht")}\n\n--\n${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${form.dataset.empfaenger}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
  });
}

// Noch nicht ausgefüllte Platzhalter wie "[Name]" gelb hervorheben
const walker = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_TEXT);
const treffer = [];
while (walker.nextNode()) if (/\[[^\]]+\]/.test(walker.currentNode.nodeValue)) treffer.push(walker.currentNode);
treffer.forEach((node) => {
  const span = document.createElement("span");
  span.innerHTML = node.nodeValue.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))
    .replace(/\[[^\]]+\]/g, (m) => `<mark class="platzhalter">${m}</mark>`);
  node.replaceWith(...span.childNodes);
});
