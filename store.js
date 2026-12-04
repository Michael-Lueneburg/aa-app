// AA-Reflektion – Datenmodell, Speicher, Backup, V1-Import, Auswertungen.
// Keine Oberfläche in dieser Datei.
(function () {
  "use strict";
  const SCHEMA = 2;
  const LS_KEY = "aa_reflex_v2";
  const DB_NAME = "aa-reflex";
  const DB_STORE = "kv";

  // ---------- Hilfen ----------
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // Datums-Strings "YYYY-MM-DD" (lokale Kalendertage). Rechnen über UTC,
  // damit Sommer-/Winterzeit keine 23-/25-Stunden-Tage erzeugt.
  const D = {
    fromDate(d) {
      const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
      return `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    },
    toUTC(s) { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); },
    add(s, n) {
      const t = new Date(D.toUTC(s) + n * 86400000);
      return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
    },
    diff(a, b) { return Math.round((D.toUTC(b) - D.toUTC(a)) / 86400000); }, // b - a in Tagen
    valid(s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s); },
    // „Logischer" Tag: vor dem Tageswechsel (z. B. 4 Uhr) zählt noch der Vortag.
    logicalToday(dayStartHour, now = new Date()) {
      const shifted = new Date(now.getTime() - (dayStartHour || 0) * 3600000);
      return D.fromDate(shifted);
    },
    weekday(s) { return ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date(D.toUTC(s)).getUTCDay()]; },
    pretty(s) { const [y, m, d] = s.split("-"); return `${D.weekday(s)}, ${d}.${m}.${y}`; },
    short(s) { const [, m, d] = s.split("-"); return `${d}.${m}.`; }
  };

  // ---------- Inhalte ----------
  function contentFromDefaults(src) {
    const simple = (arr) => arr.map((text) => ({ id: uid(), text }));
    const grouped = (obj) => {
      const out = [];
      for (const [cat, items] of Object.entries(obj)) for (const text of items) out.push({ id: uid(), cat, text, fav: false });
      return out;
    };
    return {
      // Neun Punkte: [Kurzfassung, ausführlicher Text] (ab 2.8) oder nur Text
      ninePoints: src.ninePoints.map((x) => Array.isArray(x) ? { id: uid(), text: x[0], detail: x[1] || "" } : { id: uid(), text: x, detail: "" }),
      selfcareChips: simple(src.selfcareChips),
      feelings: simple(src.feelings),
      defects: src.defects.map(([text, opposite]) => ({ id: uid(), text, opposite })),
      affects: simple(src.affects),
      s11Morning: simple(src.s11Morning),
      s11Evening: simple(src.s11Evening),
      program: simple(src.program),
      prayers: [], // { id, title, text, fav, source }
      affirmations: grouped(src.affirmations),
      quotes: grouped(src.quotes)
    };
  }
  const LISTS = {
    ninePoints: { title: "Gestern – Heute – Morgen / Nur für heute", grouped: false, detail: true },
    selfcareChips: { title: "Selbstfürsorge – Schnellauswahl", grouped: false },
    affirmations: { title: "Kraftsätze", grouped: true },
    quotes: { title: "Sprüche", grouped: true },
    affects: { title: "10. Schritt – Das beeinflusst bei mir", grouped: false },
    feelings: { title: "10. Schritt – Gefühle", grouped: false },
    defects: { title: "10. Schritt – Charakterfehler & Gegenteil", grouped: false, pairs: true },
    program: { title: "Programm-Check", grouped: false },
    s11Morning: { title: "11. Schritt – Morgens", grouped: false },
    s11Evening: { title: "11. Schritt – Rückschau-Fragen (Abend)", grouped: false }
  };

  // ---------- Zustand ----------
  function initState() {
    return {
      schema: SCHEMA,
      createdAt: new Date().toISOString(),
      savedAt: null,
      settings: { name: "", soberDate: null, dayStartHour: 4, backupReminderDays: 7, theme: "dark", prayerFont: 19, readerNight: false, readerZoom: 1,
        share: {}, // Abschnitt-Schlüssel -> false = beim Teilen weglassen
        contacts: { sponsor: null, others: [] } },
      content: contentFromDefaults(window.AA_DEFAULTS),
      quoteQueue: [],
      quoteOfDay: null, // { date, id }
      days: {},
      library: [], // { id, title, name, size, pages, addedAt, lastPage } – PDF-Dateien liegen separat in IndexedDB
      meta: { lastBackupAt: null, v1ImportedAt: null, contentRev: 4 }
    };
  }

  function newDay() {
    return {
      morning: { thankful: [""], selfcare: [""], selfcareChips: [], focus: [], focusNote: "", affirmation: null, quote: null, done: false, doneAt: null,
        s11: { done: [], unsure: "", prayed: false } },
      evening: { goodForSomeone: "", goodForMe: "", goodForMeDone: [], wholeMe: "", selfWord: "", learned: "", threeGood: ["", "", ""], programDone: [], programOther: [""], step10: null, specialThanks: "", s10: null, done: false, doneAt: null,
        s11: { yes: [], notes: {}, qtext: {}, correct: "", prayed: false } },
      inventories: [], // Schnell-Inventuren (10. Schritt tagsüber), gleicher Aufbau wie s10 plus id/time/done
      updatedAt: null
    };
  }
  function newStep10() {
    return { who: "", what: "", affects: [], feelings: [], feelingsOther: "", defects: [], defectsOther: "", assetsOther: "", learn: "", hinder: "",
      prayed: false, help: "",
      talked: null, talkedWho: "", talkedWhy: "", amend: null, amendWhat: "", amendDone: false,
      newcomerCalled: null, newcomerName: "" };
  }

  // ---------- Einmalige Ergänzung der Inhalte für 2.8 ----------
  // Standardtexte bis 2.7: Was davon fehlt, hat jemand bewusst gelöscht – das bleibt gelöscht.
  const REV3 = {"ninePoints": ["Nur für heute will ich versuchen, nur diesen einen Tag zu durchleben.", "Nur für heute will ich glücklich sein.", "Nur für heute will ich mich nach den Tatsachen richten.", "Nur für heute will ich versuchen, meinen Geist zu stärken.", "Nur für heute will ich meine Seele trainieren (3 Arten...).", "Nur für heute will ich angenehm wirken.", "Nur für heute soll mein Programm stehen – nicht zwingend strikt eingehalten, aber klar.", "Nur für heute will ich meine ruhige halbe Stunde haben.", "Nur für heute will ich nicht ängstlich sein."], "quotes": ["Entweder bin ich in der Angst oder im Vertrauen.", "Mut ist Angst, die gebetet hat.", "Handle und die Gefühle werden folgen!", "Ich bin nicht das, was Angst hat. Ich bin das, was fühlt und trotzdem geht.", "Wenn du deinen Arsch retten willst, musst du dein Gesicht verlieren.", "Ehrlichkeit ist die Verbindung zur Wirklichkeit.", "Wir sind nur so krank wie unsere Geheimnisse.", "Higher Power ist schlauer!", "Gott gibt mir nicht, was ich will. Gott gibt mir, was ich brauche.", "Gott wohnt in der Pause.", "Tu was, dann tut sich was!", "Das Wichtigste zuerst!", "Keep it simple!", "Nur für heute!", "AA lebt vom Mitmachen und nicht vom Mitdenken.", "Mangel an Kraft – das war unser Dilemma.", "Liebe fängt immer bei mir selbst an.", "Keine Genesung ohne Vergebung.", "Heilung erfolgt von innen nach außen.", "Ziele aufgeben ist der Schlüssel. Loslassen.", "Du siehst die Welt nicht, wie sie ist. Du siehst die Welt wie du bist.", "Wenn es hysterisch ist, ist es historisch.", "Ich hatte Angst vor dem nüchternen Leben, weil ich es nicht kannte.", "Ich habe mich aussuchen lassen."], "affirmations": ["Ich darf langsam sein und trotzdem Großes bewegen.", "Meine Gesundheit steht an erster Stelle – ich sorge liebevoll für mich.", "Ich schenke mir Zeit, um aufzutanken.", "Ich achte auf die Signale meines Körpers und handle entsprechend.", "Gelassenheit ist eine Stärke, die ich jeden Tag kultiviere.", "Ich nehme nur das auf, was mir guttut.", "Ich erlaube mir, Nein zu sagen, wenn es nötig ist.", "Pausen sind produktiv – ich genieße sie bewusst.", "Ich bin genug, genauso wie ich bin.", "Meine Gefühle sind wertvolle Wegweiser – ich darf sie fühlen.", "Ich darf ich selbst sein, ohne mich zu erklären.", "Ich höre auf meine innere Stimme und vertraue ihr.", "Es ist in Ordnung, nicht perfekt zu sein.", "Ich erlaube mir, echt zu sein, auch wenn es Mut kostet.", "Ich bin ein einzigartiger Mensch mit wertvollen Gaben.", "Ich akzeptiere meine Schwächen und feiere meine Stärken.", "Ich entdecke jeden Tag neue Gründe, dankbar zu sein.", "Das Leben schenkt mir immer wieder neue Möglichkeiten.", "Ich lasse mich von Freude und Leichtigkeit führen.", "Ich sehe die Schönheit in kleinen Momenten.", "Jeder Tag birgt eine Chance für Wunder.", "Ich bin dankbar für all das Gute, das in meinem Leben ist.", "Ich feiere die kleinen Erfolge und Fortschritte.", "Das Leben darf leicht sein – ich lasse es zu.", "Ich habe die Kraft, auch schwierige Situationen zu meistern.", "Ich wachse mit jeder Herausforderung, die mir begegnet.", "Ich handle aus meiner inneren Stärke und Klarheit.", "Ich darf Fehler machen und daraus lernen.", "Ich bin ein kraftvoller Mensch, der seinen eigenen Weg geht.", "Ich lasse mich von Angst nicht bremsen, sondern leiten.", "Mein Mut führt mich zu neuen Möglichkeiten.", "Ich vertraue auf meine Fähigkeit, Lösungen zu finden.", "Ich kommuniziere klar und liebevoll.", "Ich bin für andere da, ohne mich selbst zu verlieren.", "Ich ziehe Menschen in mein Leben, die mich unterstützen.", "Ich lasse los, was mir nicht mehr guttut.", "Meine Beziehungen nähren mich und geben mir Energie.", "Ich nehme die Liebe an, die mir gegeben wird.", "Ich gebe, ohne mich dabei zu erschöpfen.", "Ich erlaube mir, Grenzen zu setzen und zu schützen.", "Ich bin im Hier und Jetzt, genau wo ich sein soll.", "Ich konzentriere mich auf das, was mir wichtig ist.", "Ich achte darauf, wo ich meine Energie investiere.", "Ich lasse los, was außerhalb meiner Kontrolle liegt.", "Jeder Atemzug bringt mich zurück in meine Mitte.", "Ich wähle meine Gedanken bewusst und liebevoll.", "Ich sehe das Gute in mir und in anderen.", "Mein Fokus liegt auf dem, was wirklich zählt."]};
  const normText = (s) => String(s || "").toLowerCase().replace(/[„“"'’‚‘!?.…,;:–—-]/g, " ").replace(/\s+/g, " ").trim();
  function mergeGrouped(list, defaults, oldTexts, renames, moves, replaces) {
    list.forEach((x) => { if (renames[x.cat]) x.cat = renames[x.cat]; });
    // geänderte Wortlaute (nur, wenn der neue Text noch nicht da ist)
    for (const [from, to] of replaces) {
      const it = list.find((x) => normText(x.text) === normText(from));
      if (it && !list.some((y) => normText(y.text) === normText(to))) it.text = to;
    }
    // Umzüge: nur, wenn der Eintrag noch in seiner bisherigen Standard-Kategorie steht
    for (const [text, fromCat, toCat] of moves) {
      const it = list.find((x) => normText(x.text) === normText(text));
      if (it && it.cat === fromCat) it.cat = toCat;
    }
    // neue Standardinhalte ergänzen
    const old = new Set(oldTexts.map(normText).concat(replaces.map(([, to]) => normText(to))));
    const have = new Set(list.map((x) => normText(x.text)));
    for (const [cat, items] of Object.entries(defaults)) for (const text of items) {
      const n = normText(text);
      if (old.has(n) || have.has(n)) continue;
      list.push({ id: uid(), cat, text, fav: false });
      have.add(n);
    }
    // Reihenfolge der Kategorien wie im Standard, eigene Kategorien dahinter
    const order = Object.keys(defaults);
    const rank = (c) => { const i = order.indexOf(c); return i < 0 ? order.length : i; };
    const sorted = list.map((x, i) => [x, i]).sort((a, b) => rank(a[0].cat) - rank(b[0].cat) || a[1] - b[1]).map((p) => p[0]);
    list.splice(0, list.length, ...sorted);
  }
  function migrateContentRev4(c) {
    const D = window.AA_DEFAULTS;
    mergeGrouped(c.quotes, D.quotes, REV3.quotes,
      { "Ego, Demut & Ehrlichkeit": "Ego & Demut", "Leiden, Loslassen & Transformation": "Leiden & Transformation" },
      [["Mangel an Kraft – das war unser Dilemma.", "Nüchternheit & Programm", "Alkohol & Kapitulation"],
        ["Ehrlichkeit ist die Verbindung zur Wirklichkeit.", "Ego & Demut", "Ehrlichkeit & Scham"],
        ["Wir sind nur so krank wie unsere Geheimnisse.", "Ego & Demut", "Ehrlichkeit & Scham"],
        ["Ziele aufgeben ist der Schlüssel. Loslassen.", "Leiden & Transformation", "Loslassen & Erwartungen"],
        ["Wenn es hysterisch ist, ist es historisch.", "Erkenntnis & Weisheit", "Gefühle"]],
      [["Ich bin nicht das, was Angst hat. Ich bin das, was fühlt und trotzdem geht.",
        "Ich bin nicht das, was Angst hat. Ich bin das, was die Angst spürt. Ich bin bereit zu sein."]]);
    mergeGrouped(c.affirmations, D.affirmations, REV3.affirmations,
      { "Authentizität & Selbstakzeptanz": "Selbstwert & Echtsein", "Achtsamkeit & Fokus": "Achtsamkeit & Ankerpunkt" }, [], []);
    // Neun Punkte: neuer Wortlaut und ausführlicher Text, wo der Satz noch der Standard ist
    const np = c.ninePoints || [];
    D.ninePoints.forEach(([text, detail], i) => {
      const it = np.find((x) => normText(x.text) === normText(text)) || np.find((x) => normText(x.text) === normText(REV3.ninePoints[i]));
      if (it) { it.text = text; if (!(it.detail || "").trim()) it.detail = detail; }
    });
  }

  // Fehlende Felder ergänzen (z. B. nach Import älterer Backups)
  function normalize(st) {
    const base = initState();
    const out = Object.assign(base, st);
    out.settings = Object.assign(initState().settings, st.settings || {});
    out.settings.share = Object.assign({}, out.settings.share || {});
    out.settings.contacts = Object.assign({ sponsor: null, others: [] }, out.settings.contacts || {});
    out.meta = Object.assign(initState().meta, { contentRev: 1 }, st.meta || {});
    out.content = Object.assign(contentFromDefaults(window.AA_DEFAULTS), st.content || {});
    out.days = out.days || {};
    // Inhalte auf Stand 2.2 bringen: Gegenteile ergänzen, erweiterte Fehlerliste einmalig anhängen
    const defPairs = window.AA_DEFAULTS.defects;
    const oppOf = Object.fromEntries(defPairs);
    out.content.defects = (out.content.defects || []).map((x) => Object.assign({ opposite: oppOf[x.text] || "" }, x));
    if ((out.meta.contentRev || 1) < 2) {
      const have = new Set(out.content.defects.map((x) => x.text));
      defPairs.forEach(([text, opposite]) => { if (!have.has(text)) out.content.defects.push({ id: uid(), text, opposite }); });
      out.meta.contentRev = 2;
    }
    if (out.meta.contentRev < 3) {
      // 2.5: neue Rückschau-Fragen in Ich-Form, „Heute war ich …“ entfällt
      out.content.s11Evening = window.AA_DEFAULTS.s11Evening.map((text) => ({ id: uid(), text }));
      out.meta.contentRev = 3;
    }
    if (out.meta.contentRev < 4) {
      // 2.8: Sprüche und Kraftsätze neu geordnet und ergänzt, neun Punkte mit ausführlichem Text
      migrateContentRev4(out.content);
      out.quoteQueue = []; // neu mischen, damit die neuen Sprüche bald drankommen
      out.meta.contentRev = 4;
    }
    delete out.content.s11Flags;
    out.library = Array.isArray(st.library) ? st.library : [];
    for (const k of Object.keys(out.days)) {
      const t = newDay(), d = out.days[k];
      d.morning = Object.assign(t.morning, d.morning || {});
      d.evening = Object.assign(t.evening, d.evening || {});
      d.morning.s11 = Object.assign(newDay().morning.s11, d.morning.s11 || {});
      d.evening.s11 = Object.assign(newDay().evening.s11, d.evening.s11 || {});
      if (d.evening.s10) d.evening.s10 = Object.assign(newStep10(), d.evening.s10);
      d.inventories = (d.inventories || []).map((x) => Object.assign(newStep10(), x));
    }
    out.schema = SCHEMA;
    return out;
  }

  // ---------- Speicher: IndexedDB + Spiegel in localStorage ----------
  let dbPromise = null;
  function openDB() {
    if (!dbPromise) dbPromise = openDBRaw().then((db) => { db.onversionchange = () => { db.close(); dbPromise = null; }; return db; }).catch((e) => { dbPromise = null; throw e; });
    return dbPromise;
  }
  function openDBRaw() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no idb"));
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbGet(key) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const r = db.transaction(DB_STORE, "readonly").objectStore(DB_STORE).get(key);
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idbSet(key, val) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(val, key);
      tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
    });
  }

  async function fileOp(mode, fn) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction("files", mode);
      const r = fn(tx.objectStore("files"));
      tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
    });
  }
  const Files = {
    put: (id, blob) => fileOp("readwrite", (s) => s.put(blob, id)),
    get: (id) => fileOp("readonly", (s) => s.get(id)),
    del: (id) => fileOp("readwrite", (s) => s.delete(id))
  };

  const Store = {
    state: null,
    _timer: null,
    _listeners: [],
    onSaved(fn) { this._listeners.push(fn); },

    async load() {
      let fromIdb = null, fromLs = null;
      try { fromIdb = await idbGet("state"); } catch (e) { /* ignorieren */ }
      try { const raw = localStorage.getItem(LS_KEY); if (raw) fromLs = JSON.parse(raw); } catch (e) { /* ignorieren */ }
      let st = fromIdb;
      if (fromLs && (!st || (fromLs.savedAt || "") > (st.savedAt || ""))) st = fromLs;
      this.state = st ? normalize(st) : initState();
      return this.state;
    },
    scheduleSave() {
      clearTimeout(this._timer);
      this._timer = setTimeout(() => this.saveNow(), 300);
    },
    async saveNow() {
      clearTimeout(this._timer); this._timer = null;
      const st = this.state;
      st.savedAt = new Date().toISOString();
      let ok = false;
      try { await idbSet("state", st); ok = true; } catch (e) { /* Fallback unten */ }
      try { localStorage.setItem(LS_KEY, JSON.stringify(st)); ok = true; } catch (e) { /* ignorieren */ }
      this._listeners.forEach((fn) => fn(ok));
      return ok;
    },
    async requestPersist() {
      try {
        if (navigator.storage && navigator.storage.persist) {
          if (await navigator.storage.persisted()) return true;
          return await navigator.storage.persist();
        }
      } catch (e) { /* ignorieren */ }
      return false;
    },
    async isPersisted() {
      try { return !!(navigator.storage && navigator.storage.persisted && await navigator.storage.persisted()); }
      catch (e) { return false; }
    },

    // ---------- Tage ----------
    today() { return D.logicalToday(this.state.settings.dayStartHour); },
    getDay(date) { return this.state.days[date] || null; },
    // Liefert den Tag; legt ihn erst beim ersten Schreiben an (keine leeren Tage).
    draftDay(date) { return this.state.days[date] || newDay(); },
    commitDay(date, day) {
      if (!this.state.days[date]) {
        this.state.days[date] = day;
        if (!day.morning.quote) {
          const q = this.quoteForDate(date, false);
          if (q) day.morning.quote = { cat: q.cat, text: q.text };
        }
      }
      day.updatedAt = new Date().toISOString();
      this.scheduleSave();
    },
    isDayEmpty(day) {
      if (!day) return true;
      const m = day.morning, e = day.evening;
      const any = (a) => (a || []).some((x) => String(x).trim());
      return !(any(m.thankful) || any(m.selfcare) || m.selfcareChips.length || m.focus.length || m.focusNote.trim() || m.affirmation ||
        e.goodForSomeone.trim() || e.learned.trim() || (e.goodForMe || "").trim() || (e.goodForMeDone || []).length || (e.wholeMe || "").trim() || (e.selfWord || "").trim() || any(e.threeGood) || e.programDone.length || any(e.programOther) || e.step10 !== null || m.done || e.done || (day.inventories || []).length ||
        (m.s11 && (m.s11.done.length || m.s11.unsure.trim() || m.s11.prayed)) || (e.s11 && ((e.s11.yes || []).length || (e.s11.correct || "").trim() || e.s11.prayed || (e.s11.flags || []).length || (e.s11.done || []).length || (e.s11.note || "").trim())));
    },
    // „Ein guter Satz über mich“ wandert in die eigene Kraftsatz-Kategorie (ein Eintrag pro Tag)
    SELF_CAT: "Meine Sätze über mich",
    syncSelfWord(date, text) {
      const list = this.state.content.affirmations;
      const id = "self-" + date;
      const i = list.findIndex((a) => a.id === id);
      const t = (text || "").trim();
      if (!t) { if (i >= 0) list.splice(i, 1); }
      else if (i >= 0) list[i].text = t;
      else list.push({ id, cat: this.SELF_CAT, text: t, fav: false });
      this.scheduleSave();
    },
    deleteDay(date) { delete this.state.days[date]; this.scheduleSave(); },

    // ---------- Spruch des Tages (ohne Wiederholung, bis alle durch sind) ----------
    _nextQuoteId() {
      const ids = new Set(this.state.content.quotes.map((q) => q.id));
      this.state.quoteQueue = this.state.quoteQueue.filter((id) => ids.has(id));
      if (!this.state.quoteQueue.length) {
        const arr = [...ids];
        for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
        this.state.quoteQueue = arr;
      }
      return this.state.quoteQueue.shift() || null;
    },
    quoteForDate(date, forceNew) {
      const qd = this.state.quoteOfDay;
      const find = (id) => this.state.content.quotes.find((q) => q.id === id);
      if (!forceNew && qd && qd.date === date && find(qd.id)) return find(qd.id);
      const id = this._nextQuoteId();
      if (!id) return null;
      this.state.quoteOfDay = { date, id };
      this.scheduleSave();
      return find(id);
    },

    // ---------- Serie ----------
    isDayDone(day) { return !!(day && (day.morning.done || day.evening.done)); },
    streak() {
      const today = this.today();
      let d = this.isDayDone(this.getDay(today)) ? today : D.add(today, -1);
      let n = 0;
      while (this.isDayDone(this.getDay(d))) { n++; d = D.add(d, -1); }
      return n;
    },

    // ---------- Nüchternheit ----------
    sobriety() {
      const s = this.state.settings.soberDate;
      if (!D.valid(s)) return null;
      const today = D.fromDate(new Date());
      const days = D.diff(s, today);
      if (days < 0) return null;
      // Jahre/Monate/Tage
      const [sy, sm, sd] = s.split("-").map(Number);
      const [ty, tm, td] = today.split("-").map(Number);
      let y = ty - sy, m = tm - sm, dd = td - sd;
      if (dd < 0) { m--; dd += new Date(Date.UTC(ty, tm - 1, 0)).getUTCDate(); }
      if (m < 0) { y--; m += 12; }
      const addMonths = (n) => {
        const t = new Date(Date.UTC(sy, sm - 1 + n, sd));
        return D.fromDate(new Date(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()));
      };
      const ms = [
        { label: "24 Stunden", date: D.add(s, 1) }, { label: "30 Tage", date: D.add(s, 30) },
        { label: "60 Tage", date: D.add(s, 60) }, { label: "90 Tage", date: D.add(s, 90) },
        { label: "6 Monate", date: addMonths(6) }, { label: "9 Monate", date: addMonths(9) },
        { label: "1 Jahr", date: addMonths(12) }, { label: "18 Monate", date: addMonths(18) }
      ];
      for (let i = 2; i <= Math.max(y + 2, 2); i++) ms.push({ label: `${i} Jahre`, date: addMonths(12 * i) });
      const reached = ms.filter((x) => x.date <= today);
      const next = ms.find((x) => x.date > today) || null;
      return { since: s, days, y, m, d: dd, reached, next, nextIn: next ? D.diff(today, next.date) : null };
    },

    // ---------- Heute vor einem Monat ----------
    monthAgo(date) {
      const [y, m, d] = date.split("-").map(Number);
      const last = new Date(Date.UTC(y, m - 1, 0)).getUTCDate(); // Tage im Vormonat
      const t = new Date(Date.UTC(y, m - 2, Math.min(d, last)));
      return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
    },
    // ---------- Woche (Mo–So) ----------
    weekStart(date) {
      const wd = (new Date(D.toUTC(date)).getUTCDay() + 6) % 7; // Mo = 0
      return D.add(date, -wd);
    },
    weekSummary(start) {
      const F = this._fmt, days = [], good = [], forMe = [], whole = [], words = [], learned = [];
      const feel = {};
      let mDone = 0, eDone = 0;
      for (let i = 0; i < 7; i++) {
        const k = D.add(start, i), d = this.state.days[k];
        days.push(k);
        if (!d || this.isDayEmpty(d)) continue;
        const e = d.evening, tag = D.weekday(k);
        if (d.morning.done) mDone++;
        if (e.done) eDone++;
        if (F.clean(e.threeGood).length) good.push(`${tag}: ${F.clean(e.threeGood).join(" · ")}`);
        const me = (e.goodForMeDone || []).concat((e.goodForMe || "").trim() ? [e.goodForMe.trim()] : []);
        if (me.length) forMe.push(`${tag}: ${me.join(", ")}`);
        if ((e.wholeMe || "").trim()) whole.push(`${tag}: ${e.wholeMe.trim()}`);
        if ((e.selfWord || "").trim()) words.push(e.selfWord.trim());
        if (e.learned.trim()) learned.push(`${tag}: ${e.learned.trim()}`);
        const invs = (d.inventories || []).concat(e.step10 === true && e.s10 ? [e.s10] : []);
        invs.forEach((t) => t.feelings.forEach((f) => { feel[f] = (feel[f] || 0) + 1; }));
      }
      const topFeel = Object.entries(feel).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, c]) => `${f} (${c}×)`);
      return { start, end: D.add(start, 6), days, mDone, eDone, good, forMe, whole, words, learned, topFeel };
    },
    formatWeek(w) {
      const F = this._fmt;
      const body = F.blocks([
        `Morgen ${w.mDone}/7 · Abend ${w.eDone}/7`,
        F.sec("Tolle Dinge", F.list(w.good)),
        F.sec("Gutes für mich getan", F.list(w.forMe)),
        F.sec("Ganz bei mir war ich", F.list(w.whole)),
        F.sec("Gelernt", F.list(w.learned)),
        w.topFeel.length ? F.sec("Häufigste Gefühle im 10. Schritt", w.topFeel.join(" · ")) : "",
        F.sec("💛 Meine guten Sätze", w.words.map((x) => F.quote(x)).join("\n"))
      ]);
      return `🗓️ *Meine Woche · ${D.short(w.start)}–${D.short(w.end)}*\n\n${body}`;
    },

    // ---------- Auswertung ----------
    daysInRange(fromDate) {
      return Object.keys(this.state.days).filter((k) => !fromDate || k >= fromDate).sort();
    },
    analyze(rangeDays) {
      const today = this.today();
      const from = rangeDays ? D.add(today, -(rangeDays - 1)) : null;
      const keys = this.daysInRange(from).filter((k) => k <= today);
      const count = (map, k) => { map[k] = (map[k] || 0) + 1; };
      const feelings = {}, defects = {}, program = {}, affects = {};
      let selfGood = 0, s10 = 0, talkedYes = 0, talkedNo = 0, newcomerYes = 0, mDone = 0, eDone = 0, active = 0;
      const amends = [];
      for (const k of keys) {
        const day = this.state.days[k];
        if (this.isDayEmpty(day)) continue;
        active++;
        if (day.morning.done) mDone++;
        if (day.evening.done) eDone++;
        if ((day.evening.goodForMe || "").trim() || (day.evening.goodForMeDone || []).length) selfGood++;
        day.evening.programDone.concat((day.evening.programOther || []).map((x) => String(x).trim()).filter(Boolean)).forEach((p) => count(program, p));
        const invs = [];
        if (day.evening.step10 === true && day.evening.s10) invs.push({ t: day.evening.s10, ref: "e" });
        (day.inventories || []).forEach((t) => invs.push({ t, ref: t.id }));
        for (const { t, ref } of invs) {
          s10++;
          t.feelings.forEach((f) => count(feelings, f));
          t.defects.forEach((f) => count(defects, f));
          (t.affects || []).forEach((f) => count(affects, f));
          if (t.talked === true) talkedYes++; else if (t.talked === false) talkedNo++;
          if (t.newcomerCalled === true) newcomerYes++;
          if (t.amend === true) amends.push({ date: k, ref, text: t.amendWhat, done: !!t.amendDone });
        }
      }
      const sorted = (m) => Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      return { from, to: today, span: from ? D.diff(from, today) + 1 : null, active, mDone, eDone, selfGood, s10, talkedYes, talkedNo, newcomerYes,
        feelings: sorted(feelings), defects: sorted(defects), affects: sorted(affects), program: sorted(program), amends: amends.reverse() };
    },

    // ---------- Texte für Teilen/Export ----------
    // Formatierung für WhatsApp & Co.: *fett*, _kursiv_, „•“-Listen, Leerzeilen zwischen Abschnitten.
    // Für Textdateien entfernt plain() die Markierungen wieder.
    _fmt: {
      clean: (a) => (a || []).map((x) => String(x).trim()).filter(Boolean),
      list: (a) => a.map((x) => "• " + x).join("\n"),
      sec: (title, body) => (body ? `*${title}*\n${body}` : ""),
      quote: (t) => `_„${t}“_`,
      blocks: (arr) => arr.filter(Boolean).join("\n\n")
    },
    plain(text) {
      return text.replace(/\*([^*\n]+)\*/g, "$1").replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?]|$)/gm, "$1$2");
    },
    // Abschnitte, die man unter „Mehr → Teilen“ abwählen kann
    SHARE_SECTIONS: {
      morning: [["m.thankful", "Ich bin dankbar für"], ["m.selfcare", "Heute tue ich mir Gutes mit"], ["m.focus", "Nur für heute"],
        ["m.affirmation", "Mein Kraftsatz"], ["m.quote", "Spruch des Tages"], ["m.s11", "11. Schritt (Unentschlossen bei …)"]],
      evening: [["e.goodForSomeone", "Gutes für jemanden getan"], ["e.goodForMe", "Gutes für mich getan"], ["e.wholeMe", "Ganz bei mir"],
        ["e.learned", "Heute durfte ich lernen"], ["e.threeGood", "Tolle Dinge"], ["e.program", "Mein Programm"], ["e.s11", "11. Schritt – Rückschau"],
        ["e.special", "Besonders dankbar"], ["e.s10", "10. Schritt (auch Schnell-Inventur)"], ["e.selfWord", "Ein guter Satz über mich"]]
    },
    _on(key, share) { return !share || this.state.settings.share[key] !== false; },
    formatMorning(day, date, share) {
      const F = this._fmt, m = day.morning, on = (k) => this._on(k, share);
      const self = F.clean(m.selfcare).concat(m.selfcareChips);
      const focus = F.clean(m.focus).map((x) => x.replace(/^Nur für heute,?\s*/i, "… "));
      const body = F.blocks([
        on("m.thankful") ? F.sec("Ich bin dankbar für", F.list(F.clean(m.thankful))) : "",
        on("m.selfcare") ? F.sec("Heute tue ich mir Gutes mit", F.list(self)) : "",
        on("m.focus") ? F.sec("Nur für heute", [F.list(focus), m.focusNote.trim() ? `↳ ${m.focusNote.trim()}` : ""].filter(Boolean).join("\n")) : "",
        on("m.affirmation") && m.affirmation ? F.sec("Mein Kraftsatz", F.quote(m.affirmation.text)) : "",
        on("m.quote") && m.quote ? F.sec("Spruch des Tages", F.quote(m.quote.text)) : "",
        on("m.s11") ? this.fmtS11Morning(m.s11) : ""
      ]);
      return body ? `🌅 *Morgen${date ? " · " + D.pretty(date) : ""}*\n\n${body}` : "";
    },
    programList(e) {
      return e.programDone.concat((e.programOther || []).map((x) => String(x).trim()).filter(Boolean));
    },
    formatEvening(day, date, share) {
      const F = this._fmt, e = day.evening, on = (k) => this._on(k, share);
      const prog = this.programList(e);
      const parts = [
        on("e.goodForSomeone") && e.goodForSomeone.trim() ? F.sec("Gutes für jemanden getan", e.goodForSomeone.trim()) : "",
        on("e.goodForMe") ? F.sec("Gutes für mich getan", [F.list(e.goodForMeDone || []), (e.goodForMe || "").trim()].filter(Boolean).join("\n")) : "",
        on("e.wholeMe") && (e.wholeMe || "").trim() ? F.sec("Ganz bei mir war ich", e.wholeMe.trim()) : "",
        on("e.learned") && e.learned.trim() ? F.sec("Heute durfte ich lernen", e.learned.trim()) : "",
        on("e.threeGood") ? F.sec("Tolle Dinge heute", F.list(F.clean(e.threeGood))) : "",
        on("e.program") && prog.length ? F.sec("Mein Programm heute", prog.join(" · ")) : "",
        on("e.s11") && this.fmtS11Evening(e.s11) ? "┈┈┈┈┈┈┈┈┈┈┈┈\n" + this.fmtS11Evening(e.s11) : "",
        on("e.special") && e.step10 === false && e.specialThanks.trim() ? F.sec("Besonders dankbar bin ich für", e.specialThanks.trim()) : ""
      ];
      const line = "┈┈┈┈┈┈┈┈┈┈┈┈\n";
      if (on("e.s10")) {
        (day.inventories || []).forEach((t) => { const x = this.formatStep10(t, `⚡ 10. Schritt${t.time ? " · " + t.time : ""}`); if (x) parts.push(line + x); });
        if (e.step10 === true && e.s10) { const x = this.formatStep10(e.s10, "🔎 10. Schritt"); if (x) parts.push(line + x); }
      }
      if (on("e.selfWord") && (e.selfWord || "").trim()) parts.push(line + F.sec("💛 Ein guter Satz über mich", F.quote(e.selfWord.trim())));
      const body = F.blocks(parts);
      return body ? `🌙 *Abend${date ? " · " + D.pretty(date) : ""}*\n\n${body}` : "";
    },
    // Morgens nur noch der eigene Text, keine Zählzeile
    fmtS11Morning(x) {
      if (!x || !(x.unsure || "").trim()) return "";
      return this._fmt.sec("Unentschlossen bin ich bei", x.unsure.trim());
    },
    fmtS11Evening(x) {
      if (!x) return "";
      const yes = x.yes || [];
      // Ältere Einträge (2.4) weiterhin lesbar
      if (!yes.length && ((x.flags || []).length || (x.done || []).length || (x.note || "").trim())) {
        const lines = [`🕯️ *Rückschau (11. Schritt)*${x.prayed ? " · 🙏" : ""}`];
        if ((x.flags || []).length) lines.push(`*Heute war ich:* ${x.flags.join(" · ")}`);
        if ((x.note || "").trim()) lines.push(x.note.trim());
        return lines.join("\n");
      }
      if (!yes.length && !(x.correct || "").trim() && !x.prayed) return "";
      const order = this.state.content.s11Evening.map((q) => q.id);
      const ids = yes.slice().sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
      const wQuestion = (q) => /^(was|wie|wo|wann|wem|wen|warum|wer|wofür|womit)\b/i.test(q);
      const blocks = ids.map((id) => {
        const cur = this.state.content.s11Evening.find((q) => q.id === id);
        const q = (cur && cur.text) || (x.qtext || {})[id] || "Frage";
        const note = ((x.notes || {})[id] || "").trim();
        const answer = wQuestion(q) ? (note || "—") : (note ? `Ja – ${note}` : "Ja");
        return `*${q}*\n${answer}`;
      });
      const tail = [
        (x.correct || "").trim() ? `*Korrigieren will ich:* ${x.correct.trim()}` : "",
        x.prayed ? "🙏 Gebet gesprochen" : ""
      ].filter(Boolean).join("\n");
      return ["🕯️ *11. Schritt – Rückschau*", ...blocks, tail].filter(Boolean).join("\n\n");
    },
    opposites(t) {
      const map = Object.fromEntries(this.state.content.defects.map((x) => [x.text, x.opposite]));
      const list = t.defects.map((d) => map[d]).filter(Boolean);
      if (t.assetsOther && t.assetsOther.trim()) list.push(t.assetsOther.trim());
      return [...new Set(list)];
    },
    formatStep10(d, title, withPrayer) {
      const F = this._fmt;
      const feelings = d.feelings.concat(d.feelingsOther.trim() ? [d.feelingsOther.trim()] : []);
      const defects = d.defects.concat(d.defectsOther.trim() ? [d.defectsOther.trim()] : []);
      const opp = this.opposites(d);
      const head = [d.who && d.who.trim() ? `*Wer/Was:* ${d.who.trim()}` : "", d.what.trim()].filter(Boolean).join("\n");
      const facts = [
        (d.affects || []).length ? `*Das beeinflusst bei mir:* ${d.affects.map((x) => x.replace(/\s*\(.*\)$/, "")).join(" · ")}` : "",
        feelings.length ? `*Gefühle:* ${feelings.join(" · ")}` : ""
      ].filter(Boolean).join("\n");
      const prayer = withPrayer && d.prayed && this.personalPrayer(d) ? F.quote(this.personalPrayer(d).replace(/\n/g, "_\n_")) : "";
      const after = [
        d.learn.trim() ? `*Gelernt:* ${d.learn.trim()}` : "",
        d.hinder.trim() ? `*Gehindert hat mich:* ${d.hinder.trim()}` : "",
        d.amend === true ? `*Wiedergutmachung:* ${d.amendWhat.trim() || "ja"}${d.amendDone ? " ✓" : " (offen)"}` : d.amend === false ? "*Wiedergutmachung:* keine nötig" : "",
        d.help && d.help.trim() ? `*Helfen kann ich:* ${d.help.trim()}` : "",
        d.newcomerCalled === true ? `*Angerufen:* ${d.newcomerName.trim() || "ja"}` : "",
        d.talked === true ? `*Geteilt mit:* ${d.talkedWho.trim() || "ja"}` : d.talked === false ? `*Noch nicht geteilt*${d.talkedWhy.trim() ? " – " + d.talkedWhy.trim() : ""}` : ""
      ].filter(Boolean).join("\n");
      const body = F.blocks([
        [head, facts].filter(Boolean).join("\n"),
        F.sec("Mein Anteil", F.list(defects)),
        F.sec("Stattdessen will ich üben", F.list(opp)),
        d.prayed ? (prayer ? `*Mein 7.-Schritt-Gebet* ✓\n${prayer}` : "✓ 7.-Schritt-Gebet gesprochen") : "",
        after
      ]);
      return body ? `*${title}*\n\n${body}` : "";
    },
    // Kompatibilität (wird nicht mehr zum Teilen benutzt)
    step10Lines(d) { return this.plain(this.formatStep10(d, "10. Schritt")).split("\n"); },
    // Persönlicher Teil des 7.-Schritt-Gebets (eigene Worte, keine Buchzitate)
    personalPrayer(t) {
      const c = t.defects.concat(t.defectsOther && t.defectsOther.trim() ? [t.defectsOther.trim()] : []);
      if (!c.length) return "";
      const o = this.opposites(t);
      const join = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " und " + a[a.length - 1] : a[0];
      const lines = [`Gott, ich bin bereit, Dir meinen Anteil zu überlassen: ${join(c)}.`];
      lines.push("Bitte nimm davon weg, was mich von Dir und von meinen Mitmenschen trennt.");
      if (o.length) lines.push(`Schenke mir stattdessen ${join(o)}.`);
      if (t.who && t.who.trim()) lines.push(`Hilf mir, ${t.who.trim()} so zu begegnen, wie Du es willst.`);
      lines.push("Dein Wille geschehe, nicht meiner.");
      return lines.join("\n");
    },
    formatDay(date, day, which, share) {
      const parts = [];
      if (which !== "evening") parts.push(this.formatMorning(day, date, share));
      if (which !== "morning") parts.push(this.formatEvening(day, date, share));
      return parts.filter(Boolean).join("\n\n— — —\n\n") || `${D.pretty(date)}: keine Einträge`;
    },

    // ---------- Backup ----------
    backupPayload() {
      return JSON.stringify({ app: "AA-Reflektion", schema: SCHEMA, exportedAt: new Date().toISOString(), state: this.state }, null, 1);
    },
    // Erkennt V2-Backup oder V1-Daten. Rückgabe: { kind, state?, days? }
    parseImport(text) {
      let obj;
      try { obj = JSON.parse(text); } catch (e) { throw new Error("Die Datei ist kein gültiges Backup (kein JSON)."); }
      if (typeof obj === "string") { try { obj = JSON.parse(obj); } catch (e) { /* bleibt */ } }
      if (obj && (obj.app === "AA-Reflektion" || obj.app === "AA-Reflex") && obj.state && obj.state.days) {
        const st = normalize(obj.state);
        st.meta.lastBackupAt = obj.exportedAt || st.meta.lastBackupAt; // Daten entsprechen genau diesem Backup
        return { kind: "v2", state: st };
      }
      const v1 = obj && obj.aa_reflex_store_v1 ? (typeof obj.aa_reflex_store_v1 === "string" ? JSON.parse(obj.aa_reflex_store_v1) : obj.aa_reflex_store_v1) : obj;
      if (v1 && v1.history && typeof v1.history === "object") return { kind: "v1", days: migrateV1(v1), v1 };
      throw new Error("Unbekanntes Format – weder AA-Reflektion-Backup noch Daten aus Version 1.");
    },
    replaceState(st) { this.state = normalize(st); return this.saveNow(); },
    mergeV1(days, v1) {
      let added = 0, skipped = 0;
      for (const [k, d] of Object.entries(days)) {
        if (this.state.days[k] && !this.isDayEmpty(this.state.days[k])) { skipped++; continue; }
        this.state.days[k] = d; added++;
      }
      // Favoriten übernehmen
      const favA = new Set((v1.favorites && v1.favorites.affirmations) || []);
      const favQ = new Set((v1.favorites && v1.favorites.quotes) || []);
      this.state.content.affirmations.forEach((a) => { if (favA.has(a.text)) a.fav = true; });
      this.state.content.quotes.forEach((q) => { if (favQ.has(q.text)) q.fav = true; });
      if (v1.user && v1.user.name && !this.state.settings.name) this.state.settings.name = v1.user.name;
      this.state.meta.v1ImportedAt = new Date().toISOString();
      this.saveNow();
      return { added, skipped };
    }
  };

  function migrateV1(v1) {
    const out = {};
    for (const [date, d] of Object.entries(v1.history || {})) {
      if (!D.valid(date) || !d) continue;
      const n = newDay();
      const m = d.morning || {}, e = d.evening || {};
      const chips = new Set(window.AA_DEFAULTS.selfcareChips);
      const self = (m.selfcare || []).filter((x) => x && String(x).trim());
      n.morning.thankful = (m.thankful || []).filter((x) => x && String(x).trim());
      if (!n.morning.thankful.length) n.morning.thankful = [""];
      n.morning.selfcareChips = [...new Set(self.filter((x) => chips.has(x)))];
      n.morning.selfcare = self.filter((x) => !chips.has(x));
      if (!n.morning.selfcare.length) n.morning.selfcare = [""];
      n.morning.focus = m.focus || [];
      n.morning.focusNote = m.focusNote || "";
      if (m.affirmation) {
        let cat = "";
        for (const [c, arr] of Object.entries(window.AA_DEFAULTS.affirmations)) if (arr.includes(m.affirmation)) cat = c;
        n.morning.affirmation = { cat, text: m.affirmation };
      }
      if (m.quote && m.quote.text) n.morning.quote = { cat: m.quote.cat || "", text: m.quote.text };
      n.morning.done = !!d.completedMorning;
      n.evening.goodForSomeone = e.goodForSomeone || "";
      n.evening.learned = e.learned || "";
      n.evening.threeGood = [0, 1, 2].map((i) => (e.threeGood || [])[i] || "");
      n.evening.specialThanks = e.specialThanks || "";
      n.evening.step10 = e.step10 === true ? true : e.step10 === false ? false : null;
      if (e.step10data) {
        const s = Object.assign(newStep10(), e.step10data);
        n.evening.programDone = (e.step10data.programDone || []).slice();
        delete s.programDone; delete s.remind;
        n.evening.s10 = s;
      }
      n.evening.done = !!d.completedEvening;
      n.updatedAt = new Date().toISOString();
      if (!Store.isDayEmpty(n)) out[date] = n;
    }
    return out;
  }

  window.AA = { Store, Files, D, LISTS, uid, clone, newDay, newStep10, contentFromDefaults, initState, SCHEMA };
})();
