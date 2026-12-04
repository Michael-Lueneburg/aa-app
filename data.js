// AA-Reflektion – Standardinhalte.
// Diese Inhalte werden beim ersten Start in die App übernommen und lassen sich
// danach in der App unter „Mehr → Inhalte pflegen" ändern.
window.AA_DEFAULTS = {
  // „Gestern – Heute – Morgen / Nur für heute“: Kurzfassung + ausführlicher Text.
  // Eigene Übersetzung nach dem gemeinfreien englischen Original (Frank Crane, 1921).
  ninePoints: [
    [
      "Nur für heute will ich versuchen, nur diesen einen Tag zu durchleben.",
      "Ich muss nicht die Probleme meines ganzen Lebens auf einmal lösen. Zwölf Stunden lang kann ich vieles schaffen, das mich erschrecken würde, wenn ich es ein Leben lang durchhalten müsste."
    ],
    [
      "Nur für heute will ich glücklich sein.",
      "Die meisten Menschen sind so glücklich, wie sie es sich vornehmen. Glück kommt von innen. Es hängt nicht an den äußeren Umständen."
    ],
    [
      "Nur für heute will ich mich nach den Tatsachen richten.",
      "Ich passe mich dem an, was ist, statt alles meinen Wünschen anpassen zu wollen. Meine Familie, meine Arbeit und meine Umstände nehme ich, wie sie kommen, und richte mich danach."
    ],
    [
      "Nur für heute will ich versuchen, meinen Geist zu stärken.",
      "Ich lerne etwas Nützliches. Ich lese etwas, das Anstrengung, Nachdenken und Konzentration verlangt. Heute lasse ich meinen Geist nicht faulenzen."
    ],
    [
      "Nur für heute will ich meine Seele auf drei Arten trainieren.",
      "Erstens tue ich jemandem etwas Gutes, ohne dass es jemand erfährt. Zweitens tue ich mindestens zwei Dinge, die ich nicht tun möchte, einfach zur Übung. Drittens lasse ich niemanden merken, wenn ich gekränkt bin. Die Kränkung darf da sein, aber heute zeige ich sie nicht."
    ],
    [
      "Nur für heute will ich angenehm wirken.",
      "Ich sehe so gut aus, wie ich kann, kleide mich passend, spreche leise und bin höflich. Ich kritisiere nicht, bemängle nichts und versuche niemanden zu ändern oder zu verbessern außer mich selbst."
    ],
    [
      "Nur für heute soll mein Programm stehen – nicht zwingend strikt eingehalten, aber klar.",
      "Vielleicht halte ich mich nicht genau daran, aber ich habe einen Plan für den Tag. So bewahre ich mich vor zwei Plagen: Hast und Unentschlossenheit."
    ],
    [
      "Nur für heute will ich meine ruhige halbe Stunde haben.",
      "Eine halbe Stunde nur für mich, in der ich zur Ruhe komme. Irgendwann in dieser Zeit versuche ich, mein Leben in einem größeren Zusammenhang zu sehen."
    ],
    [
      "Nur für heute will ich nicht ängstlich sein.",
      "Ich habe keine Angst davor, glücklich zu sein, das Schöne zu genießen, zu lieben und geliebt zu werden. Ich vertraue darauf: Was ich der Welt gebe, gibt sie mir zurück."
    ]
  ],
  selfcareChips: ["frische Luft", "Meeting", "ruhig essen", "Sponsor anrufen", "Schritte lesen", "Meditation 10min"],
  feelings: ["Angst", "Wut", "Schuld", "Scham", "Ohnmacht", "Neid", "Traurigkeit", "Frustration"],
  // Charakterfehler mit Gegenteil (für den 10. Schritt und das 7.-Schritt-Gebet)
  defects: [
    ["Kontrollbedürfnis/Misstrauen", "Vertrauen, Loslassen"],
    ["Perfektionismus", "„Gut genug“ annehmen, Gelassenheit"],
    ["Untätigkeit/Selbstmitleid", "Tatkraft, Dankbarkeit"],
    ["Selbstbezogene Angst", "Vertrauen in meine Höhere Macht"],
    ["Groll/Ressentiment", "Vergebung, Verständnis"],
    ["Eifersucht/Neid", "Großzügigkeit, Mitfreude"],
    ["Impulsiver Zorn", "Geduld, Besonnenheit"],
    ["Hochmut/Stolz", "Demut"],
    ["Selbstgerechte Empörung", "Toleranz, Nachsicht"],
    ["Überempfindlichkeit", "Innere Stabilität"],
    ["Verleugnung", "Der Wahrheit ins Auge sehen"],
    ["Unehrlichkeit/Selbsttäuschung", "Ehrlichkeit"],
    ["Scham/Schuld", "Selbstannahme"],
    ["Ungeduld", "Geduld"],
    ["Vergleichen", "Mich selbst wertschätzen"],
    ["Katastrophisieren", "Die Lage nüchtern sehen"],
    ["Zukunftsangst/Grübeln", "Im Heute bleiben"],
    ["Co-Abhängigkeit/Retten-Wollen", "Gesunde Grenzen"],
    ["Lästern/Tratschen", "Wohlwollende Worte"],
    ["Rechthaberei", "Offenheit, zuhören können"],
    ["Anspruchsdenken", "Dankbarkeit für das, was ist"],
    ["Selbstsucht/Egoismus", "Rücksicht, Dienen"],
    ["Gier/Maßlosigkeit", "Maß halten"],
    ["Aufschieben/Bequemlichkeit", "Das Nächstliegende tun"],
    ["Unzuverlässigkeit", "Verlässlichkeit"],
    ["Rückzug/Isolation", "Kontakt suchen"],
    ["Gefallsucht/Anerkennung suchen", "Mir selbst treu sein"],
    ["Schuld bei anderen suchen", "Verantwortung übernehmen"],
    ["Einmischen/Übergriffig helfen", "Andere ihren Weg gehen lassen"],
    ["Hoffnungslosigkeit", "Zuversicht"],
    ["Angeben/Selbstdarstellung", "Echtheit"]
  ],
  // „Das beeinflusst bei mir …“ (vgl. 4. Schritt)
  affects: ["Stolz (wie andere mich sehen)", "Selbstwertgefühl (wie ich mich sehe)", "Finanzen/Besitz", "Persönliche Beziehungen",
    "Ziele/Pläne/Hoffnungen", "Emotionale Sicherheit", "Sexualität/Intimität"],
  // 11. Schritt – eigene Formulierungen nach dem Aufbau im Blauen Buch (Morgen, tagsüber, Abend)
  s11Morning: [
    "Den kommenden Tag in Ruhe durchdenken",
    "Darum bitten, dass mein Denken gelenkt wird – frei von Selbstmitleid, Unehrlichkeit und Eigennutz",
    "Wo ich unentschlossen bin: um eine Eingebung bitten – und es dann gelassen angehen",
    "Darum bitten, im Lauf des Tages den nächsten richtigen Schritt gezeigt zu bekommen",
    "Um das bitten, was ich brauche, um mit dem Heute gut umzugehen",
    "Nicht nur für mich bitten – frei werden vom Eigenwillen",
    "Mir vornehmen, tagsüber innezuhalten, wenn ich unruhig oder unsicher werde"
  ],
  // Rückschau am Abend (11. Schritt) – Antippen = ja, dann Textfeld
  s11Evening: [
    "War ich nachtragend oder verärgert?",
    "War ich selbstsüchtig?",
    "War ich unehrlich?",
    "War ich ängstlich?",
    "Schulde ich jemandem eine Entschuldigung?",
    "Habe ich etwas für mich behalten, das ich sofort mit einem anderen Menschen hätte besprechen sollen?",
    "Was hätte ich besser machen können?"
  ],
  program: ["Basics", "Dienste", "Meetings", "Programmarbeit", "Arbeitsmeeting", "Sponsees", "Dankbarkeitsliste", "Sprechermeeting"],
  affirmations: {
    "Nüchternheit & zweites Leben": [
      "Mein neues Leben hat mit meinem ersten trockenen Tag begonnen. Nicht mit einem runden Geburtstag, nicht mit einem Menschen.",
      "Meine Nüchternheit und meine Meetings stehen an erster Stelle.",
      "Ich tausche meine Nüchternheit nicht gegen die Zustimmung eines anderen Menschen.",
      "Alles, was ich über AA stelle, werde ich verlieren.",
      "Ich lebe zum zweiten Mal und darf es anders machen.",
      "Ich trage nicht die Krankheit, ich trage die Genesung.",
      "Früher habe ich viel versteckt. Heute verstecke ich nichts mehr, und das hält mich nüchtern.",
      "Wer so viele Tage hintereinander nüchtern lebt, spielt nichts vor.",
      "Wenn ich verliebt bin, braucht mein Programm erst recht seinen festen Platz.",
      "An schweren Tagen reicht ein Satz: Trocken. Ich habe den Tag überlebt.",
      "Die Wunde wiederholt sich. Meine Antwort darauf wird eine andere, manchmal erst im letzten Moment, aber sie kommt."
    ],
    "Selbstwert & Echtsein": [
      "Ich bin genug, genauso wie ich bin.",
      "Meine Gefühle sind wertvolle Wegweiser – ich darf sie fühlen.",
      "Ich darf ich selbst sein, ohne mich zu erklären.",
      "Ich höre auf meine innere Stimme und vertraue ihr.",
      "Es ist in Ordnung, nicht perfekt zu sein.",
      "Ich erlaube mir, echt zu sein, auch wenn es Mut kostet.",
      "Ich bin ein einzigartiger Mensch mit wertvollen Gaben.",
      "Ich akzeptiere meine Schwächen und feiere meine Stärken.",
      "Ich kann abgelehnt werden. Mein Wert nicht.",
      "Mein Wert hängt nicht am Urteil eines anderen Menschen.",
      "Ich bin der Mensch, auf den ich gewartet habe.",
      "Nicht Gott, nicht Wurm: Ich lebe in meiner richtigen Größe.",
      "Ich bin schon in Ordnung, mit meinen Narben.",
      "Ich muss niemandem gefallen.",
      "Ich muss nichts vorspielen. Ich darf echt sein, auch wenn sich der Schauspieler meldet.",
      "Was nicht gesagt wird, muss ich nicht mit Minderwert füllen.",
      "Wie schnell ein anderer loslässt, ist kein Maß für meinen Wert.",
      "Melancholie und Kindlichkeit sind kein Widerspruch. Das ist ein ganzer Mensch.",
      "Meine Tiefe ist ein Geschenk, und ich darf sie dosieren."
    ],
    "Selbstfürsorge & Gelassenheit": [
      "Ich darf langsam sein und trotzdem Großes bewegen.",
      "Meine Gesundheit steht an erster Stelle – ich sorge liebevoll für mich.",
      "Ich schenke mir Zeit, um aufzutanken.",
      "Ich achte auf die Signale meines Körpers und handle entsprechend.",
      "Gelassenheit ist eine Stärke, die ich jeden Tag kultiviere.",
      "Ich nehme nur das auf, was mir guttut.",
      "Ich erlaube mir, Nein zu sagen, wenn es nötig ist.",
      "Pausen sind produktiv – ich genieße sie bewusst.",
      "Ich übernehme Verantwortung für den kleinen Jungen in mir.",
      "Meine Eltern konnten nicht anders. Ich kann.",
      "Ich rede mit mir wie mit einem guten Freund.",
      "Ich muss es mir nicht allein geben. Trost wächst in Beziehung.",
      "Ruhe ist keine Leistung. Ich darf sie mir erlauben.",
      "Gott reinlassen heißt, die Antwort heute nicht haben zu müssen.",
      "Ich darf langsamer werden, bis meine Seele nachkommt.",
      "Meine Liste für Selbstfürsorge ist eine Speisekarte, kein Pflichtenheft.",
      "Ich darf kleinere Brötchen backen, im Urlaub und am Morgen.",
      "Ich ernähre mich aus Selbstliebe, nicht aus Strafe."
    ],
    "Gefühle halten": [
      "Ich bin nicht mein Gefühl.",
      "Ein Gefühl ist kein Auftrag.",
      "Mein Zustand ist kein Messinstrument. Er wandert.",
      "Wenn es dringend wird, spricht die Wunde. Das Bedürfnis ist ruhig und kann warten.",
      "Ich spreche ein Gefühl aus, damit es gesehen wird und gehen darf.",
      "Widersprüchliche Gefühle dürfen nebeneinander bestehen.",
      "Tränen sind Trauer, kein Rückfall.",
      "Manchmal gibt es nichts zu reparieren, nur etwas zu betrauern.",
      "Ich lerne, neben dem Loch zu sitzen, statt es zu stopfen.",
      "Nach dem Guten kommt manchmal der Angriff. Das ist mein Alarmsystem, kein Urteil über mich.",
      "Ich kreise gerade, und das ist in Ordnung.",
      "Es ist alles gut. Und wenn nicht, ist es auch okay."
    ],
    "Nähe & Grenzen": [
      "Mein Bedürfnis nach Nähe ist groß. Ich weiß, woher es kommt, und das ist in Ordnung.",
      "Mein Nähewunsch ist nicht krank. Ich spreche ihn aus, statt ihn zu erzwingen.",
      "Ich frage, statt zu messen.",
      "Ich sage die Angst, nicht die Prophezeiung.",
      "Stille ist keine Antwort. Ich deute sie nicht, ich frage nach.",
      "Eine Grenze ist keine Ablehnung.",
      "Ich darf lernen, dass jemand bleibt, wenn ich Nein sage.",
      "Die Enttäuschung eines anderen Menschen ist kein Auftrag, meine Bedürfnisse aufzugeben.",
      "Klare Worte tun kurz weh. Schweigen tut lange weh.",
      "Weder weglaufen noch hinlaufen: Ich bleibe bei mir, auch neben einem anderen Menschen.",
      "Halten, nicht retten.",
      "Ich gebe nur, was ich freiwillig gebe, und sage Nein, bevor der Groll kommt."
    ],
    "Beziehungen & Verbundenheit": [
      "Ich kommuniziere klar und liebevoll.",
      "Ich bin für andere da, ohne mich selbst zu verlieren.",
      "Ich ziehe Menschen in mein Leben, die mich unterstützen.",
      "Ich lasse los, was mir nicht mehr guttut.",
      "Meine Beziehungen nähren mich und geben mir Energie.",
      "Ich nehme die Liebe an, die mir gegeben wird.",
      "Ich gebe, ohne mich dabei zu erschöpfen.",
      "Ich erlaube mir, Grenzen zu setzen und zu schützen.",
      "Wenn es dringend wird, rufe ich ein Du an.",
      "Ich habe Menschen, die mich tragen. Das steht schwarz auf weiß in meinen Listen.",
      "Ich umgebe mich mit Menschen, denen ich nichts vorspielen muss.",
      "Ich lebe Nähe im Alltag: Menschen, die ich mal eben sehe.",
      "Gemeinsam erleben statt besprechen.",
      "Ich zeige mich im Tun.",
      "Das Gegenüber bestimmt die Tiefe.",
      "Was ich im anderen sehe, schaue ich zuerst bei mir an.",
      "Wir sind alle irgendwie krank. Ich darf milde sein, mit anderen und mit mir.",
      "Nüchtern ziehe ich Menschen an, vor denen ich früher Angst hatte.",
      "Ich darf Menschen begegnen, sie mögen und wieder auseinandergehen, ohne Schuld, ohne Drama, ohne Absturz."
    ],
    "Wählen & Entscheiden": [
      "Ich nehme nicht mehr, was sich anbietet. Ich wähle.",
      "Wählen heißt auch, etwas Gutes abzulehnen, das nicht das Richtige ist.",
      "Ich habe die Wahl.",
      "Ich frage nicht nur, ob der andere mich will. Ich frage: Passt das für mich?",
      "Aufregung ist nicht dasselbe wie Passung.",
      "Eine Entscheidung muss sich nicht gut anfühlen, um richtig zu sein.",
      "Ich darf eine Entscheidung reifen lassen.",
      "Ich entscheide nicht nachts und nicht müde.",
      "Nicht „keine Zeit“: Ich habe entschieden.",
      "Das ist kein Egoismus, das ist Selbstkenntnis.",
      "Große Entscheidungen bespreche ich mit meinem Sponsor."
    ],
    "Mut & Stärke": [
      "Ich habe die Kraft, auch schwierige Situationen zu meistern.",
      "Ich wachse mit jeder Herausforderung, die mir begegnet.",
      "Ich handle aus meiner inneren Stärke und Klarheit.",
      "Ich darf Fehler machen und daraus lernen.",
      "Ich bin ein kraftvoller Mensch, der seinen eigenen Weg geht.",
      "Ich lasse mich von Angst nicht bremsen, sondern leiten.",
      "Mein Mut führt mich zu neuen Möglichkeiten.",
      "Ich vertraue auf meine Fähigkeit, Lösungen zu finden.",
      "Mein Mut ist nicht weg. Er wohnt in Verbindung.",
      "Verstehen macht nicht frei. Ich tue das Ehrliche und gebe das Ergebnis ab.",
      "Ich habe kein Erkenntnisproblem. Ich übe, Tag für Tag.",
      "Ich übe, das Gute zu halten.",
      "Das Leben fragt mich, und ich antworte mit dem nächsten Schritt.",
      "Probleme werden mehr und mehr zu Herausforderungen.",
      "Fortschritt, nicht Vollkommenheit.",
      "Ich sehe die Wiederholung kommen und tue es anders.",
      "Das Gefühl muss nicht weggehen, damit ich handeln kann.",
      "Wenn ich vom Guten ausgehe, kann ich enttäuscht werden. Aber ich handle nicht aus Angst.",
      "Ich komme aus der Anpassung in die Neugier.",
      "Ich muss nicht losfahren. Ich kann durchgehen."
    ],
    "Achtsamkeit & Ankerpunkt": [
      "Ich bin im Hier und Jetzt, genau wo ich sein soll.",
      "Ich konzentriere mich auf das, was mir wichtig ist.",
      "Ich achte darauf, wo ich meine Energie investiere.",
      "Ich lasse los, was außerhalb meiner Kontrolle liegt.",
      "Jeder Atemzug bringt mich zurück in meine Mitte.",
      "Ich wähle meine Gedanken bewusst und liebevoll.",
      "Ich sehe das Gute in mir und in anderen.",
      "Mein Fokus liegt auf dem, was wirklich zählt.",
      "Füße, Atem: Was will das Leben gerade von mir? Das reicht.",
      "Das Hier und Jetzt kommt nicht durch den Kopf, sondern durch den Körper.",
      "Probleme wohnen in der Zeit. Der Moment ist fast immer erträglich.",
      "Mein Anker ist das Leben, und zu ihm darf ich Du sagen.",
      "Ich bin da. Du bist da.",
      "Heimat ist kein Ort, sondern ein Zustand, den ich immer wieder betreten kann.",
      "Den inneren Ort muss ich nicht bauen. Mein Körper kennt ihn schon.",
      "Mein Ort der Fülle wohnt in mir.",
      "Ich sehe dich, Scanner. Danke, dass du aufpasst. Gerade gibt es nichts zu tun.",
      "Ich kann ein Ohr zuhalten und meinen eigenen Ton halten."
    ],
    "Dankbarkeit & Lebensfreude": [
      "Ich entdecke jeden Tag neue Gründe, dankbar zu sein.",
      "Das Leben schenkt mir immer wieder neue Möglichkeiten.",
      "Ich lasse mich von Freude und Leichtigkeit führen.",
      "Ich sehe die Schönheit in kleinen Momenten.",
      "Jeder Tag birgt eine Chance für Wunder.",
      "Ich bin dankbar für all das Gute, das in meinem Leben ist.",
      "Ich feiere die kleinen Erfolge und Fortschritte.",
      "Das Leben darf leicht sein – ich lasse es zu.",
      "Ich spüre Schmerz und eine Lebensfreude, die ich vorher nicht hatte.",
      "Die Gänsehaut kann ich mir selbst spielen.",
      "Ich darf etwas genießen, ohne es zu verstehen.",
      "Ich tanze für die Musik, mit geschlossenen Augen und ohne Radar.",
      "Ich lebe ein Leben in Fülle, nicht damit jemand kommt, sondern weil es mir guttut.",
      "Wenn ich mich bewusst dafür entscheide, dass es mir gut geht, dann geht es mir gut.",
      "Das Gute in meinem Alltag finde ich oft, ohne zu suchen.",
      "Früher war nach dem Feiern der Kopf kaputt. Heute sind es die Beine.",
      "Schön, dass es mich gibt.",
      "Ich bin ein Wunder."
    ]
  },
  quotes: {
    "Alkohol & Kapitulation": [
      "Mangel an Kraft – das war unser Dilemma.",
      "Geist statt Weingeist!",
      "Kapieren oder krepieren!",
      "Wir können uns durch Denken nicht vom Alkoholismus befreien!",
      "Alkohol war nicht mein Problem. Alkohol war meine Lösung. Mein eigentliches Problem war ein spirituelles – und an die Stelle des Alkohols muss etwas anderes treten: Gott.",
      "Das Ende unserer Hoffnung, es mit dem Alkohol doch noch zu schaffen, war das Ende unserer Verzweiflung.",
      "Das Wunder der Verzweiflung in AA.",
      "Alkoholismus ist: Lieber eine schmerzliche Gewohnheit annehmen als eine ungewisse Veränderung.",
      "Beim Alkohol geht der Fahrstuhl immer nur nach unten.",
      "Lass das erste Glas stehen, und du kommst an dir selbst nicht vorbei.",
      "Lass das erste Glas stehen, und du brauchst dich für das letzte nicht zu schämen."
    ],
    "Nüchternheit & Programm": [
      "Nur für heute!",
      "AA lebt vom Mitmachen und nicht vom Mitdenken.",
      "Nur für heute – ein Leben lang.",
      "Gib nicht auf, bevor die Wunder passieren!",
      "Das Programm ist nicht für die Menschen, die es brauchen, sondern für die Menschen, die es tun.",
      "Gott sprach: Hier hast du ein trockenes Leben. Mach was draus.",
      "Nicht jeder Tag kann besser sein als gestern."
    ],
    "Spiritualität & Gottvertrauen": [
      "Higher Power ist schlauer!",
      "Gott gibt mir nicht, was ich will. Gott gibt mir, was ich brauche.",
      "Gott wohnt in der Pause.",
      "Das Göttliche ist uns vom Wesen her das Allernächste, vom Sein her das Allerfernste.",
      "Universelle Schöpferkraft als Höhere Macht!",
      "Erkennt man das Ewige, so wird man duldsam und gelassen.",
      "Ich habe an meine Höhere Macht geglaubt, aber ihr nicht geglaubt.",
      "Was die Seele empfangen hat, lässt sie nicht mehr los.",
      "Glaubet, dass ich bin, und ihr werdet sein.",
      "Ich danke dir, dass du mich nicht verlässt, selbst wenn ich mich aufgebe.",
      "Spirituelles Erwachen ist das Aufwachen aus dem Traum des Denkens.",
      "Um ein spirituelles Leben führen zu können, müssen wir den Mut aufbringen, die Wüste der Einsamkeit zu betreten und sie durch stetes Bemühen in einen üppigen Garten des Alleinseins zu verwandeln.",
      "Das Zeitalter der Wunder liegt vor uns!"
    ],
    "Angst, Mut & Vertrauen": [
      "Entweder bin ich in der Angst oder im Vertrauen.",
      "Mut ist Angst, die gebetet hat.",
      "Handle und die Gefühle werden folgen!",
      "Ich bin nicht das, was Angst hat. Ich bin das, was die Angst spürt. Ich bin bereit zu sein.",
      "Mut ist aus meiner Angst gemacht.",
      "Angst vor Einsamkeit macht einsam.",
      "Perfektionismus ist nur Angst in einem teuren Anzug.",
      "Angst ist Vorfreude ohne Atmen. Atmen ist Leben ist Gott. Also: Atmen, bitte.",
      "Ich kann, was ich muss, weil ich will.",
      "Selbstvertrauen ist Gottvertrauen.",
      "Egoistische Furcht: Die Angst, etwas zu verlieren, was ich habe, oder etwas nicht zu bekommen, was ich nicht habe."
    ],
    "Gefühle": [
      "Wenn es hysterisch ist, ist es historisch.",
      "Name it to tame it.",
      "Story follows state.",
      "Unzufriedenheit ist keine Handlungsaufforderung. Sie ist nur ein Gefühl. Gefühle töten nicht. Handlungen schon.",
      "Süchtig nach miesen Gefühlen.",
      "Ist Normalität langweilig?",
      "Nichts ist schwerer zu ertragen als eine Reihe von guten Tagen.",
      "Süchtiges Verhalten: Um die Ecken und Kanten des Leidens stumpf zu machen."
    ],
    "Ego & Demut": [
      "Wenn du deinen Arsch retten willst, musst du dein Gesicht verlieren.",
      "Nimm dich selbst nicht so wichtig, aber nimm dich ernst!",
      "Über Gott gibt es zwei Dinge zu wissen: Es gibt ihn, und du bist es nicht.",
      "Wenn ich mich am schlausten fühle, bin ich am meisten weg von Gott.",
      "Wenn ich mich mit meinem Ego über AA stelle, dann verliere ich auch mich!",
      "Als ich zu AA kam, hatte ich keine Charakterfehler. Ich hatte keinen Charakter.",
      "Will ich recht haben oder will ich frei sein?",
      "Everybody's Darling ist Everybody's Depp!",
      "Warum will ich allen gefallen, wenn ich mich selbst nicht leiden kann?",
      "You spot it, you got it.",
      "Demut ist die radikale Anerkennung der Wirklichkeit."
    ],
    "Ehrlichkeit & Scham": [
      "Ehrlichkeit ist die Verbindung zur Wirklichkeit.",
      "Wir sind nur so krank wie unsere Geheimnisse.",
      "Ehrlich sein – nur für heute.",
      "Ich kann schneller lügen als denken.",
      "5. Schritt: Es geht darum, das zu teilen, was man nicht teilen will.",
      "Gott weiß es, du weißt es – wer muss es noch wissen?",
      "Wer sich noch schämt, kann nicht gesund werden."
    ],
    "Handeln statt Denken": [
      "Tu was, dann tut sich was!",
      "Das Wichtigste zuerst!",
      "Keep it simple!",
      "Es braucht neue Referenzerlebnisse.",
      "Durch anderes Handeln kommen wir zu anderem Fühlen.",
      "Wir können uns in anderes Denken reinhandeln!",
      "Wir können uns in das richtige Denken hineinleben, aber wir können uns nicht in das richtige Leben hineindenken.",
      "Ich kann mich nicht gesund denken!",
      "Alkoholiker können besser denken als machen.",
      "Das Heute begründen und nicht mich immer ergründen.",
      "Machen ist wie wollen – nur krasser.",
      "Sei du selbst die Veränderung, die du dir für die Welt wünschst.",
      "Je aktiver man im Programm ist, desto geringer die Gefahr, in den Kopf einzusteigen.",
      "Der gefährlichste Ort ist in meinem Kopf.",
      "Geh da nicht rein, sonst bist du drin. (ins Drama – auch in das der anderen)",
      "Gedanken limitieren einen."
    ],
    "Loslassen & Erwartungen": [
      "Ziele aufgeben ist der Schlüssel. Loslassen.",
      "Lassen ist das neue Tun.",
      "Loslassen – dem anderen sein Los lassen.",
      "Not my business anymore.",
      "Erwartungen sind Pläne zur vorsätzlichen Katastrophe.",
      "Um das Problem zu lösen, muss ich mich vom Problem lösen.",
      "Glück ist das Ende aller Widerstände.",
      "Das wahre Glück liegt nicht in der Abwesenheit von Leid, sondern in der Abwesenheit des Widerstands gegen das Leid.",
      "Das Beste ist oft der Feind des Guten.",
      "Die Katastrophe entsteht nicht durch Wünsche. Sie entsteht, wenn der Wunsch zur Bedingung dafür wird, dass es mir gut geht.",
      "Ja, ich kreise gerade um mich selbst. Na und? Wenn ich aufhöre, das „Mimimi“ weghaben zu wollen, verliert es seine Schwere."
    ],
    "Leiden & Transformation": [
      "Heilung erfolgt von innen nach außen.",
      "Ändere das Innere, und das Äußere wird sich verändern. (Osho)",
      "Die Tür zu mir geht nach innen auf.",
      "Das Leiden ist so lange nötig, bis ich merke und begreife, dass es unnötig ist.",
      "AA ist die Alchemie, die aus dem Blei des Leidens das Gold der Erkenntnis zu gewinnen möglich macht.",
      "Der Weg in die Hölle fühlte sich an wie der Weg in den Himmel. Der Weg in den Himmel fühlt sich an wie der Weg in die Hölle.",
      "Wir brauchen die Tür der Vergangenheit nicht zuzuschlagen. Alles, was uns widerfahren ist, ist der Dünger für unser heutiges Glück.",
      "Opfer genesen nicht.",
      "Wenn ich mich in die warme Scheiße setze, ist das zwar warm, aber es ist immer noch Scheiße.",
      "Weg von dem, der leidet, kämpft, festhält – hin zu dem, der erkennt, fühlt, loslässt, ist."
    ],
    "Beziehungen & Gemeinschaft": [
      "Liebe fängt immer bei mir selbst an.",
      "Keine Genesung ohne Vergebung.",
      "Weg von mir, hin zu anderen.",
      "Kümmere dich um Gottes Kinder, und dann kümmert sich Gott um dich.",
      "Lieben ist ein Verb.",
      "Liebe dich am meisten, wenn du es am wenigsten verdient hast – denn dann benötigst du es am dringendsten.",
      "In Beziehungen: Den anderen zur Flasche machen.",
      "Beziehung als persönlicher Absturzbeschleuniger.",
      "Broken Record: Du hast bestimmt recht, ich habe dich lieb. Und ich bin froh, dass du meine … bist."
    ],
    "Erkenntnis & Weisheit": [
      "Du siehst die Welt nicht, wie sie ist. Du siehst die Welt wie du bist.",
      "Es gibt kein richtiges Leben im falschen.",
      "Der Mensch leidet nicht an den Dingen, sondern an seiner Meinung über die Dinge. (Epiktet)",
      "Wer lacht, wo andere klagen, ist der weise Narr.",
      "Mensch sein heißt, in Gedanken verloren sein.",
      "Wenn es schnell gehen soll, musst du langsam machen.",
      "Da, wo mein Körper ist, ist mein Leben!"
    ],
    "Persönliche Wegmarken": [
      "Ich hatte Angst vor dem nüchternen Leben, weil ich es nicht kannte.",
      "Ich habe mich aussuchen lassen.",
      "Ich war es mir nicht wert, eine gesunde Beziehung zu führen.",
      "Auf die Frage, wie es mir geht: Es könnte mir nicht besser gehen."
    ]
  }
};

// Kontakt zum Entwickler (wird unter „Mehr → Über die App" angezeigt)
window.AA_CONTACT = {
  name: "Michael aus Lüneburg",
  phone: "+491724174636",       // für Anruf, SMS, WhatsApp
  phoneDisplay: "0172 4174636",
  whatsappText: "Hallo Michael, ich nutze AA-Reflektion und "
};
