/* ==========================================================================
   ui.js — kleine Bedienhilfen, gemeinsam für alle Trainer-Seiten.
   Muss NACH den Seitenskripten geladen werden (Ende von <body>).

   1) Auswahl-Menü: Jede Knopfgruppe mit data-picker (z. B. #lesson-tabs)
      wird in ein Menü verschoben (Handy: Blatt von unten, PC: Dialog).
      An ihrer Stelle steht ein Knopf "Lektion: Alle ▾", der die aktuelle
      Auswahl anzeigt. Die Seitenlogik merkt davon nichts — die Knöpfe
      bleiben dieselben Elemente mit denselben Klick-Handlern.
        data-picker-label="Lektion"          -> kleine Beschriftung im Knopf
        data-picker-title="Lektion wählen"   -> Überschrift im Menü
      Optional: <div data-picker-for="lesson-tabs"></div> als Platzhalter,
      an dem der Knopf erscheinen soll.

   2) Solange irgendein Overlay offen ist, scrollt die Seite dahinter nicht.

   3) Web-App: registriert den Service Worker (sw.js) und zeigt einen Hinweis
      "App installieren" — auf Android/PC mit echtem Installieren-Knopf, auf dem
      iPhone mit kurzer Anleitung (Teilen → Zum Home-Bildschirm). Wer den Hinweis
      schließt, sieht ihn 14 Tage nicht mehr; im Seitenfuß bleibt ein Link.
   ========================================================================== */
