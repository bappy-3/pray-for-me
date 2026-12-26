/* The duas are already Arabic, so this only needs titles; meanings are left empty. */
const arDigits = text => String(text).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

const arTitles = {
  "Praise of Allah": "حمد الله", "Salawat upon the Prophet ﷺ": "الصلاة على النبي ﷺ", "Seeking forgiveness": "الاستغفار",
  "Ism-ul-Azam": "اسم الله الأعظم", "Ism-ul-Azam, with al-Ikhlas": "الاسم الأعظم مع الإخلاص", "Dua of Yunus": "دعاء يونس عليه السلام",
  "Surah al-Fatihah": "سورة الفاتحة", "Al-Baqarah 285": "البقرة ٢٨٥", "Al-Baqarah 286": "البقرة ٢٨٦",
  "Sayyidul Istighfar": "سيد الاستغفار", "Dua of Adam and Hawwa": "دعاء آدم وحواء", "Pardon": "طلب العفو",
  "Well-being of body": "العافية في البدن", "Dua of Ayyub": "دعاء أيوب عليه السلام", "Protection from illness": "الاستعاذة من الأسقام",
  "Relief from worry": "الفرج من الهم", "An open heart": "شرح الصدر", "Good in both worlds": "حسنة الدارين",
  "Halal sufficiency": "الكفاية بالحلال", "Guidance and riches": "الهدى والغنى", "Dua of Musa": "دعاء موسى عليه السلام",
  "Good provision": "الرزق الطيب", "Patience": "الصبر", "Knowledge": "العلم", "Help to do good": "العون على الطاعة",
  "All honour is from You": "العزة من الله", "A good name": "الذكر الحسن", "Good character": "حسن الخلق",
  "Source of peace": "منبع السلام", "For every human being": "لكل إنسان", "For the believers": "للمؤمنين",
  "Hearts without hatred": "قلوب بلا غل", "Increase and blessing": "الزيادة والبركة", "The best of providers": "خير الرازقين",
  "From Your bounty": "من فضلك", "The Bestower": "الوهاب", "Deeds that please You": "العمل الصالح",
  "Right direction in every venture": "الرشد في كل أمر", "A true beginning and end": "مدخل صدق ومخرج صدق",
  "In the name of Allah": "بسم الله", "Safety for family and wealth": "حفظ الأهل والمال", "Keeping every blessing": "دوام النعمة",
  "Joy in the family": "قرة الأعين", "Asking for Allah’s love": "سؤال حب الله", "Success in both worlds": "الفلاح في الدارين",
  "Knowledge in your name": "العلم باسمك", "Benefit from knowledge": "العلم النافع",
  "Refuge from useless knowledge": "الاستعاذة من علم لا ينفع",
  "Quran success": "باسمك"
};

const LANG = {
  locale: "ar-EG",
  peaceAccept: "اللهم تقبّل هذا لعبدك عبد الله المستفيض بابي، ولأمة محمد ﷺ، وللناس أجمعين. آمين.",
  num: arDigits,
  listen: "استمع",
  stop: "إيقاف الاستماع",
  audioError: "الصوت غير متاح، حاول مرة أخرى",
  ayahTitle: (s, surah, a, total) => arDigits(`${surah.ar} · الآية ${a} من ${total}`),
  companions: ["المغفرة", "الصحة والعافية", "السعادة وراحة البال", "المال والرزق", "العلم والإنتاج",
    "العزة والاحترام", "السلام للأمة والإنسانية", "الغنى الواسع", "النفع وخدمة الناس", "حفظي وحفظ أسرتي"],
  sources: [["Adapted from the Prophet’s ﷺ dua for Anas, ", "مقتبس من دعاء النبي ﷺ لأنس، "], ["A personal dua", "دعاء شخصي"],
    ["Quran", "القرآن"], ["Sahih al-Bukhari", "صحيح البخاري"], ["Sahih Muslim", "صحيح مسلم"], ["Sunan an-Nasa’i", "سنن النسائي"],
    ["Jami‘ at-Tirmidhi", "جامع الترمذي"], ["Sunan Abi Dawud", "سنن أبي داود"], ["Sunan Ibn Majah", "سنن ابن ماجه"],
    ["Musnad Ahmad", "مسند أحمد"], ["al-Mu‘jam al-Kabir of at-Tabarani", "المعجم الكبير للطبراني"], ["(meaning)", "(بمعناه)"]],
  duas: Object.fromEntries(Object.entries(arTitles).map(([key, title]) => [key, [title, ""]])),
  named: Array.from({ length: 11 }, () => ["باسمك", ""])
};
LANG.duas["For every human being"][2] =
  "اللَّهُمَّ أَنْزِلِ السَّلَامَ عَلَى كُلِّ إِنْسَانٍ، وَأَطْعِمِ الْجَائِعَ، وَاشْفِ الْمَرِيضَ، وَآوِ الْمُشَرَّدَ، وَاحْفَظِ الْأَطْفَالَ، وَارْفَعِ الْحُرُوبَ وَالظُّلْمَ، وَاهْدِنَا جَمِيعًا إِلَى الْخَيْرِ";
