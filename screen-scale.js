/* Full-HD als Maßstab
   Die Seite soll auf jedem Bildschirm so wirken wie bei 1920 px Breite.
   - Bis 1920 px Fensterbreite bleibt alles unverändert (Handy, Tablet, Laptop, Full HD).
   - Breitere Fenster werden gleichmäßig vergrößert: Faktor = Breite / 1920, höchstens 2.
   - Umsetzung über CSS zoom auf <html>. Dieses Skript lädt direkt nach dem
     viewport-meta, damit beim Laden nichts springt.
   - zoom vergrößert auch vh/vw. Deshalb bekommt jede CSS-Regel mit vh/vw/vmin/vmax
     (auch dvh/svh/lvh …) direkt dahinter eine Kopie mit demselben Selektor, in der
     jede dieser Einheiten durch den Faktor geteilt wird:
       calc(100vh / var(--nbk-screen-scale))
     So bleibt die Kaskade gleich, und „volle Bildschirmhöhe“ ragt nicht über den Rand.
     Später nachgeladene Stylesheets werden ebenfalls korrigiert. */
(function(){
  var BASE = 1920, MAX = 2;
  var root = document.documentElement;
  var UNIT = /(-?(?:\d+\.?\d*|\.\d+))((?:d|s|l)?(?:vh|vw|vmin|vmax))\b/g;
  var HAS_UNIT = /\d(?:d|s|l)?(?:vh|vw|vmin|vmax)\b/;

  function apply(){
    var w = window.innerWidth || root.clientWidth || BASE;
    var s = Math.min(MAX, Math.max(1, w / BASE));
    s = Math.round(s * 1000) / 1000;
    root.style.setProperty("--nbk-screen-scale", String(s));
    root.style.zoom = s === 1 ? "" : String(s);
  }

  /* ---------- vh/vw-Korrektur in den Stylesheets ---------- */
  var done = new WeakSet();     // schon bearbeitete Stylesheets
  var copies = new WeakSet();   // selbst eingefügte Regeln

  function fixValue(v){
    return v.replace(UNIT, function(_, num, unit){ return "calc(" + num + unit + " / var(--nbk-screen-scale, 1))"; });
  }
  function fixRules(list){
    if(!list) return;
    for(var i = list.length - 1; i >= 0; i--){
      var rule = list[i];
      if(copies.has(rule)) continue;
      if(rule.cssRules && !rule.selectorText){ fixRules(rule.cssRules); continue; }   // @media, @supports …
      if(!rule.style || !rule.selectorText) continue;
      var decls = [];
      for(var j = 0; j < rule.style.length; j++){
        var prop = rule.style[j];
        var val = rule.style.getPropertyValue(prop);
        if(!HAS_UNIT.test(val)) continue;
        var prio = rule.style.getPropertyPriority(prop);
        decls.push(prop + ":" + fixValue(val) + (prio ? " !important" : ""));
      }
      if(!decls.length) continue;
      var parent = rule.parentRule || rule.parentStyleSheet;
      try{
        parent.insertRule(rule.selectorText + "{" + decls.join(";") + "}", i + 1);
        copies.add((parent.cssRules || [])[i + 1]);
      }catch(e){ /* ungültige Regel – überspringen */ }
    }
  }
  function fixSheets(){
    for(var i = 0; i < document.styleSheets.length; i++){
      var sheet = document.styleSheets[i];
      if(done.has(sheet)) continue;
      var rules;
      try{ rules = sheet.cssRules; }catch(e){ done.add(sheet); continue; }   // fremde Domain (z. B. Google Fonts)
      if(!rules) continue;
      done.add(sheet);
      fixRules(rules);
    }
  }

  apply();
  window.addEventListener("resize", apply);
  document.addEventListener("DOMContentLoaded", fixSheets);
  window.addEventListener("load", fixSheets);
  /* nachgeladene <link>/<style> */
  new MutationObserver(function(muts){
    muts.forEach(function(m){
      m.addedNodes.forEach(function(n){
        if(n.nodeName === "STYLE") setTimeout(fixSheets, 0);
        else if(n.nodeName === "LINK" && /stylesheet/i.test(n.rel)) n.addEventListener("load", fixSheets);
      });
    });
  }).observe(root, { childList: true, subtree: true });
  /* Stylesheets, die schon im <head> stehen, sobald sie geladen sind */
  document.addEventListener("load", function(e){ if(e.target && e.target.nodeName === "LINK") fixSheets(); }, true);
})();