(function(){
  "use strict";
  const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function syncScrollLock(){
    document.body.classList.toggle("has-overlay", !!document.querySelector(".end-overlay.show, .sheet-overlay.show"));
  }
  function watchOverlay(el){
    new MutationObserver(syncScrollLock).observe(el, { attributes: true, attributeFilter: ["class"] });
  }

  function makePicker(source){
    const id = source.id || ("picker-" + Math.random().toString(36).slice(2, 8));
    const label = source.dataset.pickerLabel || "Auswahl";
    const title = source.dataset.pickerTitle || label + " wählen";
    const sheetId = "sheet-" + id;

    const overlay = document.createElement("div");
    overlay.className = "sheet-overlay";
    overlay.id = sheetId;
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="' + sheetId + '-t">' +
        '<div class="sheet-header"><h2 id="' + sheetId + '-t"></h2>' +
        '<button type="button" class="icon-btn" data-sheet-close aria-label="Schließen">✕</button></div>' +
        '<div class="sheet-body"></div>' +
      "</div>";
    overlay.querySelector("h2").textContent = title;
    document.body.appendChild(overlay);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-btn";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-controls", sheetId);
    btn.innerHTML = '<span class="pk-text"><span class="pk-label"></span><span class="pk-value"></span></span>' + CHEVRON;
    btn.querySelector(".pk-label").textContent = label;

    const placeholder = document.querySelector('[data-picker-for="' + id + '"]');
    const oldParent = source.parentNode;
    if(placeholder) placeholder.replaceWith(btn);
    else oldParent.insertBefore(btn, source);
    overlay.querySelector(".sheet-body").appendChild(source);
    /* leer gewordene Zeile (z. B. <div class="pill-row">) entfernen */
    if(oldParent && oldParent !== document.body && oldParent.children.length === 0) oldParent.remove();

    const valueEl = btn.querySelector(".pk-value");
    function refresh(){
      const a = source.querySelector(".active");
      valueEl.textContent = a ? a.textContent.replace(/\s+/g, " ").trim() : "–";
    }
    new MutationObserver(refresh).observe(source, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });
    refresh();

    function open(){
      overlay.classList.add("show");
      overlay.setAttribute("aria-hidden", "false");
      const a = source.querySelector(".active") || source.querySelector("button");
      if(a){ a.scrollIntoView({ block: "nearest" }); a.focus({ preventScroll: true }); }
    }
    function close(){
      if(!overlay.classList.contains("show")) return;
      overlay.classList.remove("show");
      overlay.setAttribute("aria-hidden", "true");
      btn.focus({ preventScroll: true });
    }
    btn.addEventListener("click", open);
    overlay.addEventListener("click", e => {
      if(e.target === overlay || e.target.closest("[data-sheet-close]")) close();
    });
    /* nach der Auswahl schließt das Menü von selbst */
    source.addEventListener("click", e => {
      const b = e.target.closest("button");
      if(b && !b.classList.contains("disabled")) setTimeout(close, 140);
    });
    document.addEventListener("keydown", e => { if(e.key === "Escape") close(); });
    watchOverlay(overlay);
  }

  document.querySelectorAll("[data-picker]").forEach(makePicker);
  document.querySelectorAll(".end-overlay, .sheet-overlay").forEach(watchOverlay);
  syncScrollLock();

  /* ---------- Einmaliger Tipp: macht neue Nutzer auf die Filter aufmerksam ----------
     Jedes Element mit data-tip="…" bekommt beim ersten Besuch einen Hinweis.
     Mit "Verstanden" verschwindet er dauerhaft (pro Seite gemerkt). */
  document.querySelectorAll("[data-tip]").forEach((el, i) => {
    /* Schlüssel enthält eine Prüfsumme des Textes: wird ein Tipp umformuliert, erscheint er einmal neu */
    let h = 0; for(const ch of el.dataset.tip) h = (h * 31 + ch.charCodeAt(0)) | 0;
    const key = "tip_seen_" + location.pathname.split("/").pop() + "_" + i + "_" + (h >>> 0).toString(36);
    try{ if(localStorage.getItem(key)) return; }catch(e){ return; }
    const tip = document.createElement("div");
    tip.className = "tip-box";
    tip.setAttribute("role", "note");
    tip.innerHTML = '<span class="tip-icon" aria-hidden="true">💡</span><span class="tip-text">' + el.dataset.tip + '</span><button type="button" class="tip-ok">Verstanden</button>';
    /* in normale Panels hinein; vor klebende Leisten (Glossar-Suche), damit der Tipp beim Scrollen nicht den Bildschirm verdeckt */
    if(el.classList.contains("panel") && getComputedStyle(el).position !== "sticky") el.insertBefore(tip, el.firstChild);
    else if(el.classList.contains("panel")) el.parentNode.insertBefore(tip, el);
    else el.parentNode.insertBefore(tip, el.previousElementSibling && el.previousElementSibling.classList.contains("ctl-label") ? el.previousElementSibling : el);
    tip.querySelector(".tip-ok").addEventListener("click", () => {
      try{ localStorage.setItem(key, "1"); }catch(e){}
      tip.classList.add("weg");            // kurz ausblenden, dann entfernen
      setTimeout(() => tip.remove(), 200);
    });
  });

  /* "Ändern" in der Zeile "Du übst gerade": zu den Einstellungen springen und sie kurz aufleuchten lassen */
  const focusBtn = document.getElementById("focus-change");
  const settings = document.getElementById("settings-panel");
  if(focusBtn && settings){
    focusBtn.addEventListener("click", () => {
      const top = settings.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo(0, Math.max(0, top));   // direkter Sprung: sanftes Scrollen wird nicht überall zuverlässig ausgeführt
      settings.classList.remove("flash"); void settings.offsetWidth; settings.classList.add("flash");
    });
  }

  /* ---------- Auto-Weiter ----------
     Nach einer Antwort geht es von selbst weiter. Der Weiter-Knopf füllt sich dabei
     sichtbar (Countdown); wer schneller will, tippt ihn einfach an.
     Aufruf aus den Seiten: autoAdvance(knopf, millisekunden) */
  let autoTimer = null;
  window.AUTO_DELAY = { ok: 1000, wrong: 2400, long: 3600 };
  window.autoAdvance = function(btn, ms){
    clearTimeout(autoTimer);
    if(!btn) return;
    btn.style.setProperty("--auto-ms", ms + "ms");
    btn.classList.remove("auto-run");
    void btn.offsetWidth;                 // Animation neu starten
    btn.classList.add("auto-run");
    const id = setTimeout(() => {
      /* nur auslösen, wenn der Knopf noch angezeigt wird (Karte nicht gewechselt) */
      if(btn.isConnected && btn.offsetParent !== null && !btn.disabled) btn.click();
    }, ms);
    autoTimer = id;
    /* nur DIESEN Countdown stoppen — der Klick kann schon einen neuen gestartet haben */
    btn.addEventListener("click", () => { clearTimeout(id); btn.classList.remove("auto-run"); }, { once: true });
  };
  window.cancelAutoAdvance = function(){ clearTimeout(autoTimer); };

  /* ---------- 3) Web-App installieren ---------- */
  if("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")){
    /* Neue Version veröffentlicht? Dann übernimmt der neue Service Worker die Seite
       ("controllerchange") — wir laden dann EINMAL neu, damit niemand eine alte,
       zwischengespeicherte Fassung sieht. Beim allerersten Besuch (noch kein
       Service Worker aktiv) wird nicht neu geladen. */
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false, touched = false;
    ["pointerdown", "keydown"].forEach(t => window.addEventListener(t, () => { touched = true; }, { once: true, capture: true }));
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if(!hadController || reloading || touched) return;   // nicht mitten in der Übung neu laden
      reloading = true;
      location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then(reg => reg.update())        // gleich nach einer neuen Version schauen
        .catch(() => {});
    });
  }

  const DISMISS_KEY = "app_install_dismissed_at";
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const ua = navigator.userAgent || "";
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferredPrompt = null;

  function recentlyDismissed(){
    try{ const t = Number(localStorage.getItem(DISMISS_KEY) || 0); return Date.now() - t < 14 * 864e5; }catch(e){ return false; }
  }
  const SHARE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Teilen" style="vertical-align:-3px"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';

  function showInstallBanner(force){
    if(isStandalone || (!force && recentlyDismissed()) || document.getElementById("install-banner")) return;
    if(!deferredPrompt && !isIOS) return;
    const el = document.createElement("div");
    el.id = "install-banner";
    el.className = "install-banner";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "App installieren");
    const text = deferredPrompt
      ? "<b>Als App installieren</b><span>Mit eigenem Icon auf dem Startbildschirm – schneller da, funktioniert auch offline.</span>"
      : "<b>Als App aufs iPhone holen</b><span>Tippe unten in Safari auf " + SHARE_ICON + " <b>Teilen</b> und dann auf <b>„Zum Home-Bildschirm“</b>.</span>";
    el.innerHTML =
      '<img src="icons/icon-192.png" alt="" width="44" height="44">' +
      '<div class="ib-text">' + text + "</div>" +
      '<div class="ib-actions">' +
        (deferredPrompt ? '<button type="button" class="ib-install">Installieren</button>' : "") +
        '<button type="button" class="ib-close" aria-label="Hinweis schließen">' + (deferredPrompt ? "Später" : "OK") + "</button>" +
      "</div>";
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    const close = () => {
      try{ localStorage.setItem(DISMISS_KEY, String(Date.now())); }catch(e){}
      el.classList.remove("show");
      setTimeout(() => el.remove(), 250);
    };
    el.querySelector(".ib-close").addEventListener("click", close);
    const inst = el.querySelector(".ib-install");
    if(inst) inst.addEventListener("click", async () => {
      if(!deferredPrompt) return close();
      deferredPrompt.prompt();
      try{ await deferredPrompt.userChoice; }catch(e){}
      deferredPrompt = null;
      el.remove();
      refreshFooterLink();
    });
  }

  /* dauerhafter Link im Seitenfuß, damit man es auch später noch findet */
  function refreshFooterLink(){
    const footer = document.querySelector("footer");
    if(!footer) return;
    let link = document.getElementById("install-link");
    const available = !isStandalone && (deferredPrompt || isIOS);
    if(!available){ if(link) link.remove(); return; }
    if(!link){
      link = document.createElement("button");
      link.type = "button";
      link.id = "install-link";
      link.className = "install-link";
      link.innerHTML = '<img src="icons/favicon-32.png" alt="" width="18" height="18"> App installieren';
      link.addEventListener("click", () => showInstallBanner(true));
      footer.insertBefore(link, footer.firstChild);
    }
  }

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    refreshFooterLink();
    setTimeout(() => showInstallBanner(false), 1500);
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const b = document.getElementById("install-banner"); if(b) b.remove();
    refreshFooterLink();
  });
  if(isIOS && !isStandalone){
    refreshFooterLink();
    setTimeout(() => showInstallBanner(false), 2500);
  }
})();

