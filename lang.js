/* Puts the duas into the page's language. Load after duas.js and lang-xx.js. */

// Timing must not depend on the language, so fix it from the original text first.
[...MAIN_DUAS, ...COMPANIONS.flatMap(c => c.duas)].forEach(dua => {
  if (!dua.ar) dua.ms = Math.min(60000, Math.max(9000, dua.en.length * 70));
});

function localize(dua, key = dua.title, meaning = LANG.duas[key]) {
  const [title, text, arabic] = meaning;
  dua.title = title;
  dua.en = text;
  if (!dua.ar && arabic) dua.ar = arabic;
  dua.tr = ""; // transliteration is in Latin letters, so only the English page shows it
  dua.source = LANG.num(LANG.sources.reduce((s, [from, to]) => s.replace(from, to), dua.source));
  return dua;
}

// "In your name" repeats, so those are matched in order: main companion first.
{
  let named = 0;
  const done = new Set(); // the salawat appears twice as the same object
  [...MAIN_DUAS, ...COMPANIONS.flatMap(c => c.duas)].forEach(dua => {
    if (done.has(dua)) return;
    done.add(dua);
    if (dua.title === "In your name") localize(dua, "named", LANG.named[named++]);
    else localize(dua);
  });
  COMPANIONS.forEach((companion, i) => {
    companion.name = LANG.companions[i];
    if (companion.accept) companion.accept = LANG.peaceAccept;
  });
}
