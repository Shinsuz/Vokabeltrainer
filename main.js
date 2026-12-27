/* Satzanalyse — Grammatikregeln nach dem Madina-Buch-Schlüssel (Teil 1)
   Lektionen wie in Shins eigener Übersicht nummeriert.

   Jede Lektion hat:
     - concepts: [{ term, explanation, quelle }]   quelle = Fundstelle im deutschen
       Madina-Buch 1 (PDF-Seite = gedruckte Seite), null = Ergänzung, steht so nicht im Buch   -> Karteikarten-Modus (aktuell ungenutzt,
       da satzanalyse.html nur noch den Satzbau-Modus zeigt; Inhalt bleibt als
       Referenz/Backup erhalten)
     - questions: [...]                    -> ungenutzt, siehe oben
     - sentences: [...]                    -> Satzbau-Modus (einzig aktiver Modus)

   SATZBAU-DATENFORMAT (mehrstufig):
   Jedes Wort trägt statt einer einzelnen "role" ein "tags"-Objekt:
     { text: "هَذَا", tags: { 1: "Mubtada" } }
   Der Schlüssel ist die Analyse-EBENE (1, 2, 3, ...). Ein Wort kann auf
   mehreren Ebenen unterschiedliche Rollen haben, z. B. ein Mudaf-Wort:
     { text: "كِتَابُ", tags: { 1: "Khabar", 2: "Mudaf", 3: "Marfu" } }
   Ebene 1 ist bei JEDEM Satz Mubtada/Khabar (die beiden gehören immer
   zusammen — nie das eine ohne das andere abfragen). Höhere Ebenen
   verfeinern das: Mudaf/Mudaf ilaihi, Harful-Jarr/Majrur, Na't/Man'ut,
   Fall (Marfû'/Majrur), Geschlecht (Mudhakkar/Mu'annath) — abhängig davon,
   was in der jeweiligen Lektion bereits gelehrt wurde. Wörter ohne Eintrag
   auf der aktuellen Ebene sind in dieser Runde nicht anklickbar (Füllwort
   wie وَ, oder auf dieser Ebene bereits durch eine frühere Ebene geklärt).

   Lektion 11 (I'rab): Ebene 1 = "Mabni"/"Mu'rab"; Ebene 2 = Fall bzw. bei
   mabnī-Wörtern der Mahall ("Mahallan Marfu/Majrur/Mansub"). Angehängte
   Pronomen (هُ، هَا، كَ، تُ) stehen dort als EIGENES Wort, weil man sie für
   die Analyse abtrennt. Partikel und Vergangenheitsverben haben auf Ebene 2
   keinen Eintrag (kein Mahall) und sind dort nicht anklickbar.

   Ab Lektion 12 kommen zusätzlich verbale Sätze vor (جملة فعلية); dafür
   gibt es die Rollen "Fi'l" (Verb) und "Fa'il" (Subjekt/Täter). Das
   betonende Pronomen nach einem Possessivsuffix (z. B. هَذَا كِتَابُكَ
   أَنْتَ) wird NICHT als eigene Rolle abgefragt, sondern bleibt wie
   وَ ein nicht anklickbares Füllwort — es steht dafür kein eigener
   Fachbegriff aus dem Lehrbuch zur Verfügung.

   SUFFIX-LÜCKEN (seit Lektion 10):
   Ein Wort kann zusätzlich ein "blank"-Feld bekommen:
     { text: "كِتَابُكَ", tags: {1:"Khabar"}, blank: { options: ["كِتَابُكَ","كِتَابُهُ","كِتَابُهَا","كِتَابِي"] } }
   Bevor die Mubtada/Khabar-Zuordnung beginnt, muss dann erst aus den
   "options" die richtige (= mit word.text identische) Form gewählt werden.

   WICHTIG (grammatikalisch korrekt gehalten):
   - خَلْفَ / أَمَامَ (und ähnliche Ẓuruf wie تَحْتَ) sind KEINE echten
     Präpositionen (حرف جر), sondern fungieren selbst als Mudaf – das
     folgende Wort ist ihr Mudaf ilaihi. Nur echte Partikel wie فِي، عَلَى،
     مِنْ، إِلَى werden als Harful-Jarr (حرف جر) + Majrur (مجرور) markiert.
*/

