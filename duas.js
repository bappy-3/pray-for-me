/*
  All the duas live here. Add, remove or reorder freely.
  ar     = Arabic text (leave out for a dua in your own words)
  tr     = transliteration (optional)
  en     = meaning
  source = where it comes from
*/

const NAME = "Abdullah Al Mustafiz Bappy";

const SALAWAT = {
  title: "Salawat upon the Prophet ﷺ",
  ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
  tr: "Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad…",
  en: "O Allah, send Your grace and blessings upon Muhammad and the family of Muhammad, as You did upon Ibrahim and the family of Ibrahim. You are truly Praiseworthy, Glorious.",
  source: "Sahih al-Bukhari 3370"
};

/* The main companion: recited in order, following the etiquette of dua */
const MAIN_DUAS = [
  {
    title: "Praise of Allah",
    ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    tr: "Alhamdu lillahi Rabbil-‘alamin",
    en: "All praise belongs to Allah, Lord of all the worlds.",
    source: "Quran 1:2"
  },
  SALAWAT,
  {
    title: "Seeking forgiveness",
    ar: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    tr: "Astaghfirullaha wa atubu ilayh",
    en: "I seek the forgiveness of Allah and I turn to Him in repentance.",
    source: "Sahih al-Bukhari 6307 (meaning)",
    repeat: 3
  },
  {
    title: "Ism-ul-Azam",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّ لَكَ الْحَمْدَ، لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، الْمَنَّانُ، يَا بَدِيعَ السَّمَاوَاتِ وَالْأَرْضِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ",
    tr: "Allahumma inni as’aluka bi-anna lakal-hamd, la ilaha illa Anta wahdaka la sharika lak, al-Mannan, ya Badi‘as-samawati wal-ard, ya Dhal-Jalali wal-Ikram, ya Hayyu ya Qayyum",
    en: "O Allah, I ask You, for all praise is Yours; none is worthy of worship but You alone, without partner, the Bestower, Originator of the heavens and the earth, Possessor of Majesty and Honour, O Ever-Living, O Sustainer.",
    source: "Sunan an-Nasa’i 1300"
  },
  {
    title: "Ism-ul-Azam, with al-Ikhlas",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللَّهُ، لَا إِلَٰهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    tr: "Allahumma inni as’aluka bi-anni ashhadu annaka Antallah, la ilaha illa Ant, al-Ahadus-Samad, alladhi lam yalid wa lam yulad, wa lam yakun lahu kufuwan ahad",
    en: "O Allah, I ask You, bearing witness that You are Allah; none is worthy of worship but You, the One, the Self-Sufficient, who neither begets nor was born, and none is comparable to Him.",
    source: "Jami‘ at-Tirmidhi 3475, Sunan Abi Dawud 1493"
  },
  {
    title: "Dua of Yunus",
    ar: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    tr: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
    en: "There is none worthy of worship but You; glory be to You. Indeed, I have been of the wrongdoers.",
    source: "Quran 21:87"
  },
  {
    title: "Surah al-Fatihah",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    en: "In the name of Allah, the Most Gracious, the Most Merciful. All praise is for Allah, Lord of the worlds, the Most Gracious, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us along the straight path, the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
    source: "Quran 1:1–7"
  },
  {
    title: "Al-Baqarah 285",
    ar: "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
    en: "The Messenger believes in what was sent down to him from his Lord, and so do the believers. All believe in Allah, His angels, His books and His messengers: “We make no distinction between any of His messengers.” And they say, “We hear and we obey. Grant us Your forgiveness, our Lord; to You is the return.”",
    source: "Quran 2:285"
  },
  {
    title: "Al-Baqarah 286",
    ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    en: "Allah burdens no soul beyond what it can bear… Our Lord, do not take us to task if we forget or make mistakes. Our Lord, do not lay on us a burden like that laid on those before us. Our Lord, do not burden us with what we have no strength to bear. Pardon us, forgive us and have mercy on us. You are our Protector, so help us against the disbelieving people.",
    source: "Quran 2:286"
  },
  {
    title: "For Bappy, in our own words",
    en: `O Allah, accept every good dua made for Your servant ${NAME}. Grant what is best for Bappy in this life and the next.`,
    source: "A personal dua"
  },
  SALAWAT
];

