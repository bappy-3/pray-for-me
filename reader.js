/* The Quran companion: reads from al-Fatihah to an-Nas, prays after every surah,
   then begins again. Like the others, it follows the clock from START.
   With "Listen" on, it follows the reciter's voice instead. */

(() => {
  const loveDua = {
    title: "Asking for Allah’s love",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ، وَحُبَّ مَنْ يُحِبُّكَ، وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ",
    en: "O Allah, I ask You for Your love, the love of those who love You, and deeds that bring me to Your love.",
    source: "Jami‘ at-Tirmidhi 3490"
  };
  const successDua = named(
    `اللَّهُمَّ بِالْقُرْآنِ الْعَظِيمِ وَفِّقْ عَبْدَكَ ${NAME_AR} فِي الدُّنْيَا وَالْآخِرَةِ، وَأَحِبَّهُ`,
    `O Allah, by the Great Quran, grant Your servant ${NAME} success in this life and in the Hereafter, and grant Your love.`
  );
  const bothWorlds = {
    title: "Success in both worlds",
    ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    source: "Quran 2:201"
  };
  if (words.num) {
    localize(loveDua);
    localize(successDua, "Quran success");
    localize(bothWorlds);
  }
  const duas = [successDua, loveDua, bothWorlds];

  const steps = [];
  let number = 0; // ayah number across the whole Quran, 1 to 6236
  QURAN.forEach((surah, s) => {
    surah.ayahs.forEach(([ar, en], a) => steps.push({
      title: words.ayahTitle
        ? words.ayahTitle(s + 1, surah, a + 1, surah.ayahs.length)
        : `Surah ${s + 1}, ${surah.name} · ayah ${a + 1} of ${surah.ayahs.length}`,
      ar,
      // Bengali loads its own translation; Arabic needs none.
      en: typeof QURAN_TRANSLATION !== "undefined" ? QURAN_TRANSLATION[number] : words.num ? "" : en,
      source: words.num ? words.num(`${s + 1}:${a + 1}`) : `Quran ${s + 1}:${a + 1}`,
      number: ++number
    }));
    steps.push(duas[s % duas.length]);
  });
  steps.push(successDua, loveDua); // on completing the whole Quran

  // ends[i] is the moment, within one reading, when step i finishes.
  let total = 0;
  const ends = steps.map(step => (total += Math.max(6000, step.ar.length * 110)));

  const card = $("#quran");
  const box = $(".dua", card);
  const bar = $(".bar i", card);
  const button = $("#listen");
  const audio = new Audio();
  let shown = -1;
  let listening = false;
  let timer;

  function show(i) {
    const step = steps[i];
    shown = i;
    for (const field of ["title", "ar", "en", "source"]) {
      const node = $("." + field, card);
      node.textContent = step[field];
      node.hidden = !step[field];
    }
    $("#through").textContent = num(((i / steps.length) * 100).toFixed(1)) + "%";
    bar.style.width = (i / steps.length) * 100 + "%";
    box.scrollTop = 0;
  }

  // First step that has not finished yet (binary search).
  function stepAt(position) {
    let low = 0;
    let high = ends.length - 1;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (ends[middle] > position) high = middle;
      else low = middle + 1;
    }
    return low;
  }

  function tick() {
    const elapsed = Math.max(0, Date.now() - START);
    $("#khatms").textContent = Math.floor(elapsed / total).toLocaleString(words.locale);
    if (listening) return;
    const i = stepAt(elapsed % total);
    if (i !== shown) show(i);
  }

  function recite(i) {
    if (!listening) return;
    show(i);
    const step = steps[i];
    const next = () => recite((i + 1) % steps.length);
    if (step.number) {
      audio.src = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${step.number}.mp3`;
      audio.onended = next;
      audio.play().catch(() => stop(words.audioError || "Audio unavailable, try again"));
    } else {
      timer = setTimeout(next, Math.max(9000, step.ar.length * 110));
    }
  }

  function stop(label = words.listen || "Listen 🔊") {
    listening = false;
    clearTimeout(timer);
    audio.onended = null;
    audio.pause();
    button.textContent = label;
    shown = -1;
    tick();
  }

  button.addEventListener("click", () => {
    if (listening) return stop();
    listening = true;
    button.textContent = words.stop || "Stop listening";
    recite(shown);
  });

  tick();
  setInterval(tick, 500);
})();