const SATZANALYSE = {

  "1": {
    concepts: [
      {
        term: "Tanwîn",
        explanation: "Der n-Laut am Ende eines Substantivs (Tanwîn, z. B. بَيْتٌ) entspricht dem deutschen unbestimmten Artikel 'ein/eine'. Ein eigenes Wort dafür gibt es im Arabischen nicht.",
        quelle: "Lektion 1, Punkt 3, S. 6"
      },
      {
        term: "Fragepartikel أَ",
        explanation: "Wird أَ vor einen Aussagesatz gesetzt, wird daraus eine Ja/Nein-Frage: هَذَا بَيْتٌ. (Dies ist ein Haus.) → أَهَذَا بَيْتٌ؟ (Ist dies ein Haus?)",
        quelle: "Lektion 1, Punkt 4, S. 6"
      },
      {
              "term": "هَذَا – ohne erstes Alif geschrieben",
              "explanation": "هَذَا wird 'hâdhâ' gesprochen, also mit langem â nach dem ه – dieses erste Alif wird aber nicht geschrieben.",
              "quelle": "Lektion 1, Merke 1, S. 6"
      },
      {
              "term": "Fragen: مَا هَذَا؟ und مَنْ هَذَا؟",
              "explanation": "مَا هَذَا؟ (Was ist dies?) fragt nach Dingen, مَنْ هَذَا؟ (Wer ist dies?) nach Personen. Auf eine أَ-Frage antwortet man mit نَعَمْ (ja) oder لَا (nein): أَهَذَا بَيْتٌ؟ – نَعَمْ، هَذَا بَيْتٌ. / لَا، هَذَا مَسْجِدٌ.",
              "quelle": "Lektion 1, S. 6"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Was drückt das Tanwîn (der n-Laut) am Ende eines arabischen Substantivs aus?",
        choices: ["den bestimmten Artikel 'der/die/das'", "den unbestimmten Artikel 'ein/eine'", "die Mehrzahl", "die Verneinung"],
        correct: "den unbestimmten Artikel 'ein/eine'"
      },
      {
        type: "tf",
        statement: "<span class='ar'>أَهَذَا بَيْتٌ؟</span> bedeutet 'Ist dies ein Haus?'",
        correct: true
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>هَذَا</span> wird mit langem â gesprochen, das erste Alif aber nicht geschrieben.",
              "correct": true
      },
      {
              "type": "mc",
              "question": "Womit fragt man nach einer Person?",
              "choices": [
                      "<span class='ar'>مَنْ هَذَا؟</span>",
                      "<span class='ar'>مَا هَذَا؟</span>",
                      "<span class='ar'>أَهَذَا؟</span>",
                      "<span class='ar'>أَيْنَ هَذَا؟</span>"
              ],
              "correct": "<span class='ar'>مَنْ هَذَا؟</span>",
              "explanation": "مَنْ = wer (Personen), مَا = was (Dinge)."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"وَلَدٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Junge." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Haus." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Student." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مَسْجِدٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Moschee." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كِتَابٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Buch." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"قَلَمٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Stift." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كَلْبٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Hund." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"حِصَانٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Pferd." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"رَجُلٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Mann." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَابٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Tür." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مِفْتَاحٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Schlüssel." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"جَمَلٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Kamel." }
    ]
  },

  "2": {
    concepts: [
      {
        term: "Bestimmter Artikel ال",
        explanation: "Wird 'al' vor ein Substantiv gestellt, entspricht es dem deutschen 'der/die/das'. Das Tanwîn (unbestimmter Artikel) entfällt dann: بَيْتٌ (ein Haus) → الْبَيْتُ (das Haus).",
        quelle: "Lektion 3, S. 9"
      },
      {
        term: "Hamzatu l-wasl",
        explanation: "Das 'a' von 'al' wird nur ausgesprochen, wenn kein Wort davorsteht. Nach وَ ('und') entfällt es: وَالْبَيْتُ wird 'wa l-baitu' ausgesprochen, nicht 'wa al-baitu'.",
        quelle: "Lektion 3, S. 9–10"
      },
      {
        term: "Adjektive ohne Tanwîn-Regel",
        explanation: "Adjektive wie مَفْتُوحٌ ('offen') oder مَكْسُورٌ ('kaputt') folgen der Tanwîn-Regel nicht wie normale Substantive – sie behalten ihr eigenes Muster unabhängig vom Artikel des Substantivs, das sie beschreiben.",
        quelle: "Lektion 3, Merke, S. 10"
      },
      {
              "term": "ذَلِكَ – das, jenes",
              "explanation": "ذَلِكَ bedeutet 'das (dort), jenes'. Gesprochen 'dhâlika', aber ohne das Alif nach ذ geschrieben: هَذَا بَيْتٌ وَذَلِكَ مَسْجِدٌ (Dies ist ein Haus und jenes ist eine Moschee).",
              "quelle": "Lektion 2, S. 8 und Merke 1"
      },
      {
              "term": "وَ – und",
              "explanation": "وَ ('und') wird immer mit dem folgenden Wort zusammengeschrieben: وَذَلِكَ، وَالْبَيْتُ.",
              "quelle": "Lektion 2, Merke 2, S. 8"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie verändert sich <span class='ar'>بَيْتٌ</span> (ein Haus), wenn man den bestimmten Artikel davorsetzt?",
        choices: ["<span class='ar'>بَيْتٌ</span> bleibt gleich", "<span class='ar'>الْبَيْتُ</span> – Tanwîn entfällt", "<span class='ar'>بَيْتٌال</span>", "<span class='ar'>الْبَيْتٌ</span> – Tanwîn bleibt"],
        correct: "<span class='ar'>الْبَيْتُ</span> – Tanwîn entfällt"
      },
      {
        type: "tf",
        statement: "Das 'a' von 'al' wird immer ausgesprochen, egal was davorsteht.",
        correct: false,
        explanation: "Steht ein Wort davor (z. B. وَ), entfällt das 'a' in der Aussprache – das nennt man Hamzatu l-wasl."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>وَ</span> wird als eigenes Wort mit Abstand zum nächsten Wort geschrieben.",
              "correct": false,
              "explanation": "وَ wird immer mit dem folgenden Wort zusammengeschrieben (Lektion 2, Merke 2)."
      },
      {
              "type": "mc",
              "question": "Wie spricht man <span class='ar'>ذَلِكَ</span> aus?",
              "choices": [
                      "dhâlika",
                      "dhalika",
                      "dâlika",
                      "dhâlik"
              ],
              "correct": "dhâlika",
              "explanation": "Gesprochen mit langem â – geschrieben ohne Alif."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"بَيْتٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"مَسْجِدٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Haus, und das ist eine Moschee." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"إِمَامٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"طَالِبٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Imam, und das ist ein Student." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"سُكَّرٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"لَبَنٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist Zucker, und das ist Milch." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"حَجَرٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"قَلَمٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Stein, und das ist ein Stift." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"كِتَابٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"مِفْتَاحٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Buch, und das ist ein Schlüssel." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"وَلَدٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"رَجُلٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Junge, und das ist ein Mann." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"مَسْجِدٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"بَيْتٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist eine Moschee, und das ist ein Haus." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"طَبِيبٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"تَاجِرٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Arzt, und das ist ein Händler." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"كَلْبٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"حِمَارٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Hund, und das ist ein Esel." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"حَجَرٌ", tags:{1:"Khabar",2:"Unbestimmt"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"سُكَّرٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies ist ein Stein, und das ist Zucker." }
    ]
  },

  "3": {
    concepts: [
      {
        term: "Sonnenbuchstaben",
        explanation: "Vor den 14 Sonnenbuchstaben (z. B. ت ن ر س) wird das 'l' von 'al' an den folgenden Buchstaben assimiliert. Geschrieben bleibt 'al' stehen, aber ausgesprochen wird nur der doppelte Buchstabe: الشَّمْسُ = ash-shamsu.",
        quelle: "Lektion 3, S. 9"
      },
      {
        term: "Mondbuchstaben",
        explanation: "Vor den 14 Mondbuchstaben (z. B. ب و م ك) findet keine Assimilation statt. الْقَمَرُ wird ganz normal al-qamaru ausgesprochen.",
        quelle: "Lektion 3, S. 9"
      },
      {
        term: "Erkennungszeichen Shadda",
        explanation: "Bei Sonnenbuchstaben zeigt ein Shadda auf dem ersten Buchstaben des Wortes die Assimilation an, auch wenn 'al' im Schriftbild unverändert bleibt.",
        quelle: "Lektion 3, S. 9"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie wird <span class='ar'>الشَّمْسُ</span> (die Sonne) ausgesprochen?",
        choices: ["al-shamsu", "ash-shamsu", "al-samsu", "asch-al-shamsu"],
        correct: "ash-shamsu",
        explanation: "ش ist ein Sonnenbuchstabe, das 'l' von 'al' wird an ihn assimiliert."
      },
      {
        type: "tf",
        statement: "<span class='ar'>الْقَمَرُ</span> (der Mond) wird 'al-qamaru' ausgesprochen, weil ق ein Mondbuchstabe ist.",
        correct: true
      }
    ],
    sentences: [
      { words: [{text:"الْبَابُ", tags:{1:"Mubtada"}}, {text:"مَفْتُوحٌ", tags:{1:"Khabar"}}], translation: "Die Tür ist offen." },
      { words: [{text:"الْقَلَمُ", tags:{1:"Mubtada"}}, {text:"مَكْسُورٌ", tags:{1:"Khabar"}}], translation: "Der Stift ist kaputt." },
      { words: [{text:"الرَّجُلُ", tags:{1:"Mubtada"}}, {text:"غَنِيٌّ", tags:{1:"Khabar"}}], translation: "Der Mann ist reich." },
      { words: [{text:"الْوَلَدُ", tags:{1:"Mubtada"}}, {text:"فَقِيرٌ", tags:{1:"Khabar"}}], translation: "Der Junge ist arm." },
      { words: [{text:"الطَّالِبُ", tags:{1:"Mubtada"}}, {text:"طَوِيلٌ", tags:{1:"Khabar"}}], translation: "Der Student ist groß." },
      { words: [{text:"الْبَيْتُ", tags:{1:"Mubtada"}}, {text:"قَدِيمٌ", tags:{1:"Khabar"}}], translation: "Das Haus ist alt." },
      { words: [{text:"الشَّمْسُ", tags:{1:"Mubtada"}}, {text:"حَارَّةٌ", tags:{1:"Khabar"}}], translation: "Die Sonne ist heiß." },
      { words: [{text:"الْقَمَرُ", tags:{1:"Mubtada"}}, {text:"بَعِيدٌ", tags:{1:"Khabar"}}], translation: "Der Mond ist fern." },
      { words: [{text:"النَّجْمُ", tags:{1:"Mubtada"}}, {text:"صَغِيرٌ", tags:{1:"Khabar"}}], translation: "Der Stern ist klein." },
      { words: [{text:"الدِّيكُ", tags:{1:"Mubtada"}}, {text:"جَالِسٌ", tags:{1:"Khabar"}}], translation: "Der Hahn sitzt." },
      { words: [{text:"الطَّالِبُ", tags:{1:"Mubtada"}}, {text:"وَاقِفٌ", tags:{1:"Khabar"}}], translation: "Der Student steht." },
      { words: [{text:"الْقَلَمُ", tags:{1:"Mubtada"}}, {text:"جَدِيدٌ", tags:{1:"Khabar"}}], translation: "Der Stift ist neu." }
    ]
  },

  "4": {
    concepts: [
      {
        term: "Nominativ (marfû')",
        explanation: "Die normale Endung eines Substantivs ist '-u' (Damma). Das ist der Nominativ, z. B. الْبَيْتُ جَدِيدٌ (Das Haus ist neu).",
        quelle: "Lektion 4, Punkt 1, S. 13"
      },
      {
        term: "Genitiv nach Präposition (majrûr)",
        explanation: "Nach einer Präposition ändert sich die Endung zu '-i' (Kasra), z. B. فِي الْبَيْتِ (in dem Haus), عَلَى الْمَكْتَبِ (auf dem Schreibtisch).",
        quelle: "Lektion 4, Punkt 1, S. 13"
      },
      {
        term: "هُوَ / هِيَ",
        explanation: "هُوَ ('er/es') steht für männliche, هِيَ ('sie/es') für weibliche Substantive – egal ob Mensch, Tier oder Sache.",
        quelle: "Lektion 4, Punkt 2, S. 14"
      },
      {
              "term": "فِي vor ال: kurzes i",
              "explanation": "فِي hat ein langes î. Folgt ال, wird es kurz gesprochen: fî + al-baiti → fi l-baiti (فِي الْبَيْتِ), weil im Arabischen auf einen langen Vokal kein vokalloser Konsonant folgt.",
              "quelle": "Lektion 4, Punkt 1, S. 13"
      },
      {
              "term": "Weiblich – meist mit ة",
              "explanation": "Die meisten weiblichen Substantive enden auf ة (Ta marbûta), einige aber nicht. Ob ein Wort männlich oder weiblich ist, lernt man deshalb mit.",
              "quelle": "Lektion 4, Punkt 2, S. 14"
      },
      {
              "term": "Eigennamen und Tanwîn",
              "explanation": "Bei Eigennamen bedeutet das Tanwîn nicht 'ein': حَامِدٌ heißt einfach 'Hamid', nicht 'ein Hamid'. Weibliche Namen haben gar kein Tanwîn: آمِنَةُ، مَرْيَمُ.",
              "quelle": "Lektion 4, Merke 1–2, S. 15"
      },
      {
              "term": "مِنْ und إِلَى",
              "explanation": "مِنْ heißt 'von, aus', إِلَى heißt 'nach, zu'. Das Nomen danach steht im Genitiv: مِنَ الْمَسْجِدِ، إِلَى الْمَدْرَسَةِ. Vor ال wird مِنْ zu مِنَ.",
              "quelle": "Lektion 4A, S. 16–17"
      },
      {
              "term": "أَنَا und أَنْتَ",
              "explanation": "أَنَا ('ich') gilt für Männer und Frauen: أَنَا مُحَمَّدٌ، أَنَا آمِنَةُ. أَنْتَ ('du') ist hier nur männlich – die weibliche Form und die Plurale kommen später.",
              "quelle": "Lektion 4A, S. 16"
      },
      {
              "term": "ذَهَبَ – das 'er' fällt weg",
              "explanation": "ذَهَبَ heißt 'er ging'. Folgt das Subjekt als Nomen, fällt das 'er' weg: أَيْنَ بِلَالٌ؟ ذَهَبَ إِلَى الْمَسْجِدِ. – ذَهَبَ بِلَالٌ إِلَى الْمَسْجِدِ (Bilal ging zur Moschee).",
              "quelle": "Lektion 4A, S. 16"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welche Endung bekommt ein Substantiv nach einer Präposition wie <span class='ar'>فِي</span> oder <span class='ar'>عَلَى</span>?",
        choices: ["-u (Damma)", "-i (Kasra)", "-a (Fatha)", "keine Endung"],
        correct: "-i (Kasra)"
      },
      {
        type: "tf",
        statement: "<span class='ar'>هُوَ</span> wird für weibliche Substantive verwendet.",
        correct: false,
        explanation: "هُوَ steht für männliche, هِيَ für weibliche Substantive."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>حَامِدٌ</span> bedeutet 'ein Hamid'.",
              "correct": false,
              "explanation": "Bei Namen bedeutet das Tanwîn nicht 'ein' (Lektion 4, Merke 1)."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>مَرْيَمُ</span> hat kein Tanwîn, weil es ein weiblicher Name ist.",
              "correct": true
      },
      {
              "type": "mc",
              "question": "Wie spricht man <span class='ar'>فِي الْبَيْتِ</span>?",
              "choices": [
                      "fi l-baiti",
                      "fî al-baiti",
                      "fîl-baitu",
                      "fî l-baitun"
              ],
              "correct": "fi l-baiti",
              "explanation": "Vor ال wird das lange î von فِي kurz, das a von al- fällt weg."
      },
      {
              "type": "mc",
              "question": "<span class='ar'>مِنْ</span> wird vor ال zu …",
              "choices": [
                      "<span class='ar'>مِنَ</span>",
                      "<span class='ar'>مِنِ</span>",
                      "<span class='ar'>مِنُ</span>",
                      "<span class='ar'>مِنْ</span>"
              ],
              "correct": "<span class='ar'>مِنَ</span>",
              "explanation": "مِنَ الْمَسْجِدِ (aus der Moschee)."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>أَنَا</span> wird nur von Männern benutzt.",
              "correct": false,
              "explanation": "أَنَا gilt für Männer und Frauen (Lektion 4A)."
      }
    ],
    sentences: [
      { words: [{text:"بِلَالٌ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Bilâl ist in der Moschee." },
      { words: [{text:"هُوَ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"عَلَى", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْمَكْتَبِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Es ist auf dem Schreibtisch." },
      { words: [{text:"هِيَ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْبَيْتِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Sie ist im Haus." },
      { words: [{text:"الْقَلَمُ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"عَلَى", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْمَكْتَبِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Der Stift ist auf dem Schreibtisch." },
      { words: [{text:"الطَّالِبُ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Der Student ist im Klassenzimmer." },
      { words: [{text:"الْحَمَّامُ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْبَيْتِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Das Badezimmer ist im Haus." },
      { words: [{text:"هُوَ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْمَطْبَخِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Er ist in der Küche." },
      { words: [{text:"هِيَ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"عَلَى", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"السَّرِيرِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Sie (es) ist auf dem Bett." },
      { words: [{text:"الْمِفْتَاحُ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"عَلَى", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْكُرْسِيِّ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Der Schlüssel ist auf dem Stuhl." },
      { words: [{text:"الْقِطَّةُ", tags:{1:"Mubtada",2:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"الْغُرْفَةِ", tags:{1:"Khabar",2:"Majrur",3:"Majrur"}}], translation: "Die Katze ist im Zimmer." }
    ]
  },

  "5": {
    concepts: [
      {
        term: "Mudâf",
        explanation: "Das erste Wort einer Idafa-Konstruktion (das Besitztum) steht ohne jeden Artikel – weder bestimmt noch unbestimmt, z. B. كِتَابُ بِلَالٍ (Bilâls Buch).",
        quelle: "Lektion 5, Merke a), S. 18"
      },
      {
        term: "Mudâf ilaihi",
        explanation: "Das zweite Wort (der Besitzer) steht im Genitiv – entweder mit Tanwîn oder mit bestimmtem Artikel, z. B. بَيْتُ الْإِمَامِ (das Haus des Imâms).",
        quelle: "Lektion 5, Punkt 1 und Merke b), S. 18"
      },
      {
        term: "مَنْ – undeklinierbar",
        explanation: "In كِتَابُ مَنْ؟ ('Wessen Buch?') hat مَنْ keine Genitivendung, da es undeklinierbar ist – es verändert sich nie, egal welche Funktion es im Satz hat.",
        quelle: "Lektion 5, Merke c), S. 18"
      },
      {
              "term": "تَحْتَ – unter",
              "explanation": "Das Nomen nach تَحْتَ ist Mudâf ilaihi und steht im Genitiv: تَحْتَ الْمَكْتَبِ (unter dem Schreibtisch).",
              "quelle": "Lektion 5, Punkt 2, S. 19"
      },
      {
              "term": "يَا – Anrede (حَرْفُ نِدَاءٍ)",
              "explanation": "يَا ist eine Anredepartikel (Vokativpartikel), auf Arabisch حَرْفُ نِدَاءٍ (ḥarfu nidāʾin). Das Nomen danach hat nur ein Damma, kein Tanwîn: يَا مُحَمَّدُ (nicht يَا مُحَمَّدٌ).",
              "quelle": "Lektion 5, Punkt 3, S. 19"
      },
      {
              "term": "اِسْمٌ und اِبْنٌ – Hamzatu l-wasl",
              "explanation": "اِسْمٌ (Name) und اِبْنٌ (Sohn) beginnen mit Hamzatu l-wasl. Steht ein Wort davor, fällt das 'i' in der Aussprache weg: وَاسْمُ الْبِنْتِ آمِنَةُ (wa smu l-binti âminatu), أَيْنَ ابْنُ حَامِدٍ؟ (aina bnu hâmidin).",
              "quelle": "Lektion 5, Punkt 4, S. 19"
      },
      {
              "term": "Zwei Gründe für den Genitiv",
              "explanation": "In فِي غُرْفَةِ الْمُدَرِّسِ steht غُرْفَةِ im Genitiv, weil davor die Präposition فِي steht – und الْمُدَرِّسِ, weil es Mudâf ilaihi ist.",
              "quelle": "Lektion 5, Merke d), S. 19"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welche Regel gilt für den Mudâf (erstes Wort in einer Idafa-Konstruktion)?",
        choices: ["Er bekommt immer den bestimmten Artikel", "Er bekommt nie einen Artikel (weder bestimmt noch unbestimmt)", "Er bekommt immer Tanwîn", "Er steht immer im Akkusativ"],
        correct: "Er bekommt nie einen Artikel (weder bestimmt noch unbestimmt)"
      },
      {
        type: "tf",
        statement: "Der Mudâf ilaihi (Besitzer) steht immer im Genitiv.",
        correct: true
      },
      {
              "type": "mc",
              "question": "Wie ruft man Muhammad?",
              "choices": [
                      "<span class='ar'>يَا مُحَمَّدُ</span>",
                      "<span class='ar'>يَا مُحَمَّدٌ</span>",
                      "<span class='ar'>يَا مُحَمَّدِ</span>",
                      "<span class='ar'>يَا الْمُحَمَّدُ</span>"
              ],
              "correct": "<span class='ar'>يَا مُحَمَّدُ</span>",
              "explanation": "Nach يَا nur ein Damma, kein Tanwîn (Lektion 5, Punkt 3)."
      },
      {
              "type": "tf",
              "statement": "In <span class='ar'>أَيْنَ ابْنُ حَامِدٍ؟</span> wird das i von <span class='ar'>ابْن</span> nicht gesprochen.",
              "correct": true,
              "explanation": "Hamzatu l-wasl: aina bnu hâmidin."
      },
      {
              "type": "mc",
              "question": "Warum steht <span class='ar'>الْمُدَرِّسِ</span> in <span class='ar'>فِي غُرْفَةِ الْمُدَرِّسِ</span> im Genitiv?",
              "choices": [
                      "weil es Mudâf ilaihi ist",
                      "weil davor فِي steht",
                      "weil es Mubtada ist",
                      "weil es ein Name ist"
              ],
              "correct": "weil es Mudâf ilaihi ist",
              "explanation": "غُرْفَةِ ist Genitiv wegen فِي, الْمُدَرِّسِ wegen Idafa."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كِتَابُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"بِلَالٍ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist Bilâls Buch." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الْإِمَامِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist das Haus des Imâms." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مِفْتَاحُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الْبَيْتِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist der Schlüssel des Hauses." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"ابْنُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الطَّبِيبِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist der Sohn des Arztes." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"سَيَّارَةُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الْعَمِّ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist das Auto des Onkels." },
      { words: [{text:"اسْمُ", tags:{1:"Mubtada",2:"Mudaf",3:"Marfu"}}, {text:"الْبِنْتِ", tags:{1:"Mubtada",2:"Mudaf ilaihi",3:"Majrur"}}, {text:"آمِنَةُ", tags:{1:"Khabar"}}], translation: "Der Name des Mädchens ist Amina." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"قَلَمُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"حَامِدٍ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist Hâmids Stift." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"حَقِيبَةُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الطَّالِبِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist die Tasche des Studenten." },
      { words: [{text:"مَكْتَبُ", tags:{1:"Mubtada",2:"Mudaf",3:"Marfu"}}, {text:"الْمُدَرِّسِ", tags:{1:"Mubtada",2:"Mudaf ilaihi",3:"Majrur"}}, {text:"جَدِيدٌ", tags:{1:"Khabar"}}], translation: "Der Schreibtisch des Lehrers ist neu." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَابُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"الْمَسْجِدِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist die Tür der Moschee." }
    ]
  },

  "6": {
    concepts: [
      {
        term: "Feminine Endung ة",
        explanation: "Substantive werden feminin gemacht, indem am Ende ein ة angehängt wird. Der letzte Buchstabe davor bekommt ein Fatha: مُدَرِّسٌ → مُدَرِّسَةٌ.",
        quelle: "Lektion 6, Punkt 2, S. 22"
      },
      {
        term: "Eigene weibliche Formen",
        explanation: "Manche Wörter haben eine eigene, unabhängige weibliche Form statt der ة-Endung, z. B. أَخٌ (Bruder) / أُخْتٌ (Schwester), ابْنٌ (Sohn) / بِنْتٌ (Tochter).",
        quelle: "Lektion 6, Punkt 2, S. 22"
      },
      {
        term: "هَذِهِ",
        explanation: "هَذِهِ ist die weibliche Form von هَذَا. Ausgesprochen 'hâdhihi', wobei das Alif in der Schrift entfällt.",
        quelle: "Lektion 6, Punkt 1, S. 22"
      },
      {
              "term": "لِ – gehören, für",
              "explanation": "لِ bedeutet 'gehören, für' und wird mit dem Wort zusammengeschrieben: هَذَا لِبِلَالٍ (Dies gehört Bilal). Bei اللهُ fällt nur das Alif weg: لِلَّهِ (Allah gehörend). Aus لِ + الْ wird لِلْ. لِمَنْ heißt 'wessen / wem gehört': لِمَنْ هَذَا؟",
              "quelle": "Lektion 6, Punkt 3, S. 23"
      },
      {
              "term": "Körperteile: männlich oder weiblich",
              "explanation": "Körperteile, die doppelt vorkommen, sind meist weiblich – auch ohne ة: يَدٌ (Hand), رِجْلٌ (Bein), عَيْنٌ (Auge), أُذُنٌ (Ohr). Einzelne Körperteile sind männlich: رَأْسٌ (Kopf), أَنْفٌ (Nase), فَمٌ (Mund), وَجْهٌ (Gesicht).",
              "quelle": "Lektion 6, Punkt 2, S. 22–23"
      },
      {
              "term": "أَيْضًا und جِدًّا",
              "explanation": "أَيْضًا heißt 'auch': هَذَا جَمِيلٌ وَذَلِكَ أَيْضًا جَمِيلٌ. جِدًّا heißt 'sehr' und steht hinter dem Adjektiv: هَذَا كَبِيرٌ جِدًّا (Dies ist sehr groß).",
              "quelle": "Lektion 6, Punkt 4–5, S. 24"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie bildet man aus <span class='ar'>مُدَرِّسٌ</span> (ein Lehrer) die weibliche Form?",
        choices: ["<span class='ar'>مُدَرِّسٌة</span>", "<span class='ar'>مُدَرِّسَةٌ</span>", "<span class='ar'>مُدَرِّسِينٌ</span>", "<span class='ar'>الْمُدَرِّسٌ</span>"],
        correct: "<span class='ar'>مُدَرِّسَةٌ</span>"
      },
      {
        type: "tf",
        statement: "Jedes weibliche Substantiv im Arabischen endet auf ة.",
        correct: false,
        explanation: "Manche weiblichen Wörter (z. B. أُخْتٌ – Schwester) haben eine eigene Form ohne ة-Endung."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>عَيْنٌ</span> (Auge) ist weiblich, obwohl es kein ة hat.",
              "correct": true,
              "explanation": "Doppelt vorhandene Körperteile sind meist weiblich."
      },
      {
              "type": "tf",
              "statement": "<span class='ar'>رَأْسٌ</span> (Kopf) ist weiblich.",
              "correct": false,
              "explanation": "Einzelne Körperteile sind männlich."
      },
      {
              "type": "mc",
              "question": "Wie heißt 'Dies ist sehr groß'?",
              "choices": [
                      "<span class='ar'>هَذَا كَبِيرٌ جِدًّا</span>",
                      "<span class='ar'>هَذَا جِدًّا كَبِيرٌ</span>",
                      "<span class='ar'>هَذَا أَيْضًا كَبِيرٌ</span>",
                      "<span class='ar'>جِدًّا هَذَا كَبِيرٌ</span>"
              ],
              "correct": "<span class='ar'>هَذَا كَبِيرٌ جِدًّا</span>",
              "explanation": "جِدًّا steht hinter dem Adjektiv."
      },
      {
              "type": "mc",
              "question": "Wie schreibt man 'Allah gehörend'?",
              "choices": [
                      "<span class='ar'>لِلَّهِ</span>",
                      "<span class='ar'>لِاللَّهِ</span>",
                      "<span class='ar'>لِلْاللَّهِ</span>",
                      "<span class='ar'>لَلَّهِ</span>"
              ],
              "correct": "<span class='ar'>لِلَّهِ</span>",
              "explanation": "Nur das Alif fällt weg (Lektion 6, Punkt 3)."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"وَلَدٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"بِنْتٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Junge, und dies ist ein Mädchen." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"يَدٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"رَأْسٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Hand, und dies ist ein Kopf." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"عَيْنٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَنْفٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Auge, und dies ist eine Nase." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مُدَرِّسٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Lehrerin, und dies ist ein Lehrer." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"بِنْتٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"وَلَدٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Mädchen, und dies ist ein Junge." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"قِطَّةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كَلْبٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Katze, und dies ist ein Hund." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"رِجْلٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"فَمٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Bein, und dies ist ein Mund." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"أُخْتٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَخٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Schwester, und dies ist ein Bruder." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"ثَلَّاجَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مِكْوَاةٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Kühlschrank, und dies ist ein Bügeleisen." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"فَمٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"عَيْنٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Mund, und dies ist ein Auge." }
    ]
  },

  "7": {
    concepts: [
      {
        term: "تِلْكَ",
        explanation: "تِلْكَ ('jene/das dort') ist die weibliche Form von ذَلِكَ ('jener/das dort', maskulin).",
        quelle: "Lektion 7, S. 26"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welches Wort ist die weibliche Form von <span class='ar'>ذَلِكَ</span>?",
        choices: ["<span class='ar'>هَذِهِ</span>", "<span class='ar'>تِلْكَ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>أُولَئِكَ</span>"],
        correct: "<span class='ar'>تِلْكَ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>هَذِهِ آمِنَةُ، وَتِلْكَ مَرْيَمُ.</span> bedeutet 'Dies ist Amina, und das ist Maryam.'",
        correct: true
      }
    ],
    sentences: [
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"آمِنَةُ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"مَرْيَمُ", tags:{1:"Khabar"}}], translation: "Dies ist Amina, und das ist Maryam." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بِلَالٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"حَامِدٌ", tags:{1:"Khabar"}}], translation: "Dies ist Bilâl, und das ist Hâmid." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"دَجَاجَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"بَطَّةٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Henne, und das ist eine Ente." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"نَاقَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"بَطَّةٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Kamelstute, und das ist eine Ente." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مُؤَذِّنٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"طَبِيبٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Muezzin, und das ist ein Arzt." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مُمَرِّضَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَةٌ", tags:{1:"Khabar"}}], translation: "Dies ist eine Krankenschwester, und das ist eine Lehrerin." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"قَلَمٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"كِتَابٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Stift, und das ist ein Buch." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"بَيْضَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"دَجَاجَةٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Ei, und das ist eine Henne." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Student, und das ist ein Lehrer." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مِرْوَحَةٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"سَاعَةٌ", tags:{1:"Khabar"}}], translation: "Dies ist ein Ventilator, und das ist eine Uhr." }
    ]
  },

  "8": {
    concepts: [
      {
        term: "Demonstrativ + bestimmtes Substantiv",
        explanation: "هَذَا الْكِتَابُ bedeutet nur 'dies Buch' – noch kein vollständiger Satz. Erst mit einem Prädikat wird daraus ein Satz: هَذَا الْكِتَابُ جَدِيدٌ (Dies Buch ist neu).",
        quelle: "Lektion 8, Punkt 1, S. 27"
      },
      {
        term: "Langes Alif ohne Endung",
        explanation: "An Substantive, die auf ein langes 'â' enden (z. B. أَمْرِيكَا), wird keine Fallendung angehängt – sie bleiben in jedem Fall unverändert.",
        quelle: "Lektion 8, Punkt 2, S. 27–28"
      },
      {
              "term": "أَمَامَ und خَلْفَ",
              "explanation": "أَمَامَ (vor) und خَلْفَ (hinter): Das Nomen danach hat eine Kasra-Endung: الْبَيْتُ خَلْفَ الْمَسْجِدِ (Das Haus ist hinter der Moschee).",
              "quelle": "Lektion 8, Punkt 3, S. 28"
      },
      {
              "term": "جَلَسَ – er saß",
              "explanation": "أَيْنَ جَلَسَ مُحَمَّدٌ؟ (Wo saß Muhammad?) – جَلَسَ أَمَامَ الْمُدَرِّسِ (Er saß vor dem Lehrer).",
              "quelle": "Lektion 8, Punkt 4, S. 28"
      },
      {
              "term": "ى am Wortende (Alif maqsûra)",
              "explanation": "Das ى am Wortende, das wie ein Alif gesprochen wird, hat keine Punkte: عَلَى ('alâ). Anders das ي in فِي (fî) – das hat Punkte.",
              "quelle": "Lektion 8, Wörter, S. 29"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Was bedeutet <span class='ar'>هَذَا الْكِتَابُ جَدِيدٌ</span>?",
        choices: ["Dies ist ein Buch.", "Dies Buch ist neu.", "Das ist neu.", "Ist dies ein Buch?"],
        correct: "Dies Buch ist neu."
      },
      {
        type: "tf",
        statement: "<span class='ar'>هَذَا الْكِتَابُ</span> allein ist bereits ein vollständiger Satz.",
        correct: false,
        explanation: "Es fehlt ein Prädikat (eine Satzaussage), um daraus einen vollständigen Satz zu machen."
      },
      {
              "type": "tf",
              "statement": "Nach <span class='ar'>خَلْفَ</span> hat das Nomen eine Kasra-Endung.",
              "correct": true
      },
      {
              "type": "mc",
              "question": "Welche Schreibung ist richtig für 'auf'?",
              "choices": [
                      "<span class='ar'>عَلَى</span>",
                      "<span class='ar'>عَلَي</span>",
                      "<span class='ar'>عَلَا</span>",
                      "<span class='ar'>عَلِي</span>"
              ],
              "correct": "<span class='ar'>عَلَى</span>",
              "explanation": "ى ohne Punkte, gesprochen wie Alif."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"الْكِتَابُ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"جَدِيدٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dies Buch ist neu." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"الرَّجُلُ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"مُهَنْدِسٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Jener Mann ist ein Ingenieur." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"السَّاعَةُ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"جَمِيلَةٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Diese Uhr ist schön." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"الْمُمَرِّضَةُ", tags:{1:"Mubtada"}}, {text:"مِنَ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْيَابَانِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Jene Krankenschwester ist aus Japan." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"الْبَيْتُ", tags:{1:"Mubtada"}}, {text:"خَلْفَ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْمَسْجِدِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies Haus ist hinter der Moschee." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"أَمْرِيكَا", tags:{1:"Khabar"}}], translation: "Dies ist Amerika." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"الْوَلَدُ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"مُجْتَهِدٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Dieser Junge ist fleißig." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"الطَّالِبُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Jener Student ist im Klassenzimmer." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"الْمَدْرَسَةُ", tags:{1:"Mubtada",2:"Bestimmt"}}, {text:"كَبِيرَةٌ", tags:{1:"Khabar",2:"Unbestimmt"}}], translation: "Diese Schule ist groß." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"الْبَيْتُ", tags:{1:"Mubtada"}}, {text:"أَمَامَ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"السُّوقِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Jenes Haus ist vor dem Markt." }
    ]
  },

  "9a": {
    concepts: [
      {
        term: "Adjektiv nach dem Substantiv",
        explanation: "Im Arabischen steht das Adjektiv (نعت) NACH dem Substantiv (منعوت), das es näher bestimmt – anders als im Deutschen: بَيْتٌ جَدِيدٌ (ein neues Haus).",
        quelle: "Lektion 9 Teil A, Punkt 1, S. 30"
      },
      {
        term: "Übereinstimmung im Geschlecht",
        explanation: "Das Adjektiv stimmt im Geschlecht mit dem Substantiv überein: وَلَدٌ صَغِيرٌ (ein kleiner Junge) / بِنْتٌ صَغِيرَةٌ (ein kleines Mädchen).",
        quelle: "Lektion 9 Teil A, Punkt 1, S. 30"
      },
      {
        term: "Übereinstimmung in Bestimmtheit",
        explanation: "Ist das Substantiv bestimmt (mit ال), muss auch das Adjektiv bestimmt sein: الْمُدَرِّسُ الْجَدِيدُ (der neue Lehrer).",
        quelle: "Lektion 9 Teil A, Punkt 1, S. 30"
      },
      {
        term: "Übereinstimmung im Fall",
        explanation: "Das Adjektiv steht immer im gleichen grammatikalischen Fall (Nominativ/Genitiv/Akkusativ) wie das Substantiv, das es beschreibt.",
        quelle: "Lektion 9 Teil A, Punkt 1, S. 30"
      },
      {
              "term": "Adjektive auf ـَانُ – ohne Tanwîn",
              "explanation": "Adjektive, die auf 'ân' enden, haben kein Tanwîn: كَسْلَانُ (faul), جَوْعَانُ (hungrig), عَطْشَانُ (durstig), غَضْبَانُ (ärgerlich), مَلْآنُ (voll).",
              "quelle": "Lektion 9 Teil A, Punkt 2, S. 31"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wo steht das Adjektiv im arabischen Satz im Vergleich zum Substantiv?",
        choices: ["Davor, wie im Deutschen", "Danach", "Es gibt keine feste Regel", "Am Satzende, unabhängig vom Substantiv"],
        correct: "Danach"
      },
      {
        type: "mc",
        question: "Welche Form ist korrekt für 'der neue Lehrer' (bestimmt)?",
        choices: ["<span class='ar'>مُدَرِّسٌ جَدِيدٌ</span>", "<span class='ar'>الْمُدَرِّسُ جَدِيدٌ</span>", "<span class='ar'>الْمُدَرِّسُ الْجَدِيدُ</span>", "<span class='ar'>مُدَرِّسٌ الْجَدِيدُ</span>"],
        correct: "<span class='ar'>الْمُدَرِّسُ الْجَدِيدُ</span>",
        explanation: "Ist das Substantiv bestimmt, muss auch das Adjektiv den bestimmten Artikel bekommen."
      },
      {
        type: "tf",
        statement: "Das Adjektiv muss immer im gleichen grammatikalischen Fall stehen wie das Substantiv, das es beschreibt.",
        correct: true
      },
      {
              "type": "mc",
              "question": "Welche Form ist richtig?",
              "choices": [
                      "<span class='ar'>هُوَ كَسْلَانُ</span>",
                      "<span class='ar'>هُوَ كَسْلَانٌ</span>",
                      "<span class='ar'>هُوَ كَسْلَانِ</span>",
                      "<span class='ar'>هُوَ الْكَسْلَانٌ</span>"
              ],
              "correct": "<span class='ar'>هُوَ كَسْلَانُ</span>",
              "explanation": "Adjektive auf ـَانُ haben kein Tanwîn."
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتٌ", tags:{1:"Khabar",2:"Man'ut",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}, {text:"جَدِيدٌ", tags:{1:"Khabar",2:"Na't",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist ein neues Haus." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"بِنْتٌ", tags:{1:"Khabar",2:"Man'ut",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}, {text:"صَغِيرَةٌ", tags:{1:"Khabar",2:"Na't",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist ein kleines Mädchen." },
      { words: [{text:"بِلَالٌ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسٌ", tags:{1:"Khabar",2:"Man'ut",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}, {text:"جَدِيدٌ", tags:{1:"Khabar",2:"Na't",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}], translation: "Bilâl ist ein neuer Lehrer." },
      { words: [{text:"الْمُدَرِّسُ", tags:{1:"Mubtada",2:"Man'ut",3:"Mudhakkar",4:"Bestimmt",5:"Marfu"}}, {text:"الْجَدِيدُ", tags:{1:"Mubtada",2:"Na't",3:"Mudhakkar",4:"Bestimmt",5:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Khabar",2:"Majrur",5:"Majrur"}}], translation: "Der neue Lehrer ist im Klassenzimmer." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"وَلَدٌ", tags:{1:"Khabar",2:"Man'ut",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}, {text:"صَغِيرٌ", tags:{1:"Khabar",2:"Na't",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist ein kleiner Junge." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"سَيَّارَةٌ", tags:{1:"Khabar",2:"Man'ut",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}, {text:"جَدِيدَةٌ", tags:{1:"Khabar",2:"Na't",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist ein neues Auto." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"رَجُلٌ", tags:{1:"Khabar",2:"Man'ut",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}, {text:"طَوِيلٌ", tags:{1:"Khabar",2:"Na't",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}], translation: "Jener ist ein großer Mann." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar",2:"Man'ut",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}, {text:"مُجْتَهِدٌ", tags:{1:"Khabar",2:"Na't",3:"Mudhakkar",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist ein fleißiger Student." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مَدِينَةٌ", tags:{1:"Khabar",2:"Man'ut",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}, {text:"جَمِيلَةٌ", tags:{1:"Khabar",2:"Na't",3:"Muannath",4:"Unbestimmt",5:"Marfu"}}], translation: "Dies ist eine schöne Stadt." },
      { words: [{text:"الْبِنْتُ", tags:{1:"Mubtada",2:"Man'ut",3:"Muannath",4:"Bestimmt",5:"Marfu"}}, {text:"الصَّغِيرَةُ", tags:{1:"Mubtada",2:"Na't",3:"Muannath",4:"Bestimmt",5:"Marfu"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْبَيْتِ", tags:{1:"Khabar",2:"Majrur",5:"Majrur"}}], translation: "Das kleine Mädchen ist im Haus." }
    ]
  },

  "9b": {
    concepts: [
      {
        term: "الَّذِي / الَّتِي — Relativpronomen",
        explanation: "الَّذِي ('der, welcher') wird für ein einzelnes männliches Substantiv verwendet, الَّتِي ('die, welche') für ein einzelnes weibliches. Das Bezugswort davor muss bestimmt sein (mit ال).",
        quelle: "Lektion 9 Teil B, Punkt 2, S. 33"
      },
      {
        term: "Relativsatz als erweiterte Beschreibung",
        explanation: "Ein Relativsatz mit الَّذِي/الَّتِي funktioniert wie ein ausführliches Adjektiv: Bezugswort + Relativpronomen + Beschreibung bilden zusammen den Mubtada (oder Teil des Khabar), z. B. الْبَيْتُ الَّذِي أَمَامَ الْمَسْجِدِ (das Haus, das vor der Moschee ist).",
        quelle: "Lektion 9 Teil B, Punkt 2, S. 33 – Satzanalyse ergänzt"
      },
      {
        term: "Relativsatz = Na't, Bezugswort = Man'ut",
        explanation: "Grammatikalisch fungiert der gesamte Relativsatz (الَّذِي + Beschreibung) wie ein Na't (Adjektiv) zum Bezugswort davor, das dann Man'ut ist – genau wie bei einem einfachen Adjektiv, nur ausführlicher. Das Relativpronomen selbst ist der Kopf dieses Na't-Satzes.",
        quelle: "Lektion 9 Teil B, Punkt 2, S. 33 – Satzanalyse ergänzt"
      },
      {
        term: "لـ + ال",
        explanation: "Wird die Präposition لـ ('gehören zu') mit einem Wort verbunden, das den Artikel ال trägt, entfällt das Alif von ال in der Schrift: لِلْإِمَامِ statt لِالْإِمَامِ.",
        quelle: "Lektion 9 Teil B, Punkt 3, S. 33"
      },
      {
        term: "عِنْدَ — 'bei, mit'",
        explanation: "عِنْدَ bedeutet 'bei' oder 'mit'. Das folgende Substantiv steht im Genitiv (Kasra): الْمُدَرِّسُ عِنْدَ الْمُدِيرِ (Der Lehrer ist beim Direktor).",
        quelle: "Lektion 9 Teil B, Punkt 4, S. 33"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welches Relativpronomen passt zu einem weiblichen Substantiv wie <span class='ar'>السَّاعَةُ</span>?",
        choices: ["<span class='ar'>الَّذِي</span>", "<span class='ar'>الَّتِي</span>", "<span class='ar'>هَذِهِ</span>", "<span class='ar'>تِلْكَ</span>"],
        correct: "<span class='ar'>الَّتِي</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>الَّذِي</span> wird für weibliche Substantive verwendet.",
        correct: false,
        explanation: "الَّذِي ist die männliche Form, الَّتِي die weibliche."
      },
      {
        type: "tf",
        statement: "Das Bezugswort vor einem Relativpronomen muss bestimmt sein (mit ال).",
        correct: true
      }
    ],
    sentences: [
      { words: [{text:"الرَّجُلُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"فِي", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"إِمَامٌ", tags:{1:"Khabar"}}], translation: "Der Mann, der in der Moschee ist, ist ein Imam." },
      { words: [{text:"الْبَيْتُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"أَمَامَ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf"}}, {text:"الْمَسْجِدِ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf ilaihi"}}, {text:"جَمِيلٌ", tags:{1:"Khabar"}}], translation: "Das Haus, das vor der Moschee ist, ist schön." },
      { words: [{text:"السَّاعَةُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّتِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"عَلَى", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْمَكْتَبِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"جَدِيدَةٌ", tags:{1:"Khabar"}}], translation: "Die Uhr, die auf dem Schreibtisch ist, ist neu." },
      { words: [{text:"الطَّالِبُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"فِي", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"مُجْتَهِدٌ", tags:{1:"Khabar"}}], translation: "Der Student, der im Klassenzimmer ist, ist fleißig." },
      { words: [{text:"السَّيَّارَةُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّتِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"أَمَامَ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf"}}, {text:"الْبَيْتِ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf ilaihi"}}, {text:"جَدِيدَةٌ", tags:{1:"Khabar"}}], translation: "Das Auto, das vor dem Haus ist, ist neu." },
      { words: [{text:"الْكِتَابُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"عَلَى", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْمَكْتَبِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"قَدِيمٌ", tags:{1:"Khabar"}}], translation: "Das Buch, das auf dem Schreibtisch ist, ist alt." },
      { words: [{text:"الْقَلَمُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"فِي", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْحَقِيبَةِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"جَدِيدٌ", tags:{1:"Khabar"}}], translation: "Der Stift, der in der Tasche ist, ist neu." },
      { words: [{text:"الْبِنْتُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّتِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"فِي", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"صَغِيرَةٌ", tags:{1:"Khabar"}}], translation: "Das Mädchen, das im Klassenzimmer ist, ist klein." },
      { words: [{text:"الْوَلَدُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"خَلْفَ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf"}}, {text:"الْبَيْتِ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf ilaihi"}}, {text:"مُجْتَهِدٌ", tags:{1:"Khabar"}}], translation: "Der Junge, der hinter dem Haus ist, ist fleißig." },
      { words: [{text:"الْمَسْجِدُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّذِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"أَمَامَ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf"}}, {text:"السُّوقِ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf ilaihi"}}, {text:"كَبِيرٌ", tags:{1:"Khabar"}}], translation: "Die Moschee, die vor dem Markt ist, ist groß." }
    ]
  },

  "10": {
    concepts: [
      {
        term: "Possessivsuffixe",
        explanation: "Die besitzanzeigenden Fürwörter كَ (dein, mask.), هُ (sein), هَا (ihr) und ي (mein) sind keine eigenständigen Wörter, sondern werden als Suffix an das Substantiv angehängt: كِتَابُكَ (dein Buch), كِتَابُهُ (sein Buch), كِتَابُهَا (ihr Buch), كِتَابِي (mein Buch, aus kitābu-i entstanden).",
        quelle: "Lektion 10, Punkt 1, S. 35"
      },
      {
        term: "Eingeschobenes و bei أَب und أَخ",
        explanation: "Werden أَبٌ (Vater) oder أَخٌ (Bruder) zum Mudâf (z. B. mit einem Possessivsuffix oder einem folgenden Substantiv), wird ein zusätzliches و eingeschoben: أَخُوكَ (dein Bruder, nicht أَخْكَ), أَبُوهُ (sein Vater, nicht أَبْهُ), أَبُو مُحَمَّدٍ (Muhammads Vater). Bei 'mein' (ي) entfällt dieses و: أَخِي, أَبِي.",
        quelle: "Lektion 10, Punkt 2, S. 35"
      },
      {
        term: "عِنْدَ für Besitz",
        explanation: "عِنْدَ bedeutet wörtlich 'bei', wird aber auch benutzt, um Besitz auszudrücken, vor allem bei Dingen, die trennbar sind: عِنْدِي قَلَمٌ (Ich habe einen Stift, wörtlich: Bei mir ist ein Stift).",
        quelle: "Lektion 10, Punkt 3, S. 36"
      },
      {
        term: "لِ + Pronomen — Fatha außer bei 'mir'",
        explanation: "Die Präposition لِ ('gehören') bekommt vor einem Pronomen ein Fatha: لَكَ (gehört dir), لَهُ (gehört ihm), لَهَا (gehört ihr). Ausnahme: لِي (gehört mir) bekommt ein Kasra. لِ wird für Dinge benutzt, die untrennbar sind — Verwandtschaftsverhältnisse und Körperteile: لِي أَخٌ (ich habe einen Bruder), لِي فَمٌ (ich habe einen Mund). عِنْدِي أَخٌ wäre hier falsch.",
        quelle: "Lektion 10, Punkt 4, S. 36"
      },
      {
        term: "عِنْدَ vs. مَعَ",
        explanation: "الْمُدَرِّسُ عِنْدَ الْمُدِيرِ bedeutet, dass der Lehrer zum Büro des Direktors gegangen ist und dort mit ihm zusammen ist — ein fester Ort. الْمُدَرِّسُ مَعَ الْمُدِيرِ legt den Ort nicht fest, die beiden können irgendwo zusammengekommen sein. Das Substantiv nach مَعَ steht wie nach عِنْدَ im Kasra.",
        quelle: "Lektion 10, Punkt 7, S. 37"
      },
      {
        term: "بِ — zusammengeschriebene Präposition",
        explanation: "Die Präposition بِ bedeutet 'an/in' und wird mit dem folgenden Wort zusammengeschrieben, z. B. بِالْجَامِعَةِ (an der Universität).",
        quelle: "Lektion 10, Punkt 8, S. 37"
      },
      {
        term: "مَا als Verneinungspartikel",
        explanation: "مَا bedeutet normalerweise 'was', wird aber auch als Verneinungspartikel gebraucht: مَا عِنْدِي سَيَّارَةٌ (Ich habe kein Auto).",
        quelle: "Lektion 10, Punkt 9, S. 38"
      },
      {
        term: "Eigennamen ohne Tanwîn",
        explanation: "Weibliche Eigennamen (مَرْيَمُ، آمِنَةُ) sowie männliche Eigennamen mit ة-Endung (حَمْزَةُ، أُسَامَةُ، مُعَاوِيَةُ) haben kein Tanwîn.",
        quelle: "Lektion 10, Punkt 6, S. 37"
      },
      {
              "term": "أَبِي und أَخِي – ohne extra و",
              "explanation": "Bei 'mein Vater' und 'mein Bruder' wird kein و eingeschoben: أَبِي، أَخِي. Insgesamt bekommen vier Nomen als Mudâf das extra و – zwei davon (أَبٌ، أَخٌ) kennen wir schon.",
              "quelle": "Lektion 10, Punkt 2, S. 36"
      },
      {
              "term": "ذَهَبْتَ und ذَهَبْتُ",
              "explanation": "ذَهَبْتَ = du gingst (m.), ذَهَبْتُ = ich ging (m. und f.): أَذَهَبْتَ إِلَى الْمَدْرَسَةِ الْيَوْمَ؟ – نَعَمْ، ذَهَبْتُ.",
              "quelle": "Lektion 10, Punkt 5, S. 36"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie sagt man 'sein Buch' auf Arabisch?",
        choices: ["<span class='ar'>كِتَابُكَ</span>", "<span class='ar'>كِتَابُهُ</span>", "<span class='ar'>كِتَابُهَا</span>", "<span class='ar'>كِتَابِي</span>"],
        correct: "<span class='ar'>كِتَابُهُ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>أَخْكَ</span> ist die korrekte Form für 'dein Bruder'.",
        correct: false,
        explanation: "Richtig ist <span class='ar'>أَخُوكَ</span> — zwischen Mudâf und Mudâf ilaihi wird bei أَخ und أَب ein و eingeschoben."
      },
      {
        type: "mc",
        question: "Bei welchem Possessivsuffix wird bei أَخ/أَب KEIN zusätzliches و eingeschoben?",
        choices: ["كَ (dein)", "هُ (sein)", "هَا (ihr)", "ي (mein)"],
        correct: "ي (mein)"
      },
      {
        type: "tf",
        statement: "<span class='ar'>لِي</span> ('gehört mir') bekommt ausnahmsweise ein Kasra statt eines Fatha.",
        correct: true
      },
      {
              "type": "mc",
              "question": "Wie heißt 'mein Bruder'?",
              "choices": [
                      "<span class='ar'>أَخِي</span>",
                      "<span class='ar'>أَخُوِي</span>",
                      "<span class='ar'>أَخُوكَ</span>",
                      "<span class='ar'>أَخُوهُ</span>"
              ],
              "correct": "<span class='ar'>أَخِي</span>",
              "explanation": "Bei 'mein' kein extra و (Lektion 10, Punkt 2)."
      },
      {
              "type": "mc",
              "question": "Wie heißt 'ich ging'?",
              "choices": [
                      "<span class='ar'>ذَهَبْتُ</span>",
                      "<span class='ar'>ذَهَبْتَ</span>",
                      "<span class='ar'>ذَهَبَتْ</span>",
                      "<span class='ar'>ذَهَبَ</span>"
              ],
              "correct": "<span class='ar'>ذَهَبْتُ</span>"
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كِتَابُكَ", tags:{1:"Khabar"}, blank:{options:["كِتَابُكَ","كِتَابُهُ","كِتَابُهَا","كِتَابِي"]}}], translation: "Dies ist dein Buch." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتُهُ", tags:{1:"Khabar"}, blank:{options:["بَيْتُكَ","بَيْتُهُ","بَيْتُهَا","بَيْتِي"]}}], translation: "Dies ist sein Haus." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"سَيَّارَتُهَا", tags:{1:"Khabar"}, blank:{options:["سَيَّارَتُكَ","سَيَّارَتُهُ","سَيَّارَتُهَا","سَيَّارَتِي"]}}], translation: "Dies ist ihr Auto. <small>(ihr = einer Frau → ـهَا)</small>" },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"قَلَمِي", tags:{1:"Khabar"}, blank:{options:["قَلَمُكَ","قَلَمُهُ","قَلَمُهَا","قَلَمِي"]}}], translation: "Dies ist mein Stift." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَبُوهُ", tags:{1:"Khabar"}, blank:{options:["أَبُوكَ","أَبُوهُ","أَبُوهَا","أَبِي"]}}], translation: "Dies ist sein Vater." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَخُوكَ", tags:{1:"Khabar"}, blank:{options:["أَخُوكَ","أَخُوهُ","أَخُوهَا","أَخِي"]}}], translation: "Dies ist dein Bruder." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَبِي", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَخِي", tags:{1:"Khabar"}}], translation: "Dies ist mein Vater, und dies ist mein Bruder." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَبُو", tags:{1:"Khabar",2:"Mudaf"}}, {text:"مُحَمَّدٍ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist Muhammads Vater." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَخُو", tags:{1:"Khabar",2:"Mudaf"}}, {text:"مُحَمَّدٍ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Dies ist Muhammads Bruder." },
      { words: [{text:"عِنْدِي", tags:{1:"Khabar"}, blank:{options:["عِنْدَكَ","عِنْدَهُ","عِنْدَهَا","عِنْدِي"]}}, {text:"قَلَمٌ", tags:{1:"Mubtada"}}], translation: "Ich habe einen Stift." },
      { words: [{text:"لِي", tags:{1:"Khabar"}, blank:{options:["لَكَ","لَهُ","لَهَا","لِي"]}}, {text:"أَخٌ", tags:{1:"Mubtada"}}], translation: "Ich habe einen Bruder." },
      { words: [{text:"لَهُ", tags:{1:"Khabar"}, blank:{options:["لَكَ","لَهُ","لَهَا","لِي"]}}, {text:"أَخٌ", tags:{1:"Mubtada"}}], translation: "Er hat einen Bruder." },
      { words: [{text:"لَكَ", tags:{1:"Khabar"}, blank:{options:["لَكَ","لَهُ","لَهَا","لِي"]}}, {text:"أُخْتٌ", tags:{1:"Mubtada"}}], translation: "Du hast eine Schwester." },
      { words: [{text:"لَهَا", tags:{1:"Khabar"}, blank:{options:["لَكَ","لَهُ","لَهَا","لِي"]}}, {text:"أَخٌ", tags:{1:"Mubtada"}}], translation: "Sie hat einen Bruder." },
      { words: [{text:"مَا", tags:{}}, {text:"عِنْدِي", tags:{1:"Khabar"}, blank:{options:["عِنْدَكَ","عِنْدَهُ","عِنْدَهَا","عِنْدِي"]}}, {text:"سَيَّارَةٌ", tags:{1:"Mubtada"}}], translation: "Ich habe kein Auto." },
      { words: [{text:"الْمُدَرِّسُ", tags:{1:"Mubtada"}}, {text:"عِنْدَ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْمُدِيرِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Der Lehrer ist beim Direktor." },
      { words: [{text:"الْمُدَرِّسُ", tags:{1:"Mubtada"}}, {text:"مَعَ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْمُدِيرِ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Der Lehrer ist mit dem Direktor." },
      { words: [{text:"هُوَ", tags:{1:"Mubtada"}}, {text:"بِالْجَامِعَةِ", tags:{1:"Khabar"}}], translation: "Er ist an der Universität." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"حَمْزَةُ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"أُسَامَةُ", tags:{1:"Khabar"}}], translation: "Dies ist Hamza, und das ist Usama." }
    ]
  },

  "11": {
    concepts: [
      {
        term: "Mu'rab (معرب) — veränderliche Endung",
        explanation: "Ein Wort ist mu'rab, wenn sich seine Endung je nach Funktion im Satz ändert: الْوَلَدُ (marfû', Endung -u), الْوَلَدَ (mansûb, Endung -a), الْوَلَدِ (majrûr, Endung -i). Die meisten Substantive sind mu'rab.",
        quelle: null
      },
      {
        term: "Mabnī (مبني) — unveränderliche Endung",
        explanation: "Ein Wort ist mabnī, wenn seine Endung sich nie ändert, egal welche Funktion es im Satz hat. Dazu gehören: Personalpronomen (هُوَ، هِيَ، أَنَا، أَنْتَ), Demonstrativpronomen (هَذَا، هَذِهِ، ذَلِكَ، تِلْكَ), Relativpronomen (الَّذِي، الَّتِي), Fragewörter (أَيْنَ، مَاذَا), Präpositionen und andere Partikel (فِي، عَلَى، مِنْ، إِلَى) sowie Verben in der Vergangenheit (ذَهَبَ).",
        quelle: null
      },
      {
        term: "Mahall (محل) — der Platz eines mabnī-Wortes",
        explanation: "Ein mabnī-Wort ändert seine Endung nicht, hat im Satz aber trotzdem eine Funktion. Man sagt, es steht 'fī maḥalli raf'' (في محل رفع), 'jarr' (جر) oder 'naṣb' (نصب) — kurz: mahallan marfû', mahallan majrûr oder mahallan mansûb. Beispiel: هَذَا كِتَابٌ — هَذَا ist mabnī, steht aber an der Stelle des Mubtada (mahallan marfû'). كِتَابٌ ist mu'rab und wirklich marfû'.",
        quelle: null
      },
      {
        term: "Angehängte Pronomen: mabnī mit Mahall",
        explanation: "Die Suffixe كَ، هُ، هَا، ي sind mabnī. Für die Analyse trennt man sie vom Wort ab. Ihr Mahall hängt von der Stelle ab: nach einem Nomen (Mudaf ilaihi) oder nach einer Präposition mahallan majrûr — كِتَابُهُ، لَهُ، فِيهَا; als Objekt eines Verbs mahallan mansûb — أُحِبُّهُ; als Endung am Verb (Subjekt) mahallan marfû' — ذَهَبْتُ (ذَهَبْ + تُ).",
        quelle: null
      },
      {
        term: "Partikel haben keinen Mahall",
        explanation: "Präpositionen wie فِي، عَلَى، مِنْ، إِلَى sind mabnī, haben aber keinen Platz im Satz (لَا مَحَلَّ لَهَا مِنَ الإِعْرَابِ) — sie stehen nur zwischen den Wörtern. Ebenso hat ein Verb in der Vergangenheit hier keinen eigenen Mahall. Deshalb werden sie auf Ebene 2 nicht abgefragt.",
        quelle: null
      },
      {
        term: "Das Objekt eines Verbs ist mansûb",
        explanation: "Das Objekt eines Verbs (Satzaussage nach einem Vollverb) steht im Akkusativ und bekommt eine a-Endung (Fatha): أُحِبُّ الْمُدَرِّسَ (Ich mag den Lehrer). Ist das Objekt ein mabnī-Pronomen, ändert sich nichts am Wort — es steht dann mahallan mansûb: أُحِبُّهُ (Ich mag ihn).",
        quelle: "Lektion 11, Punkt 3, S. 39"
      },
      {
        term: "So gehst du vor",
        explanation: "Ebene 1: Ändert sich die Endung des Wortes je nach Funktion (mu'rab) oder nie (mabnī)? Ebene 2: Welche Funktion hat das Wort — bei mu'rab-Wörtern marfû', majrûr oder mansûb, bei mabnī-Wörtern mahallan marfû', majrûr oder mansûb (Partikel und Vergangenheitsverben haben keinen Mahall).",
        quelle: null
      },
      {
              "term": "فِيهِ und فِيهَا – darin",
              "explanation": "فِيهِ heißt 'darin' (für ein männliches Wort), فِيهَا für ein weibliches: مَنْ فِي الْبَيْتِ؟ – أَبِي وَأُمِّي فِيهِ. / مَنْ فِي الْغُرْفَةِ؟ – أَخِي فِيهَا.",
              "quelle": "Lektion 11, Punkt 1–2, S. 39"
      },
      {
              "term": "أُحِبُّ und وَ bei Aufzählungen",
              "explanation": "أُحِبُّ heißt 'ich liebe, ich mag'. Bei Aufzählungen steht وَ vor JEDEM Glied (im Deutschen nur vor dem letzten): أُحِبُّ أَبِي وَأُمِّي وَأَخِي وَأُخْتِي.",
              "quelle": "Lektion 11, Punkt 3, S. 39"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Was bedeutet es, dass ein Wort mabnī (مبني) ist?",
        choices: ["Seine Endung ändert sich nie", "Seine Endung ändert sich je nach Funktion", "Es steht immer im Genitiv", "Es ist immer ein Verb"],
        correct: "Seine Endung ändert sich nie"
      },
      {
        type: "mc",
        question: "Welches dieser Wörter ist mu'rab?",
        choices: ["<span class='ar'>هَذَا</span>", "<span class='ar'>الْكِتَابُ</span>", "<span class='ar'>فِي</span>", "<span class='ar'>هُوَ</span>"],
        correct: "<span class='ar'>الْكِتَابُ</span>"
      },
      {
        type: "tf",
        statement: "Ein mabnī-Wort hat nie eine Funktion im Satz.",
        correct: false,
        explanation: "Es hat einen Platz (Mahall), z. B. هَذَا كِتَابٌ: هَذَا steht mahallan marfû' (an der Stelle des Mubtada)."
      },
      {
        type: "mc",
        question: "In <span class='ar'>أُحِبُّهُ</span> (Ich mag ihn): Welchen Mahall hat <span class='ar'>هُ</span>?",
        choices: ["mahallan marfû'", "mahallan majrûr", "mahallan mansûb", "mu'rab marfû'"],
        correct: "mahallan mansûb"
      },
      {
        type: "mc",
        question: "In <span class='ar'>كِتَابُهُ</span> (sein Buch): Welchen Mahall hat <span class='ar'>هُ</span>?",
        choices: ["mahallan marfû'", "mahallan majrûr", "mahallan mansûb", "mu'rab majrûr"],
        correct: "mahallan majrûr"
      },
      {
        type: "tf",
        statement: "Präpositionen wie <span class='ar'>فِي</span> sind mabnī.",
        correct: true
      },
      {
              "type": "mc",
              "question": "مَنْ فِي الْغُرْفَةِ؟ – أَخِي … (Wer ist im Zimmer? – Mein Bruder ist darin.)",
              "choices": [
                      "<span class='ar'>فِيهَا</span>",
                      "<span class='ar'>فِيهِ</span>",
                      "<span class='ar'>فِيهِمْ</span>",
                      "<span class='ar'>فِي</span>"
              ],
              "correct": "<span class='ar'>فِيهَا</span>",
              "explanation": "غُرْفَةٌ ist weiblich → فِيهَا."
      },
      {
              "type": "tf",
              "statement": "Im Arabischen steht <span class='ar'>وَ</span> bei Aufzählungen nur vor dem letzten Wort.",
              "correct": false,
              "explanation": "وَ steht vor jedem Glied (Lektion 11, Punkt 3)."
      }
    ],
    sentences: [
      { words: [{text:"تِلْكَ", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"الْمُمَرِّضَةُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"جَمِيلَةٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Jene Krankenschwester ist schön." },
      { words: [{text:"هُوَ", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"الْبَيْتِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Er ist im Haus." },
      { words: [{text:"هِيَ", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"عَلَى", tags:{1:"Mabni"}}, {text:"الْمَكْتَبِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Sie ist auf dem Schreibtisch." },
      { words: [{text:"الْقَلَمُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"هَا", tags:{1:"Mabni",2:"Mahallan Majrur"}}], translation: "Der Stift ist darin (in ihr)." },
      { words: [{text:"مَاذَا", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"الْغُرْفَةِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Was ist im Zimmer?" },
      { words: [{text:"كِتَابُ", tags:{2:"Marfu"}}, {text:"الْمُدَرِّسِ", tags:{2:"Majrur"}}, {text:"جَدِيدٌ", tags:{2:"Marfu"}}], translation: "Das Buch des Lehrers ist neu." },
      { words: [{text:"كِتَابُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"هُ", tags:{1:"Mabni",2:"Mahallan Majrur"}}, {text:"جَدِيدٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Sein Buch ist neu." },
      { words: [{text:"بَيْتُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"كَ", tags:{1:"Mabni",2:"Mahallan Majrur"}}, {text:"جَمِيلٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Dein Haus ist schön." },
      { words: [{text:"سَيَّارَةُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"هَا", tags:{1:"Mabni",2:"Mahallan Majrur"}}, {text:"جَدِيدَةٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Ihr Auto ist neu. <small>(ihr = einer Frau → ـهَا)</small>" },
      { words: [{text:"أُحِبُّ", tags:{}}, {text:"الْمُدَرِّسَ", tags:{1:"Mu'rab",2:"Mansub"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Ich mag den Lehrer in der Schule." },
      { words: [{text:"أُحِبُّ", tags:{}}, {text:"كِتَابَ", tags:{1:"Mu'rab",2:"Mansub"}}, {text:"هُ", tags:{1:"Mabni",2:"Mahallan Majrur"}}], translation: "Ich mag sein Buch." },
      { words: [{text:"أُحِبُّ", tags:{}}, {text:"هُ", tags:{1:"Mabni",2:"Mahallan Mansub"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Ich mag ihn in der Schule." },
      { words: [{text:"ذَهَبَ", tags:{1:"Mabni"}}, {text:"الْوَلَدُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"إِلَى", tags:{1:"Mabni"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Der Junge ging zur Schule." },
      { words: [{text:"ذَهَبْ", tags:{1:"Mabni"}}, {text:"تُ", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"إِلَى", tags:{1:"Mabni"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Mu'rab",2:"Majrur"}}], translation: "Ich ging zur Schule." },
      { words: [{text:"الْبِنْتُ", tags:{1:"Mu'rab",2:"Marfu"}}, {text:"الَّتِي", tags:{1:"Mabni",2:"Mahallan Marfu"}}, {text:"فِي", tags:{1:"Mabni"}}, {text:"الْغُرْفَةِ", tags:{1:"Mu'rab",2:"Majrur"}}, {text:"طَالِبَةٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Das Mädchen, das im Zimmer ist, ist eine Studentin." },
      { words: [{text:"لَ", tags:{1:"Mabni"}}, {text:"هُ", tags:{1:"Mabni",2:"Mahallan Majrur"}}, {text:"أَخٌ", tags:{1:"Mu'rab",2:"Marfu"}}], translation: "Er hat einen Bruder." }
    ]
  },

  "12": {
    concepts: [
      {
        term: "أَنْتِ — du (feminin)",
        explanation: "أَنْتَ ist 'du' für die zweite Person Singular maskulin (bereits bekannt). أَنْتِ ist 'du' für die zweite Person Singular feminin, z. B. مِنْ أَيْنَ أَنْتِ يَا آمِنَةُ؟ (Woher kommst du, Aminah?).",
        quelle: "Lektion 12, Punkt 1, S. 41"
      },
      {
        term: "Possessivsuffix ك: männlich vs. feminin",
        explanation: "Die besitzanzeigende Endung 'dein' wird bei männlich Angesprochenen mit Fatha geschrieben (كَ, z. B. بَيْتُكَ), bei weiblich Angesprochenen mit Kasra (كِ, z. B. بَيْتُكِ). Ohne Vokalzeichen sehen beide Formen im Schriftbild gleich aus (ك) — nur die Aussprache unterscheidet sie.",
        quelle: "Lektion 12, Punkt 1–2, S. 41"
      },
      {
        term: "ذَهَبَتْ — sie ging",
        explanation: "Neben ذَهَبَ (er ging), ذَهَبْتُ (ich ging) und ذَهَبْتَ (du gingst) lernen wir jetzt ذَهَبَتْ — die dritte Person Singular feminin der Vergangenheit.",
        quelle: "Lektion 12, Punkt 2, S. 41"
      },
      {
        term: "Sukûn wird zu Kasra vor ال",
        explanation: "Der letzte Buchstabe von ذَهَبَتْ (das ت) trägt normalerweise ein Sukûn. Folgt darauf ein Wort mit bestimmtem Artikel ال, wird das Sukûn zu einem Kasra: ذَهَبَتِ الْبِنْتُ (Das Mädchen ging).",
        quelle: "Lektion 12, Punkt 2, S. 41"
      },
      {
        term: "Wegfall des Pronomens bei genanntem Subjekt",
        explanation: "Wird das Subjekt eines Verbs ausdrücklich genannt (z. B. ein Name), entfällt das eigenständige Pronomen davor: ذَهَبَتْ مَرْيَمُ إِلَى الْمَدْرَسَةِ (Maryam ging zur Schule) — nicht 'هي ذهبت مريم'.",
        quelle: "Lektion 12, Punkt 2, S. 41"
      },
      {
        term: "الَّتِي — Relativpronomen feminin",
        explanation: "Analog zu الَّذِي (maskulin, bereits bekannt) gibt es الَّتِي für feminin Singular, z. B. الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ (Die Studentin, die vor der Lehrerin saß).",
        quelle: "Lektion 12, Punkt 3, S. 42"
      },
      {
        term: "Betonendes Pronomen nach Possessivsuffix",
        explanation: "Um ein Possessivsuffix besonders zu betonen (z. B. bei Zweifel oder Uneinigkeit), kann das passende eigenständige Pronomen dahintergestellt werden: هَذَا كِتَابُكَ أَنْتَ (Dies ist DEIN Buch), هَذَا بَيْتُهُ هُوَ, ذَلِكَ قَلَمِي أَنَا, ذَلِكَ كِتَابُهَا هِيَ.",
        quelle: "Lektion 12, Punkt 4, S. 42"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welches Wort bedeutet 'du', wenn eine weibliche Person angesprochen wird?",
        choices: ["<span class='ar'>أَنْتَ</span>", "<span class='ar'>أَنْتِ</span>", "<span class='ar'>هِيَ</span>", "<span class='ar'>أَنَا</span>"],
        correct: "<span class='ar'>أَنْتِ</span>"
      },
      {
        type: "tf",
        statement: "Die besitzanzeigende Endung ك wird bei männlich und weiblich Angesprochenen genau gleich ausgesprochen.",
        correct: false,
        explanation: "Bei männlich hat sie ein Fatha (كَ), bei weiblich ein Kasra (كِ)."
      },
      {
        type: "mc",
        question: "Wie heißt 'sie ging' auf Arabisch?",
        choices: ["<span class='ar'>ذَهَبَ</span>", "<span class='ar'>ذَهَبْتُ</span>", "<span class='ar'>ذَهَبْتَ</span>", "<span class='ar'>ذَهَبَتْ</span>"],
        correct: "<span class='ar'>ذَهَبَتْ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>الَّتِي</span> ist die feminine Form von <span class='ar'>الَّذِي</span>.",
        correct: true
      }
    ],
    sentences: [
      { words: [{text:"أَنْتِ", tags:{1:"Mubtada"}, blank:{options:["أَنْتَ","أَنْتِ","هُوَ","هِيَ"]}}, {text:"طَالِبَةٌ", tags:{1:"Khabar"}}], translation: "Du (weibl.) bist eine Studentin." },
      { words: [{text:"أَنْتِ", tags:{1:"Mubtada"}, blank:{options:["أَنْتَ","أَنْتِ","هُوَ","هِيَ"]}}, {text:"مِنْ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"أَلْمَانِيَا", tags:{1:"Khabar",2:"Majrur"}}], translation: "Du (weibl.) bist aus Deutschland." },
      { words: [{text:"بَيْتُكِ", tags:{1:"Mubtada"}, blank:{options:["بَيْتُكَ","بَيْتُكِ","بَيْتُهُ","بَيْتِي"]}}, {text:"جَمِيلٌ", tags:{1:"Khabar"}}], translation: "Dein (weibl.) Haus ist schön." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتُكَ", tags:{1:"Khabar"}, blank:{options:["بَيْتُكَ","بَيْتُكِ","بَيْتُهُ","بَيْتِي"]}}], translation: "Dies ist dein (männl.) Haus." },
      { words: [{text:"كِتَابُكِ", tags:{1:"Mubtada"}, blank:{options:["كِتَابُكَ","كِتَابُكِ","كِتَابُهُ","كِتَابِي"]}}, {text:"جَدِيدٌ", tags:{1:"Khabar"}}], translation: "Dein (weibl.) Buch ist neu." },
      { words: [{text:"ذَهَبَتْ", tags:{1:"Fi'l"}}, {text:"مَرْيَمُ", tags:{1:"Fa'il"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Majrur"}}], translation: "Maryam ging zur Schule." },
      { words: [{text:"ذَهَبَتْ", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْجَامِعَةِ", tags:{1:"Majrur"}}], translation: "Sie ging zur Universität." },
      { words: [{text:"ذَهَبَتِ", tags:{1:"Fi'l"}}, {text:"الْبِنْتُ", tags:{1:"Fa'il"}}], translation: "Das Mädchen ging." },
      { words: [{text:"الطَّالِبَةُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّتِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"جَلَسَتْ", tags:{1:"Mubtada",2:"Na't",3:"Fi'l"}}, {text:"أَمَامَ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf"}}, {text:"الْمُدَرِّسَةِ", tags:{1:"Mubtada",2:"Na't",3:"Mudaf ilaihi"}}, {text:"مِنْ", tags:{1:"Khabar",3:"Harful Jarr"}}, {text:"أَلْمَانِيَا", tags:{1:"Khabar",3:"Majrur"}}], translation: "Die Studentin, die vor der Lehrerin saß, ist aus Deutschland." },
      { words: [{text:"السَّاعَةُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الَّتِي", tags:{1:"Mubtada",2:"Na't",3:"Relativpronomen"}}, {text:"عَلَى", tags:{1:"Mubtada",2:"Na't",3:"Harful Jarr"}}, {text:"الْمَكْتَبِ", tags:{1:"Mubtada",2:"Na't",3:"Majrur"}}, {text:"لِلْمُدَرِّسِ", tags:{1:"Khabar"}}], translation: "Die Uhr, die auf dem Tisch liegt, gehört dem Lehrer." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كِتَابُكَ", tags:{1:"Khabar"}}, {text:"أَنْتَ", tags:{}}], translation: "Dies ist DEIN Buch." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتُهُ", tags:{1:"Khabar"}}, {text:"هُوَ", tags:{}}], translation: "Dies ist SEIN Haus." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"قَلَمِي", tags:{1:"Khabar"}}, {text:"أَنَا", tags:{}}], translation: "Das ist MEIN Stift." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"كِتَابُهَا", tags:{1:"Khabar"}}, {text:"هِيَ", tags:{}}], translation: "Das ist IHR Buch." }
    ]
  }  ,
  "13": {
    concepts: [
      {
        term: "Plural von Nomen und Adjektiven",
        explanation: "Im Arabischen gibt es zwei Arten, den Plural zu bilden: den gesunden Plural (Endung wird angehängt) und den gebrochenen Plural (das Wortgerüst ändert sich). Man lernt den Plural am besten mit jedem neuen Wort mit.",
        quelle: "Lektion 13 Teil A, Punkt 1, S. 44–45"
      },
      {
        term: "Gesunder Plural — maskulin: ـُونَ",
        explanation: "Beim gesunden Plural der Männlichen wird ـُونَ angehängt (Nominativ): مُسْلِمٌ ← مُسْلِمُونَ, مُدَرِّسٌ ← مُدَرِّسُونَ, مُهَنْدِسٌ ← مُهَنْدِسُونَ. Das Tanwîn fällt weg. Achtung: Nicht jedes Wort bekommt einen gesunden Plural – viele haben einen gebrochenen Plural (z. B. طَالِبٌ ← طُلَّابٌ). Den Plural deshalb immer mit dem Wort zusammen lernen.",
        quelle: "Lektion 13 Teil A, Punkt 1, S. 44"
      },
      {
        term: "Gesunder Plural — feminin: ـَاتٌ",
        explanation: "Beim gesunden Plural der Weiblichen wird die Ta marbûta ة zu einem offenen ت, und das kurze 'a' davor wird zum langen 'â': مُسْلِمَةٌ ← مُسْلِمَاتٌ, مُدَرِّسَةٌ ← مُدَرِّسَاتٌ, مُهَنْدِسَةٌ ← مُهَنْدِسَاتٌ. Achtung: Es wird nicht immer nur angehängt – manchmal verändert sich das Wort dabei, obwohl es trotzdem ein gesunder Plural auf ـَاتٌ ist: فَتَاةٌ ← فَتَيَاتٌ (das lange â wird zu ـيَـ).",
        quelle: "Lektion 13 Teil A, Punkt 1, S. 44"
      },
      {
        term: "Gebrochener Plural — häufige Muster",
        explanation: "Beim gebrochenen Plural ändert sich das Wortgerüst (ف = 1., ع = 2., ل = 3. Radikal). Muster: فُعُول (نَجْمٌ ← نُجُومٌ), فُعُل (كِتَابٌ ← كُتُبٌ), فِعَال (جَبَلٌ ← جِبَالٌ), فُعَّال (تَاجِرٌ ← تُجَّارٌ), أَفْعَال (قَلَمٌ ← أَقْلَامٌ), فُعَلَاءُ (زَمِيلٌ ← زُمَلَاءُ), أَفْعِلَاءُ (صَدِيقٌ ← أَصْدِقَاءُ), فِعْلَةٌ (أَخٌ ← إِخْوَةٌ).",
        quelle: "Lektion 13 Teil A, Punkt 1, S. 45"
      },
      {
        term: "فُعَلَاءُ und أَفْعِلَاءُ — ohne Tanwîn",
        explanation: "Die Pluralformen auf ـَاءُ wie زُمَلَاءُ und أَصْدِقَاءُ haben im Nominativ kein Tanwîn, sondern nur ein einfaches Dammah.",
        quelle: "Lektion 13 Teil A, Punkt 1, S. 45"
      },
      {
        term: "هَؤُلَاءِ — Plural von هَذَا / هَذِهِ",
        explanation: "هَؤُلَاءِ ('diese') ist der Plural von هَذَا und هَذِهِ und wird meistens im Zusammenhang mit Personen verwendet, in seltenen Fällen auch für nicht menschliche Lebewesen (mehr dazu in Lektion 16): هَؤُلَاءِ تُجَّارٌ (Das sind Händler), هَؤُلَاءِ مُدَرِّسَاتٌ (Das sind Lehrerinnen).",
        quelle: "Lektion 13 Teil A, Punkt 2, S. 46"
      },
      {
        term: "هُمْ — sie (Plural, nur Menschen)",
        explanation: "هُمْ ist der Plural von هُوَ ('er') und bedeutet 'sie' (maskulin Plural). Es wird nur für Menschen verwendet: هُمْ مُدَرِّسُونَ (Sie sind Lehrer). In Teil A sind alle Pronomen männlich.",
        quelle: "Lektion 13 Teil A, Punkt 3, S. 46"
      },
      {
        term: "Besitzendung ـهُمْ — ihr / deren",
        explanation: "Der Plural der Besitzendung ـهُ ist ـهُمْ: أَيْنَ بَيْتُهُمْ؟ (Wo ist ihr Haus?), أَبُوهُمْ تَاجِرٌ شَهِيرٌ (Ihr Vater ist ein berühmter Händler). Die Wörter für 'sie' (m. Pl.) und 'ihr' (m. Pl. besitz.) haben die gleiche Form: هُمْ / ـهُمْ.",
        quelle: "Lektion 13 Teil A, Punkt 3, S. 46"
      },
      {
        term: "ذَهَبُوا — sie gingen",
        explanation: "Die Verbform für 'sie (Plural) gingen' ist ذَهَبُوا. Das Alif am Ende wird nicht ausgesprochen (stummes Alif). Aussprache: dhahabû. In Teil A sind alle Pronomen männlich; die weibliche Form (ذَهَبْنَ) und die weiblichen Pronomen folgen in Teil B.",
        quelle: "Lektion 13 Teil A, Punkt 4, S. 46"
      },
      {
        term: "بَعْضٌ — einige",
        explanation: "بَعْضٌ bedeutet 'einige': بَعْضُهُمْ مُدَرِّسُونَ وَبَعْضُهُمْ مُهَنْدِسُونَ (Einige von ihnen sind Lehrer und einige sind Ingenieure).",
        quelle: "Lektion 13 Teil A, Punkt 5, S. 47"
      },
      {
        term: "Teil B: هُنَّ — sie (Plural, weiblich)",
        explanation: "Der Plural von هِيَ ('sie', Singular feminin) ist هُنَّ ('sie', Plural feminin): هُمْ إِخْوَتِي (Sie sind meine Brüder) und هُنَّ أَخَوَاتِي (und sie sind meine Schwestern). هَؤُلَاءِ gilt für männlich und weiblich gleichermaßen.",
        quelle: "Lektion 13 Teil B, Punkt 1, S. 49"
      },
      {
        term: "Besitzendung ـهُنَّ — ihr (Plural, weiblich)",
        explanation: "Der Plural der besitzanzeigenden Endung ـهَا (Singular feminin) ist ـهُنَّ ('ihr', besitzt Plural feminin). Das Personalpronomen für 'sie' (Pl. f.) und das besitzanzeigende Fürwort für 'ihr' (Pl. f.) sind gleich: هُنَّ زَمِيلَاتِي وَهَذَا بَيْتُهُنَّ (Das sind meine Klassenkameradinnen und dies ist ihr Haus).",
        quelle: "Lektion 13 Teil B, Punkt 1, S. 49"
      },
      {
        term: "ذَهَبْنَ — sie gingen (weiblich)",
        explanation: "In Teil A haben wir ذَهَبُوا gelernt: 'sie gingen' (maskulin). 'Sie gingen' (feminin) heißt ذَهَبْنَ (dhahabna): ذَهَبُوا إِلَى الْجَامِعَةِ (Sie gingen zur Universität) — ذَهَبْنَ إِلَى الْمَكْتَبَةِ (Sie gingen zur Bücherei).",
        quelle: "Lektion 13 Teil B, Punkt 3, S. 49"
      },
      {
        term: "Plurale auf ـَاتٌ mit Veränderung: بَنَاتٌ، أَخَوَاتٌ، فَتَيَاتٌ",
        explanation: "Der gesunde weibliche Plural hängt ـَاتٌ an (die Ta marbûta ة wird zum offenen Ta ت, das kurze 'a' davor wird zum langen 'â'): مُسْلِمَةٌ ← مُسْلِمَاتٌ. Bei manchen Wörtern verändert sich das Wort dabei – die Endung ـَاتٌ ist trotzdem dieselbe: بِنْتٌ ← بَنَاتٌ, أُخْتٌ ← أَخَوَاتٌ, فَتَاةٌ ← فَتَيَاتٌ. Also nicht einfach nur anhängen, sondern den Plural mit dem Wort lernen. Auch النِّسَاءُ ('die Frauen') ist der Plural von الْمَرْأَةُ, aber von einer anderen Wurzel.",
        quelle: "Lektion 13 Teil B, Punkt 4, S. 50"
      },
      {
        term: "Teil C: أُولَئِكَ — jene (Plural von ذَلِكَ und تِلْكَ)",
        explanation: "Der Plural von ذَلِكَ und تِلْكَ ist أُولَئِكَ ('jene'). Beachte: Das و in أُولَئِكَ wird nicht ausgesprochen; das Wort wird 'ulâ'ika' gesprochen.",
        quelle: "Lektion 13 Teil C, S. 51"
      },
      {
        term: "Regel: Satz beginnt mit einem Ism ⇒ Mubtada",
        explanation: "Wenn ein Satz mit einem Ism (Nomen) beginnt, ist dieses Wort das Mubtada (مُبْتَدَأ). Besteht der Rest des Satzes aus einem Harf Jarr und einem Majrûr (z. B. فِي الْقَرْيَةِ), dann gilt dieser Rest zusammen als Khabar (nach einer Meinung): الشُّيُوخُ فِي الْقَرْيَةِ — Mubtada: الشُّيُوخُ, Khabar: فِي الْقَرْيَةِ. Diese Regel wird in der Satzanalyse immer angewendet; sie macht die Analyse einfacher.",
        quelle: null
      },
      {
        term: "Badal (بَدَل) — folgt dem I'rab",
        explanation: "Das Badal (بَدَل) folgt dem Wort, für das es steht (Mubdal minhu, مُبْدَلٌ مِنْهُ), im I'rab, d. h. es hat denselben Fall (Marfû', Mansûb oder Majrûr). Beispiel (eigenes Beispiel zur Veranschaulichung): هَذَا صَدِيقِي مُحَمَّدٌ — Mubdal minhu: صَدِيقِي, Badal: مُحَمَّدٌ; beide stehen im Marfû'.",
        quelle: null
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie lautet der gesunde Plural (maskulin) von <span class='ar'>مُدَرِّسٌ</span>?",
        choices: ["<span class='ar'>مُدَرِّسَاتٌ</span>", "<span class='ar'>مُدَرِّسُونَ</span>", "<span class='ar'>مُدَرِّسِينَةٌ</span>", "<span class='ar'>مَدَارِسُ</span>"],
        correct: "<span class='ar'>مُدَرِّسُونَ</span>"
      },
      {
        type: "mc",
        question: "Wie lautet der gesunde Plural (feminin) von <span class='ar'>مُهَنْدِسَةٌ</span>?",
        choices: ["<span class='ar'>مُهَنْدِسُونَ</span>", "<span class='ar'>مُهَنْدِسَةُونَ</span>", "<span class='ar'>مُهَنْدِسَاتٌ</span>", "<span class='ar'>مُهَنْدِسٌ</span>"],
        correct: "<span class='ar'>مُهَنْدِسَاتٌ</span>"
      },
      {
        type: "tf",
        statement: "Beim gesunden Plural feminin wird die Ta marbûta ة zu einem offenen ت.",
        correct: true,
        explanation: "Z. B. مُسْلِمَةٌ ← مُسْلِمَاتٌ (zusätzlich wird das kurze 'a' zu 'â')."
      },
      {
        type: "mc",
        question: "Was ist der Plural von <span class='ar'>كِتَابٌ</span> (Muster فُعُل)?",
        choices: ["<span class='ar'>كُتُبٌ</span>", "<span class='ar'>كُتُوبٌ</span>", "<span class='ar'>أَكْتَابٌ</span>", "<span class='ar'>كِتَابَاتٌ</span>"],
        correct: "<span class='ar'>كُتُبٌ</span>"
      },
      {
        type: "mc",
        question: "Welches Muster hat der Plural <span class='ar'>أَقْلَامٌ</span> (von <span class='ar'>قَلَمٌ</span>)?",
        choices: ["<span class='ar'>فُعُول</span>", "<span class='ar'>فِعَال</span>", "<span class='ar'>أَفْعَال</span>", "<span class='ar'>فُعَلَاءُ</span>"],
        correct: "<span class='ar'>أَفْعَال</span>"
      },
      {
        type: "mc",
        question: "Was ist der Plural von <span class='ar'>صَدِيقٌ</span> (Freund)?",
        choices: ["<span class='ar'>صَدِيقُونَ</span>", "<span class='ar'>أَصْدِقَاءُ</span>", "<span class='ar'>صُدُقٌ</span>", "<span class='ar'>صِدَاقٌ</span>"],
        correct: "<span class='ar'>أَصْدِقَاءُ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>زُمَلَاءُ</span> hat im Nominativ ein Tanwîn.",
        correct: false,
        explanation: "Pluralformen auf ـَاءُ (زُمَلَاءُ، أَصْدِقَاءُ) haben kein Tanwîn."
      },
      {
        type: "mc",
        question: "Welches Wort ist der Plural von <span class='ar'>هَذَا</span> / <span class='ar'>هَذِهِ</span>?",
        choices: ["<span class='ar'>هُمْ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>أُولَئِكَ</span>", "<span class='ar'>ذَلِكَ</span>"],
        correct: "<span class='ar'>هَؤُلَاءِ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>هُمْ</span> wird nur für Menschen verwendet.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt 'ihr Haus' (Plural 'sie') auf Arabisch?",
        choices: ["<span class='ar'>بَيْتُهُ</span>", "<span class='ar'>بَيْتُهَا</span>", "<span class='ar'>بَيْتُهُمْ</span>", "<span class='ar'>بَيْتُكَ</span>"],
        correct: "<span class='ar'>بَيْتُهُمْ</span>"
      },
      {
        type: "tf",
        statement: "Das Alif am Ende von <span class='ar'>ذَهَبُوا</span> wird nicht gesprochen.",
        correct: true
      },
      {
        type: "mc",
        question: "Was bedeutet <span class='ar'>بَعْضُهُمْ</span>?",
        choices: ["alle von ihnen", "einige von ihnen", "keiner von ihnen", "ihr Vater"],
        correct: "einige von ihnen"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>هِيَ</span> („sie“, Singular feminin)?",
        choices: ["<span class='ar'>هُوَ</span>", "<span class='ar'>هُمْ</span>", "<span class='ar'>هُنَّ</span>", "<span class='ar'>هَؤُلَاءِ</span>"],
        correct: "<span class='ar'>هُنَّ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „ihr Haus“ (Plural „sie“, weiblich) auf Arabisch?",
        choices: ["<span class='ar'>بَيْتُهُ</span>", "<span class='ar'>بَيْتُهَا</span>", "<span class='ar'>بَيْتُهُمْ</span>", "<span class='ar'>بَيْتُهُنَّ</span>"],
        correct: "<span class='ar'>بَيْتُهُنَّ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „sie gingen“ (weiblich) auf Arabisch?",
        choices: ["<span class='ar'>ذَهَبُوا</span>", "<span class='ar'>ذَهَبَتْ</span>", "<span class='ar'>ذَهَبْنَ</span>", "<span class='ar'>ذَهَبَ</span>"],
        correct: "<span class='ar'>ذَهَبْنَ</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>هُنَّ</span> („sie“, Pl. f.) und <span class='ar'>ـهُنَّ</span> („ihr“, Pl. f.) haben dieselbe Form.",
        correct: true
      },
      {
        type: "tf",
        statement: "<span class='ar'>هَؤُلَاءِ</span> wird für männlich und weiblich gleichermaßen verwendet.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>بِنْتٌ</span>?",
        choices: ["<span class='ar'>بِنْتَاتٌ</span>", "<span class='ar'>بَنَاتٌ</span>", "<span class='ar'>أَخَوَاتٌ</span>", "<span class='ar'>فَتَيَاتٌ</span>"],
        correct: "<span class='ar'>بَنَاتٌ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>أُخْتٌ</span>?",
        choices: ["<span class='ar'>أُخْتَاتٌ</span>", "<span class='ar'>بَنَاتٌ</span>", "<span class='ar'>إِخْوَةٌ</span>", "<span class='ar'>أَخَوَاتٌ</span>"],
        correct: "<span class='ar'>أَخَوَاتٌ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>فَتَاةٌ</span>?",
        choices: ["<span class='ar'>فَتَاتَاتٌ</span>", "<span class='ar'>فَتَيَاتٌ</span>", "<span class='ar'>بَنَاتٌ</span>", "<span class='ar'>أَخَوَاتٌ</span>"],
        correct: "<span class='ar'>فَتَيَاتٌ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>الْمَرْأَةُ</span> („die Frau“)?",
        choices: ["<span class='ar'>الْبَنَاتُ</span>", "<span class='ar'>الْأَخَوَاتُ</span>", "<span class='ar'>النِّسَاءُ</span>", "<span class='ar'>الْفَتَيَاتُ</span>"],
        correct: "<span class='ar'>النِّسَاءُ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>ذَلِكَ</span> und <span class='ar'>تِلْكَ</span>?",
        choices: ["<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>أُولَئِكَ</span>", "<span class='ar'>هُمْ</span>", "<span class='ar'>هُنَّ</span>"],
        correct: "<span class='ar'>أُولَئِكَ</span>"
      },
      {
        type: "tf",
        statement: "Das <span class='ar'>و</span> in <span class='ar'>أُولَئِكَ</span> wird nicht ausgesprochen.",
        correct: true
      },,
      {
        type: "tf",
        statement: "Beginnt ein Satz mit einem Ism, ist dieses Wort das Mubtada.",
        correct: true
      },
      {
        type: "mc",
        question: "Im Satz الشُّيُوخُ فِي الْقَرْيَةِ — was ist das Khabar?",
        choices: ["الشُّيُوخُ", "فِي الْقَرْيَةِ (Harf Jarr + Majrûr zusammen)", "nur فِي", "nur الْقَرْيَةِ"],
        correct: "فِي الْقَرْيَةِ (Harf Jarr + Majrûr zusammen)"
      },
      {
        type: "tf",
        statement: "Besteht der Rest eines Satzes aus Harf Jarr + Majrûr, gilt er (nach einer Meinung) als Khabar.",
        correct: true
      },
      {
        type: "tf",
        statement: "Ein Badal folgt dem Wort, für das es steht, im I'rab.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt das Wort, für das ein Badal steht?",
        choices: ["Mubtada", "Mubdal minhu", "Khabar", "Mudâf ilaihi"],
        correct: "Mubdal minhu"
      },
      {
        type: "mc",
        question: "Im Satz <span class='ar'>هَذَا صَدِيقِي مُحَمَّدٌ</span> — welches Wort ist das Badal?",
        choices: ["<span class='ar'>هَذَا</span>", "<span class='ar'>صَدِيقِي</span>", "<span class='ar'>مُحَمَّدٌ</span>", "keines"],
        correct: "<span class='ar'>مُحَمَّدٌ</span>"
      }
    ],
    sentences: [
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسُونَ", tags:{1:"Khabar"}, blank:{options:["مُدَرِّسُونَ","مُدَرِّسَاتٌ","مُدَرِّسٌ","مُدَرِّسَةٌ"]}}], translation: "Sie sind Lehrer. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسُونَ", tags:{1:"Khabar"}}], translation: "Sie sind Ingenieure. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ","ذَلِكَ"]}}, {text:"مُدَرِّسَاتٌ", tags:{1:"Khabar"}}], translation: "Das sind Lehrerinnen." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"تُجَّارٌ", tags:{1:"Khabar"}}], translation: "Das sind Händler." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"حُجَّاجٌ", tags:{1:"Khabar"}}], translation: "Das sind Pilger." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"ضُيُوفٌ", tags:{1:"Khabar"}}], translation: "Das sind Gäste." },
      { words: [{text:"الرِّجَالُ", tags:{1:"Mubtada"}}, {text:"طِوَالٌ", tags:{1:"Khabar"}}], translation: "Die Männer sind groß." },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"قِصَارٌ", tags:{1:"Khabar"}}], translation: "Sie sind klein. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"بَيْتُهُمْ", tags:{1:"Mubtada"}, blank:{options:["بَيْتُهُ","بَيْتُهَا","بَيْتُهُمْ","بَيْتُكَ"]}}], translation: "Wo ist ihr Haus? <small>(ihr = deren, mehrere Männer → ـهُمْ)</small>" },
      { words: [{text:"أَبُوهُمْ", tags:{1:"Mubtada"}, blank:{options:["أَبُوهُ","أَبُوهَا","أَبُوهُمْ","أَبُوكَ"]}}, {text:"تَاجِرٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"شَهِيرٌ", tags:{1:"Khabar",2:"Na't"}}], translation: "Ihr Vater ist ein berühmter Händler. <small>(ihr = deren, mehrere Männer → ـهُمْ)</small>" },
      { words: [{text:"بَعْضُهُمْ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسُونَ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"بَعْضُهُمْ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسُونَ", tags:{1:"Khabar"}}], translation: "Einige von ihnen sind Lehrer und einige sind Ingenieure." },
      { words: [{text:"ذَهَبُوا", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَطْعَمِ", tags:{1:"Majrur"}}], translation: "Sie gingen zum Restaurant. <small>(sie = mehrere Männer)</small>" },
      { words: [{text:"ذَهَبُوا", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْقَرْيَةِ", tags:{1:"Majrur"}}], translation: "Sie gingen ins Dorf. <small>(sie = mehrere Männer)</small>" },
      { words: [{text:"الشُّيُوخُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْقَرْيَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die alten Männer sind im Dorf." },
      { words: [{text:"الطُّلَّابُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَطْعَمِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Studenten sind im Restaurant." },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"أَصْدِقَاءُ", tags:{1:"Khabar",2:"Mudaf",3:"Marfu"}}, {text:"مُحَمَّدٍ", tags:{1:"Khabar",2:"Mudaf ilaihi",3:"Majrur"}}], translation: "Sie sind Muhammads Freunde. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"أَبْنَاءُ", tags:{1:"Mubtada",2:"Mudaf",3:"Marfu"}}, {text:"مُحَمَّدٍ", tags:{1:"Mubtada",2:"Mudaf ilaihi",3:"Majrur"}}, {text:"مُجْتَهِدُونَ", tags:{1:"Khabar"}}], translation: "Muhammads Söhne sind fleißig." },
      { words: [{text:"أَبْنَاؤُهُ", tags:{1:"Mubtada",2:"Gebrochener Plural"}, blank:{options:["أَبْنَاؤُهُ","أَبْنَاؤُهُمْ","أَبْنَاؤُكَ","أَبْنَائِي"]}}, {text:"مُجْتَهِدُونَ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Seine Söhne sind fleißig." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"تَاجِرٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"تُجَّارٌ", tags:{1:"Khabar",2:"Gebrochener Plural"}}], translation: "Dies ist ein Händler und das sind Händler." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"مُسْلِمٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"مُسْلِمُونَ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist ein Muslim und das sind Muslime." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسَةٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist eine Ingenieurin und das sind Ingenieurinnen." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"صَدِيقٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"أَصْدِقَاءُ", tags:{1:"Khabar",2:"Gebrochener Plural"}}], translation: "Dies ist ein Freund und das sind Freunde." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسُونَ", tags:{1:"Khabar",2:"Gesunder Plural"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"طُلَّابٌ", tags:{1:"Khabar",2:"Gebrochener Plural"}}], translation: "Das sind Lehrer und das sind Studenten." },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"مَطْعَمُهُمْ", tags:{1:"Mubtada"}, blank:{options:["مَطْعَمُهُ","مَطْعَمُهَا","مَطْعَمُهُمْ","مَطْعَمُكَ"]}}], translation: "Wo ist ihr Restaurant? <small>(ihr/sie = mehrere Männer → ـهُمْ / هُمْ)</small>" },
      { words: [{text:"أَصْدِقَاؤُهُمْ", tags:{1:"Mubtada"}}, {text:"تُجَّارٌ", tags:{1:"Khabar"}}], translation: "Ihre Freunde sind Händler. <small>(ihr/sie = mehrere Männer → ـهُمْ / هُمْ)</small>" },
      { words: [{text:"أَبْنَاؤُهُمْ", tags:{1:"Mubtada"}, blank:{options:["أَبْنَاؤُهُ","أَبْنَاؤُهُمْ","أَبْنَاؤُكَ","أَبْنَائِي"]}}, {text:"مُجْتَهِدُونَ", tags:{1:"Khabar"}}], translation: "Ihre Söhne sind fleißig. <small>(ihr/sie = mehrere Männer → ـهُمْ / هُمْ)</small>" },
      { words: [{text:"بَعْضُهُمْ", tags:{1:"Mubtada"}}, {text:"تُجَّارٌ", tags:{1:"Khabar"}}, {text:"وَ", tags:{}}, {text:"بَعْضُهُمْ", tags:{1:"Mubtada"}}, {text:"طُلَّابٌ", tags:{1:"Khabar"}}], translation: "Einige von ihnen sind Händler und einige sind Studenten. <small>(ihr/sie = mehrere Männer → ـهُمْ / هُمْ)</small>" },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"مُسْلِمُونَ", tags:{1:"Khabar"}, blank:{options:["مُسْلِمُونَ","مُسْلِمَاتٌ","مُسْلِمٌ","مُسْلِمَةٌ"]}}], translation: "Sie sind Muslime. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسُونَ", tags:{1:"Khabar"}}], translation: "Das sind Ingenieure." },
      { words: [{text:"الْحُجَّاجُ", tags:{1:"Mubtada"}}, {text:"مُسْلِمُونَ", tags:{1:"Khabar"}}], translation: "Die Pilger sind Muslime." },
      { words: [{text:"الْمُدَرِّسُونَ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَطْعَمِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Lehrer sind im Restaurant." },
      { words: [{text:"الضُّيُوفُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْقَرْيَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Gäste sind im Dorf." },
      { words: [{text:"ذَهَبُوا", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Majrur"}}], translation: "Sie gingen zur Moschee. <small>(sie = mehrere Männer)</small>" },
      { words: [{text:"ذَهَبُوا", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَدْرَسَةِ", tags:{1:"Majrur"}}], translation: "Sie gingen zur Schule. <small>(sie = mehrere Männer)</small>" },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"طُلَّابٌ", tags:{1:"Khabar",2:"Gebrochener Plural"}}], translation: "Dies ist ein Student und das sind Studenten." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَةٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist eine Lehrerin und das sind Lehrerinnen." },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"إِخْوَتِي", tags:{1:"Khabar"}}], translation: "Sie sind meine Brüder. <small>(sie = mehrere Männer → هُمْ)</small>" },
      { words: [{text:"هُنَّ", tags:{1:"Mubtada"}, blank:{options:["هُمْ","هُنَّ","هِيَ","هُوَ"]}}, {text:"أَخَوَاتِي", tags:{1:"Khabar"}}], translation: "Sie sind meine Schwestern. <small>(sie = mehrere Frauen → هُنَّ)</small>" },
      { words: [{text:"هُنَّ", tags:{1:"Mubtada"}}, {text:"زَمِيلَاتِي", tags:{1:"Khabar"}}], translation: "Sie sind meine Klassenkameradinnen. <small>(sie = mehrere Frauen → هُنَّ)</small>" },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"بَيْتُهُنَّ", tags:{1:"Khabar"}, blank:{options:["بَيْتُهَا","بَيْتُهُمْ","بَيْتُهُنَّ","بَيْتُهُ"]}}], translation: "Dies ist ihr Haus. <small>(ihr = deren, mehrere Frauen → ـهُنَّ)</small>" },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"إِخْوَتُكَ", tags:{1:"Mubtada"}}], translation: "Wo sind deine Brüder?" },
      { words: [{text:"وَ", tags:{}}, {text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"أَخَوَاتُكَ", tags:{1:"Mubtada"}}], translation: "Und wo sind deine Schwestern?" },
      { words: [{text:"ذَهَبُوا", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْجَامِعَةِ", tags:{1:"Majrur"}}], translation: "Sie gingen zur Universität. <small>(sie = mehrere Männer)</small>" },
      { words: [{text:"ذَهَبْنَ", tags:{1:"Fi'l"}, blank:{options:["ذَهَبُوا","ذَهَبْنَ","ذَهَبَتْ","ذَهَبَ"]}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَكْتَبَةِ", tags:{1:"Majrur"}}], translation: "Sie gingen zur Bücherei. <small>(sie = mehrere Frauen → هُنَّ)</small>" },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"بِنْتٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"بَنَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist ein Mädchen und das sind Mädchen." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"أُخْتٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"أَخَوَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist eine Schwester und das sind Schwestern." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}}, {text:"فَتَاةٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"هَؤُلَاءِ", tags:{1:"Mubtada"}}, {text:"فَتَيَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Dies ist eine junge Frau und das sind junge Frauen." },
      { words: [{text:"ذَلِكَ", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"أُولَئِكَ", tags:{1:"Mubtada"}, blank:{options:["هَؤُلَاءِ","أُولَئِكَ","ذَلِكَ","تِلْكَ"]}}, {text:"طُلَّابٌ", tags:{1:"Khabar",2:"Gebrochener Plural"}}], translation: "Jener ist ein Student und jene sind Studenten." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَةٌ", tags:{1:"Khabar",2:"Singular"}}, {text:"وَ", tags:{}}, {text:"أُولَئِكَ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسَاتٌ", tags:{1:"Khabar",2:"Gesunder Plural"}}], translation: "Jene ist eine Lehrerin und jene sind Lehrerinnen." },
      { words: [{text:"أُولَئِكَ", tags:{1:"Mubtada"}}, {text:"مُهَنْدِسُونَ", tags:{1:"Khabar"}}], translation: "Jene sind Ingenieure." },
      { words: [{text:"الطُّلَّابُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَكْتَبَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Studenten sind in der Bücherei." },
      { words: [{text:"التُّجَّارُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"السُّوقِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Händler sind auf dem Markt." },
      { words: [{text:"الْحُجَّاجُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Pilger sind in der Moschee." },
      { words: [{text:"الْفَلَّاحُونَ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْحَقْلِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Bauern sind auf dem Feld." },
      { words: [{text:"بَعْضُهُمْ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْجَامِعَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Einige von ihnen sind an der Universität." },
      { words: [{text:"الْمُدَرِّسُ", tags:{1:"Mubtada"}}, {text:"عِنْدَ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمُدِيرِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Der Lehrer ist beim Direktor." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"صَدِيقِي", tags:{1:"Khabar",2:"Mubdal minhu"}}, {text:"مُحَمَّدٌ", tags:{1:"Khabar",2:"Badal"}}], translation: "Das ist mein Freund Muhammad." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"أَخِي", tags:{1:"Khabar",2:"Mubdal minhu"}}, {text:"أَحْمَدُ", tags:{1:"Khabar",2:"Badal"}}], translation: "Das ist mein Bruder Ahmad." }
    ]
  },

  "14": {
    concepts: [
      {
        term: "أَنْتُمْ — ihr (m. Pl.)",
        explanation: "Der Plural von أَنْتَ ('du', maskulin Singular) ist أَنْتُمْ ('ihr', m. Pl.): مَنْ أَنْتُمْ؟ (Wer seid ihr?)",
        quelle: "Lektion 14, Punkt 1, S. 52"
      },
      {
        term: "ـكُمْ — euer / eure",
        explanation: "Der Plural von ـكَ ('dein') ist ـكُمْ ('euer/eure'): أَيْنَ بَيْتُكُمْ يَا إِخْوَانُ؟ (Brüder, wo ist euer Haus?) — إِخْوَانٌ ist der Plural von أَخٌ im allgemeinen Gebrauch (z. B. als Anrede); für leibliche Brüder sagt man eher إِخْوَةٌ.",
        quelle: "Lektion 14, Punkt 1, S. 52"
      },
      {
        term: "نَحْنُ — wir",
        explanation: "Der Plural von أَنَا ('ich') ist نَحْنُ ('wir'). Wie أَنَا wird auch نَحْنُ sowohl für maskulin als auch für feminin verwendet: نَحْنُ مُسْلِمُونَ (Wir sind Muslime, maskulin) und نَحْنُ مُسْلِمَاتٌ (Wir sind Musliminnen, feminin).",
        quelle: "Lektion 14, Punkt 2, S. 52"
      },
      {
        term: "ـنَا — unser / unsere",
        explanation: "Wir haben gelernt, dass بَيْتِي 'mein Haus' bedeutet. Jetzt lernen wir 'unser Haus': بَيْتُنَا (bait-u-nâ). Beispiele: اللَّهُ رَبُّنَا (Allah ist unser Herr), الْإِسْلَامُ دِينُنَا (Der Islam ist unsere Religion), مُحَمَّدٌ — صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ — نَبِيُّنَا (Muhammad — Gottes Segen und Heil auf ihm — ist unser Prophet).",
        quelle: "Lektion 14, Punkt 2, S. 52"
      },
      {
        term: "ذَهَبْتَ ← ذَهَبْتُمْ",
        explanation: "ذَهَبْتَ bedeutet 'du gingst' (m. s.). 'Ihr gingt' (m. pl.) heißt ذَهَبْتُمْ: أَيْنَ ذَهَبْتُمْ يَا أَبْنَائِي؟ (Wohin seid ihr gegangen, meine Söhne?)",
        quelle: "Lektion 14, Punkt 3, S. 52"
      },
      {
        term: "ذَهَبْتُ ← ذَهَبْنَا",
        explanation: "ذَهَبْتُ bedeutet 'ich ging'; 'wir gingen' heißt ذَهَبْنَا (dhahabnâ). Beachte: 'sie gingen' (f. Pl.) ist ذَهَبْنَ (dhahabna). Der Unterschied: In ذَهَبْنَ ist das 'a' am Ende kurz, in ذَهَبْنَا ist es lang.",
        quelle: "Lektion 14, Punkt 4, S. 53"
      },
      {
        term: "Eigennamen ohne Tanwîn",
        explanation: "Weibliche Eigennamen haben kein Tanwîn: آمِنَةُ، مَرْيَمُ، خَدِيجَةُ. Auch nicht-arabische Eigennamen haben kein Tanwîn: وِلْيَمُ، لَنْدَنُ، بَاكِسْتَانُ. Die Namen der meisten Propheten sind nicht-arabischen Ursprungs und haben daher kein Tanwîn: آدَمُ، إِبْرَاهِيمُ، إِسْحَاقُ، إِسْمَاعِيلُ، يَعْقُوبُ. Ausnahme: Ist der nicht-arabische Eigenname männlich und hat nur drei Buchstaben, von denen der zweite ein Sukûn hat, hat er Tanwîn: نُوحٌ، لُوطٌ، جُرْجٌ، خَانٌ.",
        quelle: "Lektion 14, Punkt 5, S. 53"
      },
      {
        term: "Mudâf + Adjektiv: bestimmte Form",
        explanation: "Ein Mudâf ist durch seine Position (innerhalb der Idâfa-Konstruktion) als bestimmt definiert. Wird ein Mudâf durch ein Adjektiv näher beschrieben, muss das Adjektiv in seiner bestimmten Form stehen: بَيْتُ الْإِمَامِ الْجَدِيدُ (Das neue Haus des Imam). Hier ist بَيْتُ Mudâf und durch seine Position als bestimmt zu erkennen. Das Gleiche gilt, wenn der Mudâf ilaihi ein besitzanzeigendes Pronomen ist: بَيْتُهُ الْجَدِيدُ (sein neues Haus). Beachte den Unterschied: بَيْتُ الْإِمَامِ الْجَدِيدُ (das neue Haus des Imam) und بَيْتُ الْإِمَامِ الْجَدِيدِ (das Haus des neuen Imam).",
        quelle: "Lektion 14, Punkt 6, S. 53"
      },
      {
        term: "أَيُّ — welcher, welche, welches",
        explanation: "أَيُّ bedeutet 'welcher, welche, welches' und wird als Mudâf verwendet: أَيُّ بَيْتٍ هَذَا؟ (Welches Haus ist dies?), أَيُّ طَالِبٍ خَرَجَ؟ (Welcher Student ging hinaus?). Steht davor eine Präposition, steht es im Genitiv: مِنْ أَيِّ بَلَدٍ أَنْتَ؟ (Aus welchem Land kommst du?), فِي أَيِّ فَصْلٍ جَلَسْتَ؟ (In welchem Klassenzimmer saßest du?). Es kann auch im Akkusativ stehen: أَيَّ لُغَةٍ تُحِبُّ؟ (Welche Sprache magst du?).",
        quelle: "Lektion 14, Punkt 7, S. 54"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie heißt der Plural von أَنْتَ („du“, maskulin)?",
        choices: ["<span class='ar'>أَنْتُمْ</span>", "<span class='ar'>نَحْنُ</span>", "<span class='ar'>هُمْ</span>", "<span class='ar'>أَنْتِ</span>"],
        correct: "<span class='ar'>أَنْتُمْ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von أَنَا („ich“)?",
        choices: ["<span class='ar'>هُمْ</span>", "<span class='ar'>نَحْنُ</span>", "<span class='ar'>أَنْتُمْ</span>", "<span class='ar'>هُنَّ</span>"],
        correct: "<span class='ar'>نَحْنُ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „euer Haus“ auf Arabisch?",
        choices: ["<span class='ar'>بَيْتُكَ</span>", "<span class='ar'>بَيْتُنَا</span>", "<span class='ar'>بَيْتُكُمْ</span>", "<span class='ar'>بَيْتُهُمْ</span>"],
        correct: "<span class='ar'>بَيْتُكُمْ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „unser Haus“ auf Arabisch?",
        choices: ["<span class='ar'>بَيْتِي</span>", "<span class='ar'>بَيْتُكُمْ</span>", "<span class='ar'>بَيْتُنَا</span>", "<span class='ar'>بَيْتُهُمْ</span>"],
        correct: "<span class='ar'>بَيْتُنَا</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „ihr gingt“ (m. Pl.) auf Arabisch?",
        choices: ["<span class='ar'>ذَهَبْتَ</span>", "<span class='ar'>ذَهَبْنَا</span>", "<span class='ar'>ذَهَبْتُمْ</span>", "<span class='ar'>ذَهَبُوا</span>"],
        correct: "<span class='ar'>ذَهَبْتُمْ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „wir gingen“ auf Arabisch?",
        choices: ["<span class='ar'>ذَهَبْنَ</span>", "<span class='ar'>ذَهَبْنَا</span>", "<span class='ar'>ذَهَبْتُ</span>", "<span class='ar'>ذَهَبْتُمْ</span>"],
        correct: "<span class='ar'>ذَهَبْنَا</span>"
      },
      {
        type: "tf",
        statement: "<span class='ar'>نَحْنُ</span> wird nur für Männer verwendet.",
        correct: false
      },
      {
        type: "tf",
        statement: "In <span class='ar'>ذَهَبْنَ</span> (sie gingen, f. Pl.) ist das „a“ am Ende kurz, in <span class='ar'>ذَهَبْنَا</span> (wir gingen) ist es lang.",
        correct: true
      },
      {
        type: "mc",
        question: "Welcher Name hat Tanwîn?",
        choices: ["<span class='ar'>نُوحٌ</span>", "<span class='ar'>إِبْرَاهِيمُ</span>", "<span class='ar'>خَدِيجَةُ</span>", "<span class='ar'>لَنْدَنُ</span>"],
        correct: "<span class='ar'>نُوحٌ</span>"
      },
      {
        type: "tf",
        statement: "Weibliche Eigennamen haben kein Tanwîn.",
        correct: true
      },
      {
        type: "tf",
        statement: "Die Namen der meisten Propheten haben kein Tanwîn, weil sie nicht-arabischen Ursprungs sind.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt „das neue Haus des Imam“?",
        choices: ["<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدُ</span>", "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدِ</span>", "<span class='ar'>بَيْتُ الْإِمَامِ جَدِيدٌ</span>", "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدَ</span>"],
        correct: "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدُ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „das Haus des neuen Imam“?",
        choices: ["<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدُ</span>", "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدِ</span>", "<span class='ar'>بَيْتُ إِمَامٍ جَدِيدٌ</span>", "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدَ</span>"],
        correct: "<span class='ar'>بَيْتُ الْإِمَامِ الْجَدِيدِ</span>"
      },
      {
        type: "tf",
        statement: "Ein Mudâf ist durch seine Position bestimmt; ein Adjektiv dazu steht deshalb in der bestimmten Form.",
        correct: true
      },
      {
        type: "mc",
        question: "Was bedeutet <span class='ar'>أَيُّ</span>?",
        choices: ["welcher, welche, welches", "alle", "niemand", "wer"],
        correct: "welcher, welche, welches"
      },
      {
        type: "tf",
        statement: "Steht vor <span class='ar'>أَيُّ</span> eine Präposition, steht es im Genitiv.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt „Aus welchem Land kommst du?“",
        choices: ["<span class='ar'>مِنْ أَيِّ بَلَدٍ أَنْتَ؟</span>", "<span class='ar'>مِنْ أَيُّ بَلَدٍ أَنْتَ؟</span>", "<span class='ar'>مِنْ أَيَّ بَلَدٍ أَنْتَ؟</span>", "<span class='ar'>أَيُّ بَلَدٍ مِنْ أَنْتَ؟</span>"],
        correct: "<span class='ar'>مِنْ أَيِّ بَلَدٍ أَنْتَ؟</span>"
      }
    ],
    sentences: [
      { words: [{text:"مَنْ", tags:{1:"Khabar"}}, {text:"أَنْتُمْ", tags:{1:"Mubtada"}, blank:{options:["أَنْتَ","أَنْتُمْ","نَحْنُ","هُمْ"]}}], translation: "Wer seid ihr?" },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"بَيْتُكُمْ", tags:{1:"Mubtada"}, blank:{options:["بَيْتُكَ","بَيْتُكُمْ","بَيْتُنَا","بَيْتُهُمْ"]}}, {text:"يَا", tags:{}}, {text:"إِخْوَانُ", tags:{}}], translation: "Brüder, wo ist euer Haus?" },
      { words: [{text:"نَحْنُ", tags:{1:"Mubtada"}, blank:{options:["أَنَا","نَحْنُ","أَنْتُمْ","هُمْ"]}}, {text:"مُسْلِمُونَ", tags:{1:"Khabar"}}], translation: "Wir sind Muslime. (maskulin)" },
      { words: [{text:"نَحْنُ", tags:{1:"Mubtada"}}, {text:"مُسْلِمَاتٌ", tags:{1:"Khabar"}}], translation: "Wir sind Musliminnen. (feminin)" },
      { words: [{text:"اللَّهُ", tags:{1:"Mubtada"}}, {text:"رَبُّنَا", tags:{1:"Khabar"}, blank:{options:["رَبِّي","رَبُّكَ","رَبُّهُ","رَبُّنَا"]}}], translation: "Allah ist unser Herr." },
      { words: [{text:"الْإِسْلَامُ", tags:{1:"Mubtada"}}, {text:"دِينُنَا", tags:{1:"Khabar"}, blank:{options:["دِينِي","دِينُكُمْ","دِينُهُ","دِينُنَا"]}}], translation: "Der Islam ist unsere Religion." },
      { words: [{text:"مُحَمَّدٌ", tags:{1:"Mubtada"}}, {text:"صَلَّى", tags:{}}, {text:"اللَّهُ", tags:{}}, {text:"عَلَيْهِ", tags:{}}, {text:"وَسَلَّمَ", tags:{}}, {text:"نَبِيُّنَا", tags:{1:"Khabar"}}], translation: "Muhammad — Gottes Segen und Heil auf ihm — ist unser Prophet." },
      { words: [{text:"أَيْنَ", tags:{1:"Mabni"}}, {text:"ذَهَبْتُمْ", tags:{1:"Mabni"}, blank:{options:["ذَهَبْتَ","ذَهَبْتُمْ","ذَهَبْنَا","ذَهَبُوا"]}}, {text:"يَا", tags:{1:"Mabni"}}, {text:"أَبْنَائِي", tags:{1:"Mu'rab"}}], translation: "Wohin seid ihr gegangen, meine Söhne?" },
      { words: [{text:"ذَهَبْنَا", tags:{1:"Fi'l"}, blank:{options:["ذَهَبْتُ","ذَهَبْنَا","ذَهَبْتُمْ","ذَهَبْنَ"]}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْجَامِعَةِ", tags:{1:"Majrur"}}], translation: "Wir gingen zur Universität." },
      { words: [{text:"ذَهَبْتُ", tags:{1:"Fi'l"}, blank:{options:["ذَهَبْتَ","ذَهَبْتُ","ذَهَبْنَا","ذَهَبَ"]}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَكْتَبَةِ", tags:{1:"Majrur"}}], translation: "Ich ging zur Bücherei." },
      { words: [{text:"ذَهَبْتَ", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"السُّوقِ", tags:{1:"Majrur"}}], translation: "Du gingst zum Markt. (m.)" },
      { words: [{text:"ذَهَبْتُمْ", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Majrur"}}], translation: "Ihr gingt zur Moschee." },
      { words: [{text:"نَحْنُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Wir sind im Klassenzimmer." },
      { words: [{text:"أَنْتُمْ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَطْعَمِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Ihr seid im Restaurant." },
      { words: [{text:"بَيْتُنَا", tags:{1:"Mubtada"}, blank:{options:["بَيْتِي","بَيْتُكُمْ","بَيْتُنَا","بَيْتُهُمْ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْقَرْيَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Unser Haus ist im Dorf." },
      { words: [{text:"بَيْتُ", tags:{1:"Mudaf",2:"Man'ut"}}, {text:"الْإِمَامِ", tags:{1:"Mudaf ilaihi"}}, {text:"الْجَدِيدُ", tags:{1:"Na't",2:"Na't"}}], translation: "Das neue Haus des Imam." },
      { words: [{text:"بَيْتُ", tags:{1:"Mudaf"}}, {text:"الْإِمَامِ", tags:{1:"Mudaf ilaihi",2:"Man'ut"}}, {text:"الْجَدِيدِ", tags:{1:"Na't",2:"Na't"}}], translation: "Das Haus des neuen Imam." },
      { words: [{text:"بَيْتُ", tags:{1:"Mudaf",2:"Man'ut"}}, {text:"هُ", tags:{1:"Mudaf ilaihi"}}, {text:"الْجَدِيدُ", tags:{1:"Na't",2:"Na't"}}], translation: "Sein neues Haus." },
      { words: [{text:"أَيُّ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"بَيْتٍ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}, {text:"هَذَا", tags:{1:"Mubtada"}}], translation: "Welches Haus ist dies?" },
      { words: [{text:"أَيُّ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"طَالِبٍ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}, {text:"خَرَجَ", tags:{1:"Khabar"}}], translation: "Welcher Student ging hinaus?" },
      { words: [{text:"مِنْ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"أَيِّ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"بَلَدٍ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}, {text:"أَنْتَ", tags:{1:"Mubtada"}}], translation: "Aus welchem Land kommst du?" },
      { words: [{text:"فِي", tags:{1:"Harful Jarr"}}, {text:"أَيِّ", tags:{1:"Majrur",2:"Mudaf"}}, {text:"فَصْلٍ", tags:{1:"Majrur",2:"Mudaf ilaihi"}}, {text:"جَلَسْتَ", tags:{1:"Fi'l"}}], translation: "In welchem Klassenzimmer saßest du? (m.)" },
      { words: [{text:"أَيَّ", tags:{1:"Mansub",2:"Mudaf"}}, {text:"لُغَةٍ", tags:{1:"Majrur",2:"Mudaf ilaihi"}}, {text:"تُحِبُّ", tags:{1:"Fi'l"}}], translation: "Welche Sprache magst du?" },
      { words: [{text:"آدَمُ", tags:{1:"Mubtada"}}, {text:"نَبِيٌّ", tags:{1:"Khabar"}}], translation: "Adam ist ein Prophet. <small>(Eigenname ohne Tanwîn)</small>" },
      { words: [{text:"نُوحٌ", tags:{1:"Mubtada"}}, {text:"نَبِيٌّ", tags:{1:"Khabar"}}], translation: "Noah ist ein Prophet. <small>(männlich, 3 Buchstaben, 2. mit Sukûn → Tanwîn)</small>" },
      { words: [{text:"مَرْيَمُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْحَدِيقَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Maryam ist im Garten. <small>(weiblicher Eigenname ohne Tanwîn)</small>" },
      { words: [{text:"كُلِّيَّةُ", tags:{1:"Mubtada",2:"Mudaf",3:"Marfu"}}, {text:"الطِّبِّ", tags:{1:"Mubtada",2:"Mudaf ilaihi",3:"Majrur"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْجَامِعَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die medizinische Fakultät ist an der Universität." },
      { words: [{text:"الْمَطَارُ", tags:{1:"Mubtada"}}, {text:"كَبِيرٌ", tags:{1:"Khabar"}}], translation: "Der Flughafen ist groß." },
      { words: [{text:"الْحَفَدَةُ", tags:{1:"Mubtada"}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْحَدِيقَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Die Enkel sind im Garten." },
      { words: [{text:"أَنْتُمْ", tags:{1:"Mubtada"}}, {text:"مُدَرِّسُونَ", tags:{1:"Khabar"}}], translation: "Ihr seid Lehrer." },
      { words: [{text:"نَحْنُ", tags:{1:"Mubtada"}}, {text:"طُلَّابٌ", tags:{1:"Khabar"}}], translation: "Wir sind Studenten." }
    ]
  },

  "15": {
    concepts: [
      {
        term: "أَنْتُنَّ — ihr (f. Pl.)",
        explanation: "Der Plural von أَنْتِ ('du', feminin Singular) ist أَنْتُنَّ ('ihr', feminin Plural): مَنْ أَنْتُنَّ يَا أَخَوَاتِي؟ (Wer seid ihr, meine Schwestern?) — نَحْنُ بَنَاتُ الْإِمَامِ. (Wir sind die Töchter des Imam.)",
        quelle: "Lektion 15, Punkt 1, S. 56"
      },
      {
        term: "ـكُنَّ — euer / eure (f. Pl.)",
        explanation: "Der Plural von ـكِ ('dein', feminin Singular) ist ـكُنَّ ('euer/eure', feminin Plural): أَيْنَ بَيْتُكُنَّ يَا سَيِّدَاتُ؟ (Wo ist euer Haus, [meine] Damen?) — بَيْتُنَا قَرِيبٌ مِنَ الْمَسْجِدِ. (Unser Haus ist in der Nähe der Moschee.)",
        quelle: "Lektion 15, Punkt 2, S. 56"
      },
      {
        term: "ذَهَبْتِ ← ذَهَبْتُنَّ",
        explanation: "ذَهَبْتِ bedeutet 'du gingst' (f. s.). Der Plural davon ist ذَهَبْتُنَّ ('ihr gingt, ihr seid gegangen', f. pl.): أَيْنَ ذَهَبْتُنَّ يَا أَخَوَاتُ؟ (Wohin seid ihr gegangen, Schwestern?) — zum Vergleich maskulin: أَيْنَ ذَهَبْتُمْ يَا إِخْوَانُ؟ (Wohin seid ihr gegangen, Brüder?)",
        quelle: "Lektion 15, Punkt 3, S. 56"
      },
      {
        term: "قَبْلَ und بَعْدَ",
        explanation: "قَبْلَ bedeutet 'vor' (zeitlich), بَعْدَ bedeutet 'nach' (zeitlich). Sie sind immer Mudâf, und das Substantiv, das ihnen folgt, steht im Genitiv: بَعْدَ الدَّرْسِ (nach der Unterrichtsstunde), قَبْلَ الصَّلَاةِ (vor dem Gebet).",
        quelle: "Lektion 15, Punkt 4, S. 56"
      },
      {
        term: "رَجَعَ — er kehrte zurück",
        explanation: "أَرَجَعَ الْإِمَامُ مِنَ الْمَسْجِدِ؟ (Ist der Imam von der Moschee zurückgekommen?) — ذَهَبْتُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ وَرَجَعْتُ بَعْدَ الصَّلَاةِ. (Ich bin vor dem Adhân zur Moschee gegangen und nach dem Gebet zurückgekommen.)",
        quelle: "Lektion 15, Punkt 5, S. 57"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Wie heißt der Plural von أَنْتِ („du“, feminin)?",
        choices: ["<span class='ar'>أَنْتُمْ</span>", "<span class='ar'>أَنْتُنَّ</span>", "<span class='ar'>هُنَّ</span>", "<span class='ar'>نَحْنُ</span>"],
        correct: "<span class='ar'>أَنْتُنَّ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „euer Haus“, wenn man mehrere Frauen anspricht?",
        choices: ["<span class='ar'>بَيْتُكِ</span>", "<span class='ar'>بَيْتُكُمْ</span>", "<span class='ar'>بَيْتُكُنَّ</span>", "<span class='ar'>بَيْتُهُنَّ</span>"],
        correct: "<span class='ar'>بَيْتُكُنَّ</span>"
      },
      {
        type: "mc",
        question: "Wie heißt „ihr gingt“ (f. Pl.) auf Arabisch?",
        choices: ["<span class='ar'>ذَهَبْتُمْ</span>", "<span class='ar'>ذَهَبْتِ</span>", "<span class='ar'>ذَهَبْنَ</span>", "<span class='ar'>ذَهَبْتُنَّ</span>"],
        correct: "<span class='ar'>ذَهَبْتُنَّ</span>"
      },
      {
        type: "mc",
        question: "Was bedeutet <span class='ar'>قَبْلَ الصَّلَاةِ</span>?",
        choices: ["vor dem Gebet", "nach dem Gebet", "während des Gebets", "das Gebet"],
        correct: "vor dem Gebet"
      },
      {
        type: "tf",
        statement: "Nach <span class='ar'>قَبْلَ</span> und <span class='ar'>بَعْدَ</span> steht das Substantiv im Genitiv.",
        correct: true
      },
      {
        type: "mc",
        question: "Was bedeutet <span class='ar'>رَجَعَ</span>?",
        choices: ["er ging hinaus", "er kehrte zurück", "er saß", "er ging"],
        correct: "er kehrte zurück"
      }
    ],
    sentences: [
      { words: [{text:"مَنْ", tags:{1:"Khabar"}}, {text:"أَنْتُنَّ", tags:{1:"Mubtada"}, blank:{options:["أَنْتِ","أَنْتُنَّ","أَنْتُمْ","نَحْنُ"]}}, {text:"يَا", tags:{}}, {text:"أَخَوَاتِي", tags:{}}], translation: "Wer seid ihr, meine Schwestern?" },
      { words: [{text:"نَحْنُ", tags:{1:"Mubtada"}}, {text:"بَنَاتُ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْإِمَامِ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Wir sind die Töchter des Imam." },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"بَيْتُكُنَّ", tags:{1:"Mubtada"}, blank:{options:["بَيْتُكِ","بَيْتُكُنَّ","بَيْتُكُمْ","بَيْتُنَا"]}}, {text:"يَا", tags:{}}, {text:"سَيِّدَاتُ", tags:{}}], translation: "Wo ist euer Haus, [meine] Damen?" },
      { words: [{text:"بَيْتُنَا", tags:{1:"Mubtada"}}, {text:"قَرِيبٌ", tags:{1:"Khabar"}}, {text:"مِنَ", tags:{2:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{2:"Majrur"}}], translation: "Unser Haus ist in der Nähe der Moschee." },
      { words: [{text:"أَيْنَ", tags:{}}, {text:"ذَهَبْتُنَّ", tags:{1:"Fi'l"}, blank:{options:["ذَهَبْتِ","ذَهَبْتُنَّ","ذَهَبْتُمْ","ذَهَبْنَ"]}}, {text:"يَا", tags:{}}, {text:"أَخَوَاتُ", tags:{}}], translation: "Wohin seid ihr gegangen, Schwestern?" },
      { words: [{text:"أَيْنَ", tags:{}}, {text:"ذَهَبْتُمْ", tags:{1:"Fi'l"}, blank:{options:["ذَهَبْتِ","ذَهَبْتُنَّ","ذَهَبْتُمْ","ذَهَبْنَا"]}}, {text:"يَا", tags:{}}, {text:"إِخْوَانُ", tags:{}}], translation: "Wohin seid ihr gegangen, Brüder?" },
      { words: [{text:"أَيْنَ", tags:{}}, {text:"ذَهَبْتِ", tags:{1:"Fi'l"}, blank:{options:["ذَهَبْتَ","ذَهَبْتِ","ذَهَبْتُنَّ","ذَهَبْتُ"]}}, {text:"يَا", tags:{}}, {text:"أُخْتِي", tags:{}}], translation: "Wohin bist du gegangen, meine Schwester?" },
      { words: [{text:"بَعْدَ", tags:{1:"Mudaf"}}, {text:"الدَّرْسِ", tags:{1:"Mudaf ilaihi"}}], translation: "Nach der Unterrichtsstunde." },
      { words: [{text:"قَبْلَ", tags:{1:"Mudaf"}}, {text:"الصَّلَاةِ", tags:{1:"Mudaf ilaihi"}}], translation: "Vor dem Gebet." },
      { words: [{text:"أَرَجَعَ", tags:{1:"Fi'l"}}, {text:"الْإِمَامُ", tags:{1:"Fa'il"}}, {text:"مِنَ", tags:{1:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Majrur"}}], translation: "Ist der Imam von der Moschee zurückgekommen?" },
      { words: [{text:"ذَهَبْتُ", tags:{1:"Fi'l"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"الْمَسْجِدِ", tags:{1:"Majrur"}}, {text:"قَبْلَ", tags:{1:"Mudaf"}}, {text:"الْأَذَانِ", tags:{1:"Mudaf ilaihi"}}, {text:"وَرَجَعْتُ", tags:{1:"Fi'l"}}, {text:"بَعْدَ", tags:{1:"Mudaf"}}, {text:"الصَّلَاةِ", tags:{1:"Mudaf ilaihi"}}], translation: "Ich bin vor dem Adhân zur Moschee gegangen und nach dem Gebet zurückgekommen." },
      { words: [{text:"ذَهَبَ", tags:{1:"Fi'l"}}, {text:"أَبِي", tags:{1:"Fa'il"}}, {text:"إِلَى", tags:{1:"Harful Jarr"}}, {text:"القَاهِرَةِ", tags:{1:"Majrur"}}, {text:"قَبْلَ", tags:{1:"Mudaf"}}, {text:"أُسْبُوعٍ", tags:{1:"Mudaf ilaihi"}}], translation: "Mein Vater ist vor einer Woche nach Kairo gegangen." },
      { words: [{text:"خَرَجْتُ", tags:{1:"Fi'l"}}, {text:"بَعْدَ", tags:{1:"Mudaf"}}, {text:"الدَّرْسِ", tags:{1:"Mudaf ilaihi"}}], translation: "Ich bin nach der Unterrichtsstunde hinausgegangen." },
      { words: [{text:"ذَهَبْتُ", tags:{1:"Fi'l"}}, {text:"قَبْلَ", tags:{1:"Mudaf"}}, {text:"الصَّلَاةِ", tags:{1:"Mudaf ilaihi"}}], translation: "Ich bin vor dem Gebet gegangen." },
      { words: [{text:"مَتَى", tags:{1:"Khabar"}}, {text:"اخْتِبَارُكُنَّ", tags:{1:"Mubtada"}, blank:{options:["اخْتِبَارُكِ","اخْتِبَارُكُنَّ","اخْتِبَارُكُمْ","اخْتِبَارُنَا"]}}], translation: "Wann ist eure Prüfung? (f. Pl.)" },
      { words: [{text:"اخْتِبَارُنَا", tags:{1:"Mubtada"}}, {text:"بَعْدَ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"شَهْرٍ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Unsere Prüfung ist in einem Monat." },
      { words: [{text:"كَيْفَ", tags:{1:"Khabar"}}, {text:"حَالُكُنَّ", tags:{1:"Mubtada"}, blank:{options:["حَالُكِ","حَالُكُنَّ","حَالُكُمْ","حَالُهَا"]}}], translation: "Wie geht es euch? (f. Pl.)" },
      { words: [{text:"أُمُّكُنَّ", tags:{1:"Mubtada"}}, {text:"أُسْتَاذَتِي", tags:{1:"Khabar"}}], translation: "Eure Mutter ist meine Lehrerin." },
      { words: [{text:"أَنْتُنَّ", tags:{1:"Mubtada"}, blank:{options:["أَنْتِ","أَنْتُنَّ","أَنْتُمْ","هُنَّ"]}}, {text:"طَالِبَاتٌ", tags:{1:"Khabar"}}], translation: "Ihr seid Studentinnen." },
      { words: [{text:"أَنْتِ", tags:{1:"Mubtada"}}, {text:"طَالِبَةٌ", tags:{1:"Khabar"}}], translation: "Du bist Studentin." },
      { words: [{text:"ذَهَبْنَا", tags:{1:"Fi'l"}}, {text:"وَرَجَعْنَا", tags:{1:"Fi'l"}}], translation: "Wir sind gegangen und zurückgekommen." }
    ]
  },

  "16": {
    concepts: [
      {
        term: "عَاقِلٌ und غَيْرُ عَاقِلٍ",
        explanation: "Substantive werden eingeteilt in vernunftbegabte (عَاقِلٌ: Menschen, auch Engel, Teufel u. Ä.) und nicht vernunftbegabte (غَيْرُ عَاقِلٍ: Sachen, Tiere, abstrakte Begriffe). Im Singular gibt es keinen Unterschied – im Plural aber schon.",
        quelle: "Lektion 16, Punkt 1, S. 58"
      },
      {
        term: "Plural von Vernunftbegabtem = Plural",
        explanation: "Auf den Plural von Vernunftbegabten (Menschen) weist man mit Plural-Wörtern hin (هَؤُلَاءِ, أُولَئِكَ, هُمْ): هَذَا طَالِبٌ جَدِيدٌ. هُوَ صَغِيرٌ. ← هَؤُلَاءِ طُلَّابٌ جُدُدٌ. هُمْ صِغَارٌ.",
        quelle: "Lektion 16, Punkt 1, S. 58"
      },
      {
        term: "Plural von Nicht-Vernunftbegabtem = weiblicher Singular",
        explanation: "Der Plural von nicht Vernunftbegabtem (Sachen, Tiere) wird wie ein weiblicher Singular behandelt (هَذِهِ, تِلْكَ, هِيَ, Adjektiv mit ـة): هَذَا كِتَابٌ جَدِيدٌ. هُوَ صَغِيرٌ. ← هَذِهِ كُتُبٌ جَدِيدَةٌ. هِيَ صَغِيرَةٌ. Ebenso: هَذِهِ بُيُوتٌ، تِلْكَ سَيَّارَاتٌ.",
        quelle: "Lektion 16, Punkt 1, S. 58"
      },
      {
        term: "خَرَجُوا und خَرَجَتْ",
        explanation: "Auch das Verb richtet sich danach: الطُّلَّابُ خَرَجُوا. (Die Studenten gingen hinaus – Plural.) Aber: الْكِلَابُ خَرَجَتْ. (Die Hunde gingen hinaus – weiblicher Singular.)",
        quelle: "Lektion 16, Punkt 1 (Merke), S. 58"
      },
      {
        term: "Gebrochener Plural: مَفَاعِلُ",
        explanation: "Ein weiteres Muster des gebrochenen Plurals ist مَفَاعِلُ (1a2â3i4-u): مَسْجِدٌ ← مَسَاجِدُ, دَفْتَرٌ ← دَفَاتِرُ, مَكْتَبٌ ← مَكَاتِبُ, فُنْدُقٌ ← فَنَادِقُ. Diese Form hat kein Tanwîn.",
        quelle: "Lektion 16, Punkt 2, S. 58"
      }
    ],
    questions: [
      {
        type: "mc",
        question: "Welches Hinweiswort passt? ___ كُتُبٌ (Bücher)",
        choices: ["<span class='ar'>هَذَا</span>", "<span class='ar'>هَذِهِ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>ذَلِكَ</span>"],
        correct: "<span class='ar'>هَذِهِ</span>"
      },
      {
        type: "mc",
        question: "Welches Hinweiswort passt? ___ مُدَرِّسُونَ (Lehrer)",
        choices: ["<span class='ar'>هَذَا</span>", "<span class='ar'>هَذِهِ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>تِلْكَ</span>"],
        correct: "<span class='ar'>هَؤُلَاءِ</span>"
      },
      {
        type: "mc",
        question: "Welches Hinweiswort (der Ferne) passt? ___ سَيَّارَاتٌ (Autos)",
        choices: ["<span class='ar'>ذَلِكَ</span>", "<span class='ar'>تِلْكَ</span>", "<span class='ar'>أُولَئِكَ</span>", "<span class='ar'>هَؤُلَاءِ</span>"],
        correct: "<span class='ar'>تِلْكَ</span>"
      },
      {
        type: "mc",
        question: "Die Hunde gingen hinaus: الْكِلَابُ ___",
        choices: ["<span class='ar'>خَرَجَ</span>", "<span class='ar'>خَرَجَتْ</span>", "<span class='ar'>خَرَجُوا</span>", "<span class='ar'>خَرَجْنَ</span>"],
        correct: "<span class='ar'>خَرَجَتْ</span>"
      },
      {
        type: "tf",
        statement: "Der Plural von nicht Vernunftbegabtem (Sachen, Tiere) wird wie ein weiblicher Singular behandelt.",
        correct: true
      },
      {
        type: "mc",
        question: "Wie heißt der Plural von <span class='ar'>فُنْدُقٌ</span> (Hotel)?",
        choices: ["<span class='ar'>فُنْدُقَاتٌ</span>", "<span class='ar'>فَنَادِقُ</span>", "<span class='ar'>فَنَادِقٌ</span>", "<span class='ar'>أَفْنَادٌ</span>"],
        correct: "<span class='ar'>فَنَادِقُ</span>"
      },
      {
        type: "tf",
        statement: "Das Pluralmuster <span class='ar'>مَفَاعِلُ</span> (z. B. <span class='ar'>مَسَاجِدُ</span>) hat kein Tanwîn.",
        correct: true
      }
    ],
    sentences: [
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"طَالِبٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"جَدِيدٌ", tags:{1:"Khabar",2:"Na't"}}], translation: "Dies ist ein neuer Student." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ","أُولَئِكَ"]}}, {text:"طُلَّابٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"جُدُدٌ", tags:{1:"Khabar",2:"Na't"}}], translation: "Dies sind neue Studenten." },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمْ","هُنَّ"]}}, {text:"صِغَارٌ", tags:{1:"Khabar"}}], translation: "Sie sind klein (jung)." },
      { words: [{text:"هَذَا", tags:{1:"Mubtada"}}, {text:"كِتَابٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"جَدِيدٌ", tags:{1:"Khabar",2:"Na't"}}], translation: "Dies ist ein neues Buch." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ","ذَلِكَ"]}}, {text:"كُتُبٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"جَدِيدَةٌ", tags:{1:"Khabar",2:"Na't"}, blank:{options:["جَدِيدٌ","جَدِيدَةٌ","جُدُدٌ"]}}], translation: "Dies sind neue Bücher." },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمْ","هُنَّ"]}}, {text:"صَغِيرَةٌ", tags:{1:"Khabar"}, blank:{options:["صَغِيرٌ","صَغِيرَةٌ","صِغَارٌ"]}}], translation: "Sie sind klein." },
      { words: [{text:"الطُّلَّابُ", tags:{1:"Mubtada"}}, {text:"خَرَجُوا", tags:{1:"Khabar"}, blank:{options:["خَرَجَ","خَرَجَتْ","خَرَجُوا"]}}], translation: "Die Studenten gingen hinaus." },
      { words: [{text:"الْكِلَابُ", tags:{1:"Mubtada"}}, {text:"خَرَجَتْ", tags:{1:"Khabar"}, blank:{options:["خَرَجَ","خَرَجَتْ","خَرَجُوا"]}}], translation: "Die Hunde gingen hinaus." },
      { words: [{text:"لِمَنْ", tags:{1:"Khabar"}}, {text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"الْأَقْلَامُ", tags:{1:"Mubtada"}}], translation: "Wem gehören diese Stifte?" },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمْ"]}}, {text:"لِي", tags:{1:"Khabar"}}], translation: "Sie gehören mir." },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}}, {text:"جَمِيلَةٌ", tags:{1:"Khabar"}, blank:{options:["جَمِيلٌ","جَمِيلَةٌ","جَمِيلُونَ"]}}, {text:"جِدًّا", tags:{}}], translation: "Sie sind sehr schön." },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"دَفَاتِرُكُمْ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"يَا", tags:{}}, {text:"إِخْوَانُ", tags:{}}], translation: "Wo sind eure Hefte, Brüder?" },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}}, {text:"هُنَا", tags:{1:"Khabar"}}, {text:"عَلَى", tags:{2:"Harful Jarr"}}, {text:"هَذَا", tags:{2:"Majrur"}}, {text:"الْمَكْتَبِ", tags:{2:"Majrur"}}], translation: "Sie sind hier auf diesem Tisch." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"بُيُوتٌ", tags:{1:"Khabar"}}], translation: "Dies sind Häuser." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"أَنْهَارٌ", tags:{1:"Khabar"}}], translation: "Dies sind Flüsse." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"فَنَادِقُ", tags:{1:"Khabar"}}], translation: "Dies sind Hotels." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"طَائِرَاتٌ", tags:{1:"Khabar"}}], translation: "Dies sind Flugzeuge." },
      { words: [{text:"هَؤُلَاءِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"مُدَرِّسُونَ", tags:{1:"Khabar"}}], translation: "Dies sind Lehrer." },
      { words: [{text:"أُولَئِكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"طُلَّابٌ", tags:{1:"Khabar"}}], translation: "Jene sind Studenten." },
      { words: [{text:"أُولَئِكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"طَالِبَاتٌ", tags:{1:"Khabar"}}], translation: "Jene sind Studentinnen." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"بُيُوتٌ", tags:{1:"Khabar"}}], translation: "Jene sind Häuser." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"سَيَّارَاتٌ", tags:{1:"Khabar"}}], translation: "Jene sind Autos." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"نُجُومٌ", tags:{1:"Khabar"}}], translation: "Jene sind Sterne." }
    ]
  },
  "17": {
    concepts: [
      {
        term: "Fortsetzung von Lektion 16",
        explanation: "Lektion 17 bringt keine neuen Strukturen, sondern übt Lektion 16: Der Plural von nicht Vernunftbegabtem (Sachen, Tiere) wird wie ein weiblicher Singular behandelt – أَبْوَابُ الْمَسْجِدِ مَفْتُوحَةٌ (Die Türen der Moschee sind offen), النُّجُومُ جَمِيلَةٌ (Die Sterne sind schön), هَذِهِ الدُّرُوسُ سَهْلَةٌ (Diese Lektionen sind leicht), تِلْكَ السُّرُرُ مَكْسُورَةٌ (Jene Betten sind kaputt).",
        quelle: "Lektion 17, S. 60"
      },
      {
        term: "حِمَارٌ – zwei Plurale: حُمُرٌ und حَمِيرٌ",
        explanation: "Der Plural von حِمَارٌ (Esel) ist حُمُرٌ und auch حَمِيرٌ – beide sind richtig: هَذِهِ الْحُمُرُ (الْحَمِيرُ) لِلْفَلَّاحِ (Diese Esel gehören dem Bauern). Weil Esel nicht vernunftbegabt sind, steht هَذِهِ.",
        quelle: "Lektion 17, S. 60"
      },
      {
        term: "Plural von Vernunftbegabtem bleibt Plural",
        explanation: "Bei Vernunftbegabten (Menschen) gilt weiter der Plural: هَذَا طَالِبٌ جَدِيدٌ ← هَؤُلَاءِ طُلَّابٌ جُدُدٌ، ذَلِكَ الرَّجُلُ تَاجِرٌ كَبِيرٌ ← أُولَئِكَ الرِّجَالُ تُجَّارٌ كِبَارٌ. Bei nicht Vernunftbegabtem (Sachen): هَذِهِ سَاعَةٌ رَخِيصَةٌ ← هَذِهِ سَاعَاتٌ رَخِيصَةٌ.",
        quelle: "Lektion 17, Übung 2 – Beispiele aus der Übung"
      }
    ],
    questions: [
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>حِمَارٌ</span> (Esel)?",
        choices: ["<span class='ar'>حُمُرٌ und حَمِيرٌ</span>", "<span class='ar'>حِمَارَاتٌ</span>", "<span class='ar'>أَحْمِرَةٌ</span>", "<span class='ar'>حُمُرُونَ</span>"],
        correct: "<span class='ar'>حُمُرٌ und حَمِيرٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْقَمِيصُ</span> (das Hemd)?",
        choices: ["<span class='ar'>الْقُمْصَانُ</span>", "<span class='ar'>الْقَمِيصَاتُ</span>", "<span class='ar'>الْأَقْمِصَةُ</span>", "<span class='ar'>الْقُمُصُ</span>"],
        correct: "<span class='ar'>الْقُمْصَانُ</span>" },
      { type: "mc", question: "Die Türen der Moschee sind offen: أَبْوَابُ الْمَسْجِدِ ___",
        choices: ["<span class='ar'>مَفْتُوحٌ</span>", "<span class='ar'>مَفْتُوحَةٌ</span>", "<span class='ar'>مَفْتُوحُونَ</span>", "<span class='ar'>مَفْتُوحَاتٌ</span>"],
        correct: "<span class='ar'>مَفْتُوحَةٌ</span>" },
      { type: "mc", question: "Plural von <span class='ar'>ذَلِكَ الْجَبَلُ بَعِيدٌ</span> (Jener Berg ist weit entfernt):",
        choices: ["<span class='ar'>تِلْكَ الْجِبَالُ بَعِيدَةٌ</span>", "<span class='ar'>أُولَئِكَ الْجِبَالُ بَعِيدُونَ</span>", "<span class='ar'>ذَلِكَ الْجِبَالُ بَعِيدٌ</span>", "<span class='ar'>تِلْكَ الْجِبَالُ بَعِيدُونَ</span>"],
        correct: "<span class='ar'>تِلْكَ الْجِبَالُ بَعِيدَةٌ</span>" },
      { type: "mc", question: "Plural von <span class='ar'>هَذَا طَالِبٌ جَدِيدٌ</span> (Dies ist ein neuer Student):",
        choices: ["<span class='ar'>هَؤُلَاءِ طُلَّابٌ جُدُدٌ</span>", "<span class='ar'>هَذِهِ طُلَّابٌ جَدِيدَةٌ</span>", "<span class='ar'>هَؤُلَاءِ طُلَّابٌ جَدِيدَةٌ</span>", "<span class='ar'>هَذَا طُلَّابٌ جُدُدٌ</span>"],
        correct: "<span class='ar'>هَؤُلَاءِ طُلَّابٌ جُدُدٌ</span>" },
      { type: "tf", statement: "<span class='ar'>حُمُرٌ</span> und <span class='ar'>حَمِيرٌ</span> sind beide richtige Plurale von <span class='ar'>حِمَارٌ</span>.", correct: true },
      { type: "tf", statement: "Man sagt <span class='ar'>هَؤُلَاءِ الْقُمْصَانُ</span> (diese Hemden).", correct: false,
        explanation: "Hemden sind nicht vernunftbegabt (غَيْرُ عَاقِلٍ) – ihr Plural wird wie ein weiblicher Singular behandelt: هَذِهِ الْقُمْصَانُ." }
    ],
    sentences: [
      { words: [{text:"أَبْوَابُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"الْمَسْجِدِ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}, {text:"مَفْتُوحَةٌ", tags:{1:"Khabar"}, blank:{options:["مَفْتُوحٌ","مَفْتُوحَةٌ","مَفْتُوحُونَ"]}}], translation: "Die Türen der Moschee sind offen." },
      { words: [{text:"لِمَنْ", tags:{1:"Khabar"}}, {text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"الْبُيُوتُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الْجَدِيدَةُ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["الْجَدِيدُ","الْجَدِيدَةُ","الْجُدُدُ"]}}], translation: "Wem gehören diese neuen Häuser?" },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمْ"]}}, {text:"لِمُدِيرِ", tags:{1:"Khabar"}}, {text:"الشَّرِكَةِ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Sie gehören dem Direktor der Firma." },
      { words: [{text:"النُّجُومُ", tags:{1:"Mubtada"}}, {text:"جَمِيلَةٌ", tags:{1:"Khabar"}, blank:{options:["جَمِيلٌ","جَمِيلَةٌ","جَمِيلُونَ"]}}], translation: "Die Sterne sind schön." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"الدُّرُوسُ", tags:{1:"Mubtada"}}, {text:"سَهْلَةٌ", tags:{1:"Khabar"}, blank:{options:["سَهْلٌ","سَهْلَةٌ","سَهْلُونَ"]}}], translation: "Diese Lektionen sind leicht." },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْهِنْدِ", tags:{1:"Khabar",2:"Majrur"}}, {text:"لُغَاتٌ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"كَثِيرَةٌ", tags:{1:"Mubtada",2:"Na't"}}], translation: "In Indien gibt es viele Sprachen." },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"الْكُتُبُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الْجَدِيدَةُ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["الْجَدِيدُ","الْجَدِيدَةُ","الْجُدُدُ"]}}], translation: "Wo sind die neuen Bücher?" },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمْ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْمَكْتَبَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Sie sind in der Bibliothek." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"السُّرُرُ", tags:{1:"Mubtada"}}, {text:"مَكْسُورَةٌ", tags:{1:"Khabar"}, blank:{options:["مَكْسُورٌ","مَكْسُورَةٌ","مَكْسُورُونَ"]}}], translation: "Jene Betten sind kaputt." },
      { words: [{text:"السَّاعَةُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"الْيَابَانِيَّةُ", tags:{1:"Mubtada",2:"Na't"}}, {text:"رَخِيصَةٌ", tags:{1:"Khabar"}, blank:{options:["رَخِيصٌ","رَخِيصَةٌ"]}}], translation: "Die japanische Uhr ist billig." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"الْحُمُرُ", tags:{1:"Mubtada"}}, {text:"لِلْفَلَّاحِ", tags:{1:"Khabar"}}], translation: "Diese Esel gehören dem Bauern." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"الْحَمِيرُ", tags:{1:"Mubtada"}}, {text:"لِلْفَلَّاحِ", tags:{1:"Khabar"}}], translation: "Diese Esel gehören dem Bauern. <small>(zweite Pluralform von حِمَارٌ)</small>" },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"كُتُبُكُنَّ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"يَا", tags:{}}, {text:"أَخَوَاتُ", tags:{}}], translation: "Wo sind eure Bücher, Schwestern?" },
      { words: [{text:"هِيَ", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُنَّ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْفَصْلِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Sie sind im Klassenzimmer." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"كُتُبِي", tags:{1:"Khabar"}}], translation: "Dies sind meine Bücher." },
      { words: [{text:"تِلْكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"كُتُبُ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"أُخْتِي", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Jene sind die Bücher meiner Schwester." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"مَكَاتِبُ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الطُّلَّابِ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Dies sind die Schreibtische der Studenten." },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"هَذَا", tags:{1:"Khabar",2:"Majrur"}}, {text:"الشَّارِعِ", tags:{1:"Khabar",2:"Majrur"}}, {text:"فَنَادِقُ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"كَبِيرَةٌ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["كَبِيرٌ","كَبِيرَةٌ","كِبَارٌ"]}}], translation: "In dieser Straße gibt es große Hotels." },
      { words: [{text:"أُولَئِكَ", tags:{1:"Mubtada"}, blank:{options:["ذَلِكَ","تِلْكَ","أُولَئِكَ"]}}, {text:"الرِّجَالُ", tags:{1:"Mubtada"}}, {text:"تُجَّارٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"كِبَارٌ", tags:{1:"Khabar",2:"Na't"}, blank:{options:["كَبِيرٌ","كَبِيرَةٌ","كِبَارٌ"]}}], translation: "Jene Männer sind große Händler." },
      { words: [{text:"هَذِهِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذِهِ","هَؤُلَاءِ"]}}, {text:"سَاعَاتٌ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"رَخِيصَةٌ", tags:{1:"Khabar",2:"Na't"}, blank:{options:["رَخِيصٌ","رَخِيصَةٌ"]}}], translation: "Dies sind billige Uhren." }
    ]
  },
  "18": {
    concepts: [
      {
        term: "Dual (الْمُثَنَّى) – Endung ـَانِ",
        explanation: "Anders als im Deutschen hat das Arabische drei Numeri: Singular, Dual und Plural. Dual bezieht sich auf genau zwei, mehr als zwei sind Plural. Der Dual endet auf ـَانِ (âni): بَيْتٌ ← بَيْتَانِ (zwei Häuser), يَدٌ ← يَدَانِ (zwei Hände).",
        quelle: "Lektion 18, S. 61"
      },
      {
        term: "هَذَانِ und هَاتَانِ – Dual von هَذَا und هَذِهِ",
        explanation: "Der Dual von هَذَا ist هَذَانِ, der Dual von هَذِهِ ist هَاتَانِ: هَذَانِ كِتَابَانِ (Dies sind zwei Bücher), هَاتَانِ سَيَّارَتَانِ (Dies sind zwei Autos), مَنْ هَذَانِ الْوَلَدَانِ؟ (Wer sind diese beiden Jungen?).",
        quelle: "Lektion 18, S. 61"
      },
      {
        term: "هُمَا – Dual von هُوَ und هِيَ",
        explanation: "Der Dual von هُوَ und هِيَ ist هُمَا (sie beide) – für zwei Männer und für zwei Frauen gleich: هُمَا طَالِبَانِ جَدِيدَانِ (Sie sind zwei neue Studenten), أَيْنَ الْأُخْتَانِ؟ هُمَا فِي الْغُرْفَةِ (Wo sind die zwei Schwestern? Sie sind im Zimmer).",
        quelle: "Lektion 18, S. 61"
      },
      {
        term: "Adjektiv im Dual",
        explanation: "Ein Adjektiv (Na't), das ein Substantiv im Dual näher bestimmt, steht auch im Dual: طَالِبَانِ جَدِيدَانِ (zwei neue Studenten), سَيَّارَتَانِ كَبِيرَتَانِ (zwei große Autos).",
        quelle: "Lektion 18, S. 61"
      },
      {
        term: "كَمْ – wie viel, wie viele",
        explanation: "Das Substantiv nach كَمْ ist ein Singular und steht im Akkusativ: كَمْ كِتَابًا؟ (Wie viele Bücher?), كَمْ سَيَّارَةً؟ (Wie viele Autos?), كَمْ أَخًا لَكَ؟ (Wie viele Brüder hast du?).",
        quelle: "Lektion 18, S. 62"
      },
      {
        term: "Akkusativ mit Tanwîn: zusätzliches Alif",
        explanation: "Ein Substantiv mit Tanwîn bekommt im Akkusativ ein zusätzliches Alif, das nicht ausgesprochen wird: كِتَابٌ – كِتَابٍ – كِتَابًا. Endet das Wort aber auf ة (Ta marbûta), bekommt es kein solches Alif: سَيَّارَةٌ – سَيَّارَةٍ – سَيَّارَةً.",
        quelle: "Lektion 18, S. 62"
      },
      {
        term: "أَخٌ ← أَخَوَانِ",
        explanation: "Der Dual von أَخٌ (Bruder) ist أَخَوَانِ – und nicht أَخَانِ: كَمْ أَخًا لَكَ؟ لِي أَخَوَانِ (Wie viele Brüder hast du? Ich habe zwei Brüder).",
        quelle: "Lektion 18, S. 62"
      },
      {
        term: "رَكْعَةٌ ← رَكَعَاتٌ",
        explanation: "Der Plural von رَكْعَةٌ (Raka, Teil des Gebetes) ist رَكَعَاتٌ. Beachte: Im Singular hat der zweite Buchstabe (ك) ein Sukûn, im Plural aber ein Fatha. صَلَاةُ الْفَجْرِ رَكْعَتَانِ (Das Morgengebet hat zwei Raka).",
        quelle: "Lektion 18, S. 63"
      },
      {
        term: "Dual von Wörtern auf ة",
        explanation: "Bei Wörtern auf ة wird im Dual das ة zu ت: سَيَّارَةٌ ← سَيَّارَتَانِ، عَجَلَةٌ ← عَجَلَتَانِ، نَافِذَةٌ ← نَافِذَتَانِ، مِسْطَرَةٌ ← مِسْطَرَتَانِ.",
        quelle: "Lektion 18 – Beispiele aus dem Buch"
      }
    ],
    questions: [
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>كِتَابٌ</span> (Buch)?",
        choices: ["<span class='ar'>كِتَابَانِ</span>", "<span class='ar'>كُتُبٌ</span>", "<span class='ar'>كِتَابَاتٌ</span>", "<span class='ar'>كِتَابُونَ</span>"],
        correct: "<span class='ar'>كِتَابَانِ</span>" },
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>سَيَّارَةٌ</span> (Auto)?",
        choices: ["<span class='ar'>سَيَّارَتَانِ</span>", "<span class='ar'>سَيَّارَةَانِ</span>", "<span class='ar'>سَيَّارَاتٌ</span>", "<span class='ar'>سَيَّارَتَيْنِ</span>"],
        correct: "<span class='ar'>سَيَّارَتَانِ</span>" },
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>أَخٌ</span> (Bruder)?",
        choices: ["<span class='ar'>أَخَوَانِ</span>", "<span class='ar'>أَخَانِ</span>", "<span class='ar'>إِخْوَةٌ</span>", "<span class='ar'>أَخَوَاتٌ</span>"],
        correct: "<span class='ar'>أَخَوَانِ</span>" },
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>هَذَا</span>?",
        choices: ["<span class='ar'>هَذَانِ</span>", "<span class='ar'>هَاتَانِ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>هُمَا</span>"],
        correct: "<span class='ar'>هَذَانِ</span>" },
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>هَذِهِ</span>?",
        choices: ["<span class='ar'>هَاتَانِ</span>", "<span class='ar'>هَذَانِ</span>", "<span class='ar'>هَؤُلَاءِ</span>", "<span class='ar'>هُمَا</span>"],
        correct: "<span class='ar'>هَاتَانِ</span>" },
      { type: "mc", question: "Wie heißt der Dual von <span class='ar'>هُوَ</span> und <span class='ar'>هِيَ</span>?",
        choices: ["<span class='ar'>هُمَا</span>", "<span class='ar'>هُمْ</span>", "<span class='ar'>هُنَّ</span>", "<span class='ar'>هَذَانِ</span>"],
        correct: "<span class='ar'>هُمَا</span>" },
      { type: "mc", question: "Wie viele Bücher? <span class='ar'>كَمْ ___ ؟</span>",
        choices: ["<span class='ar'>كِتَابًا</span>", "<span class='ar'>كِتَابٌ</span>", "<span class='ar'>كُتُبٌ</span>", "<span class='ar'>كِتَابَانِ</span>"],
        correct: "<span class='ar'>كِتَابًا</span>" },
      { type: "mc", question: "Wie viele Autos? <span class='ar'>كَمْ ___ ؟</span>",
        choices: ["<span class='ar'>سَيَّارَةً</span>", "<span class='ar'>سَيَّارَةًا</span>", "<span class='ar'>سَيَّارَاتٍ</span>", "<span class='ar'>سَيَّارَةٌ</span>"],
        correct: "<span class='ar'>سَيَّارَةً</span>" },
      { type: "mc", question: "Dual von <span class='ar'>هَذَا قَلَمٌ</span> (Dies ist ein Stift):",
        choices: ["<span class='ar'>هَذَانِ قَلَمَانِ</span>", "<span class='ar'>هَاتَانِ قَلَمَانِ</span>", "<span class='ar'>هَذَا قَلَمَانِ</span>", "<span class='ar'>هَؤُلَاءِ أَقْلَامٌ</span>"],
        correct: "<span class='ar'>هَذَانِ قَلَمَانِ</span>" },
      { type: "mc", question: "Dual von <span class='ar'>هَذِهِ مِسْطَرَةٌ</span> (Dies ist ein Lineal):",
        choices: ["<span class='ar'>هَاتَانِ مِسْطَرَتَانِ</span>", "<span class='ar'>هَذَانِ مِسْطَرَتَانِ</span>", "<span class='ar'>هَاتَانِ مَسَاطِرُ</span>", "<span class='ar'>هَذِهِ مِسْطَرَتَانِ</span>"],
        correct: "<span class='ar'>هَاتَانِ مِسْطَرَتَانِ</span>" },
      { type: "mc", question: "Dual von <span class='ar'>هَذَا الرَّجُلُ مُدَرِّسٌ</span> (Dieser Mann ist Lehrer):",
        choices: ["<span class='ar'>هَذَانِ الرَّجُلَانِ مُدَرِّسَانِ</span>", "<span class='ar'>هَذَانِ الرَّجُلَانِ مُدَرِّسٌ</span>", "<span class='ar'>هَاتَانِ الرَّجُلَانِ مُدَرِّسَانِ</span>", "<span class='ar'>هَؤُلَاءِ الرِّجَالُ مُدَرِّسُونَ</span>"],
        correct: "<span class='ar'>هَذَانِ الرَّجُلَانِ مُدَرِّسَانِ</span>" },
      { type: "mc", question: "Dual von <span class='ar'>هَذِهِ طَالِبَةٌ</span> (Dies ist eine Studentin):",
        choices: ["<span class='ar'>هَاتَانِ طَالِبَتَانِ</span>", "<span class='ar'>هَذَانِ طَالِبَتَانِ</span>", "<span class='ar'>هَاتَانِ طَالِبَاتٌ</span>", "<span class='ar'>هَذِهِ طَالِبَتَانِ</span>"],
        correct: "<span class='ar'>هَاتَانِ طَالِبَتَانِ</span>" },
      { type: "mc", question: "Sie sind zwei neue Studenten: <span class='ar'>هُمَا طَالِبَانِ ___</span>",
        choices: ["<span class='ar'>جَدِيدَانِ</span>", "<span class='ar'>جَدِيدٌ</span>", "<span class='ar'>جُدُدٌ</span>", "<span class='ar'>جَدِيدَتَانِ</span>"],
        correct: "<span class='ar'>جَدِيدَانِ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>رَكْعَةٌ</span> (Raka)?",
        choices: ["<span class='ar'>رَكَعَاتٌ</span>", "<span class='ar'>رَكْعَاتٌ</span>", "<span class='ar'>رُكُوعٌ</span>", "<span class='ar'>رَكْعَتَانِ</span>"],
        correct: "<span class='ar'>رَكَعَاتٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْمِسْطَرَةُ</span> (das Lineal)?",
        choices: ["<span class='ar'>الْمَسَاطِرُ</span>", "<span class='ar'>الْمِسْطَرَاتُ</span>", "<span class='ar'>الْمَسْطُورُ</span>", "<span class='ar'>الْمِسْطَرَتَانِ</span>"],
        correct: "<span class='ar'>الْمَسَاطِرُ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْحَيُّ</span> (der Stadtteil)?",
        choices: ["<span class='ar'>الْأَحْيَاءُ</span>", "<span class='ar'>الْحَيَّاتُ</span>", "<span class='ar'>الْحُيُوُّ</span>", "<span class='ar'>الْحَيَّانِ</span>"],
        correct: "<span class='ar'>الْأَحْيَاءُ</span>" },
      { type: "tf", statement: "Das Substantiv nach <span class='ar'>كَمْ</span> steht im Plural.", correct: false,
        explanation: "Nach كَمْ steht ein Singular im Akkusativ: كَمْ كِتَابًا؟ (Wie viele Bücher?)" },
      { type: "tf", statement: "Mehr als zwei ist im Arabischen Plural, genau zwei ist Dual.", correct: true },
      { type: "tf", statement: "<span class='ar'>سَيَّارَةً</span> bekommt im Akkusativ ein zusätzliches Alif.", correct: false,
        explanation: "Wörter auf ة (Ta marbûta) bekommen kein zusätzliches Alif: سَيَّارَةٌ – سَيَّارَةٍ – سَيَّارَةً." },
      { type: "tf", statement: "Ein Adjektiv, das ein Substantiv im Dual näher bestimmt, steht auch im Dual: <span class='ar'>طَالِبَانِ جَدِيدَانِ</span>.", correct: true }
    ],
    sentences: [
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"أَخًا", tags:{1:"Mubtada"}, blank:{options:["أَخًا","أَخٌ","أَخٍ"]}}, {text:"لَكَ", tags:{1:"Khabar"}}, {text:"يَا", tags:{}}, {text:"مُحَمَّدُ", tags:{}}], translation: "Wie viele Brüder hast du, Muhammad?" },
      { words: [{text:"لِي", tags:{1:"Khabar"}}, {text:"أَخٌ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"وَاحِدٌ", tags:{1:"Mubtada",2:"Na't"}}], translation: "Ich habe einen Bruder." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"أُخْتًا", tags:{1:"Mubtada"}, blank:{options:["أُخْتًا","أُخْتٌ","أُخْتٍ"]}}, {text:"لَكَ", tags:{1:"Khabar"}}], translation: "Wie viele Schwestern hast du?" },
      { words: [{text:"لِي", tags:{1:"Khabar"}}, {text:"أُخْتَانِ", tags:{1:"Mubtada"}, blank:{options:["أُخْتٌ","أُخْتَانِ","أَخَوَاتٌ"]}}], translation: "Ich habe zwei Schwestern." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"عَجَلَةً", tags:{1:"Mubtada"}, blank:{options:["عَجَلَةً","عَجَلَةٌ","عَجَلَةٍ"]}}, {text:"لِلدَّرَّاجَةِ", tags:{1:"Khabar"}}, {text:"يَا", tags:{}}, {text:"حَامِدُ", tags:{}}], translation: "Wie viele Räder hat das Fahrrad, Hamid?" },
      { words: [{text:"لَهَا", tags:{1:"Khabar"}}, {text:"عَجَلَتَانِ", tags:{1:"Mubtada"}, blank:{options:["عَجَلَةٌ","عَجَلَتَانِ","عَجَلَاتٌ"]}}], translation: "Es hat zwei Räder." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"عِيدًا", tags:{1:"Mubtada"}, blank:{options:["عِيدًا","عِيدٌ","عِيدٍ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"السَّنَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Wie viele Feste gibt es im Jahr?" },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"السَّنَةِ", tags:{1:"Khabar",2:"Majrur"}}, {text:"عِيدَانِ", tags:{1:"Mubtada"}, blank:{options:["عِيدٌ","عِيدَانِ","أَعْيَادٌ"]}}], translation: "Im Jahr gibt es zwei Feste." },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"عِيدُ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْفِطْرِ", tags:{1:"Khabar",2:"Mudaf ilaihi"}}, {text:"وَعِيدُ", tags:{1:"Khabar",2:"Mudaf"}}, {text:"الْأَضْحَى", tags:{1:"Khabar",2:"Mudaf ilaihi"}}], translation: "Es sind das Fest des Fastenbrechens und das Opferfest." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"سَيَّارَةً", tags:{1:"Mubtada"}, blank:{options:["سَيَّارَةً","سَيَّارَةٌ","سَيَّارَةٍ"]}}, {text:"عِنْدَهُ", tags:{1:"Khabar"}}], translation: "Wie viele Autos hat er?" },
      { words: [{text:"عِنْدَهُ", tags:{1:"Khabar"}}, {text:"سَيَّارَتَانِ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"كَبِيرَتَانِ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["كَبِيرٌ","كَبِيرَةٌ","كَبِيرَتَانِ"]}}, {text:"وَسَيَّارَتَانِ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"صَغِيرَتَانِ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["صَغِيرٌ","صَغِيرَةٌ","صَغِيرَتَانِ"]}}], translation: "Er hat zwei große Autos und zwei kleine Autos." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"نَافِذَةً", tags:{1:"Mubtada"}, blank:{options:["نَافِذَةً","نَافِذَةٌ","نَافِذَةٍ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"غُرْفَتِكَ", tags:{1:"Khabar",2:"Majrur"}}, {text:"يَا", tags:{}}, {text:"إِسْمَاعِيلُ", tags:{}}], translation: "Wie viele Fenster gibt es in deinem Zimmer, Ismail?" },
      { words: [{text:"فِيهَا", tags:{1:"Khabar"}}, {text:"نَافِذَتَانِ", tags:{1:"Mubtada"}, blank:{options:["نَافِذَةٌ","نَافِذَتَانِ","نَافِذَاتٌ"]}}], translation: "Es hat zwei Fenster." },
      { words: [{text:"لِمَنْ", tags:{1:"Khabar"}}, {text:"هَذَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"الدَّفْتَرَانِ", tags:{1:"Mubtada"}}], translation: "Wem gehören diese beiden Hefte?" },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"لِي", tags:{1:"Khabar"}}], translation: "Sie gehören mir." },
      { words: [{text:"لِمَنْ", tags:{1:"Khabar"}}, {text:"هَاتَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"الْمِسْطَرَتَانِ", tags:{1:"Mubtada"}}], translation: "Wem gehören diese beiden Lineale?" },
      { words: [{text:"هَذَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"كِتَابَانِ", tags:{1:"Khabar"}}], translation: "Dies sind zwei Bücher." },
      { words: [{text:"هَاتَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"سَيَّارَتَانِ", tags:{1:"Khabar"}}], translation: "Dies sind zwei Autos." },
      { words: [{text:"مَنْ", tags:{1:"Khabar"}}, {text:"هَذَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"الْوَلَدَانِ", tags:{1:"Mubtada"}}], translation: "Wer sind diese beiden Jungen?" },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"طَالِبَانِ", tags:{1:"Khabar",2:"Man'ut"}}, {text:"جَدِيدَانِ", tags:{1:"Khabar",2:"Na't"}, blank:{options:["جَدِيدٌ","جَدِيدَانِ","جُدُدٌ"]}}], translation: "Sie sind zwei neue Studenten." },
      { words: [{text:"أَيْنَ", tags:{1:"Khabar"}}, {text:"الْأُخْتَانِ", tags:{1:"Mubtada"}}], translation: "Wo sind die zwei Schwestern?" },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"الْغُرْفَةِ", tags:{1:"Khabar",2:"Majrur"}}], translation: "Sie sind im Zimmer." },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"هَذَا", tags:{1:"Khabar",2:"Majrur"}}, {text:"الْبَيْتِ", tags:{1:"Khabar",2:"Majrur"}}, {text:"غُرْفَتَانِ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"كَبِيرَتَانِ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["كَبِيرَةٌ","كَبِيرَانِ","كَبِيرَتَانِ"]}}], translation: "In diesem Haus gibt es zwei große Zimmer." },
      { words: [{text:"لِي", tags:{1:"Khabar"}}, {text:"عَيْنَانِ", tags:{1:"Mubtada"}}, {text:"وَأُذُنَانِ", tags:{1:"Mubtada"}}, {text:"وَيَدَانِ", tags:{1:"Mubtada"}}, {text:"وَرِجْلَانِ", tags:{1:"Mubtada"}}], translation: "Ich habe zwei Augen, zwei Ohren, zwei Hände und zwei Füße." },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"هَذَا", tags:{1:"Khabar",2:"Majrur"}}, {text:"الْحَيِّ", tags:{1:"Khabar",2:"Majrur"}}, {text:"مَدْرَسَتَانِ", tags:{1:"Mubtada"}, blank:{options:["مَدْرَسَةٌ","مَدْرَسَتَانِ","مَدَارِسُ"]}}], translation: "In diesem Stadtteil gibt es zwei Schulen." },
      { words: [{text:"صَلَاةُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"الْفَجْرِ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}, {text:"رَكْعَتَانِ", tags:{1:"Khabar"}, blank:{options:["رَكْعَةٌ","رَكْعَتَانِ","رَكَعَاتٌ"]}}], translation: "Das Morgengebet hat zwei Raka." },
      { words: [{text:"لِلْبَيْتِ", tags:{1:"Khabar"}}, {text:"مِفْتَاحَانِ", tags:{1:"Mubtada"}}], translation: "Das Haus hat zwei Schlüssel." },
      { words: [{text:"لِمَنْ", tags:{1:"Khabar"}}, {text:"هَاتَانِ", tags:{1:"Mubtada"}, blank:{options:["هَذَا","هَذَانِ","هَاتَانِ","هَؤُلَاءِ"]}}, {text:"الْبَقَرَتَانِ", tags:{1:"Mubtada"}}], translation: "Wem gehören diese beiden Kühe?" },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"لِلْفَلَّاحِ", tags:{1:"Khabar"}}], translation: "Sie gehören dem Bauern." },
      { words: [{text:"هُمَا", tags:{1:"Mubtada"}, blank:{options:["هُوَ","هِيَ","هُمَا","هُمْ"]}}, {text:"مِنْ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"فَرَنْسَا", tags:{1:"Khabar",2:"Majrur"}}], translation: "Sie sind aus Frankreich." },
      { words: [{text:"فِي", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"قَرْيَتِي", tags:{1:"Khabar",2:"Majrur"}}, {text:"مَسْجِدَانِ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"صَغِيرَانِ", tags:{1:"Mubtada",2:"Na't"}, blank:{options:["صَغِيرٌ","صَغِيرَانِ","صِغَارٌ"]}}], translation: "In meinem Dorf gibt es zwei kleine Moscheen." }
    ]
  }
  ,
  "19": {
    concepts: [
      {
        term: "Eins und zwei: وَاحِدٌ und اثْنَانِ",
        explanation: "Das Wort für „eins“ ist وَاحِدٌ und steht als Adjektiv nach dem Substantiv: كِتَابٌ وَاحِدٌ (ein Buch). Das Wort für „zwei“ ist اثْنَانِ und steht auch als Adjektiv nach dem Substantiv: كِتَابَانِ اثْنَانِ (zwei Bücher). Normalerweise wird اثْنَانِ aber ausgelassen, weil die Dual-Form schon ausreicht, um „zwei“ zu vermitteln. Zur Verstärkung wird اثْنَانِ eingesetzt.",
        quelle: "Lektion 19, S. 64"
      },
      {
        term: "Die Zahlen 3–10 als Mudâf",
        explanation: "Die Zahlen von drei bis zehn werden als Mudâf verwendet, das Gezählte folgt als Mudâf ilaihi: ثَلَاثَةُ كُتُبٍ (drei Bücher), أَرْبَعَةُ بُيُوتٍ (vier Häuser), خَمْسَةُ أَقْلَامٍ (fünf Stifte), عَشَرَةُ رِجَالٍ (zehn Männer). Das gilt hier für männliche Substantive.",
        quelle: "Lektion 19, S. 64"
      },
      {
        term: "Ma'dûd (الْمَعْدُودُ) – das Gezählte",
        explanation: "Das Substantiv, das die Sache bezeichnet, die gezählt wird (der grammatikalische Ausdruck), heißt Ma'dûd (مَعْدُودٌ). Beachte: Das Ma'dûd steht im Plural, und weil es Mudâf ilaihi ist, im Genitiv: ثَلَاثَةُ كُتُبٍ، أَرْبَعَةُ بُيُوتٍ.",
        quelle: "Lektion 19, S. 64–65"
      },
      {
        term: "Die Zahl selbst steht in jedem der drei Fälle",
        explanation: "Das Zahlwort kann im Nominativ, Genitiv oder Akkusativ stehen, das Ma'dûd bleibt im Genitiv: خَرَجَ ثَلَاثَةُ طُلَّابٍ (Drei Studenten gingen hinaus), فِي أَرْبَعَةِ بُيُوتٍ (In vier Häusern), رَأَيْتُ خَمْسَةَ رِجَالٍ (Ich sah fünf Männer).",
        quelle: "Lektion 19, S. 65"
      },
      {
        term: "Auslassung: كَمْ ثَمَنُ هَذَا؟",
        explanation: "In كَمْ ثَمَنُ هَذَا؟ (Was ist der Preis hierfür?) gibt es eine Auslassung: Das ausgelassene Wort ist رِيَالًا oder irgendein Wort für eine Geldeinheit.",
        quelle: "Lektion 19, S. 65"
      },
      {
        term: "كُلٌّ – alle",
        explanation: "كُلٌّ bedeutet „alle, jeder“. Mit Endungen: كُلُّهُمْ (alle von ihnen), كُلُّكُمْ (alle von euch, ihr alle), كُلُّنَا (alle von uns, wir alle). Dazu مِنْهُمْ (von ihnen): مِنْهُمْ ثَلَاثَةُ طُلَّابٍ (Von ihnen sind drei Studenten).",
        quelle: "Lektion 19, S. 66 (Wörter)"
      },
      {
        term: "Pluralformen aus Lektion 19",
        explanation: "Aus der Wortliste: الْبَلَدُ ← بِلَادٌ (Länder), الْيَوْمُ ← أَيَّامٌ (Tage), الْقِرْشُ ← قُرُوشٌ (Qirsh), الرَّاكِبُ ← رُكَّابٌ (Passagiere), قَدِيمٌ ← قُدَامَى (alt, Plural).",
        quelle: "Lektion 19, S. 66 (Wörter)"
      }
    ],
    questions: [
      { type: "mc", question: "„Drei Bücher“ heißt:",
        choices: ["<span class='ar'>ثَلَاثَةُ كُتُبٍ</span>", "<span class='ar'>ثَلَاثَةُ كِتَابٍ</span>", "<span class='ar'>ثَلَاثَةٌ كُتُبٌ</span>", "<span class='ar'>كُتُبُ ثَلَاثَةٍ</span>"],
        correct: "<span class='ar'>ثَلَاثَةُ كُتُبٍ</span>" },
      { type: "mc", question: "„Vier Häuser“ heißt:",
        choices: ["<span class='ar'>أَرْبَعَةُ بُيُوتٍ</span>", "<span class='ar'>أَرْبَعَةُ بَيْتٍ</span>", "<span class='ar'>أَرْبَعَةٌ بُيُوتٌ</span>", "<span class='ar'>بَيْتَانِ أَرْبَعَةٌ</span>"],
        correct: "<span class='ar'>أَرْبَعَةُ بُيُوتٍ</span>" },
      { type: "mc", question: "„Fünf Stifte“ heißt:",
        choices: ["<span class='ar'>خَمْسَةُ أَقْلَامٍ</span>", "<span class='ar'>خَمْسَةُ قَلَمٍ</span>", "<span class='ar'>خَمْسَةٌ أَقْلَامٌ</span>", "<span class='ar'>أَقْلَامُ خَمْسَةٍ</span>"],
        correct: "<span class='ar'>خَمْسَةُ أَقْلَامٍ</span>" },
      { type: "mc", question: "„Zehn Männer“ heißt:",
        choices: ["<span class='ar'>عَشَرَةُ رِجَالٍ</span>", "<span class='ar'>عَشَرَةُ رَجُلٍ</span>", "<span class='ar'>عَشَرَةٌ رِجَالٌ</span>", "<span class='ar'>رِجَالُ عَشَرَةٍ</span>"],
        correct: "<span class='ar'>عَشَرَةُ رِجَالٍ</span>" },
      { type: "mc", question: "„Ein Buch“ heißt:",
        choices: ["<span class='ar'>كِتَابٌ وَاحِدٌ</span>", "<span class='ar'>وَاحِدُ كِتَابٍ</span>", "<span class='ar'>وَاحِدٌ كُتُبٌ</span>", "<span class='ar'>كِتَابَانِ</span>"],
        correct: "<span class='ar'>كِتَابٌ وَاحِدٌ</span>" },
      { type: "mc", question: "In welchem Fall steht das Ma'dûd nach den Zahlen 3–10?",
        choices: ["Genitiv (Mudâf ilaihi)", "Nominativ", "Akkusativ", "in jedem der drei Fälle"],
        correct: "Genitiv (Mudâf ilaihi)" },
      { type: "mc", question: "In welcher Zahl (Numerus) steht das Ma'dûd nach den Zahlen 3–10?",
        choices: ["Plural", "Singular", "Dual", "es ist frei"],
        correct: "Plural" },
      { type: "mc", question: "Drei Studenten gingen hinaus: <span class='ar'>خَرَجَ ثَلَاثَةُ ___</span>",
        choices: ["<span class='ar'>طُلَّابٍ</span>", "<span class='ar'>طُلَّابٌ</span>", "<span class='ar'>طَالِبٍ</span>", "<span class='ar'>طَالِبَانِ</span>"],
        correct: "<span class='ar'>طُلَّابٍ</span>" },
      { type: "mc", question: "In vier Häusern: <span class='ar'>فِي أَرْبَعَةِ ___</span>",
        choices: ["<span class='ar'>بُيُوتٍ</span>", "<span class='ar'>بُيُوتٌ</span>", "<span class='ar'>بَيْتٍ</span>", "<span class='ar'>بَيْتَانِ</span>"],
        correct: "<span class='ar'>بُيُوتٍ</span>" },
      { type: "mc", question: "Welches Wort ist in <span class='ar'>كَمْ ثَمَنُ هَذَا؟</span> (Was ist der Preis hierfür?) ausgelassen?",
        choices: ["<span class='ar'>رِيَالًا</span> (oder ein anderes Wort für eine Geldeinheit)", "<span class='ar'>كِتَابًا</span>", "<span class='ar'>سَنَةً</span>", "Es ist nichts ausgelassen."],
        correct: "<span class='ar'>رِيَالًا</span> (oder ein anderes Wort für eine Geldeinheit)" },
      { type: "mc", question: "Wie heißt „alle von uns, wir alle“?",
        choices: ["<span class='ar'>كُلُّنَا</span>", "<span class='ar'>كُلُّكُمْ</span>", "<span class='ar'>كُلُّهُمْ</span>", "<span class='ar'>مِنْهُمْ</span>"],
        correct: "<span class='ar'>كُلُّنَا</span>" },
      { type: "mc", question: "Wie heißt „alle von euch (ihr alle)“?",
        choices: ["<span class='ar'>كُلُّكُمْ</span>", "<span class='ar'>كُلُّنَا</span>", "<span class='ar'>كُلُّهُمْ</span>", "<span class='ar'>كُلُّهُنَّ</span>"],
        correct: "<span class='ar'>كُلُّكُمْ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْبَلَدُ</span> (das Land)?",
        choices: ["<span class='ar'>بِلَادٌ</span>", "<span class='ar'>بَلَدَاتٌ</span>", "<span class='ar'>أَبْلَادٌ</span>", "<span class='ar'>بَلَدَانِ</span>"],
        correct: "<span class='ar'>بِلَادٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْيَوْمُ</span> (der Tag)?",
        choices: ["<span class='ar'>أَيَّامٌ</span>", "<span class='ar'>يَوْمَاتٌ</span>", "<span class='ar'>أَيْوَامٌ</span>", "<span class='ar'>يَوْمَانِ</span>"],
        correct: "<span class='ar'>أَيَّامٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الرَّاكِبُ</span> (der Passagier)?",
        choices: ["<span class='ar'>رُكَّابٌ</span>", "<span class='ar'>رَاكِبُونَ</span>", "<span class='ar'>رَكَبَاتٌ</span>", "<span class='ar'>رَاكِبَانِ</span>"],
        correct: "<span class='ar'>رُكَّابٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>الْقِرْشُ</span> (kleine Geldeinheit)?",
        choices: ["<span class='ar'>قُرُوشٌ</span>", "<span class='ar'>قِرْشَاتٌ</span>", "<span class='ar'>أَقْرَاشٌ</span>", "<span class='ar'>قِرْشَانِ</span>"],
        correct: "<span class='ar'>قُرُوشٌ</span>" },
      { type: "mc", question: "Wie heißt der Plural von <span class='ar'>قَدِيمٌ</span> (alt)?",
        choices: ["<span class='ar'>قُدَامَى</span>", "<span class='ar'>قَدِيمُونَ</span>", "<span class='ar'>قَدَائِمُ</span>", "<span class='ar'>قَدِيمَانِ</span>"],
        correct: "<span class='ar'>قُدَامَى</span>" },
      { type: "tf", statement: "Das Ma'dûd nach den Zahlen 3–10 steht im Singular.", correct: false,
        explanation: "Das Ma'dûd steht im Plural und im Genitiv: ثَلَاثَةُ كُتُبٍ." },
      { type: "tf", statement: "Das Ma'dûd nach den Zahlen 3–10 steht im Genitiv, weil es Mudâf ilaihi ist.", correct: true },
      { type: "tf", statement: "Das Zahlwort selbst kann im Nominativ, Genitiv oder Akkusativ stehen.", correct: true },
      { type: "tf", statement: "<span class='ar'>وَاحِدٌ</span> steht als Adjektiv nach dem Substantiv: <span class='ar'>كِتَابٌ وَاحِدٌ</span>.", correct: true },
      { type: "tf", statement: "<span class='ar'>اثْنَانِ</span> wird normalerweise immer hinzugefügt: <span class='ar'>كِتَابَانِ اثْنَانِ</span>.", correct: false,
        explanation: "Normalerweise wird اثْنَانِ ausgelassen, weil der Dual schon „zwei“ bedeutet. Zur Verstärkung wird es eingesetzt." }
    ],
    sentences: [
      { words: [{text:"عِنْدِي", tags:{1:"Khabar"}}, {text:"كِتَابٌ", tags:{1:"Mubtada",2:"Man'ut"}}, {text:"وَاحِدٌ", tags:{1:"Mubtada",2:"Na't"}}], translation: "Ich habe ein Buch." },
      { words: [{text:"كَمْ", tags:{1:"Mubtada"}}, {text:"كِتَابًا", tags:{1:"Mubtada"}, blank:{options:["كِتَابًا","كِتَابٌ","كِتَابٍ"]}}, {text:"عِنْدَكَ", tags:{1:"Khabar"}}], translation: "Wie viele Bücher hast du?" },
      { words: [{text:"عِنْدِي", tags:{1:"Khabar"}}, {text:"ثَلَاثَةُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"كُتُبٍ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}, blank:{options:["كُتُبٍ","كُتُبٌ","كِتَابٍ"]}}], translation: "Ich habe drei Bücher." },
      { words: [{text:"فِي", tags:{1:"Harful Jarr"}}, {text:"أَرْبَعَةِ", tags:{1:"Majrur",2:"Mudaf"}}, {text:"بُيُوتٍ", tags:{1:"Majrur",2:"Mudaf ilaihi"}, blank:{options:["بُيُوتٍ","بُيُوتٌ","بَيْتٍ"]}}], translation: "In vier Häusern." },
      { words: [{text:"خَرَجَ", tags:{1:"Fi'l"}}, {text:"ثَلَاثَةُ", tags:{1:"Fa'il",2:"Mudaf"}}, {text:"طُلَّابٍ", tags:{1:"Fa'il",2:"Mudaf ilaihi"}, blank:{options:["طُلَّابٍ","طُلَّابٌ","طَالِبٍ"]}}], translation: "Drei Studenten gingen hinaus." },
      { words: [{text:"كَمْ", tags:{1:"Khabar"}}, {text:"ثَمَنُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"هَذَا", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}], translation: "Was ist der Preis hierfür? (wörtlich: Wie viel ist der Preis hiervon?)" },
      { words: [{text:"فِيهِ", tags:{1:"Khabar"}}, {text:"عَشَرَةُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"طُلَّابٍ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}, {text:"جُدُدٍ", tags:{1:"Mubtada",2:"Na't"}}], translation: "Darin sind zehn neue Studenten." },
      { words: [{text:"هُمْ", tags:{1:"Mubtada"}}, {text:"مِنْ", tags:{1:"Khabar",2:"Harful Jarr"}}, {text:"بِلَادٍ", tags:{1:"Khabar",2:"Majrur"}}, {text:"مُخْتَلِفَةٍ", tags:{1:"Khabar",2:"Na't"}}], translation: "Sie sind aus verschiedenen Ländern." },
      { words: [{text:"كُلُّهُمْ", tags:{1:"Mubtada"}, blank:{options:["كُلُّهُمْ","كُلُّكُمْ","كُلُّنَا"]}}, {text:"طُلَّابٌ", tags:{1:"Khabar"}}], translation: "Alle von ihnen sind Studenten." },
      { words: [{text:"كُلُّنَا", tags:{1:"Mubtada"}, blank:{options:["كُلُّهُمْ","كُلُّكُمْ","كُلُّنَا"]}}, {text:"طُلَّابٌ", tags:{1:"Khabar"}}], translation: "Wir alle sind Studenten." },
      { words: [{text:"مِنْهُمْ", tags:{1:"Khabar"}}, {text:"ثَلَاثَةُ", tags:{1:"Mubtada",2:"Mudaf"}}, {text:"طُلَّابٍ", tags:{1:"Mubtada",2:"Mudaf ilaihi"}}], translation: "Von ihnen sind drei Studenten." }
    ]
  }

};

const SATZANALYSE_LABELS = {
  "1": "Lektion 1",
  "2": "Lektion 2",
  "3": "Lektion 3",
  "4": "Lektion 4",
  "5": "Lektion 5",
  "6": "Lektion 6",
  "7": "Lektion 7",
  "8": "Lektion 8",
  "9a": "Lektion 9a",
  "9b": "Lektion 9b",
  "10": "Lektion 10",
  "11": "Lektion 11",
  "12": "Lektion 12",
  "13": "Lektion 13",
  "14": "Lektion 14",
  "15": "Lektion 15",
  "16": "Lektion 16",
  "17": "Lektion 17",
  "18": "Lektion 18",
  "19": "Lektion 19"
};
/* ==========================================================================
   THEMEN — gezielt EINE Grammatikregel üben (im Grammatik-Trainer neben den
   Lektionen auswählbar, Schlüssel "t:<id>").
   - roles:    Rollen, die aus den vorhandenen Sätzen ALLER Lektionen abgefragt werden
               (es wird nur diese Ebene geübt).
   - derived:  "zarf" bzw. "irab" – die Aufgaben werden beim Laden aus den Sätzen
               abgeleitet (satzanalyse.html), nichts wird in den Sätzen geändert.
   - concepts: [Lektion, Index] verweist auf eine Regel aus SATZANALYSE (mit Quelle),
               oder ein eigenes Objekt { term, explanation, quelle }.
   - questions: Quizfragen nur für dieses Thema.
   ========================================================================== */
const GRAMMATIK_THEMEN = {
  mubtada: {
    label: "Mubtada & Khabar",
    roles: ["Mubtada", "Khabar"],
    concepts: [
      { term: "Mubtada & Khabar – der Nominalsatz",
        explanation: "Ein Nominalsatz besteht aus Mubtada (مُبْتَدَأ, Satzthema) und Khabar (خَبَر, Aussage darüber). Beide stehen im Nominativ (marfû'): الْبَيْتُ جَدِيدٌ (Das Haus ist neu). Ein 'ist' gibt es dabei nicht.",
        quelle: "Lektion 1, Punkt 2, S. 6 und Lektion 4, Punkt 1, S. 13 – Begriffe ergänzt" },
      ["13", 15]
    ]
  },
  idafa: {
    label: "Idafa: Mudaf & Mudaf ilaihi",
    roles: ["Mudaf", "Mudaf ilaihi"],
    concepts: [["5", 0], ["5", 1], ["10", 1], ["14", 7], ["19", 1], ["19", 2]]
  },
  jarr: {
    label: "Harf Jarr & Majrur",
    roles: ["Harful Jarr", "Majrur"],
    concepts: [["4", 1], ["10", 5], ["9b", 3]]
  },
  naat: {
    label: "Na't & Man'ut (Adjektiv)",
    roles: ["Na't", "Man'ut"],
    concepts: [["9a", 0], ["9a", 1], ["9a", 2], ["9a", 3], ["9b", 2], ["18", 3]]
  },
  fiil: {
    label: "Verben: Fi'l, Fa'il & Endungen",
    roles: ["Fi'l", "Fa'il"],
    concepts: [
      { term: "Fi'l & Fa'il – der Verbalsatz",
        explanation: "Beginnt ein Satz mit einem Verb (فِعْل), ist es ein Verbalsatz. Wer die Handlung ausführt, ist der Fa'il (فَاعِل); er steht im Nominativ (marfû'): ذَهَبَ الطَّالِبُ (Der Student ging).",
        quelle: "Lektion 12, Punkt 2, S. 41 – Begriffe ergänzt" },
      ["12", 4],
      { term: "Endungen der Vergangenheit",
        explanation: "An den Stamm (z. B. ذَهَب) wird je nach Person eine Endung gehängt: هُوَ ذَهَبَ، هِيَ ذَهَبَتْ، هُمْ ذَهَبُوا، هُنَّ ذَهَبْنَ، أَنْتَ ذَهَبْتَ، أَنْتِ ذَهَبْتِ، أَنْتُمْ ذَهَبْتُمْ، أَنْتُنَّ ذَهَبْتُنَّ، أَنَا ذَهَبْتُ، نَحْنُ ذَهَبْنَا. Achtung: ذَهَبْتَ (du, m.), ذَهَبْتِ (du, f.), ذَهَبْتُ (ich) und ذَهَبَتْ (sie) unterscheiden sich nur durch die Vokale.",
        quelle: "Lektion 10, Punkt 5, S. 36; Lektion 12, Punkt 2, S. 41; Lektion 13, Punkt 4 und Teil B Punkt 3; Lektion 14, Punkt 3–4; Lektion 15, Punkt 3 – Übersicht ergänzt" }
    ]
  },
  zarf: {
    label: "Zarf: Ort & Zeit (ظَرْف)",
    derived: "zarf",
    concepts: [
      { term: "Zarf (ظَرْف) – Ort oder Zeit",
        explanation: "Ein Zarf ist ein Nomen, das sagt, WO (ظَرْفُ مَكَانٍ, Ort) oder WANN (ظَرْفُ زَمَانٍ, Zeit) etwas ist oder geschieht. Ort: أَمَامَ (vor), خَلْفَ (hinter), تَحْتَ (unter), عِنْدَ (bei), هُنَا (hier), هُنَاكَ (dort). Zeit: قَبْلَ (vor), بَعْدَ (nach), الآنَ (jetzt).",
        quelle: "Lektion 8, Punkt 3, S. 28 und Lektion 15, Punkt 4, S. 56 – Einteilung in Ort und Zeit ergänzt" },
      { term: "Zarf + Mudaf ilaihi",
        explanation: "أَمَامَ، خَلْفَ، تَحْتَ، عِنْدَ، قَبْلَ und بَعْدَ sind Mudâf: Das Wort danach ist Mudâf ilaihi und steht im Genitiv (Kasra): خَلْفَ الْمَسْجِدِ (hinter der Moschee), قَبْلَ الصَّلَاةِ (vor dem Gebet).",
        quelle: "Lektion 8, Punkt 3, S. 28; Lektion 15, Punkt 4, S. 56" },
      { term: "Zustand: Der Zarf ist mansûb",
        explanation: "Ein veränderlicher Zarf steht im Akkusativ (mansûb) und endet auf Fatha: أَمَامَ، خَلْفَ، تَحْتَ، عِنْدَ، قَبْلَ، بَعْدَ. Man sagt: مَنْصُوبٌ عَلَى الظَّرْفِيَّةِ (mansûb, weil er ein Zarf ist).",
        quelle: null },
      { term: "Unveränderlich: الآنَ، هُنَا، هُنَاكَ",
        explanation: "الآنَ (jetzt), هُنَا (hier) und هُنَاكَ (dort) sind mabnī – ihre Endung ändert sich nie. Als Zarf stehen sie an der Stelle eines mansûb-Wortes: فِي مَحَلِّ نَصْبٍ (mahallan mansûb). Sie haben kein Mudâf ilaihi.",
        quelle: null },
      { term: "Achtung: Präposition davor",
        explanation: "Steht eine Präposition direkt davor, ist das Wort kein Zarf mehr, sondern majrûr: مِنْ بَعْدِ الدَّرْسِ (nach der Stunde), مِنْ عِنْدِ الْمُدِيرِ (vom Direktor). Die Endung wird dann Kasra.",
        quelle: null },
      { term: "Mit angehängtem Pronomen",
        explanation: "Ein Zarf kann ein Possessivsuffix bekommen: عِنْدِي (bei mir), أَمَامَهُ (vor ihm), بَعْدَكَ (nach dir). Das Suffix ist dann das Mudâf ilaihi (mahallan majrûr) – ein Wort danach braucht es nicht.",
        quelle: null }
    ],
    questions: [
      { type: "tf", statement: "Nach <span class='ar'>قَبْلَ</span> und <span class='ar'>بَعْدَ</span> steht das Nomen im Genitiv (Kasra).", correct: true,
        explanation: "قَبْلَ und بَعْدَ sind immer Mudâf, das folgende Nomen ist Mudâf ilaihi (Lektion 15, Punkt 4)." },
      { type: "tf", statement: "<span class='ar'>أَمَامَ</span> steht im Nominativ (marfû').", correct: false,
        explanation: "Ein Zarf steht im Akkusativ (mansûb) – deshalb das Fatha am Ende: أَمَامَ." },
      { type: "tf", statement: "<span class='ar'>الآنَ</span> ist mabnī – seine Endung ändert sich nie.", correct: true,
        explanation: "الآنَ ist ein unveränderlicher Zarf der Zeit (mabnī, في محل نصب)." },
      { type: "mc", question: "In <span class='ar'>مِنْ بَعْدِ الدَّرْسِ</span> – was ist <span class='ar'>بَعْدِ</span>?",
        choices: ["Zarf, mansûb", "majrûr nach der Präposition مِنْ", "Mubtada", "Fi'l"],
        correct: "majrûr nach der Präposition مِنْ",
        explanation: "Steht eine Präposition davor, ist das Wort kein Zarf mehr, sondern majrûr (Kasra)." }
    ]
  },
  irab: {
    label: "I'rab & Mahall",
    derived: "irab",
    concepts: [["4", 0], ["4", 1], ["11", 0], ["11", 1], ["11", 2], ["11", 4], ["11", 5],
      { term: "Wann ist ein Wort marfû', majrûr oder mansûb?",
        explanation: "Mubtada, Khabar und Fa'il sind marfû'. Nach einer Präposition und als Mudâf ilaihi ist ein Wort majrûr. Ein Zarf (أَمَامَ، قَبْلَ …) und das Objekt sind mansûb. Ein Na't (Adjektiv) hat denselben Fall wie sein Man'ut. Ist das Wort mabnī, sagt man stattdessen mahallan marfû' / majrûr / mansûb.",
        quelle: null },
      { term: "أَيْنَ، مَتَى، هُنَا، هُنَاكَ als Khabar",
        explanation: "In أَيْنَ الْبَيْتُ؟ oder الْكِتَابُ هُنَا steht das mabnī-Wort an der Stelle eines Zarf – es ist deshalb mahallan mansûb (فِي مَحَلِّ نَصْبٍ), nicht marfû'.",
        quelle: null }
    ]
  }
};
/* Weitere Themen (hängen an GRAMMATIK_THEMEN an) */
Object.assign(GRAMMATIK_THEMEN, {
  bestimmt: {
    label: "Bestimmt & unbestimmt (ال / Tanwîn)",
    roles: ["Bestimmt", "Unbestimmt"],
    concepts: [["1", 0], ["2", 0], ["9a", 2]]
  },
  genus: {
    label: "Männlich & weiblich",
    roles: ["Mudhakkar", "Muannath"],
    derived: "genus",
    concepts: [["6", 0], ["6", 1], ["4", 2], ["9a", 1]]
  },
  numerus: {
    label: "Einzahl & Mehrzahl (gesund / gebrochen)",
    roles: ["Singular", "Gesunder Plural", "Gebrochener Plural"],
    derived: "pluralart",
    concepts: [["13", 0], ["13", 1], ["13", 2], ["13", 3], ["13", 4], ["13", 13], ["16", 4], ["17", 1], ["18", 0], ["18", 8], ["18", 6], ["18", 7]]
  },
  aql: {
    label: "Plural: vernunftbegabt oder nicht (عَاقِلٌ / غَيْرُ عَاقِلٍ)",
    derived: "aql",
    concepts: [["16", 0], ["16", 1], ["16", 2], ["16", 3], ["17", 0], ["17", 2], ["13", 5], ["13", 6]]
  },
  hinweis: {
    label: "Hinweiswörter (هَذَا، ذَلِكَ …)",
    derived: "hinweis",
    concepts: [["6", 2], ["7", 0], ["8", 0], ["13", 5], ["13", 14], ["16", 2], ["18", 1]]
  },
  suffixe: {
    label: "Pronomen & Endungen (ـكَ، ـهُ، ـنَا …)",
    derived: "luecken",
    concepts: [["10", 0], ["12", 0], ["12", 1], ["13", 6], ["13", 7], ["13", 10], ["13", 11], ["14", 0], ["14", 1], ["14", 2], ["14", 3], ["15", 0], ["15", 1], ["18", 2]]
  },
  relativ: {
    label: "Relativsatz (الَّذِي / الَّتِي)",
    roles: ["Relativpronomen", "Man'ut"],
    concepts: [["9b", 0], ["9b", 1], ["9b", 2], ["12", 5]]
  },
  sonne: {
    label: "Sonnen- & Mondbuchstaben",
    derived: "sonne",
    concepts: [["3", 0], ["3", 1], ["3", 2], ["2", 1]]
  },
  frage: {
    label: "Fragewörter (مَنْ، أَيْنَ، مَتَى …)",
    derived: "frage",
    concepts: [["1", 1], ["5", 2], ["14", 8], ["18", 4]]
  }
});
Object.assign(GRAMMATIK_THEMEN, {
  endung: {
    label: "Die richtige Endung (u / i / a)",
    derived: "endung",
    concepts: [["4", 0], ["4", 1], ["5", 1], ["5", 6], ["9a", 3], ["8", 0], ["18", 5]]
  },
  mudaffehler: {
    label: "Mudâf: Fehler berichtigen",
    derived: "mudaffehler",
    concepts: [["5", 0], ["5", 1], ["14", 7]]
  }
});
/* Große Regeln aus den Lektionen, die ein eigenes Thema bekommen */
Object.assign(GRAMMATIK_THEMEN, {
  kasus: {
    label: "Fall: Marfû' & Majrûr",
    roles: ["Marfu", "Majrur"],
    concepts: [["4", 0], ["4", 1], ["5", 1], ["5", 6], ["9a", 3], ["8", 1]]
  },
  kongruenz: {
    label: "Adjektiv: Übereinstimmung (Na't)",
    levels: [["Na't", "Man'ut"], ["Mudhakkar", "Muannath"], ["Bestimmt", "Unbestimmt"], ["Marfu", "Majrur"]],
    concepts: [["9a", 0], ["9a", 1], ["9a", 2], ["9a", 3], ["14", 7]]
  },
  besitz: {
    label: "Besitz: لِ، عِنْدَ، مَعَ",
    derived: "besitz",
    concepts: [["6", 3], ["10", 2], ["10", 3], ["10", 4], ["9b", 4], ["10", 6]]
  },
  eigennamen: {
    label: "Eigennamen & Tanwîn",
    derived: "eigennamen",
    concepts: [["4", 5], ["10", 7], ["14", 6], ["5", 4]]
  },
  dies: {
    label: "هَذَا كِتَابٌ oder هَذَا الْكِتَابُ?",
    derived: "dies",
    concepts: [["8", 0], ["1", 0], ["2", 0]]
  }
});
/* übrige Regeln der Lektionen den passenden Themen zuordnen */
[["mubtada", [["1", 3], ["13", 16], ["12", 6]]],
 ["fiil", [["4", 8], ["10", 9], ["12", 2], ["13", 8], ["13", 12], ["14", 4], ["14", 5], ["15", 2], ["15", 4], ["8", 3]]],
 ["idafa", [["5", 3], ["5", 5], ["10", 8], ["15", 3]]],
 ["jarr", [["4", 3], ["4", 6], ["11", 7], ["12", 3], ["8", 4]]],
 ["zarf", [["8", 2], ["15", 3]]],
 ["hinweis", [["1", 2], ["2", 3]]],
 ["genus", [["4", 4], ["6", 4]]],
 ["bestimmt", [["4", 5], ["2", 4]]],
 ["naat", [["9a", 4]]],
 ["irab", [["11", 3], ["11", 6]]],
 ["suffixe", [["10", 3], ["12", 6]]],
 ["frage", [["1", 3], ["9b", 4]]]
].forEach(([id, refs]) => {
  const t = GRAMMATIK_THEMEN[id];
  refs.forEach(r => { if(!t.concepts.some(c => Array.isArray(c) && c[0] === r[0] && c[1] === r[1])) t.concepts.push(r); });
});
const GRAMMATIK_THEMEN_ORDER = ["mubtada", "fiil", "idafa", "jarr", "naat", "kongruenz", "relativ", "zarf", "kasus", "endung", "irab", "mudaffehler",
  "dies", "besitz", "eigennamen", "bestimmt", "sonne", "genus", "numerus", "aql", "hinweis", "suffixe", "frage"];
