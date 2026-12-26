/* Every companion follows the clock, not the visit. The cycle began at START
   and keeps its place day and night, whether or not the page is open. */

const START = new Date("2026-12-26T00:00:00+06:00").getTime();

const $ = (selector, root = document) => root.querySelector(selector);

// The Arabic and Bengali pages define LANG; the English page does not.
const words = typeof LANG === "undefined" ? {} : LANG;
const num = text => (words.num ? words.num(text) : String(text));

// Safety: if a count ever reaches the largest number JavaScript holds exactly,
// that number is written below and the counter starts again from zero.
const LIMIT = Number.MAX_SAFE_INTEGER;
function showCount(node, total) {
  node.textContent = (total % LIMIT).toLocaleString(words.locale);
  const times = Math.floor(total / LIMIT);
  if (!times) return;
  node.kept ||= node.closest(".stats").appendChild(document.createElement("span"));
  node.kept.textContent = `✓ ${LIMIT.toLocaleString(words.locale)} × ${times.toLocaleString(words.locale)}`;
}

// Time to read a dua comfortably: longer text stays longer on screen.
function duration(dua) {
  if (dua.ms) return dua.ms;
  const length = dua.ar ? dua.ar.length * 110 : dua.en.length * 70;
  return Math.min(60000, Math.max(9000, length));
}

function createCompanion(element, duas) {
  // One step per recitation, so a repeated dua gets several steps.
  const steps = duas.flatMap(dua => {
    const times = dua.repeat || 1;
    return Array.from({ length: times }, (_, i) => ({
      dua,
      title: times > 1 ? `${dua.title} (${i + 1}/${times})` : dua.title,
      length: duration(dua)
    }));
  });
  const total = steps.reduce((sum, step) => sum + step.length, 0);
  const box = $(".dua", element);
  const bar = $(".bar i", element);
  let shown = null;

  function show(step) {
    $(".title", element).textContent = num(step.title);

    for (const field of ["ar", "tr", "en", "source"]) {
      const node = $("." + field, element);
      if (!node) continue;
      node.textContent = step.dua[field] || "";
      node.hidden = !step.dua[field];
    }

    box.classList.remove("fade");
    void box.offsetWidth; // restart the fade animation
    box.classList.add("fade");
    box.scrollTop = 0;
    shown = step;
  }

  return {
    tick(now) {
      const elapsed = Math.max(0, now - START);
      let position = elapsed % total;
      let i = 0;
      while (position >= steps[i].length) position -= steps[i++].length;

      if (steps[i] !== shown) show(steps[i]);
      bar.style.width = (position / steps[i].length) * 100 + "%";
      return Math.floor(elapsed / total); // full rounds since START
    }
  };
}

const main = createCompanion($("#main"), MAIN_DUAS);

const others = COMPANIONS.map(({ name, color, duas, accept }) => {
  const card = $("#companion").content.firstElementChild.cloneNode(true);
  card.style.setProperty("--accent", color);
  $(".name", card).textContent = name;
  if (accept) $(".for", card).textContent = accept;
  $("#grid").append(card);
  return createCompanion(card, duas);
});

function tick() {
  const now = Date.now();
  showCount($("#rounds"), main.tick(now));
  others.forEach(c => c.tick(now));
}

tick();
setInterval(tick, 200);

// localStorage can be blocked (private mode); counting then lasts for this visit only.
let ameens = 0;
try { ameens = Number(localStorage.getItem("ameens")) || 0; } catch {}
$("#ameens").textContent = num(ameens);

$("#ameen").addEventListener("click", () => {
  $("#ameens").textContent = num(++ameens);
  try { localStorage.setItem("ameens", ameens); } catch {}
});