/* ---------- Tastatur (PC) ----------
   1–9        Antwort Nr. … wählen (Multiple Choice, Rollen beim Analysieren,
              Wörter beim Satz bauen und Fehler finden; Karteikarte: 1 = Nochmal, 2 = Kenn ich)
   Enter      Weiter / Prüfen (der sichtbare Haupt-Knopf)
   ← / →      Analysieren: nächstes / vorheriges Wort (Satz läuft von rechts nach links)
   Rücktaste  Satz bauen: letztes Wort zurücknehmen
   Auf Geräten mit Maus stehen kleine Ziffern an den Antwort-Knöpfen. */
(function(){
  var css = document.createElement("style");
  css.textContent =
    "[data-kbd]{position:relative}" +
    "[data-kbd]::after{content:attr(data-kbd);position:absolute;top:3px;left:5px;font:600 .62rem/1 var(--font-ui,system-ui,sans-serif);" +
    "color:var(--text-dim,#999);opacity:.75;direction:ltr;pointer-events:none}" +
    "@media (hover:none),(pointer:coarse){[data-kbd]::after{display:none}}";
  document.head.appendChild(css);

  function visible(el){
    return el && !el.disabled && el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden";
  }
  function overlayOpen(){ return !!document.querySelector(".end-overlay.show, .sheet-overlay.show"); }
  /* die Knöpfe, die gerade per Ziffer wählbar sind (erste nicht-leere Gruppe) */
  var GROUPS = ["#flash-actions button", ".opt-btn", "#role-row .role-btn", "#build-pool .pool-word", "#word-row .word-btn"];
  function choices(){
    for(var i = 0; i < GROUPS.length; i++){
      var l = Array.prototype.filter.call(document.querySelectorAll(GROUPS[i]), visible);
      if(l.length) return l;
    }
    return [];
  }
  /* Ziffern an die Knöpfe schreiben (nach jeder Änderung der Seite, gebündelt) */
  var pending = false;
  function label(){
    pending = false;
    var now = choices().slice(0, 9);
    document.querySelectorAll("[data-kbd]").forEach(function(b){ if(now.indexOf(b) < 0) b.removeAttribute("data-kbd"); });
    now.forEach(function(b, i){ if(b.getAttribute("data-kbd") !== String(i + 1)) b.setAttribute("data-kbd", String(i + 1)); });
  }
  function schedule(){ if(!pending){ pending = true; requestAnimationFrame(label); } }
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "disabled", "class", "hidden"] });
  schedule();

  /* Nach einem Mausklick den Fokus vom Knopf nehmen, sonst würde Enter diesen Knopf nochmal auslösen */
  document.addEventListener("click", function(e){
    if(e.detail > 0){ var b = e.target.closest && e.target.closest("button"); if(b) setTimeout(function(){ if(document.activeElement === b) b.blur(); }, 0); }
  }, true);

  document.addEventListener("keydown", function(e){
    if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    var t = e.target;
    if(t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return;
    if(overlayOpen()) return;
    var onButton = t && t.closest && t.closest("button, a");

    var d = /^Digit([1-9])$/.exec(e.code) || /^Numpad([1-9])$/.exec(e.code);
    if(d){
      var list = choices(), b = list[+d[1] - 1];
      if(!b) return;
      e.preventDefault();
      var isRole = b.classList.contains("role-btn");
      b.click();
      /* Analysieren: nach der Rolle gleich zum nächsten Wort ohne Rolle */
      if(isRole) setTimeout(function(){ moveWord(1, true); }, 0);
      return;
    }
    if(e.key === "Enter" && !onButton){
      var next = Array.prototype.filter.call(document.querySelectorAll(".next-btn"), function(x){ return visible(x) && x.id !== "flash-flip-btn"; })[0];
      if(next){ e.preventDefault(); next.click(); }
      return;
    }
    if((e.key === "ArrowLeft" || e.key === "ArrowRight") && document.querySelector("#role-row .role-btn") && document.querySelector("#word-row .word-btn")){
      e.preventDefault();
      moveWord(e.key === "ArrowLeft" ? 1 : -1, false);
      return;
    }
    if(e.key === "Backspace"){
      var ans = Array.prototype.filter.call(document.querySelectorAll("#build-answer .word-btn"), visible);
      if(ans.length){ e.preventDefault(); ans[ans.length - 1].click(); }
    }
  });
  /* Analysieren: Wort-Auswahl verschieben. onlyOpen = zum nächsten Wort, das noch keine Rolle hat */
  function moveWord(step, onlyOpen){
    var words = Array.prototype.filter.call(document.querySelectorAll("#word-row .word-btn"), visible);
    if(!words.length) return;
    var cur = words.findIndex(function(w){ return w.classList.contains("selected"); });
    var len = words.length;
    for(var n = 1; n <= len; n++){
      var i = cur < 0 ? (step > 0 ? n - 1 : len - n) : ((cur + step * n) % len + len) % len;
      if(i === cur) return;                                   /* einmal rum, nichts gefunden */
      if(onlyOpen && words[i].querySelector(".w-role")) continue;
      words[i].click();
      return;
    }
  }
})();

/* Sprechen-Knopf: nur sichtbar, wenn dieser Browser ihn freigeschaltet hat
   (einmalig die Seite mit ?sprechen=an öffnen, ?sprechen=aus nimmt ihn weg).
   Der Sprechtrainer selbst läuft nur auf dem eigenen PC (127.0.0.1) und liegt nicht im Netz. */
(function(){
  try{
    const m = location.search.match(/[?&]sprechen=(an|aus)/);
    if(m){ if(m[1] === "an") localStorage.setItem("sprechen", "1"); else localStorage.removeItem("sprechen"); }
    if(localStorage.getItem("sprechen") !== "1") return;
    const box = document.querySelector(".tr-topbar .nav-links");
    if(!box || box.querySelector(".nav-sprechen")) return;
    const a = document.createElement("a");
    a.className = "nav-sprechen";
    a.href = "http://127.0.0.1:8791/";
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Sprechen</span>';
    box.appendChild(a);
  }catch(e){}
})();