/* The other companions: all of these pray at the same time */
const COMPANIONS = [
  {
    name: "Forgiveness",
    color: "#6a4bc0",
    duas: [
      {
        title: "Sayyidul Istighfar",
        ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        en: "O Allah, You are my Lord; there is no god but You. You created me and I am Your servant… I admit Your favour upon me and I admit my sin, so forgive me, for none forgives sins but You.",
        source: "Sahih al-Bukhari 6306"
      },
      {
        title: "Dua of Adam and Hawwa",
        ar: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
        en: "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.",
        source: "Quran 7:23"
      },
      {
        title: "Pardon",
        ar: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
        en: "O Allah, You are Pardoning and You love to pardon, so pardon me.",
        source: "Jami‘ at-Tirmidhi 3513"
      }
    ]
  },
  {
    name: "Health & Well-being",
    color: "#127a52",
    duas: [
      {
        title: "Well-being of body",
        ar: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ",
        en: "O Allah, grant me health in my body, in my hearing and in my sight. There is no god but You.",
        source: "Sunan Abi Dawud 5090"
      },
      {
        title: "Dua of Ayyub",
        ar: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ",
        en: "Adversity has touched me, and You are the Most Merciful of the merciful.",
        source: "Quran 21:83"
      },
      {
        title: "Protection from illness",
        ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
        en: "O Allah, I seek refuge in You from leprosy, madness, and all evil diseases.",
        source: "Sunan Abi Dawud 1554"
      }
    ]
  },
  {
    name: "Happiness & Peace of Mind",
    color: "#9a6410",
    duas: [
      {
        title: "Relief from worry",
        ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
        en: "O Allah, I seek refuge in You from worry and grief, weakness and laziness, cowardice and miserliness, the weight of debt and being overpowered by others.",
        source: "Sahih al-Bukhari 6369"
      },
      {
        title: "An open heart",
        ar: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",
        en: "My Lord, open my heart for me and make my task easy for me.",
        source: "Quran 20:25–26"
      },
      {
        title: "Good in both worlds",
        ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
        source: "Quran 2:201"
      }
    ]
  },
  {
    name: "Wealth & Rizq",
    color: "#a4540f",
    duas: [
      {
        title: "Halal sufficiency",
        ar: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
        en: "O Allah, suffice me with what is lawful so I need nothing unlawful, and enrich me by Your bounty so I need no one but You.",
        source: "Jami‘ at-Tirmidhi 3563"
      },
      {
        title: "Guidance and riches",
        ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ وَالتُّقَىٰ وَالْعَفَافَ وَالْغِنَىٰ",
        en: "O Allah, I ask You for guidance, piety, chastity and self-sufficiency.",
        source: "Sahih Muslim 2721"
      },
      {
        title: "Dua of Musa",
        ar: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
        en: "My Lord, I am truly in need of whatever good You may send down to me.",
        source: "Quran 28:24"
      },
      {
        title: "Good provision",
        ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
        en: "O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.",
        source: "Sunan Ibn Majah 925"
      }
    ]
  },
  {
    name: "Knowledge & Productivity",
    color: "#1c66a6",
    duas: [
      {
        title: "Patience",
        ar: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ",
        en: "Our Lord, pour patience upon us and let us die as those who submit to You.",
        source: "Quran 7:126"
      },
      {
        title: "Knowledge",
        ar: "رَبِّ زِدْنِي عِلْمًا",
        en: "My Lord, increase me in knowledge.",
        source: "Quran 20:114"
      },
      {
        title: "Help to do good",
        ar: "اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
        en: "O Allah, help me to remember You, thank You and worship You well.",
        source: "Sunan Abi Dawud 1522"
      }
    ]
  },
  {
    name: "Honour & Respect",
    color: "#b0345a",
    duas: [
      {
        title: "All honour is from You",
        ar: "قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
        en: "Say: O Allah, Master of all dominion… You honour whom You will and humble whom You will. In Your hand is all good; You have power over all things.",
        source: "Quran 3:26"
      },
      {
        title: "A good name",
        ar: "وَاجْعَلْ لِي لِسَانَ صِدْقٍ فِي الْآخِرِينَ",
        en: "And grant me an honourable mention among later generations.",
        source: "Quran 26:84"
      },
      {
        title: "Good character",
        ar: "اللَّهُمَّ أَحْسَنْتَ خَلْقِي فَأَحْسِنْ خُلُقِي",
        en: "O Allah, You made my form beautiful, so make my character beautiful too.",
        source: "Musnad Ahmad"
      }
    ]
  },
  {
    name: "Peace for Ummah & Humanity",
    color: "#0c7570",
    duas: [
      {
        title: "Source of peace",
        ar: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        en: "O Allah, You are Peace and from You comes peace. Blessed are You, Possessor of Majesty and Honour.",
        source: "Sahih Muslim 591"
      },
      {
        title: "For every human being",
        en: "O Allah, grant peace to every human being. Feed the hungry, heal the sick, shelter the homeless, protect the children, end every war and injustice, and guide all of us to what is good.",
        source: "A personal dua"
      },
      {
        title: "For the believers",
        ar: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
        en: "Our Lord, forgive me, my parents and the believers on the Day the account is taken.",
        source: "Quran 14:41"
      },
      {
        title: "Hearts without hatred",
        ar: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
        en: "Our Lord, forgive us and our brothers who came before us in faith, and leave no malice in our hearts towards those who believe. Our Lord, You are Kind, Merciful.",
        source: "Quran 59:10"
      }
    ]
  }
];

