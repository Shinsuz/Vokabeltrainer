/* Sprache der Oberfläche: Deutsch (Standard), Türkisch, Englisch
   - Wahl in localStorage ("lang_v1"); Umschalten lädt die Seite neu.
   - Lädt im <head>. Für TR/EN werden die Wörterbücher lang/<sprache>-*.js
     synchron nachgeladen (document.write, nur während die Seite noch lädt).
   - Wörterbuch = { "deutscher Text": "Übersetzung" }. Fehlt ein Eintrag,
     bleibt der deutsche Text stehen.
   - Inhalte aus vocab.js / main.js / plural-saetze.js übersetzt i18n-data.js
     direkt in den Daten (vor dem Seitenskript).
   - Alles, was die Seiten selbst als Text ins HTML schreiben, übersetzt hier
     ein MutationObserver: Textknoten und Attribute (placeholder, title,
     aria-label), deren Text genau einem Schlüssel entspricht. Schlüssel mit
     {} sind Muster ("{} von {} richtig"), {} steht für beliebigen Text.
     Elemente mit gemischtem Inhalt (Text + <b> usw.) können auch als ganzes
     innerHTML einen Schlüssel haben.
   - Der Umschalter (DE/TR/EN) kommt in die Leiste .tr-topbar. */
(function(){
  var KEY = "lang_v1", root = document.documentElement;
  var LANGS = { de: "Deutsch", tr: "Türkçe", en: "English" };
  var PARTS = ["ui", "vocab", "grammatik", "plural", "seiten"];
  var VERSION = 14;
  var lang = "de";
  try{ lang = localStorage.getItem(KEY) || "de"; }catch(e){}
  if(!LANGS[lang]) lang = "de";
  root.setAttribute("lang", lang);
  if(lang !== "de") root.setAttribute("data-lang", lang);

  var dict = Object.create(null), vals = Object.create(null), patterns = [], htmlKeys = false;
  function norm(s){ return String(s).replace(/\s+/g, " ").trim(); }
  function escRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  window.I18N = {
    lang: lang,
    names: LANGS,
    /* Wörterbuch-Dateien rufen I18N.add("tr", { ... }) auf */
    add: function(l, entries){
      if(l !== lang) return;
      for(var k in entries){
        var nk = norm(k), v = entries[k];
        if(!nk || v == null || v === "") continue;
        vals[norm(v)] = 1;
        if(nk.indexOf("{}") >= 0){
          var parts = nk.split("{}").map(escRe);
          patterns.push({ re: new RegExp("^" + parts.join("(.+?)") + "$"), out: v, w: nk.replace(/\{\}/g, "").length });
          patterns.sort(function(x, y){ return y.w - x.w; });   /* genauere Muster zuerst */
        } else {
          dict[nk] = v;
          if(nk.indexOf("<") >= 0) htmlKeys = true;
        }
      }
    },
    has: function(s){ return lang !== "de" && norm(s) in dict; },
    /* t("Text") -> Übersetzung oder der Text selbst */
    t: function(s){
      if(lang === "de" || s == null) return s;
      var n = norm(s);
      if(!n) return s;
      if(n in dict) return dict[n];
      for(var i = 0; i < patterns.length; i++){
        var m = patterns[i].re.exec(n);
        if(m){
          var j = 1;
          return patterns[i].out.replace(/\{\}/g, function(){ var x = m[j++]; return x == null ? "" : I18N.t(x); });
        }
      }
      return s;
    }
  };
  window.t = window.I18N.t;

  window.Lang = {
    get: function(){ return lang; },
    set: function(l){
      if(!LANGS[l]) return;
      try{ localStorage.setItem(KEY, l); }catch(e){}
      location.reload();
    }
  };

  if(lang === "de") { addSelectWhenReady(); return; }

  if(document.readyState === "loading"){
    var base = "";
    var me = document.currentScript && document.currentScript.src;
    if(me) base = me.replace(/[^\/]*$/, "");
    PARTS.forEach(function(p){
      document.write('<script src="' + base + 'lang/' + lang + '-' + p + '.js?v=' + VERSION + '"><\/script>');
    });
  }

  /* ---------- DOM übersetzen ----------
     Sammelmodus (nur zum Pflegen der Wörterbücher): localStorage "i18n_collect" = "1"
     -> fehlende Texte landen in window.__i18nMissing (Text) und __i18nMissingHtml */
  var COLLECT = false;
  try{ COLLECT = localStorage.getItem("i18n_collect") === "1"; }catch(e){}
  var missT = window.__i18nMissing = new Set(), missH = window.__i18nMissingHtml = new Set();
  try{ JSON.parse(localStorage.getItem("i18n_missing") || "[]").forEach(function(x){ missT.add(x); });
       JSON.parse(localStorage.getItem("i18n_missing_html") || "[]").forEach(function(x){ missH.add(x); }); }catch(e){}
  var saveT = null;
  function addMiss(set, x){
    if(set.has(x)) return;
    set.add(x);
    clearTimeout(saveT);
    saveT = setTimeout(function(){
      try{ localStorage.setItem("i18n_missing", JSON.stringify(Array.from(missT)));
           localStorage.setItem("i18n_missing_html", JSON.stringify(Array.from(missH))); }catch(e){}
    }, 300);
  }
  var loopGuard = new WeakMap();
  var INLINE = /^(B|I|EM|STRONG|SMALL|SPAN|BDI|KBD|BR|A|CODE|SUP|SUB|U|MARK)$/;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];

  function trText(node){
    var v = node.nodeValue;
    if(!v || !/[A-Za-zÄÖÜäöüß]/.test(v)) return;
    var p = node.parentNode;
    if(!p || SKIP[p.nodeName] || (p.closest && p.closest("[data-no-i18n]"))) return;
    var out = I18N.t(v);
    if(out === v && COLLECT && !/^[\s\d.,:;%·–—\-+()\/]*$/.test(v) && !(p.closest && p.closest('[lang="ar"],.ar'))) { if(!(norm(v) in vals)) addMiss(missT, norm(v).replace(/\d+/g, "{}")); }
    if(out !== v){
      /* Schutz: denselben Knoten nicht endlos neu übersetzen (Seite schreibt den Text immer wieder zurück) */
      var g = loopGuard.get(node), cnt = (g && g.w === v) ? g.n + 1 : 1;
      if(cnt > 6){ if(cnt === 7) console.warn("i18n: Schleife bei", JSON.stringify(v), "→", JSON.stringify(out)); loopGuard.set(node, { w: v, n: cnt }); return; }
      var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      if(lead + out + trail === v) return;   /* nur Leerzeichen anders → nichts schreiben (sonst Endlosschleife) */
      node.nodeValue = lead + out + trail;
      loopGuard.set(node, { w: node.nodeValue, n: cnt });
    }
  }
  function trAttrs(el){
    for(var i = 0; i < ATTRS.length; i++){
      var a = el.getAttribute(ATTRS[i]);
      if(a && /[A-Za-zÄÖÜäöüß]/.test(a)){
        var out = I18N.t(a);
        if(out !== a) el.setAttribute(ATTRS[i], out);
        else if(COLLECT && !(norm(a) in vals)) addMiss(missT, norm(a));
      }
    }
  }
  function trElement(el){
    if(SKIP[el.nodeName]) return;
    if(el.closest && el.closest("[data-no-i18n]")) return;
    if(htmlKeys && el.firstElementChild && el.childNodes.length > 1){
      var h = el.innerHTML;
      if(h.length < 2500){
        var n = norm(h);
        if(n in dict){ el.innerHTML = dict[n]; return walkInside(el); }
      }
    }
    if(COLLECT && el.firstElementChild && el.childNodes.length > 1 && /[A-Za-zÄÖÜäöüß]{2}/.test(el.textContent)){
      var inl = true;
      for(var q = el.firstElementChild; q; q = q.nextElementSibling) if(!INLINE.test(q.nodeName)){ inl = false; break; }
      if(inl && el.innerHTML.length < 1500 && !(norm(el.innerHTML) in vals)) addMiss(missH, norm(el.innerHTML));
    }
    trAttrs(el);
    var c = el.firstChild;
    while(c){
      var next = c.nextSibling;
      if(c.nodeType === 3) trText(c);
      else if(c.nodeType === 1) trElement(c);
      c = next;
    }
  }
  function walkInside(el){
    var all = el.querySelectorAll("*");
    for(var i = 0; i < all.length; i++) trAttrs(all[i]);
  }
  function trNode(n){
    if(n.nodeType === 3) trText(n);
    else if(n.nodeType === 1) trElement(n);
  }

  var obs = new MutationObserver(function(list){
    for(var i = 0; i < list.length; i++){
      var m = list[i];
      if(m.type === "childList"){
        for(var j = 0; j < m.addedNodes.length; j++) trNode(m.addedNodes[j]);
      } else if(m.type === "characterData"){
        trText(m.target);
      } else if(m.type === "attributes"){
        var el = m.target, a = el.getAttribute(m.attributeName);
        if(a){ var out = I18N.t(a); if(out !== a) el.setAttribute(m.attributeName, out); }
      }
    }
  });
  obs.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  function fullPass(){
    if(document.title){ var tt = I18N.t(document.title); if(tt !== document.title) document.title = tt; }
    if(document.body) trElement(document.body);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", fullPass);
  else fullPass();
  addSelectWhenReady();

  /* ---------- Umschalter ---------- */
  function addSelectWhenReady(){
    if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", addSelect);
    else addSelect();
  }
  function addSelect(){
    var bar = document.querySelector(".tr-topbar");
    if(!bar || document.getElementById("lang-select")) return;
    var s = document.createElement("select");
    s.id = "lang-select";
    s.className = "lang-select";
    s.setAttribute("data-no-i18n", "");
    s.setAttribute("aria-label", { de: "Sprache", tr: "Dil", en: "Language" }[lang]);
    s.title = s.getAttribute("aria-label");
    ["de", "tr", "en"].forEach(function(l){
      var o = document.createElement("option");
      o.value = l;
      o.textContent = l.toUpperCase();
      o.title = LANGS[l];
      if(l === lang) o.selected = true;
      s.appendChild(o);
    });
    s.addEventListener("change", function(){ window.Lang.set(s.value); });
    var tb = document.getElementById("theme-toggle");
    if(tb && tb.parentNode === bar) bar.insertBefore(s, tb);
    else bar.appendChild(s);
  }
})();
