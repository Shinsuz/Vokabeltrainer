const LESSONS = {

  1: [
    { arabic: "بَيْتٌ", german: "ein Haus", plural: "بُيُوتٌ", pluralBook: true, alt: { arabic: "الْبَيْتُ", german: "das Haus" }, categories: ["ism"] },
    { arabic: "مَسْجِدٌ", german: "eine Moschee", plural: "مَسَاجِدُ", pluralBook: true, alt: { arabic: "الْمَسْجِدُ", german: "die Moschee" }, categories: ["ism"] },
    { arabic: "بَابٌ", german: "eine Tür", plural: "أَبْوَابٌ", pluralBook: true, alt: { arabic: "الْبَابُ", german: "die Tür" }, categories: ["ism"] },
    { arabic: "كِتَابٌ", german: "ein Buch", plural: "كُتُبٌ", pluralBook: true, alt: { arabic: "الْكِتَابُ", german: "das Buch" }, categories: ["ism"] },
    { arabic: "قَلَمٌ", german: "ein Stift", plural: "أَقْلَامٌ", pluralBook: true, alt: { arabic: "الْقَلَمُ", german: "der Stift" }, categories: ["ism"] },
    { arabic: "مِفْتَاحٌ", german: "ein Schlüssel", alt: { arabic: "الْمِفْتَاحُ", german: "der Schlüssel" }, categories: ["ism"] },
    { arabic: "مَكْتَبٌ", german: "ein Schreibtisch, ein Büro (nach Lektion 7)", plural: "مَكَاتِبُ", pluralBook: true, alt: { arabic: "الْمَكْتَبُ", german: "der Schreibtisch, das Büro" }, categories: ["ism"] },
    { arabic: "سَرِيرٌ", german: "ein Bett", plural: "سُرُرٌ", pluralBook: true, alt: { arabic: "السَّرِيرُ", german: "das Bett" }, categories: ["ism"] },
    { arabic: "كُرْسِيٌّ", german: "ein Stuhl", alt: { arabic: "الْكُرْسِيُّ", german: "der Stuhl" }, categories: ["ism"] },
    { arabic: "نَجْمٌ", german: "ein Stern", plural: "نُجُومٌ", pluralBook: true, alt: { arabic: "النَّجْمُ", german: "der Stern" }, categories: ["ism"] },
    { arabic: "قَمِيصٌ", german: "ein Hemd", alt: { arabic: "الْقَمِيصُ", german: "das Hemd" }, categories: ["ism"] },
    { arabic: "طَبِيبٌ", german: "ein Arzt", plural: "أَطِبَّاءُ", pluralBook: true, categories: ["ism"] },
    { arabic: "نَعَمْ", german: "ja", categories: ["harf", "mabni"] },
    { arabic: "أَ", german: "Fragepartikel (vor Entscheidungsfragen, direkt vor dem Folgewort)", categories: ["harf", "mabni"] },
    { arabic: "وَ", german: "und (direkt vor dem Folgewort)", categories: ["harf", "mabni"] },
    { arabic: "وَلَدٌ", german: "ein Junge", plural: "أَوْلَادٌ", pluralBook: true, alt: { arabic: "الْوَلَدُ", german: "der Junge" }, categories: ["ism"] },
    { arabic: "طَالِبٌ", german: "ein Student", plural: "طُلَّابٌ", pluralBook: true, alt: { arabic: "الطَّالِبُ", german: "der Student" }, categories: ["ism"] },
    { arabic: "رَجُلٌ", german: "ein Mann", plural: "رِجَالٌ", pluralBook: true, alt: { arabic: "الرَّجُلُ", german: "der Mann" }, categories: ["ism"] },
    { arabic: "تَاجِرٌ", german: "ein Händler", plural: "تُجَّارٌ", pluralBook: true, alt: { arabic: "التَّاجِرُ", german: "der Händler" }, categories: ["ism"] },
    { arabic: "كَلْبٌ", german: "ein Hund", plural: "كِلَابٌ", pluralBook: true, alt: { arabic: "الْكَلْبُ", german: "der Hund" }, categories: ["ism"] },
    { arabic: "قِطٌّ", german: "ein Kater", alt: { arabic: "الْقِطُّ", german: "der Kater" }, categories: ["ism"] },
    { arabic: "حِمَارٌ", german: "ein Esel", plural: "حُمُرٌ", pluralBook: true, alt: { arabic: "الْحِمَارُ", german: "der Esel" }, categories: ["ism"] },
    { arabic: "حِصَانٌ", german: "ein Pferd", alt: { arabic: "الْحِصَانُ", german: "das Pferd" }, categories: ["ism"] },
    { arabic: "جَمَلٌ", german: "ein Kamel", alt: { arabic: "الْجَمَلُ", german: "das Kamel" }, categories: ["ism"] },
    { arabic: "دِيكٌ", german: "ein Hahn", alt: { arabic: "الدِّيكُ", german: "der Hahn" }, categories: ["ism"] },
    { arabic: "مُدَرِّسٌ", german: "ein Lehrer", plural: "مُدَرِّسُونَ", pluralBook: true, alt: { arabic: "الْمُدَرِّسُ", german: "der Lehrer" }, categories: ["ism"] },
    { arabic: "مِنْدِيلٌ", german: "ein Tuch (auch: Papiertaschentuch oder Serviette)", alt: { arabic: "الْمِنْدِيلُ", german: "das Tuch (auch: Papiertaschentuch oder Serviette)" }, categories: ["ism"] },
    { arabic: "لَا", german: "nein", categories: ["harf", "mabni"] },
    { arabic: "مَا", german: "was", categories: ["ismistifham", "mabni"] },
  ],

  2: [
    { arabic: "إِمَامٌ", german: "ein Imam", alt: { arabic: "الْإِمَامُ", german: "der Imam" }, categories: ["ism"] },
    { arabic: "سُكَّرٌ", german: "Zucker", alt: { arabic: "السُّكَّرُ", german: "der Zucker" }, categories: ["ism"] },
    { arabic: "حَجَرٌ", german: "ein Stein", alt: { arabic: "الْحَجَرُ", german: "der Stein" }, categories: ["ism"] },
    { arabic: "لَبَنٌ", german: "eine Milch", alt: { arabic: "اللَّبَنُ", german: "die Milch" }, categories: ["ism"] },
  ],

  3: [
    { arabic: "غَنِيٌّ", german: "reich", plural: "أَغْنِيَاءُ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "فَقِيرٌ", german: "arm", plural: "فُقَرَاءُ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "طَوِيلٌ", german: "groß (lang)", plural: "طِوَالٌ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "قَصِيرٌ", german: "kurz", plural: "قِصَارٌ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "بَارِدٌ", german: "kalt", categories: ["adjektiv"] },
    { arabic: "حَارٌّ", german: "heiß", categories: ["adjektiv"] },
    { arabic: "جَالِسٌ", german: "sitzend", categories: ["adjektiv"] },
    { arabic: "وَاقِفٌ", german: "stehend", categories: ["adjektiv"] },
    { arabic: "جَدِيدٌ", german: "neu", plural: "جُدُدٌ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "قَدِيمٌ", german: "alt", categories: ["adjektiv"] },
    { arabic: "قَرِيبٌ", german: "nah", categories: ["adjektiv"] },
    { arabic: "بَعِيدٌ", german: "fern", categories: ["adjektiv"] },
    { arabic: "نَظِيفٌ", german: "sauber", categories: ["adjektiv"] },
    { arabic: "وَسِخٌ", german: "schmutzig", categories: ["adjektiv"] },
    { arabic: "صَغِيرٌ", german: "klein", plural: "صِغَارٌ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "كَبِيرٌ", german: "groß", plural: "كِبَارٌ", pluralBook: true, categories: ["adjektiv"] },
    { arabic: "خَفِيفٌ", german: "leicht (im Sinne des Gewichtes)", categories: ["adjektiv"] },
    { arabic: "ثَقِيلٌ", german: "schwer", categories: ["adjektiv"] },
    { arabic: "الْوَرَقُ", german: "das Papier", categories: ["ism"] },
    { arabic: "الْمَاءُ", german: "das Wasser", categories: ["ism"] },
    { arabic: "التُّفَّاحُ", german: "die Äpfel (Äpfel allgemein; ein einzelner Apfel ist تُفَّاحَةٌ)", categories: ["ism"] },
    { arabic: "جَمِيلٌ", german: "schön", categories: ["adjektiv"] },
    { arabic: "الدُّكَّانُ", german: "das Geschäft", alt: { arabic: "دُكَّانٌ", german: "ein Geschäft" }, categories: ["ism"] },
    { arabic: "حُلْوٌ", german: "süß", categories: ["adjektiv"] },
    { arabic: "مَرِيضٌ", german: "krank", categories: ["adjektiv"] },
    { arabic: "مَكْسُورٌ", german: "kaputt, gebrochen", categories: ["adjektiv"] },
    { arabic: "الْمُهَنْدِسُ", german: "der Ingenieur", categories: ["ism"] },
    { arabic: "مَفْتُوحٌ", german: "offen", categories: ["adjektiv"] },
    { arabic: "لَذِيذٌ", german: "lecker", categories: ["adjektiv"] },
    { arabic: "سَاعَةٌ ", german: "eine Uhr", plural: "سَاعَاتٌ", pluralBook: true, alt: { arabic: "السَّاعَةُ", german: "die Uhr" }, categories: ["ism"] },
    { arabic: "تُفَّاحَةٌ", german: "ein Apfel", alt: { arabic: "التُّفَّاحَةُ", german: "der Apfel" }, categories: ["ism"] },

  ],

  4: [
    { arabic: "أَيْنَ", german: "wo", categories: ["ismistifham", "mabni"] },
    { arabic: "عَلَى", german: "auf", categories: ["praeposition", "harf", "mabni"] },
    { arabic: "غُرْفَةٌ", german: "ein Zimmer", alt: { arabic: "الْغُرْفَةُ", german: "das Zimmer" }, categories: ["ism"] },
    { arabic: "السَّمَاءُ", german: "der Himmel", alt: { arabic: "سَمَاءٌ", german: "ein Himmel" }, categories: ["ism"] },
    { arabic: "الْحَمَّامُ", german: "das Badezimmer", alt: { arabic: "حَمَّامٌ", german: "ein Badezimmer" }, categories: ["ism"] },
    { arabic: "الْفَصْلُ", german: "das Klassenzimmer", alt: { arabic: "فَصْلٌ", german: "ein Klassenzimmer" }, categories: ["ism"] },
    { arabic: "الْمَطْبَخُ", german: "die Küche", alt: { arabic: "مَطْبَخٌ", german: "eine Küche" }, categories: ["ism"] },
    { arabic: "الْمِرْحَاضُ", german: "die Toilette", alt: { arabic: "مِرْحَاضٌ", german: "eine Toilette" }, categories: ["ism"] },
    { arabic: "فِي", german: "in", categories: ["praeposition", "harf", "mabni"] },
    { arabic: "مِنْ", german: "von (wenn الـ nachfolgt, wird es zu مِنَ)", categories: ["praeposition", "harf", "mabni"] },
    { arabic: "إِلَى", german: "nach", categories: ["praeposition", "harf", "mabni"] },
    { arabic: "الْفِلِبِّينُ", german: "Philippinen", categories: ["name"] },
    { arabic: "الْيَابَانُ", german: "Japan", categories: ["name"] },
    { arabic: "الْمَدْرَسَةُ", german: "die Schule", alt: { arabic: "مَدْرَسَةٌ", german: "eine Schule" }, categories: ["ism"] },
    { arabic: "الصِّينُ", german: "China", categories: ["name"] },
    { arabic: "السُّوقُ", german: "der Markt", alt: { arabic: "سُوقٌ", german: "ein Markt" }, categories: ["ism"] },
    { arabic: "الْهِنْدُ", german: "Indien", categories: ["name"] },
    { arabic: "الْجَامِعَةُ", german: "die Universität", alt: { arabic: "جَامِعَةٌ", german: "eine Universität" }, categories: ["ism"] },
    { arabic: "الْمُدِيرُ", german: "der Direktor", alt: { arabic: "مُدِيرٌ", german: "ein Direktor" }, categories: ["ism"] },
    { arabic: "ذَهَبَ", german: "Er ist gegangen", plural: "ذَهَبُوا", pluralBook: true, pluralType: "pronomen", categories: ["fiil", "mabni"] },
    { arabic: "خَرَجَ", german: "Er ist hinaus gegangen", plural: "خَرَجُوا", pluralBook: true, pluralType: "pronomen", categories: ["fiil", "mabni"] }
  ],

  5: [
    { arabic: "الرَّسُولُ", german: "der Gesandte", alt: { arabic: "رَسُولٌ", german: "ein Gesandter" }, categories: ["ism"] },
    { arabic: "تَحْتَ", german: "unter", categories: ["mudaf", "zarfmakan"] },
    { arabic: "الْعَمُّ", german: "der Onkel (Bruder des Vaters)", plural: "الْأَعْمَامُ", categories: ["ism"] },
    { arabic: "الِابْنُ", german: "der Sohn", categories: ["ism"] },
    { arabic: "الشَّارِعُ", german: "die Straße", alt: { arabic: "شَارِعٌ", german: "eine Straße" }, categories: ["ism"] },
    { arabic: "السَّيَّارَةُ", german: "das Auto", plural: "السَّيَّارَاتُ", pluralBook: true, alt: { arabic: "سَيَّارَةٌ", german: "ein Auto" }, categories: ["ism"] },
    { arabic: "الْكَعْبَةُ", german: "die Kaaba", categories: ["name"] },
    { arabic: "هُنَا", german: "hier", categories: ["ismishara", "mabni", "zarfmakan"] },
    { arabic: "الْخَالُ", german: "der Onkel (Bruder der Mutter)", plural: "الْأَخْوَالُ", alt: { arabic: "خَالٌ", german: "ein Onkel (Bruder der Mutter)" }, categories: ["ism"] },
    { arabic: "هُنَاكَ", german: "dort", categories: ["ismishara", "mabni", "zarfmakan"] },
    { arabic: "مُغْلَقٌ", german: "geschlossen, verschlossen", categories: ["adjektiv"] },
    { arabic: "الْبِنْتُ", german: "die Tochter, das Mädchen", categories: ["ism"] },
    { arabic: "الِاسْمُ", german: "der Name", categories: ["ism"] },
    { arabic: "الطَّبِيبُ", german: "der Arzt", categories: ["ism"] },
    { arabic: "الْحَقِيبَةُ", german: "die Tasche, der Rucksack", alt: { arabic: "حَقِيبَةٌ", german: "eine Tasche, ein Rucksack" }, categories: ["ism"] },
  ],

  6: [
    { arabic: "يَدٌ", german: "eine Hand", alt: { arabic: "الْيَدُ", german: "die Hand" }, categories: ["ism"] },
    { arabic: "رِجْلٌ", german: "ein Bein", alt: { arabic: "الرِّجْلُ", german: "das Bein" }, categories: ["ism"] },
    { arabic: "عَيْنٌ", german: "ein Auge", alt: { arabic: "الْعَيْنُ", german: "das Auge" }, categories: ["ism"] },
    { arabic: "أُذُنٌ", german: "ein Ohr", alt: { arabic: "الْأُذُنُ", german: "das Ohr" }, categories: ["ism"] },
    { arabic: "رَأْسٌ", german: "ein Kopf", alt: { arabic: "الرَّأْسُ", german: "der Kopf" }, categories: ["ism"] },
    { arabic: "أَنْفٌ", german: "eine Nase", alt: { arabic: "الْأَنْفُ", german: "die Nase" }, categories: ["ism"] },
    { arabic: "فَمٌ", german: "ein Mund", alt: { arabic: "الْفَمُ", german: "der Mund" }, categories: ["ism"] },
    { arabic: "وَجْهٌ", german: "ein Gesicht", alt: { arabic: "الْوَجْهُ", german: "das Gesicht" }, categories: ["ism"] },
    { arabic: "الْمِكْوَاةُ", german: "das Bügeleisen", alt: { arabic: "مِكْوَاةٌ", german: "ein Bügeleisen" }, categories: ["ism"] },
    { arabic: "الْبَقَرَةُ", german: "die Kuh", alt: { arabic: "بَقَرَةٌ", german: "eine Kuh" }, categories: ["ism"] },
    { arabic: "الدَّرَّاجَةُ", german: "das Fahrrad", alt: { arabic: "دَرَّاجَةٌ", german: "ein Fahrrad" }, categories: ["ism"] },
    { arabic: "الْقِدْرُ", german: "der Kochtopf", alt: { arabic: "قِدْرٌ", german: "ein Kochtopf" }, categories: ["ism"] },
    { arabic: "الْمِلْعَقَةُ", german: "der Löffel", alt: { arabic: "مِلْعَقَةٌ", german: "ein Löffel" }, categories: ["ism"] },
    { arabic: "الْفَلَّاحُ", german: "der Bauer", categories: ["ism"] },
    { arabic: "الْأُمُّ", german: "die Mutter", categories: ["ism"] },
    { arabic: "الْأَبُ", german: "der Vater", categories: ["ism"] },
    { arabic: "الثَّلَّاجَةُ", german: "der Kühlschrank", alt: { arabic: "ثَلَّاجَةٌ", german: "ein Kühlschrank" }, categories: ["ism"] },
    { arabic: "سَرِيعٌ", german: "schnell", categories: ["adjektiv"] },
    { arabic: "الشَّايُ", german: "der Tee", categories: ["ism"] },
    { arabic: "النَّافِذَةُ", german: "das Fenster", alt: { arabic: "نَافِذَةٌ", german: "ein Fenster" }, categories: ["ism"] },
    { arabic: "الْمَغْرِبُ", german: "der Westen", categories: ["ism"] },
    { arabic: "الشَّرْقُ", german: "der Osten", categories: ["ism"] },
    { arabic: "الْقَهْوَةُ", german: "der Kaffee", categories: ["ism"] },
    { arabic: "أَيْضاً", german: "auch", categories: ["adverb"] },
    { arabic: "جِدّاً", german: "sehr", categories: ["adverb"] },
    { arabic: "لِمَنْ", german: "wessen oder wem gehört", categories: ["ismistifham", "mabni"] },
    { arabic: "لِـ", german: "gehören, besitzen, für", categories: ["praeposition", "harf", "mabni"] },
    { arabic: "شَمْسٌ ", german: "eine Sonne", alt: { arabic: "الشَّمْسُ", german: "die Sonne" }, categories: ["ism"] },
    { arabic: "مُسْلِمٌ ", german: "ein Muslim", plural: "مُسْلِمُونَ", pluralBook: true, alt: { arabic: "الْمُسْلِمُ", german: "der Muslim" }, categories: ["ism"] }
    ],

  7:[
    { arabic: "تِلْكَ", german: "das, jenes (weibliche Form von ذَلِكَ)", plural: "أُولَئِكَ", pluralBook: true, pluralType: "pronomen", categories: ["ismishara", "mabni"] },
    { arabic: "النَّاقَةُ", german: "die Kamelstute", alt: { arabic: "نَاقَةٌ", german: "eine Kamelstute" }, categories: ["ism"] },
    { arabic: "الْبَيْضَةُ", german: "das Ei", alt: { arabic: "بَيْضَةٌ", german: "ein Ei" }, categories: ["ism"] },
    { arabic: "الْبَطَّةُ", german: "die Ente", alt: { arabic: "بَطَّةٌ", german: "eine Ente" }, categories: ["ism"] },
    { arabic: "الْمُؤَذِّنُ", german: "der Muezzin", alt: { arabic: "مُؤَذِّنٌ", german: "ein Muezzin" }, categories: ["ism"] },
    { arabic: "الْمُمَرِّضَةُ", german: "die Krankenschwester", alt: { arabic: "مُمَرِّضَةٌ", german: "eine Krankenschwester" }, categories: ["ism"] },
    { arabic: "الدَّجَاجَةُ", german: "die Henne", alt: { arabic: "دَجَاجَةٌ", german: "eine Henne" }, categories: ["ism"] }
    ],

  8: [
    { arabic: "أَمْرِيكَا", german: "Amerika", categories: ["name"] },
    { arabic: "السِّكِّينُ", german: "das Messer", alt: { arabic: "سِكِّينٌ", german: "ein Messer" }, categories: ["ism"] },
    { arabic: "مُغْلَقٌ", german: "geschlossen, verschlossen", categories: ["adjektiv"] },
    { arabic: "أَلْمَانِيَا", german: "Deutschland", categories: ["name"] },
    { arabic: "العِرَاقُ", german: "der Irak", categories: ["name"] },
    { arabic: "إِنْكِلْتِرَا", german: "England", categories: ["name"] },
    { arabic: "سُوِيسْرَا", german: "Schweiz", categories: ["name"] },
    { arabic: "المُسْتَشْفَى", german: "das Krankenhaus", alt: { arabic: "مُسْتَشْفًى", german: "ein Krankenhaus" }, categories: ["ism"] },
    { arabic: "خَلْفَ", german: "hinter", categories: ["mudaf", "zarfmakan"] },
    { arabic: "أَمَامَ", german: "vor", categories: ["mudaf", "zarfmakan"] },
    { arabic: "جَلَسَ", german: "er saß", categories: ["fiil", "mabni"] }
    ],

  9: [
    { arabic: "الفَاكِهَةُ", german: "das Obst", categories: ["ism"] },
    { arabic: "الإِنْكِلِيزِيَّةُ", german: "Englisch", categories: ["ism"] },
    { arabic: "العُصْفُورُ", german: "der Spatz (kleiner Vogel)", alt: { arabic: "عُصْفُورٌ", german: "ein Spatz (kleiner Vogel)" }, categories: ["ism"] },
    { arabic: "صَعْبٌ", german: "schwierig", categories: ["adjektiv"] },
    { arabic: "الطَّائِرُ", german: "der Vogel (allgemein)", alt: { arabic: "طَائِرٌ", german: "ein Vogel (allgemein)" }, categories: ["ism"] },
    { arabic: "المَدِينَةُ", german: "die Stadt", alt: { arabic: "مَدِينَةٌ", german: "eine Stadt" }, categories: ["ism"] },
    { arabic: "العَرَبِيَّةُ", german: "Arabisch", categories: ["ism"] },
    { arabic: "القَاهِرَةُ", german: "Kairo", categories: ["name"] },
    { arabic: "اللُّغَةُ", german: "die Sprache", alt: { arabic: "لُغَةٌ", german: "eine Sprache" }, categories: ["ism"] },
    { arabic: "اليَوْمَ", german: "heute", categories: ["adverb"] },
    { arabic: "سَهْلٌ", german: "leicht (im Sinne der Komplextität)", categories: ["adjektiv"] },
    { arabic: "لِمَاذَا", german: "warum", categories: ["ismistifham", "mabni"] },
    { arabic: "مُجْتَهِدٌ", german: "fleißig", plural: "مُجْتَهِدُونَ", categories: ["adjektiv"] },
    { arabic: "الكُوبُ", german: "die Tasse, der Becher", alt: { arabic: "كُوبٌ", german: "eine Tasse, ein Becher" }, categories: ["ism"] },
    { arabic: "شَهِيرٌ", german: "berühmt", categories: ["adjektiv"] },
    { arabic: "الْمَكْتَبَةُ", german: "die Bücherei, der Buchladen", alt: { arabic: "مَكْتَبَةٌ", german: "eine Bücherei, ein Buchladen" }, categories: ["ism"] },
    { arabic: "الثَّانَوِيَّةُ", german: "die Oberstufe, Oberschule", alt: { arabic: "ثَانَوِيَّةٌ", german: "eine Oberstufe, Oberschule" }, categories: ["ism"] },
    { arabic: "الآنَ", german: "jetzt", categories: ["mabni", "zarfzaman"] },
    { arabic: "الْوَزِيرُ", german: "der Minister", categories: ["ism"] },
    { arabic: "هُنَاكَ", german: "dort (hinten)", categories: ["ismishara", "mabni", "zarfmakan"] },
    { arabic: "حَادٌّ", german: "scharf (bei Klingen u. ä.)", categories: ["adjektiv"] },
    { arabic: "الْمُسْتَوْصَفُ", german: "die Klinik, das kleine Krankenhaus", alt: { arabic: "مُسْتَوْصَفٌ", german: "eine Klinik, ein kleines Krankenhaus" }, categories: ["ism"] },
    { arabic: "السُّوقُ", german: "der Markt", categories: ["ism"] },
    { arabic: "الْمِرْوَحَةُ", german: "der Ventilator", alt: { arabic: "مِرْوَحَةٌ", german: "ein Ventilator" }, categories: ["ism"] },
    { arabic: "إِنْدُونِيسِيَا", german: "Indonesien", categories: ["name"] },
    { arabic: "الْكُوَيْتُ", german: "Kuwait", categories: ["name"] },
    { arabic: "الشَّارِعُ", german: "die Straße", categories: ["ism"] },
    { arabic: "عِنْدَ", german: "mit, bei", categories: ["mudaf", "zarfmakan"] },
    { arabic: "الَّذِي", german: "der, welcher", categories: ["ismmawsul", "mabni"] },
    { arabic: "فَرَنْسَا", german: "Frankreich", categories: ["name"] },
    { arabic: "السَّبُّورَةُ", german: "die Tafel", alt: { arabic: "سَبُّورَةٌ", german: "eine Tafel" }, categories: ["ism"] },
    { arabic: "الْمِحْرَابُ", german: "die Mihrab (Gebetsnische)", alt: { arabic: "مِحْرَابٌ", german: "eine Mihrab (Gebetsnische)" }, categories: ["ism"] },
    { arabic: "الْيَوْمُ", german: "der Tag", plural: "أَيَّامٌ", pluralBook: true, alt: { arabic: "يَوْمٌ", german: "ein Tag" }, categories: ["ism"] },
    { arabic: "كَسْلَانُ", german: "faul", categories: ["adjektiv"] },
    { arabic: "جَوْعَانُ", german: "hungrig", categories: ["adjektiv"] },
    { arabic: "عَطْشَانُ", german: "durstig", categories: ["adjektiv"] },
    { arabic: "غَضْبَانُ", german: "ärgerlich", categories: ["adjektiv"] },
    { arabic: "مَلآنُ", german: "voll", categories: ["adjektiv"] }
    ],

    10: [
      { arabic: "أَخُوكَ", german: "dein Bruder", categories: ["ism", "pronomen"] },
      { arabic: "كِتَابُكَ", german: "dein Buch", categories: ["ism", "pronomen"] },
      { arabic: "كِتَابُهُ", german: "sein Buch", categories: ["ism", "pronomen"] },
      { arabic: "كِتَابُهَا", german: "ihr Buch", categories: ["ism", "pronomen"] },
      { arabic: "كِتَابِي", german: "mein Buch", categories: ["ism", "pronomen"] },
      { arabic: "أَبُوهُ", german: "sein Vater", categories: ["ism", "pronomen"] },
      { arabic: "أَخِي", german: "mein Bruder", categories: ["ism", "pronomen"] },
      { arabic: "أَبِي", german: "mein Vater", categories: ["ism", "pronomen"] },
      { arabic: "لَكَ", german: "gehört dir", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "لَهُ", german: "gehört ihm", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "لَهَا", german: "gehört ihr", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "لِي", german: "gehört mir", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "ذَهَبْتُ", german: "ich ging", plural: "ذَهَبْنَا", pluralType: "pronomen", pluralBook: true, categories: ["fiil", "mabni"] },
      { arabic: "ذَهَبْتَ", german: "du gingst (m.)", plural: "ذَهَبْتُمْ", pluralType: "pronomen", pluralBook: true, categories: ["fiil", "mabni"] },
      { arabic: "مَعَ", german: "mit", categories: ["mudaf"] },
      { arabic: "بِ", german: "an, in", categories: ["praeposition", "harf", "mabni"] },
      { arabic: "بِالْجَامِعَةِ", german: "an der Universität", categories: ["praeposition", "ism"] },
      { arabic: "الزَّمِيلُ", german: "der Kollege, der Mitschüler", categories: ["ism"] },
      { arabic: "الفَتَى", german: "der junge Mann", categories: ["ism"] },
      { arabic: "الزَّوْجُ", german: "der Ehegatte", categories: ["ism"] },
      { arabic: "وَاحِدٌ", german: "eins", categories: ["zahl"] },
      { arabic: "الطِفْلُ", german: "das Kind", alt: { arabic: "طِفْلٌ", german: "ein Kind" }, categories: ["ism"] },
      { arabic: "مَا", german: "was, keine/nicht (als Verneinung)", categories: ["harf", "ismistifham", "mabni"] },
    ],

    11: [
      { arabic: "فِيهِ", german: "darin", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "أُحِبُّ", german: "ich mag, ich liebe", categories: ["fiil"] },
      { arabic: "مَاذَا", german: "was (eindeutiges Fragewort, im Gegensatz zu مَا, das auch 'nicht' bedeuten kann)", categories: ["ismistifham", "mabni"] },
    ],

    12: [
      { arabic: "أَنْتِ", german: "du (weiblich)", categories: ["pronomen", "mabni"] },
      { arabic: "كِ", german: "besitzanzeigende Endung 'dein' bei weiblich Angesprochenen (Kasra, z. B. بَيْتُكِ)", categories: ["pronomen", "mabni"] },
      { arabic: "ذَهَبَتْ", german: "sie ging", categories: ["fiil", "mabni"] },
      { arabic: "الَّتِي", german: "die, welche (Relativpronomen, feminin Singular)", categories: ["ismmawsul", "mabni"] },
      { arabic: "الْعَمُّ", german: "der Onkel (väterlicherseits)", plural: "الْأَعْمَامُ", categories: ["ism"] },
      { arabic: "الشَّجَرَةُ", german: "der Baum", plural: "الْأَشْجَارُ", alt: { arabic: "شَجَرَةٌ", german: "ein Baum" }, categories: ["ism"] },
      { arabic: "الْعَمَّةُ", german: "die Tante (väterlicherseits)", plural: "الْعَمَّاتُ", categories: ["ism"] },
      { arabic: "سُورِيَا", german: "Syrien", categories: ["name"] },
      { arabic: "الْخَالُ", german: "der Onkel (mütterlicherseits)", plural: "الْأَخْوَالُ", categories: ["ism"] },
      { arabic: "الْمَدْرَسَةُ الِابْتِدَائِيَّةُ", german: "die Grundschule, die Unterstufe", categories: ["ism"] },
      { arabic: "الْمَدْرَسَةُ الْمُتَوَسِّطَةُ", german: "die Mittelschule, die Mittelstufe", categories: ["ism"] },
      { arabic: "الْمَلْعَبُ", german: "der Spielplatz", alt: { arabic: "مَلْعَبٌ", german: "ein Spielplatz" }, categories: ["ism"] },
      { arabic: "الْخَالَةُ", german: "die Tante (mütterlicherseits)", plural: "الْخَالَاتُ", alt: { arabic: "خَالَةٌ", german: "eine Tante (mütterlicherseits)" }, categories: ["ism"] },
      { arabic: "الْمُفَتِّشُ", german: "der Inspektor", plural: "الْمُفَتِّشُونَ", alt: { arabic: "مُفَتِّشٌ", german: "ein Inspektor" }, categories: ["ism"] },
      { arabic: "مُسْتَشْفَى الْوِلَادَةِ", german: "das Entbindungsheim", categories: ["ism"] },
      { arabic: "الْفَتَاةُ", german: "die junge Frau", plural: "الْفَتَيَاتُ", categories: ["ism"] },
      { arabic: "يَا سَيِّدِي", german: "mein Herr!", categories: ["redewendung"] },
      { arabic: "الدَّفْتَرُ", german: "das Heft", plural: "الدَّفَاتِرُ", alt: { arabic: "دَفْتَرٌ", german: "ein Heft" }, categories: ["ism"] },
      { arabic: "يَا سَيِّدَتِي", german: "meine Dame!", categories: ["redewendung"] },
      { arabic: "مَالِيزِيَا", german: "Malaysia", categories: ["name"] },
      { arabic: "كَيْفَ حَالُكَ؟", german: "Wie geht es dir? / Wie geht es Ihnen?", categories: ["redewendung"] },
      { arabic: "أَنَا بِخَيْرٍ", german: "Mir geht es gut.", categories: ["redewendung"] },
      /* Singularformen zu den Pluralen aus dem Buch (Lektion 12) — für den Plural-Trainer */
      { arabic: "أُمٌّ", german: "eine Mutter", plural: "أُمَّهَاتٌ", categories: ["ism"] },
      { arabic: "أَبٌ", german: "ein Vater", plural: "آبَاءٌ", categories: ["ism"] },
      { arabic: "وَزِيرٌ", german: "ein Minister", plural: "وُزَرَاءُ", categories: ["ism"] },
      { arabic: "عَالِمٌ", german: "ein Gelehrter", plural: "عُلَمَاءُ", alt: { arabic: "الْعَالِمُ", german: "der Gelehrte" }, categories: ["ism"] },
      { arabic: "قَوِيٌّ", german: "stark", plural: "أَقْوِيَاءُ", categories: ["adjektiv"] },
      { arabic: "ضَعِيفٌ", german: "schwach", plural: "ضِعَافٌ", categories: ["adjektiv"] },
      { arabic: "أُمَّهَاتٌ", german: "Mütter (Plural von أُمٌّ)", categories: ["ism"] },
      { arabic: "آبَاءٌ", german: "Väter (Plural von أَبٌ)", categories: ["ism"] },
      { arabic: "وُزَرَاءُ", german: "Minister (Plural von وَزِيرٌ)", categories: ["ism"] },
      { arabic: "عُلَمَاءُ", german: "Gelehrte (Plural von عَالِمٌ)", categories: ["ism"] },
      { arabic: "أَقْوِيَاءُ", german: "Starke (Plural von قَوِيٌّ)", categories: ["adjektiv"] },
      { arabic: "ضِعَافٌ", german: "Schwache (Plural von ضَعِيفٌ)", categories: ["adjektiv"] },
      { arabic: "بَعْدَ", german: "nach (zeitlich; immer Mudâf, das folgende Substantiv steht im Genitiv: بَعْدَ الدَّرْسِ)", categories: ["mudaf", "zarfzaman"] },
      { arabic: "الْمَمْلَكَةُ الْعَرَبِيَّةُ السُّعُودِيَّةُ", german: "das Königreich Saudi-Arabien", categories: ["name"] },
    ],
    /* Lektion 13 = Teil A + Teil B + Teil C */
    "13": [
      /* ---- Teil A ---- */
      { arabic: "هُمْ", german: "sie (m. Pl.; Plural von هُوَ „er“; nur Menschen) — gleiche Form wie das besitzanzeigende ـهُمْ „ihr“", categories: ["pronomen", "mabni"] },
      { arabic: "ـهُ", german: "besitzanzeigende Endung 'sein' (m. s. besitz., z. B. بَيْتُهُ)", plural: "ـهُمْ", pluralType: "pronomen", categories: ["pronomen", "mabni"] },
      { arabic: "ـهُمْ", german: "besitzanzeigende Endung 'ihr' (m. Pl. besitz., Plural von ـهُ, z. B. بَيْتُهُمْ); hat die gleiche Form wie 'sie' (m. Pl.)", categories: ["pronomen", "mabni"] },
      { arabic: "هَؤُلَاءِ", german: "diese (Plural von هَذَا und هَذِهِ; hâ'ulâ'i) — wird meistens im Zusammenhang mit Personen verwendet, selten auch für nicht menschliche Lebewesen (siehe Lektion 16)", categories: ["ismishara", "mabni"] },
      { arabic: "هَذَا", german: "dies, das (maskulin)", plural: "هَؤُلَاءِ", pluralType: "pronomen", categories: ["ismishara", "mabni"] },
      { arabic: "هَذِهِ", german: "dies, das (feminin)", plural: "هَؤُلَاءِ", pluralType: "pronomen", categories: ["ismishara", "mabni"] },
      { arabic: "هُوَ", german: "er", plural: "هُمْ", pluralType: "pronomen", categories: ["pronomen", "mabni"] },
      { arabic: "ذَهَبُوا", german: "sie gingen (Plural von ذَهَبَ „er ging“; dhahabû — das Alif am Ende wird nicht ausgesprochen)", categories: ["fiil", "mabni"] },
      { arabic: "بَعْضٌ", german: "einige (z. B. بَعْضُهُمْ مُدَرِّسُونَ وَبَعْضُهُمْ مُهَنْدِسُونَ — Einige von ihnen sind Lehrer und einige von ihnen sind Ingenieure)", categories: ["ism"] },
      { arabic: "مُسْلِمُونَ", german: "Muslime (gesunder Plural von مُسْلِمٌ)", categories: ["ism"] },
      { arabic: "مُسْلِمَاتٌ", german: "Musliminnen (gesunder Plural von مُسْلِمَةٌ)", categories: ["ism"] },
      { arabic: "مُدَرِّسُونَ", german: "Lehrer (gesunder Plural von مُدَرِّسٌ)", categories: ["ism"] },
      { arabic: "مُدَرِّسَاتٌ", german: "Lehrerinnen (gesunder Plural von مُدَرِّسَةٌ)", categories: ["ism"] },
      { arabic: "مُهَنْدِسُونَ", german: "Ingenieure (gesunder Plural von مُهَنْدِسٌ)", categories: ["ism"] },
      { arabic: "مُهَنْدِسَاتٌ", german: "Ingenieurinnen (gesunder Plural von مُهَنْدِسَةٌ)", categories: ["ism"] },
      { arabic: "نُجُومٌ", german: "Sterne (Plural von نَجْمٌ)", categories: ["ism"] },
      { arabic: "كُتُبٌ", german: "Bücher (Plural von كِتَابٌ)", categories: ["ism"] },
      { arabic: "جِبَالٌ", german: "Berge (Plural von جَبَلٌ)", categories: ["ism"] },
      { arabic: "تُجَّارٌ", german: "Händler (Plural von تَاجِرٌ)", categories: ["ism"] },
      { arabic: "أَقْلَامٌ", german: "Stifte (Plural von قَلَمٌ)", categories: ["ism"] },
      { arabic: "إِخْوَةٌ", german: "Brüder (Plural von أَخٌ) — vor allem für leibliche Brüder (Blutsverwandte)", categories: ["ism"] },
      { arabic: "إِخْوَانٌ", german: "Brüder (Plural von أَخٌ) — im allgemeinen Gebrauch, z. B. als Anrede an Fremde: يَا إِخْوَانُ (Brüder!); für leibliche Brüder (Blutsverwandte) إِخْوَةٌ", categories: ["ism"] },
      { arabic: "فِتْيَةٌ", german: "Jungen, junge Männer (Plural von فَتًى)", categories: ["ism"] },
      { arabic: "أَسْمَاءٌ", german: "Namen (Plural von اسْمٌ)", categories: ["ism"] },
      { arabic: "طِوَالٌ", german: "groß, lang (Plural von طَوِيلٌ)", categories: ["adjektiv"] },
      { arabic: "رِجَالٌ", german: "Männer (Plural von رَجُلٌ)", categories: ["ism"] },
      { arabic: "طُلَّابٌ", german: "Studenten (Plural von طَالِبٌ)", categories: ["ism"] },
      { arabic: "النَّاسُ", german: "die Leute, die Menschen", categories: ["ism"] },
      { arabic: "جُدُدٌ", german: "neu (Plural von جَدِيدٌ)", categories: ["adjektiv"] },
      { arabic: "قِصَارٌ", german: "kurz, klein (Plural von قَصِيرٌ)", categories: ["adjektiv"] },
      { arabic: "ضَيْفٌ", german: "Gast", plural: "ضُيُوفٌ", alt: { arabic: "الضَّيْفُ", german: "der Gast" }, categories: ["ism"] },
      { arabic: "ضُيُوفٌ", german: "Gäste (Plural von ضَيْفٌ)", categories: ["ism"] },
      { arabic: "حَاجٌّ", german: "Pilger", plural: "حُجَّاجٌ", alt: { arabic: "الْحَاجُّ", german: "der Pilger" }, categories: ["ism"] },
      { arabic: "حُجَّاجٌ", german: "Pilger (Plural von حَاجٌّ)", categories: ["ism"] },
      { arabic: "قَرْيَةٌ", german: "Dorf", plural: "قُرًى", alt: { arabic: "الْقَرْيَةُ", german: "das Dorf" }, categories: ["ism"] },
      { arabic: "صَدِيقٌ", german: "Freund", plural: "أَصْدِقَاءُ", alt: { arabic: "الصَّدِيقُ", german: "der Freund" }, categories: ["ism"] },
      { arabic: "أَصْدِقَاءُ", german: "Freunde (Plural von صَدِيقٌ)", categories: ["ism"] },
      { arabic: "حَقْلٌ", german: "Feld", plural: "حُقُولٌ", alt: { arabic: "الْحَقْلُ", german: "das Feld" }, categories: ["ism"] },
      { arabic: "حُقُولٌ", german: "Felder (Plural von حَقْلٌ)", categories: ["ism"] },
      { arabic: "الْمَطْعَمُ", german: "das Restaurant", plural: "الْمَطَاعِمُ", alt: { arabic: "مَطْعَمٌ", german: "ein Restaurant" }, categories: ["ism"] },
      { arabic: "زَمِيلٌ", german: "Kollege", plural: "زُمَلَاءُ", categories: ["ism"] },
      { arabic: "زُمَلَاءُ", german: "Kollegen (Plural von زَمِيلٌ)", categories: ["ism"] },
      { arabic: "ابْنٌ", german: "Sohn", plural: "أَبْنَاءٌ", categories: ["ism"] },
      { arabic: "أَبْنَاءٌ", german: "Söhne (Plural von ابْنٌ)", categories: ["ism"] },
      { arabic: "مُجْتَهِدٌ", german: "fleißig", plural: "مُجْتَهِدُونَ", categories: ["adjektiv"] },
      { arabic: "مُجْتَهِدُونَ", german: "fleißig (gesunder Plural von مُجْتَهِدٌ)", categories: ["adjektiv"] },
      { arabic: "شَيْخٌ", german: "alter Mann, Gelehrter", plural: "شُيُوخٌ", alt: { arabic: "الشَّيْخُ", german: "der alte Mann, der Gelehrte" }, categories: ["ism"] },
      { arabic: "شُيُوخٌ", german: "alte Männer, Gelehrte (Plural von شَيْخٌ)", categories: ["ism"] },

      /* ---- Teil A: Singularformen zu den oben genannten Pluralen ----
         (für den Plural-Trainer — die "(Plural von ...)"-Einträge oben
         zeigen nur die Pluralform, hier steht die fehlende Grundform mit
         "plural"-Feld, damit sie im Plural-Trainer abgefragt wird) */
      { arabic: "مُسْلِمَةٌ", german: "eine Muslimin", plural: "مُسْلِمَاتٌ", alt: { arabic: "الْمُسْلِمَةُ", german: "die Muslimin" }, categories: ["ism"] },
      { arabic: "مُدَرِّسَةٌ", german: "eine Lehrerin", plural: "مُدَرِّسَاتٌ", alt: { arabic: "الْمُدَرِّسَةُ", german: "die Lehrerin" }, categories: ["ism"] },
      { arabic: "مُهَنْدِسٌ", german: "ein Ingenieur", plural: "مُهَنْدِسُونَ", categories: ["ism"] },
      { arabic: "مُهَنْدِسَةٌ", german: "eine Ingenieurin", plural: "مُهَنْدِسَاتٌ", alt: { arabic: "الْمُهَنْدِسَةُ", german: "die Ingenieurin" }, categories: ["ism"] },
      { arabic: "جَبَلٌ", german: "ein Berg", plural: "جِبَالٌ", alt: { arabic: "الْجَبَلُ", german: "der Berg" }, categories: ["ism"] },
      { arabic: "أَخٌ", german: "ein Bruder", plural: "إِخْوَةٌ", alt: { arabic: "الْأَخُ", german: "der Bruder" }, categories: ["ism"] },
      { arabic: "فَتًى", german: "ein junger Mann", plural: "فِتْيَةٌ", categories: ["ism"] },
      { arabic: "اسْمٌ", german: "ein Name", plural: "أَسْمَاءٌ", categories: ["ism"] },
      { arabic: "عَمٌّ", german: "ein Onkel (väterlicherseits)", plural: "أَعْمَامٌ", categories: ["ism"] },
      { arabic: "فَلَّاحٌ", german: "ein Bauer", plural: "فَلَّاحُونَ", categories: ["ism"] },


      /* ---- Teil B ---- */
      { arabic: "هِيَ", german: "sie (fem. Singular)", plural: "هُنَّ", pluralType: "pronomen", categories: ["pronomen", "mabni"] },
      { arabic: "هُنَّ", german: "sie (f. Pl.; Plural von هِيَ „sie“, fem. Singular) — gleiche Form wie das besitzanzeigende ـهُنَّ „ihr“", categories: ["pronomen", "mabni"] },
      { arabic: "ـهَا", german: "besitzanzeigende Endung 'ihr' (fem. Sing. besitz., z. B. بَيْتُهَا)", plural: "ـهُنَّ", pluralType: "pronomen", categories: ["pronomen", "mabni"] },
      { arabic: "ـهُنَّ", german: "besitzanzeigende Endung 'ihr' (f. Pl. besitz., Plural von ـهَا, z. B. بَيْتُهُنَّ); hat die gleiche Form wie 'sie' (f. Pl.)", categories: ["pronomen", "mabni"] },
      { arabic: "ذَهَبَتْ", german: "sie ging (fem. Singular)", plural: "ذَهَبْنَ", pluralType: "pronomen", categories: ["fiil", "mabni"] },
      { arabic: "ذَهَبْنَ", german: "sie gingen (fem.; gesunder Plural von ذَهَبَتْ „sie ging“)", categories: ["fiil", "mabni"] },
      { arabic: "بِنْتٌ", german: "ein Mädchen, eine Tochter (gesunder Plural auf ـَاتٌ – das Wort verändert sich dabei)", plural: "بَنَاتٌ", categories: ["ism"] },
      { arabic: "أُخْتٌ", german: "eine Schwester (gesunder Plural auf ـَاتٌ – das Wort verändert sich dabei)", plural: "أَخَوَاتٌ", alt: { arabic: "الْأُخْتُ", german: "die Schwester" }, categories: ["ism"] },
      { arabic: "فَتَاةٌ", german: "eine junge Frau (gesunder Plural auf ـَاتٌ – das Wort verändert sich dabei)", plural: "فَتَيَاتٌ", categories: ["ism"] },
      { arabic: "أُسْتَاذَةٌ", german: "eine Professorin", plural: "أُسْتَاذَاتٌ", alt: { arabic: "الْأُسْتَاذَةُ", german: "die Professorin" }, categories: ["ism"] },
      { arabic: "النِّسَاءُ", german: "die Frauen (Plural von اِمْرَأَةٌ/الْمَرْأَةُ „Frau“ — von anderer Wurzel, gebrochener Plural)", pluralType: "gebrochen", categories: ["ism"] },
      { arabic: "زَوْجَةٌ", german: "eine Ehefrau", plural: "زَوْجَاتٌ", alt: { arabic: "الزَّوْجَةُ", german: "die Ehefrau" }, categories: ["ism"] },
      { arabic: "عَمَّةٌ", german: "eine Tante (väterlicherseits)", plural: "عَمَّاتٌ", categories: ["ism"] },
      { arabic: "زَوْجٌ", german: "ein Ehepartner (Ehemann / Ehefrau)", plural: "أَزْوَاجٌ", categories: ["ism"] },
      { arabic: "الْمَرْأَةُ", german: "die Frau", plural: "النِّسَاءُ", pluralType: "gebrochen", alt: { arabic: "امْرَأَةٌ", german: "eine Frau" }, categories: ["ism"] },

      /* ---- Teil C ---- */
      { arabic: "ذَلِكَ", german: "das, jenes (maskulin)", plural: "أُولَئِكَ", pluralBook: true, pluralType: "pronomen", categories: ["ismishara", "mabni"] },
      { arabic: "أُولَئِكَ", german: "jene (Plural von ذَلِكَ und تِلْكَ; ulâ'ika) — das و wird nicht ausgesprochen", categories: ["ismishara", "mabni"] },
    ],

    /* Lektion 14 */
    "14": [
      /* ---- Pronomen & Endungen ---- */
      { arabic: "أَنْتَ", german: "du (maskulin)", plural: "أَنْتُمْ", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "أَنْتُمْ", german: "ihr (m. Pl.; Plural von أَنْتَ „du“, maskulin)", categories: ["pronomen", "mabni"] },
      { arabic: "ـكَ", german: "besitzanzeigende Endung 'dein' (m. s. besitz., z. B. بَيْتُكَ)", plural: "ـكُمْ", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "ـكُمْ", german: "besitzanzeigende Endung 'euer/eure' (Plural von ـكَ, z. B. بَيْتُكُمْ)", categories: ["pronomen", "mabni"] },
      { arabic: "أَنَا", german: "ich", plural: "نَحْنُ", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "نَحْنُ", german: "wir (Plural von أَنَا „ich“; für maskulin und feminin)", categories: ["pronomen", "mabni"] },
      { arabic: "ـي", german: "besitzanzeigende Endung 'mein' (z. B. بَيْتِي)", plural: "ـنَا", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "ـنَا", german: "besitzanzeigende Endung 'unser/unsere' (z. B. بَيْتُنَا — bait-u-nâ „unser Haus“)", categories: ["pronomen", "mabni"] },
      { arabic: "ذَهَبْتُمْ", german: "ihr gingt (m. Pl.; Plural von ذَهَبْتَ „du gingst“, m. s.)", categories: ["fiil", "mabni"] },
      { arabic: "ذَهَبْنَا", german: "wir gingen (dhahabnâ — das „a“ am Ende ist lang; bei ذَهَبْنَ „sie gingen“, f. Pl., ist es kurz)", categories: ["fiil", "mabni"] },
      { arabic: "أَيُّ", german: "welcher, welche, welches (wird als Mudâf verwendet; nach einer Präposition im Genitiv: مِنْ أَيِّ بَلَدٍ؟)", categories: ["ismistifham", "mudaf"] },
      { arabic: "أَهْلًا وَسَهْلًا وَمَرْحَبًا", german: "Herzlich willkommen!", categories: ["redewendung"] },
      { arabic: "شَفَاهُ اللَّهُ", german: "Möge Allah ihm Gesundheit geben!", categories: ["redewendung"] },

      /* ---- Wörter ---- */
      { arabic: "الدُّسْتُورُ", german: "die Verfassung", alt: { arabic: "دُسْتُورٌ", german: "eine Verfassung" }, categories: ["ism"] },
      { arabic: "طِفْلَةٌ", german: "ein (weibliches) Kind", alt: { arabic: "الطِّفْلَةُ", german: "das (weibliche) Kind" }, categories: ["ism"] },
      { arabic: "الْقِبْلَةُ", german: "die Gebetsrichtung", categories: ["ism"] },
      { arabic: "الْمَطَارُ", german: "der Flughafen", alt: { arabic: "مَطَارٌ", german: "ein Flughafen" }, categories: ["ism"] },
      { arabic: "الْمَحْكَمَةُ", german: "das (Straf-)Gericht", alt: { arabic: "مَحْكَمَةٌ", german: "ein (Straf-)Gericht" }, categories: ["ism"] },
      { arabic: "الْكُلِّيَّةُ", german: "die Fakultät, das Kolleg", alt: { arabic: "كُلِّيَّةٌ", german: "eine Fakultät, ein Kolleg" }, categories: ["ism"] },
      { arabic: "حَفِيدٌ", german: "ein Enkel", plural: "حَفَدَةٌ", pluralType: "gebrochen", alt: { arabic: "الْحَفِيدُ", german: "der Enkel" }, categories: ["ism"] },
      { arabic: "كُلِّيَّةُ الطِّبِّ", german: "die medizinische Fakultät", categories: ["ism", "mudaf"] },
      { arabic: "الْحَدِيقَةُ", german: "der Garten", alt: { arabic: "حَدِيقَةٌ", german: "ein Garten" }, categories: ["ism"] },
      { arabic: "كُلِّيَّةُ الْهَنْدَسَةِ", german: "die Fakultät für Ingenieurwesen", categories: ["ism", "mudaf"] },
      { arabic: "الرَّبُّ", german: "der Herr", alt: { arabic: "رَبٌّ", german: "ein Herr" }, categories: ["ism"] },
      { arabic: "كُلِّيَّةُ التِّجَارَةِ", german: "die Wirtschaftsfakultät", categories: ["ism", "mudaf"] },
      { arabic: "يَوْمُ السَّبْتِ", german: "der Samstag", categories: ["ism", "mudaf"] },
      { arabic: "كُلِّيَّةُ الشَّرِيعَةِ", german: "die Fakultät für islamisches Recht", categories: ["ism", "mudaf"] },
      { arabic: "الشَّهْرُ", german: "der Monat", alt: { arabic: "شَهْرٌ", german: "ein Monat" }, categories: ["ism"] },
      { arabic: "نَصْرَانِيٌّ", german: "christlich (ein Christ)", plural: "نَصَارَى", pluralType: "gebrochen", pluralBook: true, categories: ["adjektiv"] },
      { arabic: "رَجَبٌ", german: "Rajab (islamischer Monat)", categories: ["name"] },
      { arabic: "النَّبِيُّ", german: "der Prophet", alt: { arabic: "نَبِيٌّ", german: "ein Prophet" }, categories: ["ism"] },
      { arabic: "الْيُونَانُ", german: "Griechenland", categories: ["name"] },
      { arabic: "الدِّينُ", german: "die Religion", alt: { arabic: "دِينٌ", german: "eine Religion" }, categories: ["ism"] },
      { arabic: "إِخْوَةٌ", german: "Brüder (Plural von أَخٌ) — vor allem für leibliche Brüder (Blutsverwandte)", categories: ["ism"] },
      { arabic: "إِخْوَانٌ", german: "Brüder (Plural von أَخٌ) — im allgemeinen Gebrauch, z. B. als Anrede an Fremde: يَا إِخْوَانُ (Brüder!); für leibliche Brüder (Blutsverwandte) إِخْوَةٌ", categories: ["ism"] },
    ],

    /* Lektion 15 */
    "15": [
      /* ---- Pronomen & Endungen ---- */
      { arabic: "أَنْتِ", german: "du (weiblich)", plural: "أَنْتُنَّ", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "أَنْتُنَّ", german: "ihr (f. Pl.; Plural von أَنْتِ „du“, feminin), z. B. مَنْ أَنْتُنَّ يَا أَخَوَاتِي؟ (Wer seid ihr, meine Schwestern?)", categories: ["pronomen", "mabni"] },
      { arabic: "ـكِ", german: "besitzanzeigende Endung 'dein' (f. s., z. B. بَيْتُكِ)", plural: "ـكُنَّ", pluralType: "pronomen", pluralBook: true, categories: ["pronomen", "mabni"] },
      { arabic: "ـكُنَّ", german: "besitzanzeigende Endung 'euer/eure' (f. Pl.; Plural von ـكِ, z. B. بَيْتُكُنَّ)", categories: ["pronomen", "mabni"] },
      { arabic: "ذَهَبْتِ", german: "du gingst (f.)", plural: "ذَهَبْتُنَّ", pluralType: "pronomen", pluralBook: true, categories: ["fiil", "mabni"] },
      { arabic: "ذَهَبْتُنَّ", german: "ihr gingt, ihr seid gegangen (f. Pl.; Plural von ذَهَبْتِ „du gingst“, f. s.)", categories: ["fiil", "mabni"] },

      /* ---- Wörter ---- */
      { arabic: "قَبْلَ", german: "vor (zeitlich; immer Mudâf, das folgende Substantiv steht im Genitiv: قَبْلَ الصَّلَاةِ)", categories: ["mudaf", "zarfzaman"] },
      { arabic: "بَعْدَ", german: "nach (zeitlich; immer Mudâf, das folgende Substantiv steht im Genitiv: بَعْدَ الدَّرْسِ)", categories: ["mudaf", "zarfzaman"] },
      { arabic: "الْأُسْبُوعُ", german: "die Woche", alt: { arabic: "أُسْبُوعٌ", german: "eine Woche" }, categories: ["ism"] },
      { arabic: "رَجَعَ", german: "er kehrte zurück", categories: ["fiil", "mabni"] },
      { arabic: "القَاهِرَةُ", german: "Kairo", categories: ["name"] },
      { arabic: "الآنَ", german: "jetzt", categories: ["mabni", "zarfzaman"] },
      { arabic: "مَتَى", german: "wann", categories: ["ismistifham", "mabni"] },
      { arabic: "كَيْفَ", german: "wie", categories: ["ismistifham", "mabni"] },
      { arabic: "الشَّهْرُ", german: "der Monat", alt: { arabic: "شَهْرٌ", german: "ein Monat" }, categories: ["ism"] },
      { arabic: "الْأَذَانُ", german: "der Gebetsruf (Adhân)", alt: { arabic: "أَذَانٌ", german: "ein Gebetsruf" }, categories: ["ism"] },
      { arabic: "الصَّلَاةُ", german: "das Gebet", alt: { arabic: "صَلَاةٌ", german: "ein Gebet" }, categories: ["ism"] },
      { arabic: "الِاخْتِبَارُ", german: "das Examen, die Prüfung", alt: { arabic: "اخْتِبَارٌ", german: "ein Examen, eine Prüfung" }, categories: ["ism"] },
      { arabic: "الدَّرْسُ", german: "die Lektion, die Unterrichtsstunde", plural: "الدُّرُوسُ", alt: { arabic: "دَرْسٌ", german: "eine Lektion, eine Unterrichtsstunde" }, categories: ["ism"] },
    ],

    "16": [
      /* ---- Grammatik: vernunftbegabt / nicht vernunftbegabt ---- */
      { arabic: "عَاقِلٌ", german: "vernunftbegabt, rational (Menschen, auch Engel u. Ä.) — ihr Plural wird als Plural behandelt: هَؤُلَاءِ طُلَّابٌ جُدُدٌ. هُمْ صِغَارٌ.", categories: ["adjektiv"] },
      { arabic: "غَيْرُ عَاقِلٍ", german: "nicht vernunftbegabt, irrational (Sachen, Tiere, Begriffe) — ihr Plural wird wie weiblicher Singular behandelt: هَذِهِ كُتُبٌ جَدِيدَةٌ. هِيَ صَغِيرَةٌ.", categories: ["adjektiv"] },
      { arabic: "خَرَجَ", german: "Er ist hinaus gegangen", plural: "خَرَجُوا", pluralBook: true, pluralType: "pronomen", categories: ["fiil", "mabni"] },
      { arabic: "خَرَجُوا", german: "sie gingen hinaus (m. Pl., vernunftbegabt: الطُّلَّابُ خَرَجُوا — die Studenten gingen hinaus)", categories: ["fiil", "mabni"] },
      { arabic: "خَرَجَتْ", german: "sie ging hinaus (f. s.; auch für den Plural von Nicht-Vernunftbegabtem: الْكِلَابُ خَرَجَتْ — die Hunde gingen hinaus)", categories: ["fiil", "mabni"] },

      /* ---- Grammatik: gebrochener Plural nach dem Muster مَفَاعِلُ (ohne Tanwîn) ---- */
      { arabic: "مَسْجِدٌ", german: "eine Moschee", plural: "مَسَاجِدُ", pluralBook: true, alt: { arabic: "الْمَسْجِدُ", german: "die Moschee" }, categories: ["ism"] },
      { arabic: "الدَّفْتَرُ", german: "das Heft", plural: "الدَّفَاتِرُ", alt: { arabic: "دَفْتَرٌ", german: "ein Heft" }, categories: ["ism"] },

      /* ---- Wörter ---- */
      { arabic: "نَهْرٌ", german: "ein Fluss", plural: "أَنْهَارٌ", alt: { arabic: "النَّهْرُ", german: "der Fluss" }, categories: ["ism"] },
      { arabic: "بَحْرٌ", german: "ein Meer", plural: "بِحَارٌ", alt: { arabic: "الْبَحْرُ", german: "das Meer" }, categories: ["ism"] },
      { arabic: "فُنْدُقٌ", german: "ein Hotel", plural: "فَنَادِقُ", alt: { arabic: "الْفُنْدُقُ", german: "das Hotel" }, categories: ["ism"] },
      { arabic: "طَائِرَةٌ", german: "ein Flugzeug", plural: "طَائِرَاتٌ", alt: { arabic: "الطَّائِرَةُ", german: "das Flugzeug" }, categories: ["ism"] },
      /* ---- Plurale aus Übung 2 (حَوِّلِ الْمُبْتَدَأَ إِلَى جَمْعٍ): هَذَا بَيْتٌ → هَذِهِ بُيُوتٌ ----
         gleiche Einträge wie in den früheren Lektionen, damit sie auch hier in der Wortliste stehen */
      { arabic: "بَيْتٌ", german: "ein Haus", plural: "بُيُوتٌ", pluralBook: true, alt: { arabic: "الْبَيْتُ", german: "das Haus" }, categories: ["ism"] },
      { arabic: "نَجْمٌ", german: "ein Stern", plural: "نُجُومٌ", pluralBook: true, alt: { arabic: "النَّجْمُ", german: "der Stern" }, categories: ["ism"] },
      { arabic: "الدَّرْسُ", german: "die Lektion, die Unterrichtsstunde", plural: "الدُّرُوسُ", alt: { arabic: "دَرْسٌ", german: "eine Lektion, eine Unterrichtsstunde" }, categories: ["ism"] },
      { arabic: "قَلَمٌ", german: "ein Stift", plural: "أَقْلَامٌ", pluralBook: true, alt: { arabic: "الْقَلَمُ", german: "der Stift" }, categories: ["ism"] },
      { arabic: "بَابٌ", german: "eine Tür", plural: "أَبْوَابٌ", pluralBook: true, alt: { arabic: "الْبَابُ", german: "die Tür" }, categories: ["ism"] },
      { arabic: "جَبَلٌ", german: "ein Berg", plural: "جِبَالٌ", alt: { arabic: "الْجَبَلُ", german: "der Berg" }, categories: ["ism"] },
      { arabic: "كَلْبٌ", german: "ein Hund", plural: "كِلَابٌ", pluralBook: true, alt: { arabic: "الْكَلْبُ", german: "der Hund" }, categories: ["ism"] },
      { arabic: "كِتَابٌ", german: "ein Buch", plural: "كُتُبٌ", pluralBook: true, alt: { arabic: "الْكِتَابُ", german: "das Buch" }, categories: ["ism"] },
      { arabic: "حِمَارٌ", german: "ein Esel", plural: "حُمُرٌ", pluralBook: true, alt: { arabic: "الْحِمَارُ", german: "der Esel" }, categories: ["ism"] },
      { arabic: "سَرِيرٌ", german: "ein Bett", plural: "سُرُرٌ", pluralBook: true, alt: { arabic: "السَّرِيرُ", german: "das Bett" }, categories: ["ism"] },
      { arabic: "مَكْتَبٌ", german: "ein Schreibtisch, ein Büro (nach Lektion 7)", plural: "مَكَاتِبُ", pluralBook: true, alt: { arabic: "الْمَكْتَبُ", german: "der Schreibtisch, das Büro" }, categories: ["ism"] },
      { arabic: "سَاعَةٌ ", german: "eine Uhr", plural: "سَاعَاتٌ", pluralBook: true, alt: { arabic: "السَّاعَةُ", german: "die Uhr" }, categories: ["ism"] },
      { arabic: "السَّيَّارَةُ", german: "das Auto", plural: "السَّيَّارَاتُ", pluralBook: true, alt: { arabic: "سَيَّارَةٌ", german: "ein Auto" }, categories: ["ism"] },
    ],

    "17": [
      /* Lektion 17 ist eine Fortsetzung von Lektion 16 (keine neuen Strukturen).
         ---- Grammatik: حِمَارٌ hat zwei Plurale ---- */
      { arabic: "حِمَارٌ", german: "ein Esel (Plural: حُمُرٌ und auch حَمِيرٌ)", plural: "حُمُرٌ", pluralBook: true, alt: { arabic: "الْحِمَارُ", german: "der Esel" }, categories: ["ism"] },
      { arabic: "حَمِيرٌ", german: "Esel (Plural von حِمَارٌ; andere Form neben حُمُرٌ)", categories: ["ism"] },

      /* ---- Wörter ---- */
      { arabic: "الشَّرِكَةُ", german: "die Firma", plural: "الشَّرِكَاتُ", pluralBook: true, alt: { arabic: "شَرِكَةٌ", german: "eine Firma" }, categories: ["ism"] },
      { arabic: "مُدِيرُ الشَّرِكَةِ", german: "der Direktor der Firma", categories: ["ism"] },
      { arabic: "رَخِيصٌ", german: "billig", categories: ["adjektiv"] },
      { arabic: "يَابَانِيَّةٌ", german: "japanisch (f.; z. B. السَّاعَةُ الْيَابَانِيَّةُ – die japanische Uhr)", categories: ["adjektiv"] },
      { arabic: "الْقَمِيصُ", german: "das Hemd", plural: "الْقُمْصَانُ", pluralBook: true, alt: { arabic: "قَمِيصٌ", german: "ein Hemd" }, categories: ["ism"] },
      { arabic: "اللُّغَةُ", german: "die Sprache", plural: "اللُّغَاتُ", pluralBook: true, alt: { arabic: "لُغَةٌ", german: "eine Sprache" }, categories: ["ism"] },
      { arabic: "كَثِيرَةٌ", german: "viele (f.; z. B. لُغَاتٌ كَثِيرَةٌ – viele Sprachen)", categories: ["adjektiv"] },

      /* ---- Plurale aus Übung 4 (هَاتِ جَمْعَ الْكَلِمَاتِ الْآتِيَةِ) ----
         gleiche Einträge wie in den früheren Lektionen, damit sie auch hier in der Wortliste stehen */
      { arabic: "بَابٌ", german: "eine Tür", plural: "أَبْوَابٌ", pluralBook: true, alt: { arabic: "الْبَابُ", german: "die Tür" }, categories: ["ism"] },
      { arabic: "بَيْتٌ", german: "ein Haus", plural: "بُيُوتٌ", pluralBook: true, alt: { arabic: "الْبَيْتُ", german: "das Haus" }, categories: ["ism"] },
      { arabic: "نَجْمٌ", german: "ein Stern", plural: "نُجُومٌ", pluralBook: true, alt: { arabic: "النَّجْمُ", german: "der Stern" }, categories: ["ism"] },
      { arabic: "قَلَمٌ", german: "ein Stift", plural: "أَقْلَامٌ", pluralBook: true, alt: { arabic: "الْقَلَمُ", german: "der Stift" }, categories: ["ism"] },
      { arabic: "سَرِيرٌ", german: "ein Bett", plural: "سُرُرٌ", pluralBook: true, alt: { arabic: "السَّرِيرُ", german: "das Bett" }, categories: ["ism"] },
      { arabic: "نَهْرٌ", german: "ein Fluss", plural: "أَنْهَارٌ", alt: { arabic: "النَّهْرُ", german: "der Fluss" }, categories: ["ism"] },
      { arabic: "السَّيَّارَةُ", german: "das Auto", plural: "السَّيَّارَاتُ", pluralBook: true, alt: { arabic: "سَيَّارَةٌ", german: "ein Auto" }, categories: ["ism"] },
      { arabic: "كَلْبٌ", german: "ein Hund", plural: "كِلَابٌ", pluralBook: true, alt: { arabic: "الْكَلْبُ", german: "der Hund" }, categories: ["ism"] },
      { arabic: "طَائِرَةٌ", german: "ein Flugzeug", plural: "طَائِرَاتٌ", alt: { arabic: "الطَّائِرَةُ", german: "das Flugzeug" }, categories: ["ism"] },
      { arabic: "الدَّرْسُ", german: "die Lektion, die Unterrichtsstunde", plural: "الدُّرُوسُ", alt: { arabic: "دَرْسٌ", german: "eine Lektion, eine Unterrichtsstunde" }, categories: ["ism"] },
      { arabic: "بَحْرٌ", german: "ein Meer", plural: "بِحَارٌ", alt: { arabic: "الْبَحْرُ", german: "das Meer" }, categories: ["ism"] },
      { arabic: "كِتَابٌ", german: "ein Buch", plural: "كُتُبٌ", pluralBook: true, alt: { arabic: "الْكِتَابُ", german: "das Buch" }, categories: ["ism"] },
      { arabic: "الدَّرَّاجَةُ", german: "das Fahrrad", plural: "الدَّرَّاجَاتُ", pluralBook: true, alt: { arabic: "دَرَّاجَةٌ", german: "ein Fahrrad" }, categories: ["ism"] },
      { arabic: "حَقْلٌ", german: "Feld", plural: "حُقُولٌ", alt: { arabic: "الْحَقْلُ", german: "das Feld" }, categories: ["ism"] },
      { arabic: "جَبَلٌ", german: "ein Berg", plural: "جِبَالٌ", alt: { arabic: "الْجَبَلُ", german: "der Berg" }, categories: ["ism"] },
    ],

    "18": [
      /* ---- Grammatik: Dual (الْمُثَنَّى) und كَمْ ---- */
      { arabic: "هَذَانِ", german: "diese beiden (Dual von هَذَا, maskulin; z. B. هَذَانِ كِتَابَانِ – dies sind zwei Bücher)", categories: ["ismishara"] },
      { arabic: "هَاتَانِ", german: "diese beiden (Dual von هَذِهِ, feminin; z. B. هَاتَانِ سَيَّارَتَانِ – dies sind zwei Autos)", categories: ["ismishara"] },
      { arabic: "هُمَا", german: "sie beide (Dual von هُوَ und هِيَ)", categories: ["pronomen", "mabni"] },
      { arabic: "كَمْ", german: "wie viel, wie viele", categories: ["ismistifham", "mabni"] },

      /* ---- Wörter ---- */
      { arabic: "الْعَجَلَةُ", german: "das Rad", plural: "الْعَجَلَاتُ", pluralBook: true, alt: { arabic: "عَجَلَةٌ", german: "ein Rad" }, categories: ["ism"] },
      { arabic: "الْعِيدُ", german: "das Fest", alt: { arabic: "عِيدٌ", german: "ein Fest" }, categories: ["ism"] },
      { arabic: "السَّنَةُ", german: "das Jahr", alt: { arabic: "سَنَةٌ", german: "ein Jahr" }, categories: ["ism"] },
      { arabic: "النَّافِذَةُ", german: "das Fenster", alt: { arabic: "نَافِذَةٌ", german: "ein Fenster" }, categories: ["ism"] },
      { arabic: "الْمِسْطَرَةُ", german: "das Lineal", plural: "الْمَسَاطِرُ", pluralBook: true, alt: { arabic: "مِسْطَرَةٌ", german: "ein Lineal" }, categories: ["ism"] },
      { arabic: "السَّبُّورَةُ", german: "die Tafel", alt: { arabic: "سَبُّورَةٌ", german: "eine Tafel" }, categories: ["ism"] },
      { arabic: "الرِّيَالُ", german: "der Riyal", plural: "الرِّيَالَاتُ", pluralBook: true, alt: { arabic: "رِيَالٌ", german: "ein Riyal" }, categories: ["ism"] },
      { arabic: "الْحَيُّ", german: "der Stadtteil", plural: "الْأَحْيَاءُ", pluralBook: true, alt: { arabic: "حَيٌّ", german: "ein Stadtteil" }, categories: ["ism"] },
      { arabic: "الرَّكْعَةُ", german: "die Raka (Teil des Gebetes) – im Singular hat das ك ein Sukûn, im Plural رَكَعَاتٌ ein Fatha", plural: "الرَّكَعَاتُ", pluralBook: true, alt: { arabic: "رَكْعَةٌ", german: "eine Raka (Teil des Gebetes)" }, categories: ["ism"] },
    ],

    "19": [
      /* ---- Grammatik: Zahlen 3–10 (Mudâf) und Ma'dûd ---- */
      { arabic: "اثْنَانِ", german: "zwei (steht als Adjektiv nach dem Substantiv, z. B. كِتَابَانِ اثْنَانِ – wird aber meist weggelassen, weil der Dual schon reicht)", categories: ["zahl"] },
      { arabic: "ثَلَاثَةٌ", german: "drei (steht als Mudâf vor dem Gezählten, z. B. ثَلَاثَةُ كُتُبٍ)", categories: ["zahl"] },
      { arabic: "أَرْبَعَةٌ", german: "vier (z. B. أَرْبَعَةُ بُيُوتٍ)", categories: ["zahl"] },
      { arabic: "خَمْسَةٌ", german: "fünf (z. B. خَمْسَةُ أَقْلَامٍ)", categories: ["zahl"] },
      { arabic: "سِتَّةٌ", german: "sechs", categories: ["zahl"] },
      { arabic: "سَبْعَةٌ", german: "sieben", categories: ["zahl"] },
      { arabic: "ثَمَانِيَةٌ", german: "acht", categories: ["zahl"] },
      { arabic: "تِسْعَةٌ", german: "neun", categories: ["zahl"] },
      { arabic: "عَشَرَةٌ", german: "zehn (z. B. عَشَرَةُ رِجَالٍ)", categories: ["zahl"] },

      /* ---- Wörter ---- */
      { arabic: "كُلٌّ", german: "alle, jeder (steht meist als Mudâf, z. B. كُلُّ طَالِبٍ)", categories: ["ism", "mudaf"] },
      { arabic: "كُلُّهُمْ", german: "alle von ihnen", categories: ["ism", "pronomen"] },
      { arabic: "كُلُّكُمْ", german: "alle von euch (ihr alle)", categories: ["ism", "pronomen"] },
      { arabic: "كُلُّنَا", german: "alle von uns, wir alle", categories: ["ism", "pronomen"] },
      { arabic: "الْبَلَدُ", german: "das Land", plural: "بِلَادٌ", pluralBook: true, alt: { arabic: "بَلَدٌ", german: "ein Land" }, categories: ["ism"] },
      { arabic: "مُخْتَلِفٌ", german: "unterschiedlich", categories: ["adjektiv"] },
      { arabic: "الْحَافِلَةُ", german: "der Bus", alt: { arabic: "حَافِلَةٌ", german: "ein Bus" }, categories: ["ism"] },
      { arabic: "مِنْهُمْ", german: "von ihnen", categories: ["praeposition", "pronomen", "mabni"] },
      { arabic: "أُورُبَّا", german: "Europa", categories: ["name"] },
      { arabic: "يُوغُسْلَافِيَا", german: "Jugoslawien", categories: ["name"] },
      { arabic: "شُكْرًا", german: "danke", categories: ["redewendung"] },
      { arabic: "الثَّمَنُ", german: "der Preis", alt: { arabic: "ثَمَنٌ", german: "ein Preis" }, categories: ["ism"] },
      { arabic: "النِّصْفُ", german: "die Hälfte", alt: { arabic: "نِصْفٌ", german: "eine Hälfte" }, categories: ["ism"] },
      { arabic: "الْقِرْشُ", german: "der Qirsh (kleine Geldeinheit)", plural: "قُرُوشٌ", pluralBook: true, alt: { arabic: "قِرْشٌ", german: "ein Qirsh" }, categories: ["ism"] },
      { arabic: "قُدَامَى", german: "alt (Plural von قَدِيمٌ, für Menschen)", categories: ["adjektiv"] },
      { arabic: "الرَّاكِبُ", german: "der Passagier (unterwegs in Bus oder Flugzeug)", plural: "رُكَّابٌ", pluralBook: true, alt: { arabic: "رَاكِبٌ", german: "ein Passagier" }, categories: ["ism"] },
      { arabic: "السُّؤَالُ", german: "die Frage", alt: { arabic: "سُؤَالٌ", german: "eine Frage" }, categories: ["ism"] },
      { arabic: "الْجَيْبُ", german: "die Tasche (in Hose oder Jacke etc.)", alt: { arabic: "جَيْبٌ", german: "eine Tasche (in Hose oder Jacke etc.)" }, categories: ["ism"] },
    ],

  Grammatik: [
    { arabic: "تَنْوِين", german: "die Unbestimmtheit (hinsichtlich der Wortform)"},
    { arabic: "نَكِرَة", german: "unbestimmt (hinsichtlich der Grammatik)"},
    { arabic: "مَعْرِفَة", german: "bestimmt"},
    { arabic: "اسْمُ إِشَارَة", german: "Demonstrativpronomen"},
    { arabic: "مَعْرِفَة", german: "bestimmt"},
    { arabic: "لَامُ التَّعْرِيف", german: "die bestimmten Artikel"},
    { arabic: "جُمْلَة اسْمِيَّة" , german: "Nominalsatz"},
    { arabic: "جُمْلَة فِعْلِيَّة" , german: "Verbalsatz (Satz, der mit einem Verb beginnt)"},
    { arabic: "حُرُوفُ الْجَر", german: "Präpositionen"},
    { arabic: "مَرْفُوع", german: "Nominativ"},
    { arabic: "مَجْرُور", german: "Genetiv"},
    { arabic: "اسْم", german: "Nomen"},
    { arabic: "فِعْل", german: "Verben"},
    { arabic: "حَرْف", german: "Partikel"},
    { arabic: "الْخَبَر", german: "Satzaussage"},
    { arabic: "الْمُبْتَدَأ", german: "Satzgegenstand"},
    { arabic: "تَـاُء مَرْبُـوطَـةٌ", german: "ة-Endung für Weibliche Substantive und Adjektive"},
    { arabic: "(أَلِف مَقْصُورَة (ى ", german: "Alif maqsūra"},
    { arabic: "نَعْتٌ", german: "Adjektiv"},
    { arabic: "مَنْعُوتٌ", german: "Substantiv"},
    { arabic: "اِسْمٌ مَوْصُولٌ", german: "Relativpronomen"},
    { arabic: "جُمْلَةُ صِلَةٍ", german: "Relativsatz" },
    { arabic: "مَنْصُوبٌ", german: "Akkusativ" },
    { arabic: "مُثَنًّى", german: "Dual (genau zwei), z. B. كِتَابَانِ – zwei Bücher" },
    { arabic: "مَعْدُودٌ", german: "das Gezählte (das Substantiv nach der Zahl; nach 3–10 im Plural und Genitiv), z. B. كُتُبٍ in ثَلَاثَةُ كُتُبٍ" },
    { arabic: "حَرْفُ نِدَاءٍ", german: "Vokativpartikel (Anredepartikel), z. B. يَا – ḥarfu nidāʾin" },
  ]

};

/* ==========================================================================
   GLOSSAR-KATEGORIEN
   ==========================================================================
   Jedes Vokabelwort (in LESSONS, außer im Sonderblock "Grammatik") hat ein
   Feld "categories" — ein Array von Schlüsseln aus der Liste unten. Ein Wort
   kann in MEHREREN Kategorien gleichzeitig stehen, z. B. ein Relativpronomen,
   das zugleich مبني (mabnī, indeklinabel) ist:

     { arabic: "الَّذِي", german: "der, welcher", categories: ["ismmawsul", "mabni"] }

   Die Einteilung für Lektion 1–13 ist anhand des Madina-Buch-Schlüssels
   vorgenommen worden und kann jederzeit von Hand angepasst werden.

   Bewusst NICHT als Kategorien enthalten sind Begriffe, die keine Eigenschaft
   des Wortes selbst sind, sondern von seiner Stellung im Satz abhängen:
   Mubtada, Khabar, Na't, Man'ût, Mudâf ilaihi sowie Marfû'/Majrûr/Mansûb.
   (Nakira/Ma'rifa ergeben sich aus Tanwîn bzw. ال und stehen schon im Wort.)

   "mudaf" markiert nur Wörter, die IMMER als Mudâf stehen (Ẓuruf wie خَلْفَ,
   أَمَامَ, تَحْتَ, عِنْدَ, مَعَ, بَعْدَ — das Folgewort ist ihr Mudâf ilaihi).

   Feste Wendungen und ganze Sätze (z. B. يَا سَيِّدِي, كَيْفَ حَالُكَ؟) haben
   keine Kategorie und erscheinen im Glossar unter "Nicht zugeordnet".

   Neue Kategorien kannst du unten einfach ergänzen (Schlüssel frei wählbar,
   ar = arabischer Fachbegriff, de = deutsche Bezeichnung fürs Glossar).
   Die Reihenfolge hier bestimmt die Reihenfolge im Glossar.
*/
/* Wortarten. Im Arabischen zählen Nomen, Adjektive und Namen alle als Ism – hier sind sie
   zum Lernen getrennt: ism = Nomen (Sachen, Menschen, Tiere, Begriffe). */
const CATEGORIES = {
  ism:            { ar: "اسْم",            de: "Nomen" },
  adjektiv:       { ar: "نَعْت",            de: "Adjektiv" },
  fiil:           { ar: "فِعْل",            de: "Verb" },
  praeposition:   { ar: "حَرْفُ جَرّ",       de: "Präposition" },
  harf:           { ar: "حَرْف",            de: "Partikel" },
  pronomen:       { ar: "ضَمِير",           de: "Pronomen" },
  ismishara:      { ar: "اسْمُ إِشَارَة",      de: "Demonstrativpronomen" },
  ismmawsul:      { ar: "اِسْمٌ مَوْصُولٌ",     de: "Relativpronomen" },
  ismistifham:    { ar: "اِسْمُ اسْتِفْهَام",   de: "Fragewort" },
  adverb:         { ar: "",               de: "Adverb" },
  zahl:           { ar: "عَدَد",            de: "Zahlwort" },
  name:           { ar: "عَلَم",            de: "Name" },
  redewendung:    { ar: "",               de: "Redewendung" },
  mudaf:          { ar: "مُضَاف",           de: "Mudâf (steht immer als Mudâf)" },
  zarfmakan:      { ar: "ظَرْفُ مَكَانٍ",     de: "Zarf des Ortes (Ortsangabe)" },
  zarfzaman:      { ar: "ظَرْفُ زَمَانٍ",     de: "Zarf der Zeit (Zeitangabe)" },
  mabni:          { ar: "مَبْنِي",           de: "Mabnī (indeklinabel)" },
};

const LESSON_LABELS = {
  1: "Lektion 1",
  2: "Lektion 2",
  3: "Lektion 3",
  4: "Lektion 4",
  5: "Lektion 5",
  6: "Lektion 6",
  7: "Lektion 7",
  8: "Lektion 8",
  9: "Lektion 9",
  10: "Lektion 10",
  11: "Lektion 11",
  12: "Lektion 12",
  13: "Lektion 13",
  14: "Lektion 14",
  15: "Lektion 15",
  16: "Lektion 16",
  17: "Lektion 17",
  18: "Lektion 18",
  19: "Lektion 19"
};

/* ==========================================================================
   PLURAL-TRAINER — Gesunder vs. gebrochener Plural
   ==========================================================================
   Im Plural-Trainer werden standardmäßig die Plurale aus Lektion 12–13 sowie alle
   Wörter mit "pluralBook: true" abgefragt (= Übung 1 aus Lektion 13).
   Jedes Wort mit einem Feld "plural" kann im neuen Plural-Trainer abgefragt
   werden (Karteikarte: Singular -> richtige Pluralform unter Distraktoren
   erkennen). Zusätzlich wird automatisch erkannt, ob es sich um einen
   gesunden Plural (جمع سالم — endet auf ـونَ/ـينَ für Maskulina oder auf ـاتٌ
   für Feminina) oder einen gebrochenen Plural (جمع تكسير — alles andere,
   innerer Vokalwechsel) handelt.

   Will man die automatische Erkennung überschreiben (z. B. bei einem
   Sonderfall), kann man direkt am Wort ein Feld "pluralType" mit dem Wert
   "gesund" oder "gebrochen" ergänzen — das hat dann immer Vorrang:

     { arabic: "...", german: "...", plural: "...", pluralType: "gebrochen", categories: [...] }
*/
function stripArabicDiacritics(text){
  return (text || "").replace(/[ً-ْٖ-ٰٟۖ-ۭـ]/g, "");
}

function getPluralType(word){
  if(!word || !word.plural) return null;
  if(word.pluralType === "gesund" || word.pluralType === "gebrochen" || word.pluralType === "pronomen") return word.pluralType;
  const firstForm = word.plural.split("/")[0].trim();
  const bare = stripArabicDiacritics(firstForm);
  if(/(ون|ين)$/.test(bare)) return "gesund";   // جمع مذكر سالم
  if(/ات$/.test(bare)) return "gesund";        // جمع مؤنث سالم
  return "gebrochen";                          // جمع تكسير
}

/* ---------- Plurale aus dem Buch vs. Ergänzungen ----------
   Als "aus dem Buch" gelten alle Plurale der Lektionen 12–16 (dort wird der Plural
   im Buch behandelt) sowie Einträge mit pluralBook: true.
   Selbst ergänzte Plurale (nicht aus dem Buch) wurden am 15.11.2026 entfernt.
   Neue Plurale zu Lektion 1–11 daher nur mit pluralBook: true eintragen, wenn sie
   im Buch/vom Lehrer kommen — sonst werden sie als "nicht aus dem Buch" markiert. */
const BOOK_PLURAL_LESSONS = ["12", "13", "14", "15", "16", "17"];
const BOOK_PLURAL_WORDS = new Set(
  Object.entries(LESSONS).flatMap(([key, words]) =>
    words.filter(w => w.plural && (w.pluralBook || BOOK_PLURAL_LESSONS.includes(String(key))))
         .map(w => w.arabic.trim()))
);
function isBookPlural(w){ return !!(w && w.plural && BOOK_PLURAL_WORDS.has(w.arabic.trim())); }

/* ---------- Personen: männlich & weiblich, Einzahl & Mehrzahl ----------
   Für Personenwörter alle vier Formen auf einen Blick (4er-Raster in Wortliste
   und Glossar) und zum Üben (Plural-Trainer → „Formen“).
   Formen, die nirgends in LESSONS stehen, gelten als „ergänzt“ (nicht in der
   Wörterliste des Buchs) und werden so markiert – das wird automatisch erkannt.
   Reihenfolge: m = männlich Einzahl, f = weiblich Einzahl, mPl / fPl = Mehrzahl. */
const PERSONEN_FORMEN = [
  { m: "مُسْلِمٌ",   f: "مُسْلِمَةٌ",   mPl: "مُسْلِمُونَ",  fPl: "مُسْلِمَاتٌ",   de: ["Muslim", "Muslimin", "Muslime", "Musliminnen"] },
  { m: "مُدَرِّسٌ",  f: "مُدَرِّسَةٌ",  mPl: "مُدَرِّسُونَ", fPl: "مُدَرِّسَاتٌ",  de: ["Lehrer", "Lehrerin", "Lehrer (Pl.)", "Lehrerinnen"] },
  { m: "مُهَنْدِسٌ", f: "مُهَنْدِسَةٌ", mPl: "مُهَنْدِسُونَ", fPl: "مُهَنْدِسَاتٌ", de: ["Ingenieur", "Ingenieurin", "Ingenieure", "Ingenieurinnen"] },
  { m: "طَبِيبٌ",    f: "طَبِيبَةٌ",    mPl: "أَطِبَّاءُ",   fPl: "طَبِيبَاتٌ",    de: ["Arzt", "Ärztin", "Ärzte", "Ärztinnen"] },
  { m: "طَالِبٌ",    f: "طَالِبَةٌ",    mPl: "طُلَّابٌ",     fPl: "طَالِبَاتٌ",    de: ["Student", "Studentin", "Studenten", "Studentinnen"] },
  { m: "تَاجِرٌ",    f: "تَاجِرَةٌ",    mPl: "تُجَّارٌ",     fPl: "تَاجِرَاتٌ",    de: ["Händler", "Händlerin", "Händler (Pl.)", "Händlerinnen"] },
  { m: "زَمِيلٌ",    f: "زَمِيلَةٌ",    mPl: "زُمَلَاءُ",    fPl: "زَمِيلَاتٌ",    de: ["Kollege", "Kollegin", "Kollegen", "Kolleginnen"] },
  { m: "صَدِيقٌ",    f: "صَدِيقَةٌ",    mPl: "أَصْدِقَاءُ",  fPl: "صَدِيقَاتٌ",    de: ["Freund", "Freundin", "Freunde", "Freundinnen"] },
  { m: "أُسْتَاذٌ",  f: "أُسْتَاذَةٌ",  mPl: "أَسَاتِذَةٌ",  fPl: "أُسْتَاذَاتٌ",  de: ["Professor", "Professorin", "Professoren", "Professorinnen"] },
  { m: "مُدِيرٌ",    f: "مُدِيرَةٌ",    mPl: "مُدِيرُونَ",   fPl: "مُدِيرَاتٌ",    de: ["Direktor", "Direktorin", "Direktoren", "Direktorinnen"] },
  { m: "وَزِيرٌ",    f: "وَزِيرَةٌ",    mPl: "وُزَرَاءُ",    fPl: "وَزِيرَاتٌ",    de: ["Minister", "Ministerin", "Minister (Pl.)", "Ministerinnen"] },
  { m: "مُمَرِّضٌ",  f: "مُمَرِّضَةٌ",  mPl: "مُمَرِّضُونَ", fPl: "مُمَرِّضَاتٌ",  de: ["Krankenpfleger", "Krankenschwester", "Krankenpfleger (Pl.)", "Krankenschwestern"] },
  { m: "فَلَّاحٌ",   f: "فَلَّاحَةٌ",   mPl: "فَلَّاحُونَ",  fPl: "فَلَّاحَاتٌ",   de: ["Bauer", "Bäuerin", "Bauern", "Bäuerinnen"] },
  { m: "مُفَتِّشٌ",  f: "مُفَتِّشَةٌ",  mPl: "مُفَتِّشُونَ", fPl: "مُفَتِّشَاتٌ",  de: ["Inspektor", "Inspektorin", "Inspektoren", "Inspektorinnen"] },
  { m: "عَالِمٌ",    f: "عَالِمَةٌ",    mPl: "عُلَمَاءُ",    fPl: "عَالِمَاتٌ",    de: ["Gelehrter", "Gelehrte", "Gelehrte (Pl. m.)", "Gelehrte (Pl. f.)"] },
  { m: "حَفِيدٌ",    f: "حَفِيدَةٌ",    mPl: "حَفَدَةٌ",     fPl: "حَفِيدَاتٌ",    de: ["Enkel", "Enkelin", "Enkel (Pl.)", "Enkelinnen"] },
];
const FORM_SLOTS = [
  { key: "m",   label: "männlich · Einzahl" },
  { key: "f",   label: "weiblich · Einzahl" },
  { key: "mPl", label: "männlich · Mehrzahl" },
  { key: "fPl", label: "weiblich · Mehrzahl" },
];
/* Vergleich ohne Haraket, ohne ال und ohne Tanwîn */
function formNorm(t){ return stripArabicDiacritics(String(t || "")).replace(/^ال/, "").trim(); }
const _BOOK_FORMS = new Set(
  Object.entries(LESSONS).filter(([k]) => k !== "Grammatik").flatMap(([, ws]) => ws)
    .flatMap(w => [w.arabic, w.alt && w.alt.arabic, ...(w.plural ? w.plural.split("/") : [])])
    .filter(Boolean).map(formNorm)
);
function formIsBook(form){ return _BOOK_FORMS.has(formNorm(form)); }
/* Das Personen-Raster zu einem Wort (oder null) – passt auf alle vier Formen */
function formenFor(arabic){
  const n = formNorm(arabic);
  return PERSONEN_FORMEN.find(p => FORM_SLOTS.some(s => formNorm(p[s.key]) === n)) || null;
}
/* HTML für das 4er-Raster; display = Funktion für die arabische Anzeige */
/* ---------- Verben: alle Formen der Vergangenheit ----------
   Für die Verben aus dem Buch (alle nach dem Muster فَعَلَ) die zehn Formen,
   die bis Lektion 16 vorkommen (ohne Dual – der kommt erst in Lektion 18).
   Die arabischen Formen werden aus dem Stamm gebaut, das Deutsche ist von Hand
   geschrieben. Formen, die so nicht in LESSONS stehen, gelten als „ergänzt“.
   Wichtig: Verbformen immer MIT Haraket zeigen – ohne sehen ذَهَبْتَ / ذَهَبْتِ /
   ذَهَبْتُ / ذَهَبَتْ alle gleich aus (ذهبت). */
const VERB_PERSONEN = [
  { key: "hu",      pron: "هُوَ",     de: "er",              end: "َ"    },
  { key: "hum",     pron: "هُمْ",     de: "sie (m. Pl.)",    end: "ُوا"  },
  { key: "hiya",    pron: "هِيَ",     de: "sie (f.)",        end: "َتْ"  },
  { key: "hunna",   pron: "هُنَّ",    de: "sie (f. Pl.)",    end: "ْنَ"  },
  { key: "anta",    pron: "أَنْتَ",   de: "du (m.)",         end: "ْتَ"  },
  { key: "antum",   pron: "أَنْتُمْ", de: "ihr (m.)",        end: "ْتُمْ" },
  { key: "anti",    pron: "أَنْتِ",   de: "du (f.)",         end: "ْتِ"  },
  { key: "antunna", pron: "أَنْتُنَّ", de: "ihr (f.)",        end: "ْتُنَّ" },
  { key: "ana",     pron: "أَنَا",    de: "ich",             end: "ْتُ"  },
  { key: "nahnu",   pron: "نَحْنُ",   de: "wir",             end: "ْنَا" },
];
/* Zeilen der Tabelle: links Einzahl, rechts der passende Plural */
/* Formen, die man leicht verwechselt – daraus kommen die falschen Antworten */
const VERB_VERWECHSLER = [["anta", "anti", "ana", "hiya"], ["hunna", "nahnu"], ["antum", "antunna"], ["hu", "hum"]];
const VERB_FORMEN = [
  { stem: "ذَهَب", inf: "ذَهَبَ", bed: "gehen", de: {
    hu: "er ging", hum: "sie gingen (m.)", hiya: "sie ging", hunna: "sie gingen (f.)",
    anta: "du gingst (m.)", antum: "ihr gingt (m.)", anti: "du gingst (f.)", antunna: "ihr gingt (f.)",
    ana: "ich ging", nahnu: "wir gingen" } },
  { stem: "خَرَج", inf: "خَرَجَ", bed: "hinausgehen", de: {
    hu: "er ging hinaus", hum: "sie gingen hinaus (m.)", hiya: "sie ging hinaus", hunna: "sie gingen hinaus (f.)",
    anta: "du gingst hinaus (m.)", antum: "ihr gingt hinaus (m.)", anti: "du gingst hinaus (f.)", antunna: "ihr gingt hinaus (f.)",
    ana: "ich ging hinaus", nahnu: "wir gingen hinaus" } },
  { stem: "جَلَس", inf: "جَلَسَ", bed: "sitzen, sich setzen", de: {
    hu: "er saß", hum: "sie saßen (m.)", hiya: "sie saß", hunna: "sie saßen (f.)",
    anta: "du saßest (m.)", antum: "ihr saßt (m.)", anti: "du saßest (f.)", antunna: "ihr saßt (f.)",
    ana: "ich saß", nahnu: "wir saßen" } },
  { stem: "رَجَع", inf: "رَجَعَ", bed: "zurückkehren", de: {
    hu: "er kehrte zurück", hum: "sie kehrten zurück (m.)", hiya: "sie kehrte zurück", hunna: "sie kehrten zurück (f.)",
    anta: "du kehrtest zurück (m.)", antum: "ihr kehrtet zurück (m.)", anti: "du kehrtest zurück (f.)", antunna: "ihr kehrtet zurück (f.)",
    ana: "ich kehrte zurück", nahnu: "wir kehrten zurück" } },
];
function verbForm(v, personKey){ return (v.stem + VERB_PERSONEN.find(p => p.key === personKey).end).normalize("NFC"); }
/* Vergleich MIT Haraket (nur Tatwil/Leerzeichen weg), sonst wären ذَهَبْتَ und ذَهَبَتْ gleich */
function verbNorm(t){ return String(t || "").replace(/ـ/g, "").trim().normalize("NFC"); }
const _BOOK_VERB_FORMS = new Set(
  Object.entries(LESSONS).filter(([k]) => k !== "Grammatik").flatMap(([, ws]) => ws).map(w => verbNorm(w.arabic))
);
function verbFormIsBook(form){ return _BOOK_VERB_FORMS.has(verbNorm(form)); }
/* Die Verb-Tabelle zu einem Wort (oder null) – passt auf jede der zehn Formen */
function verbFor(arabic){
  const n = verbNorm(arabic);
  return VERB_FORMEN.find(v => VERB_PERSONEN.some(p => verbForm(v, p.key) === n)) || null;
}
/* ---------- Dual (الْمُثَنَّى): genau zwei ----------
   Alle Dual-Formen, die in Lektion 18 vorkommen (Erklärungen und Übungen 1–6).
   Benutzt vom Plural-Trainer (Bereich „Dual“), der Übersicht, dem Glossar und der Wortliste.
   Neues Wort: einfach eine Zeile ergänzen.
     s = Einzahl, d = Dual, p = Mehrzahl
     pErg: true = Mehrzahl ergänzt (steht nicht in der Wörterliste des Buchs, auf Wunsch am 20.12.2026 eingetragen)
     art: nomen | adjektiv | pronomen
     regel: "an" (nur ـَانِ) | "ta" (ة wird ت) | "sonder" (unregelmäßig) | "eigen" (eigene Form)
     falsch: eigene falsche Antworten (sonst werden sie automatisch gebildet) */
const DUAL_FORMEN = [
  { s: "بَيْتٌ", d: "بَيْتَانِ", p: "بُيُوتٌ", art: "nomen", regel: "an", de: "ein Haus", deDual: "zwei Häuser" },
  { s: "كِتَابٌ", d: "كِتَابَانِ", p: "كُتُبٌ", art: "nomen", regel: "an", de: "ein Buch", deDual: "zwei Bücher" },
  { s: "قَلَمٌ", d: "قَلَمَانِ", p: "أَقْلَامٌ", art: "nomen", regel: "an", de: "ein Stift", deDual: "zwei Stifte" },
  { s: "دَفْتَرٌ", d: "دَفْتَرَانِ", p: "دَفَاتِرُ", art: "nomen", regel: "an", de: "ein Heft", deDual: "zwei Hefte" },
  { s: "بَابٌ", d: "بَابَانِ", p: "أَبْوَابٌ", art: "nomen", regel: "an", de: "eine Tür", deDual: "zwei Türen" },
  { s: "مِفْتَاحٌ", d: "مِفْتَاحَانِ", p: "مَفَاتِيحُ", pErg: true, art: "nomen", regel: "an", de: "ein Schlüssel", deDual: "zwei Schlüssel" },
  { s: "مَكْتَبٌ", d: "مَكْتَبَانِ", p: "مَكَاتِبُ", art: "nomen", regel: "an", de: "ein Schreibtisch", deDual: "zwei Schreibtische" },
  { s: "قَمِيصٌ", d: "قَمِيصَانِ", p: "قُمْصَانٌ", art: "nomen", regel: "an", de: "ein Hemd", deDual: "zwei Hemden" },
  { s: "مِنْدِيلٌ", d: "مِنْدِيلَانِ", p: "مَنَادِيلُ", pErg: true, art: "nomen", regel: "an", de: "ein Tuch", deDual: "zwei Tücher" },
  { s: "مَسْجِدٌ", d: "مَسْجِدَانِ", p: "مَسَاجِدُ", art: "nomen", regel: "an", de: "eine Moschee", deDual: "zwei Moscheen" },
  { s: "عِيدٌ", d: "عِيدَانِ", p: "أَعْيَادٌ", pErg: true, art: "nomen", regel: "an", de: "ein Fest", deDual: "zwei Feste" },
  { s: "اسْمٌ", d: "اسْمَانِ", p: "أَسْمَاءٌ", art: "nomen", regel: "an", de: "ein Name", deDual: "zwei Namen" },
  { s: "كَلْبٌ", d: "كَلْبَانِ", p: "كِلَابٌ", art: "nomen", regel: "an", de: "ein Hund", deDual: "zwei Hunde" },
  { s: "وَلَدٌ", d: "وَلَدَانِ", p: "أَوْلَادٌ", art: "nomen", regel: "an", de: "ein Junge", deDual: "zwei Jungen" },
  { s: "رَجُلٌ", d: "رَجُلَانِ", p: "رِجَالٌ", art: "nomen", regel: "an", de: "ein Mann", deDual: "zwei Männer" },
  { s: "طَالِبٌ", d: "طَالِبَانِ", p: "طُلَّابٌ", art: "nomen", regel: "an", de: "ein Student", deDual: "zwei Studenten" },
  { s: "مُدَرِّسٌ", d: "مُدَرِّسَانِ", p: "مُدَرِّسُونَ", art: "nomen", regel: "an", de: "ein Lehrer", deDual: "zwei Lehrer" },
  { s: "طَبِيبٌ", d: "طَبِيبَانِ", p: "أَطِبَّاءُ", art: "nomen", regel: "an", de: "ein Arzt", deDual: "zwei Ärzte" },
  { s: "صَدِيقٌ", d: "صَدِيقَانِ", p: "أَصْدِقَاءُ", art: "nomen", regel: "an", de: "ein Freund", deDual: "zwei Freunde" },
  { s: "تَاجِرٌ", d: "تَاجِرَانِ", p: "تُجَّارٌ", art: "nomen", regel: "an", de: "ein Händler", deDual: "zwei Händler" },
  { s: "أُخْتٌ", d: "أُخْتَانِ", p: "أَخَوَاتٌ", art: "nomen", regel: "an", de: "eine Schwester", deDual: "zwei Schwestern", falsch: ["أَخَوَاتٌ", "أَخَوَانِ", "أُخْتُونَ"] },
  { s: "أَخٌ", d: "أَخَوَانِ", p: "إِخْوَةٌ", art: "nomen", regel: "sonder", de: "ein Bruder", deDual: "zwei Brüder", falsch: ["أَخَانِ", "إِخْوَةٌ", "أُخْتَانِ"] },
  { s: "يَدٌ", d: "يَدَانِ", p: "أَيْدٍ", pErg: true, art: "nomen", regel: "an", de: "eine Hand", deDual: "zwei Hände" },
  { s: "عَيْنٌ", d: "عَيْنَانِ", p: "عُيُونٌ", pErg: true, art: "nomen", regel: "an", de: "ein Auge", deDual: "zwei Augen" },
  { s: "أُذُنٌ", d: "أُذُنَانِ", p: "آذَانٌ", pErg: true, art: "nomen", regel: "an", de: "ein Ohr", deDual: "zwei Ohren" },
  { s: "رِجْلٌ", d: "رِجْلَانِ", p: "أَرْجُلٌ", pErg: true, art: "nomen", regel: "an", de: "ein Bein", deDual: "zwei Beine" },
  { s: "سَيَّارَةٌ", d: "سَيَّارَتَانِ", p: "سَيَّارَاتٌ", art: "nomen", regel: "ta", de: "ein Auto", deDual: "zwei Autos" },
  { s: "سَاعَةٌ", d: "سَاعَتَانِ", p: "سَاعَاتٌ", art: "nomen", regel: "ta", de: "eine Uhr", deDual: "zwei Uhren" },
  { s: "لُغَةٌ", d: "لُغَتَانِ", p: "لُغَاتٌ", art: "nomen", regel: "ta", de: "eine Sprache", deDual: "zwei Sprachen" },
  { s: "مِلْعَقَةٌ", d: "مِلْعَقَتَانِ", p: "مِلْعَقَاتٌ", art: "nomen", regel: "ta", de: "ein Löffel", deDual: "zwei Löffel" },
  { s: "مِسْطَرَةٌ", d: "مِسْطَرَتَانِ", p: "مَسَاطِرُ", art: "nomen", regel: "ta", de: "ein Lineal", deDual: "zwei Lineale" },
  { s: "عَجَلَةٌ", d: "عَجَلَتَانِ", p: "عَجَلَاتٌ", art: "nomen", regel: "ta", de: "ein Rad", deDual: "zwei Räder" },
  { s: "نَافِذَةٌ", d: "نَافِذَتَانِ", p: "نَافِذَاتٌ", art: "nomen", regel: "ta", de: "ein Fenster", deDual: "zwei Fenster" },
  { s: "غُرْفَةٌ", d: "غُرْفَتَانِ", p: "غُرْفَاتٌ", art: "nomen", regel: "ta", de: "ein Zimmer", deDual: "zwei Zimmer" },
  { s: "مَدْرَسَةٌ", d: "مَدْرَسَتَانِ", p: "مَدْرَسَاتٌ", art: "nomen", regel: "ta", de: "eine Schule", deDual: "zwei Schulen" },
  { s: "رَكْعَةٌ", d: "رَكْعَتَانِ", p: "رَكَعَاتٌ", art: "nomen", regel: "ta", de: "eine Raka", deDual: "zwei Raka" },
  { s: "بَقَرَةٌ", d: "بَقَرَتَانِ", p: "بَقَرَاتٌ", art: "nomen", regel: "ta", de: "eine Kuh", deDual: "zwei Kühe" },
  { s: "طَالِبَةٌ", d: "طَالِبَتَانِ", p: "طَالِبَاتٌ", art: "nomen", regel: "ta", de: "eine Studentin", deDual: "zwei Studentinnen" },
  { s: "طَبِيبَةٌ", d: "طَبِيبَتَانِ", p: "طَبِيبَاتٌ", art: "nomen", regel: "ta", de: "eine Ärztin", deDual: "zwei Ärztinnen" },
  { s: "امْرَأَةٌ", d: "امْرَأَتَانِ", p: "نِسَاءٌ", art: "nomen", regel: "ta", de: "eine Frau", deDual: "zwei Frauen" },
  { s: "جَدِيدٌ", d: "جَدِيدَانِ", p: "جُدُدٌ", art: "adjektiv", regel: "an", de: "neu (m.)", deDual: "neu (zwei, m.)" },
  { s: "صَغِيرٌ", d: "صَغِيرَانِ", p: "صِغَارٌ", art: "adjektiv", regel: "an", de: "klein (m.)", deDual: "klein (zwei, m.)" },
  { s: "كَبِيرَةٌ", d: "كَبِيرَتَانِ", p: "كَبِيرَاتٌ", art: "adjektiv", regel: "ta", de: "groß (f.)", deDual: "groß (zwei, f.)" },
  { s: "صَغِيرَةٌ", d: "صَغِيرَتَانِ", p: "صَغِيرَاتٌ", art: "adjektiv", regel: "ta", de: "klein (f.)", deDual: "klein (zwei, f.)" },
  { s: "هَذَا", d: "هَذَانِ", p: "هَؤُلَاءِ", art: "pronomen", regel: "eigen", de: "dieser (m.)", deDual: "diese beiden (m.)", falsch: ["هَاتَانِ", "هَؤُلَاءِ", "هُمَا"] },
  { s: "هَذِهِ", d: "هَاتَانِ", p: "هَؤُلَاءِ", art: "pronomen", regel: "eigen", de: "diese (f.)", deDual: "diese beiden (f.)", falsch: ["هَذَانِ", "هَؤُلَاءِ", "هُمَا"] },
  { s: "هُوَ", d: "هُمَا", p: "هُمْ", art: "pronomen", regel: "eigen", de: "er", deDual: "sie beide (m.)", falsch: ["هُمْ", "هُنَّ", "هَذَانِ"] },
  { s: "هِيَ", d: "هُمَا", p: "هُنَّ", art: "pronomen", regel: "eigen", de: "sie (f., eine)", deDual: "sie beide (f.)", falsch: ["هُنَّ", "هُمْ", "هَاتَانِ"] },
];
const DUAL_REGELN = {
  an:     "An das Wort kommt die Endung ـَانِ.",
  ta:     "Aus ة wird ت, dann kommt die Endung ـَانِ.",
  sonder: "Ausnahme: أَخَوَانِ – nicht أَخَانِ.",
  eigen:  "Eigene Form – einfach auswendig lernen."
};
/* Vergleich MIT Haraket (sonst wären رَجُلٌ/رِجْلٌ und مَدْرَسَةٌ/مُدَرِّسَةٌ gleich), ohne ال und ohne Endvokal */
function dualKey(t){
  let x = String(t || "").replace(/\u0640/g, "").trim().normalize("NFC");
  if(/^\u0627\u0644\u0652?/.test(x)) x = x.replace(/^\u0627\u0644\u0652?/, "").replace(/^(.[\u064b-\u0650]*)\u0651/, "$1");
  return x.replace(/^\u0650?\u0627\u0644\u0650\u0627|^\u0650\u0627/, "\u0627").replace(/[\u064b-\u0652]+$/, "").replace(/\u0652/g, "");
}
/* Dual-Eintrag zu einem Vokabelwort (oder null); Pronomen/Hinweiswörter sind eigene Vokabeln */
function dualFor(w){
  if(!w) return null;
  const keys = [w.arabic, w.alt && w.alt.arabic].filter(Boolean).map(dualKey);
  return DUAL_FORMEN.find(x => x.art !== "pronomen" && keys.includes(dualKey(x.s))) || null;
}
/* ---------- Alle Formen eines Worts (Glossar und Wortliste) ----------
   Schlüssel = Einzahl ohne ال. p = Mehrzahl, d = Dual (nur wenn unregelmäßig), f = weibliche Form (nur
   wenn unregelmäßig). Steht die Mehrzahl nicht bei der Vokabel (plural), gilt sie als „ergänzt“.
   Neue zählbare Nomen ohne plural hier eintragen – Dual und Form mit ال entstehen automatisch. */
const FORMEN_PLUS = {
  "فَتَى": { s: "فَتًى", p: "فِتْيَةٌ", d: "فَتَيَانِ" },
  "كُرْسِيٌّ": { p: "كَرَاسِيُّ" },
  "قِطٌّ": { p: "قِطَطٌ" },
  "حِصَانٌ": { p: "أَحْصِنَةٌ" },
  "جَمَلٌ": { p: "جِمَالٌ" },
  "دِيكٌ": { p: "دُيُوكٌ" },
  "إِمَامٌ": { p: "أَئِمَّةٌ" },
  "حَجَرٌ": { p: "أَحْجَارٌ" },
  "دُكَّانٌ": { p: "دَكَاكِينُ" },
  "تُفَّاحَةٌ": { p: "تُفَّاحَاتٌ" },
  "سَمَاءٌ": { p: "سَمَاوَاتٌ" },
  "حَمَّامٌ": { p: "حَمَّامَاتٌ" },
  "فَصْلٌ": { p: "فُصُولٌ" },
  "مَطْبَخٌ": { p: "مَطَابِخُ" },
  "مِرْحَاضٌ": { p: "مَرَاحِيضُ" },
  "سُوقٌ": { p: "أَسْوَاقٌ" },
  "جَامِعَةٌ": { p: "جَامِعَاتٌ" },
  "مُدِيرٌ": { p: "مُدِيرُونَ" },
  "رَسُولٌ": { p: "رُسُلٌ" },
  "عَمٌّ": { p: "أَعْمَامٌ" },
  "خَالٌ": { p: "أَخْوَالٌ" },
  "ابْنٌ": { p: "أَبْنَاءٌ" },
  "شَارِعٌ": { p: "شَوَارِعُ" },
  "سَيَّارَةٌ": { p: "سَيَّارَاتٌ" },
  "بِنْتٌ": { p: "بَنَاتٌ" },
  "اسْمٌ": { p: "أَسْمَاءٌ" },
  "طَبِيبٌ": { p: "أَطِبَّاءُ" },
  "حَقِيبَةٌ": { p: "حَقِيبَاتٌ" },
  "رَأْسٌ": { p: "رُؤُوسٌ" },
  "أَنْفٌ": { p: "أُنُوفٌ" },
  "فَمٌ": { p: "أَفْوَاهٌ" },
  "وَجْهٌ": { p: "وُجُوهٌ" },
  "مِكْوَاةٌ": { p: "مِكْوَيَاتٌ" },
  "دَرَّاجَةٌ": { p: "دَرَّاجَاتٌ" },
  "قِدْرٌ": { p: "قُدُورٌ" },
  "فَلَّاحٌ": { p: "فَلَّاحُونَ" },
  "أُمٌّ": { p: "أُمَّهَاتٌ" },
  "أَبٌ": { p: "آبَاءٌ", d: "أَبَوَانِ" },
  "ثَلَّاجَةٌ": { p: "ثَلَّاجَاتٌ" },
  "شَمْسٌ": { p: "شُمُوسٌ" },
  "نَاقَةٌ": { p: "نَاقَاتٌ" },
  "بَيْضَةٌ": { p: "بَيْضَاتٌ" },
  "بَطَّةٌ": { p: "بَطَّاتٌ" },
  "دَجَاجَةٌ": { p: "دَجَاجَاتٌ" },
  "مُؤَذِّنٌ": { p: "مُؤَذِّنُونَ" },
  "مُمَرِّضَةٌ": { p: "مُمَرِّضَاتٌ" },
  "سِكِّينٌ": { p: "سَكَاكِينُ" },
  "مُسْتَشْفًى": { p: "مُسْتَشْفَيَاتٌ", d: "مُسْتَشْفَيَانِ" },
  "فَاكِهَةٌ": { p: "فَاكِهَاتٌ" },
  "عُصْفُورٌ": { p: "عَصَافِيرُ" },
  "طَائِرٌ": { p: "طُيُورٌ" },
  "مَدِينَةٌ": { p: "مَدِينَاتٌ" },
  "لُغَةٌ": { p: "لُغَاتٌ" },
  "كُوبٌ": { p: "أَكْوَابٌ" },
  "مَكْتَبَةٌ": { p: "مَكْتَبَاتٌ" },
  "ثَانَوِيَّةٌ": { p: "ثَانَوِيَّاتٌ" },
  "وَزِيرٌ": { p: "وُزَرَاءُ" },
  "مُسْتَوْصَفٌ": { p: "مُسْتَوْصَفَاتٌ" },
  "مِرْوَحَةٌ": { p: "مِرْوَحَاتٌ" },
  "سَبُّورَةٌ": { p: "سَبُّورَاتٌ" },
  "مِحْرَابٌ": { p: "مَحَارِيبُ" },
  "يَوْمٌ": { p: "أَيَّامٌ" },
  "زَمِيلٌ": { p: "زُمَلَاءُ" },
  "فَتًى": { p: "فِتْيَةٌ", d: "فَتَيَانِ" },
  "زَوْجٌ": { p: "أَزْوَاجٌ" },
  "طِفْلٌ": { p: "أَطْفَالٌ" },
  "شَجَرَةٌ": { p: "أَشْجَارٌ" },
  "عَمَّةٌ": { p: "عَمَّاتٌ" },
  "خَالَةٌ": { p: "خَالَاتٌ" },
  "مَلْعَبٌ": { p: "مَلَاعِبُ" },
  "مُفَتِّشٌ": { p: "مُفَتِّشُونَ" },
  "فَتَاةٌ": { p: "فَتَيَاتٌ" },
  "دَفْتَرٌ": { p: "دَفَاتِرُ" },
  "مَطْعَمٌ": { p: "مَطَاعِمُ" },
  "مُهَنْدِسٌ": { p: "مُهَنْدِسُونَ" },
  "امْرَأَةٌ": { p: "نِسَاءٌ" },
  "دُسْتُورٌ": { p: "دَسَاتِيرُ" },
  "طِفْلَةٌ": { p: "طِفْلَاتٌ" },
  "مَطَارٌ": { p: "مَطَارَاتٌ" },
  "مَحْكَمَةٌ": { p: "مَحْكَمَاتٌ" },
  "كُلِّيَّةٌ": { p: "كُلِّيَّاتٌ" },
  "حَدِيقَةٌ": { p: "حَدِيقَاتٌ" },
  "شَهْرٌ": { p: "شُهُورٌ" },
  "نَبِيٌّ": { p: "أَنْبِيَاءُ" },
  "دِينٌ": { p: "أَدْيَانٌ" },
  "أُسْبُوعٌ": { p: "أَسَابِيعُ" },
  "صَلَاةٌ": { p: "صَلَوَاتٌ" },
  "اخْتِبَارٌ": { p: "اخْتِبَارَاتٌ" },
  "دَرْسٌ": { p: "دُرُوسٌ" },
  "شَرِكَةٌ": { p: "شَرِكَاتٌ" },
  "قَمِيصٌ": { p: "قُمْصَانٌ" },
  "سَنَةٌ": { p: "سَنَوَاتٌ" },
  "عَجَلَةٌ": { p: "عَجَلَاتٌ" },
  "مِسْطَرَةٌ": { p: "مَسَاطِرُ" },
  "رِيَالٌ": { p: "رِيَالَاتٌ" },
  "حَيٌّ": { p: "أَحْيَاءٌ" },
  "رَكْعَةٌ": { p: "رَكَعَاتٌ" },
  "كَسْلَانُ": { p: "كُسَالَى", d: "كَسْلَانَانِ", f: "كَسْلَى" },
  "جَوْعَانُ": { p: "جِيَاعٌ", d: "جَوْعَانَانِ", f: "جَوْعَى" },
  "عَطْشَانُ": { p: "عِطَاشٌ", d: "عَطْشَانَانِ", f: "عَطْشَى" },
  "غَضْبَانُ": { p: "غِضَابٌ", d: "غَضْبَانَانِ", f: "غَضْبَى" },
  "مَلآنُ": { p: "مِلَاءٌ", d: "مَلْآنَانِ", f: "مَلْأَى" },
  "مَرِيضٌ": { p: "مَرْضَى" },
};
/* Dual: طَالِبٌ → طَالِبَانِ, طَالِبَةٌ → طَالِبَتَانِ */
function dualOf(s){
  return s.trim().normalize("NFC").replace(/\u0629\u064c$/, "\u062a\u064c").replace(/\u064c(\u0651?)$/, "$1\u064e\u0627\u0646\u0650").normalize("NFC");
}
/* weibliche Form eines Adjektivs: كَبِيرٌ → كَبِيرَةٌ */
function femOf(s){ return s.trim().normalize("NFC").replace(/\u064c(\u0651?)$/, "$1\u064e\u0629\u064c").normalize("NFC"); }
/* mit ال: بَيْتٌ → الْبَيْتُ, شَمْسٌ → الشَّمْسُ */
function defOf(s){
  let x = s.trim().normalize("NFC").replace(/\u064c/, "\u064f").replace(/\u064b\u0649$/, "\u064e\u0649");
  if(/^\u0627[^\u064b-\u0652]/.test(x)) return x.startsWith("\u0627\u0645\u0652\u0631") ? "\u0627\u0644\u0652\u0645\u064e" + x.slice(3) : "\u0627\u0644\u0650" + x;   /* ابْنٌ → الِابْنُ, امْرَأَةٌ → الْمَرْأَةُ */
  return (/^[\u062a\u062b\u062f-\u0638\u0644\u0646]/.test(x) ? "\u0627\u0644" + x[0] + "\u0651" : "\u0627\u0644\u0652" + x[0]) + x.slice(1);
}
const _plusByKey = new Map(Object.entries(FORMEN_PLUS).map(([k, v]) => [dualKey(k), { s: k, ...v }]));
/* Wörter mit zwei Pluralen: p2 = zweite Form, n1/n2 = wann welche (optional).
   Esel und Bruder aus dem Buch */
const ZWEI_PLURALE = {
  "حِمَارٌ": { p2: "حَمِيرٌ" },
  "أَخٌ": { p2: "إِخْوَانٌ", n1: "leibliche Brüder", n2: "allgemein, als Anrede" }
};
/* Weibliche Wörter, bei denen wir die Regel aus dem Buch (ة → ـَاتٌ) nehmen und „nach der Regel“ dazuschreiben
   (Entscheidung des Nutzers: bei ة immer die Regel, Sonderformen nur, wenn sie im Buch stehen oder er sie einträgt).
   Laut Wörterbuch üblich sind: مَدَارِسُ، غُرَفٌ، مَلَاعِقُ، مَرَاوِحُ، نُوقٌ، حَقَائِبُ، نَوَافِذُ، فَوَاكِهُ، مُدُنٌ، مَحَاكِمُ، حَدَائِقُ، مَكَاوٍ.
   مِكْوَاةٌ wie فَتَاةٌ ← فَتَيَاتٌ: langes â vor ة wird zu ي */
const REGEL_PLURALE = new Set(["مَدْرَسَةٌ", "غُرْفَةٌ", "مِلْعَقَةٌ", "مِرْوَحَةٌ", "نَاقَةٌ",
  "حَقِيبَةٌ", "نَافِذَةٌ", "فَاكِهَةٌ", "مَدِينَةٌ", "مَحْكَمَةٌ", "حَدِيقَةٌ", "مِكْوَاةٌ"].map(dualKey));
const _zweiByKey = new Map(Object.entries(ZWEI_PLURALE).map(([k, v]) => [dualKey(k), v]));
function zweiterPlural(w){ return (w && w.plural && _zweiByKey.get(dualKey(w.arabic))) || null; }
/* Mehrzahl zum Anzeigen: beide Formen mit „/“, wenn es zwei gibt */
function pluralText(w){ const z = zweiterPlural(w); return z ? w.plural + " / " + z.p2 : w.plural; }
/* Liefert { art, zweit, zweitDe, d, p, pErg, e } – nur was es gibt. art: "nomen" | "adjektiv" | "sonst" */
function wortFormen(w){
  const cats = w.categories || [], a = w.arabic.trim();
  const is = k => cats.includes(k);
  if(is("pronomen") || is("ismishara")){
    const x = DUAL_FORMEN.find(y => y.art === "pronomen" && y.s === a);
    return { art: "sonst", d: x ? x.d : null, p: w.plural || null };
  }
  if(!is("ism") && !is("adjektiv")) return { art: "sonst", p: w.plural || null };
  /* Das Wort ist selbst eine Mehrzahl → Einzahl zeigen */
  if(/Plural von/.test(w._de || w.german) || /^ال?نِّسَاءُ$/.test(a)){
    const de = (w._de || w.german).match(/Plural von ([\u0600-\u06ff]+)/);
    return { art: "sonst", e: de ? de[1] : null };
  }
  if(dualKey(a) === dualKey("التُّفَّاحُ")) return { art: "sonst", e: "تُفَّاحَةٌ" };   /* Sammelwort */
  const dual = dualFor(w), isDef = /^\u0627\u0644/.test(a) && !/\u064c/.test(a);
  const plus = [a, w.alt && w.alt.arabic].filter(Boolean).map(t => _plusByKey.get(dualKey(t))).find(Boolean);
  const indef = !isDef ? a : (w.alt ? w.alt.arabic : dual ? dual.s : plus ? plus.s : null);
  const bookP = w.plural && !/^\u0627\u0644/.test(w.plural) ? w.plural : null;
  const p = bookP || (plus && plus.p) || (dual && dual.p) || w.plural || null;
  const pErg = !regelPlural(indef || a, p) && !w.plural && !(dual && dual.p && !dual.pErg) && !_bookPlurals().has(p);
  if(is("adjektiv")){
    if(!/\u064c|\u064f$/.test(a) || /\u0629/.test(a) || / /.test(a)) return { art: "adjektiv" };
    const f = (plus && plus.f) || femOf(a);
    return { art: "adjektiv", f, d: (plus && plus.d) || dualOf(a), p, pErg };
  }
  if(!p || !indef) return { art: "nomen", zweit: w.alt ? w.alt.arabic : null, zweitDe: w.alt ? w.alt.german : null, isDef };
  return { art: "nomen", isDef, zweit: isDef ? indef : (w.alt ? w.alt.arabic : defOf(a)), zweitDe: w.alt ? w.alt.german : null,
    d: (dual && dual.d) || (plus && plus.d) || dualOf(indef), p, pErg: pErg && !REGEL_PLURALE.has(dualKey(indef)), pRegel: REGEL_PLURALE.has(dualKey(indef)), ...(_zweiByKey.get(dualKey(indef)) || {}) };
}
/* Ergibt sich die Mehrzahl aus der Regel des Buchs? بَقَرَةٌ → بَقَرَاتٌ, مُدِيرٌ → مُدِيرُونَ – dann keine Markierung */
function regelPlural(s, p){
  if(!s || !p) return false;
  const n = t => t.trim().normalize("NFC");
  return n(p) === n(n(s).replace(/\u0629\u064c$/, "\u0627\u062a\u064c")) || n(p) === n(n(s).replace(/\u064c(\u0651?)$/, "$1\u064f\u0648\u0646\u064e"));
}
/* Steht die Mehrzahl im Buch oder ergibt sie sich aus der Regel? */
function pluralBekannt(w){ return isBookPlural(w) || regelPlural(w.arabic, w.plural) || !!(w.alt && regelPlural(w.alt.arabic, w.plural)) || !!(w.alt && regelPlural(w.alt.arabic, (_plusByKey.get(dualKey(w.arabic)) || {}).p)); }
/* alle Mehrzahlformen, die in den Vokabeln der Lektionen stehen */
let _bp = null;
function _bookPlurals(){
  return _bp || (_bp = new Set(Object.values(LESSONS).flat().filter(x => x.plural).flatMap(x => [x.plural, (_plusByKey.get(dualKey(x.arabic)) || {}).p]).filter(Boolean)));
}
/* Arabisch in einem Satz als eigenen RTL-Abschnitt auszeichnen */
function dualInline(text){
  return String(text).replace(/[\u0600-\u06ff]+(?:[\s\u2190!]+[\u0600-\u06ff]+)*/g, m => `<bdi class="ar" dir="rtl">${m}</bdi>`);
}
function dualRegelHtml(x){ const r = DUAL_REGELN[x.regel]; return dualInline(window.t ? window.t(r) : r); }
/* Einzahl | Dual | Mehrzahl nebeneinander (rechts beginnt die Einzahl) */
function dualTrioHtml(x){
  const c = (label, a, de, mark, erg) => `<div class="fg-cell${mark ? " vt-mark" : ""}${erg ? " fg-extra" : ""}"><span class="fg-label">${label}</span>`
    + `<bdi class="fg-ar ar" dir="rtl">${a}</bdi><span class="fg-de">${de}</span>${erg ? `<span class="fg-tag">ergänzt</span>` : ""}</div>`;
  return `<div class="dual-trio">${c("Einzahl", x.s, x.de)}${c("Dual", x.d, x.deDual, true)}${c("Mehrzahl", x.p, "ab drei", false, x.pErg)}</div>`;
}