/* Duas that call your name. Each companion begins its round with one.
   The two Arabic forms differ only in grammatical case. */
const NAME_AR_OF = "عَبْدِ اللَّهِ الْمُسْتَفِيضِ بَابِي"; // after "li‘abdika"
const NAME_AR = "عَبْدَ اللَّهِ الْمُسْتَفِيضَ بَابِي";    // after "‘abdaka"

const named = (ar, en) => ({ title: "In your name", ar, en, source: "A personal dua" });

// Same order as COMPANIONS above.
[
  named(`اللَّهُمَّ اغْفِرْ لِعَبْدِكَ ${NAME_AR_OF} وَارْحَمْهُ`,
    `O Allah, forgive Your servant ${NAME} and have mercy.`),
  named(`اللَّهُمَّ عَافِ عَبْدَكَ ${NAME_AR} فِي بَدَنِهِ وَعَقْلِهِ وَقَلْبِهِ`,
    `O Allah, grant Your servant ${NAME} health of body, mind and heart.`),
  named(`اللَّهُمَّ أَسْعِدْ عَبْدَكَ ${NAME_AR}، وَاشْرَحْ صَدْرَهُ، وَطَمْئِنْ قَلْبَهُ`,
    `O Allah, make Your servant ${NAME} happy, with an open chest and a peaceful heart.`),
  named(`اللَّهُمَّ ارْزُقْ عَبْدَكَ ${NAME_AR} رِزْقًا حَلَالًا طَيِّبًا وَاسِعًا، وَأَغْنِهِ بِفَضْلِكَ`,
    `O Allah, grant Your servant ${NAME} abundant, pure and lawful provision, and wealth from Your bounty.`),
  named(`اللَّهُمَّ بَارِكْ لِعَبْدِكَ ${NAME_AR_OF} فِي وَقْتِهِ وَعَمَلِهِ، وَارْزُقْهُ الصَّبْرَ`,
    `O Allah, bless the time and work of Your servant ${NAME}, and grant patience.`),
  named(`اللَّهُمَّ أَعِزَّ عَبْدَكَ ${NAME_AR}، وَارْفَعْ قَدْرَهُ`,
    `O Allah, honour Your servant ${NAME} and raise Your servant in rank.`),
  named(`اللَّهُمَّ أَنْزِلِ السَّلَامَ عَلَىٰ عَبْدِكَ ${NAME_AR_OF}، وَعَلَىٰ أُمَّةِ مُحَمَّدٍ، وَعَلَى النَّاسِ أَجْمَعِينَ، وَاجْعَلْ عَبْدَكَ سَبَبًا لِلسَّلَامِ`,
    `O Allah, grant peace to Your servant ${NAME}, to the Muslim Ummah and to all humanity, and make Your servant a means of that peace.`)
].forEach((dua, i) => COMPANIONS[i].duas.unshift(dua));

// The main companion keeps praise and salawat first, so this replaces the earlier personal dua.
MAIN_DUAS.splice(-2, 1, named(
  `اللَّهُمَّ تَقَبَّلِ الدُّعَاءَ لِعَبْدِكَ ${NAME_AR_OF}، وَآتِهِ فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً`,
  `O Allah, accept these duas for Your servant ${NAME}, and grant good in this world and good in the Hereafter.`
));

/* More companions */
const dua = (title, ar, en, source, repeat) => ({ title, ar, en, source, repeat });

COMPANIONS.push(
  {
    name: "Abundant Wealth",
    color: "#7d6300",
    duas: [
      named(`اللَّهُمَّ أَغْنِ عَبْدَكَ ${NAME_AR} غِنًى وَاسِعًا حَلَالًا، وَبَارِكْ لَهُ فِيهِ، وَاجْعَلْهُ عَوْنًا عَلَى الْخَيْرِ`,
        `O Allah, make Your servant ${NAME} greatly wealthy through lawful means, bless that wealth, and make it a help towards good.`),
      dua("Increase and blessing",
        "اللَّهُمَّ أَكْثِرْ مَالِي وَوَلَدِي، وَبَارِكْ لِي فِيمَا أَعْطَيْتَنِي",
        "O Allah, increase my wealth and my children, and bless me in what You have given me.",
        "Adapted from the Prophet’s ﷺ dua for Anas, Sahih al-Bukhari 6344"),
      dua("The best of providers",
        "وَارْزُقْنَا وَأَنْتَ خَيْرُ الرَّازِقِينَ",
        "And provide for us; You are the best of providers.",
        "Quran 5:114"),
      dua("From Your bounty",
        "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ، فَإِنَّهُ لَا يَمْلِكُهَا إِلَّا أَنْتَ",
        "O Allah, I ask You from Your bounty and mercy, for none possesses them but You.",
        "al-Mu‘jam al-Kabir of at-Tabarani"),
      dua("The Bestower",
        "وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ",
        "Grant us mercy from Yourself. You are truly the Bestower.",
        "Quran 3:8")
    ]
  },
  {
    name: "Impact & Service",
    color: "#3b731d",
    duas: [
      named(`اللَّهُمَّ اجْعَلْ عَبْدَكَ ${NAME_AR} سَبَبًا لِرِزْقِ النَّاسِ وَأَهْلِيهِمْ، وَبَارِكْ فِي مَشَارِيعِهِ، وَانْفَعْ بِهِ خَلْقَكَ`,
        `O Allah, make Your servant ${NAME} a means of work, income and good life for many people and their families, grant great success to every venture, and let Your creation benefit.`),
      dua("Deeds that please You",
        "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ",
        "My Lord, inspire me to be thankful for Your favour upon me and my parents, and to do good that pleases You, and admit me by Your mercy among Your righteous servants.",
        "Quran 27:19"),
      dua("Right direction in every venture",
        "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
        "Our Lord, grant us mercy from Yourself and guide us rightly in our affair.",
        "Quran 18:10"),
      dua("A true beginning and end",
        "رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا",
        "My Lord, lead me in truthfully and bring me out truthfully, and grant me from Yourself a supporting strength.",
        "Quran 17:80")
    ]
  },
  {
    name: "Protection for Me & My Family",
    color: "#b84a25",
    duas: [
      named(`اللَّهُمَّ احْفَظْ عَبْدَكَ ${NAME_AR} وَأَهْلَهُ مِنْ كُلِّ سُوءٍ وَمَرَضٍ وَهَمٍّ، وَأَلِّفْ بَيْنَ قُلُوبِهِمْ`,
        `O Allah, protect Your servant ${NAME} and family from every harm, illness, worry and family trouble, and join their hearts in love.`),
      dua("In the name of Allah",
        "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        "In the name of Allah, with whose name nothing on earth or in heaven can cause harm; He is the All-Hearing, the All-Knowing.",
        "Sunan Abi Dawud 5088", 3),
      dua("Safety for family and wealth",
        "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي",
        "O Allah, I ask You for pardon and well-being in my faith, my worldly life, my family and my wealth. O Allah, cover my faults and calm my fears.",
        "Sunan Abi Dawud 5074"),
      dua("Keeping every blessing",
        "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
        "O Allah, I seek refuge in You from losing Your blessing, from the loss of well-being You gave, from Your sudden punishment and from all Your displeasure.",
        "Sahih Muslim 2739"),
      dua("Joy in the family",
        "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        "Our Lord, grant us spouses and children who are the comfort of our eyes, and make us leaders of the righteous.",
        "Quran 25:74")
    ]
  }
);

/* Knowledge, inside the Knowledge & Productivity companion */
COMPANIONS[4].duas.push(
  { ...named(`اللَّهُمَّ ارْزُقْ عَبْدَكَ ${NAME_AR} عِلْمًا نَافِعًا وَفَهْمًا وَحِفْظًا، وَانْفَعْ بِعِلْمِهِ النَّاسَ`,
    `O Allah, grant Your servant ${NAME} beneficial knowledge, understanding and a strong memory, and let people benefit from that knowledge.`),
    title: "Knowledge in your name" },
  dua("Benefit from knowledge",
    "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا",
    "O Allah, benefit me through what You have taught me, teach me what will benefit me, and increase me in knowledge.",
    "Jami‘ at-Tirmidhi 3599"),
  dua("Refuge from useless knowledge",
    "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    "O Allah, I seek refuge in You from knowledge that does not benefit, a heart that is not humble, a soul that is never satisfied and a dua that is not answered.",
    "Sahih Muslim 2722")
);

/* The peace companion's closing line covers everyone, not one name. */
COMPANIONS[6].accept = `O Allah, accept this for ${NAME}, for the Muslim Ummah and for all humanity. Ameen.`;
