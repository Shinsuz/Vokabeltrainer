/* Haraket ein-/ausblenden – für Grammatik- und Plural-Seite.
   - Schalter: jedes <input class="harakat-checkbox"> (an = Haraket zeigen). Alle
     Schalter einer Seite sind gekoppelt; die Wahl wird gespeichert ("harakat_v1").
   - Entfernt die Vokalzeichen nur in den Übungsbereichen (ROOTS), nicht in den
     Regel-Erklärungen. Der Originaltext bleibt gemerkt und kommt beim Einschalten zurück.
   - Würden Antworten ohne Haraket gleich aussehen (z. B. الْبَيْتُ / الْبَيْتَ bei
     Endungs-Aufgaben), bleibt diese Aufgabe mit Haraket – sonst wäre sie nicht lösbar.
   - Elemente mit data-keep-harakat behalten ihre Haraket immer.
   - Seitenlogik darf Antworten nicht über innerText vergleichen (der ist ohne Haraket),
     sondern über data-val. */
(function(){
  var KEY = "harakat_v1";
  var RE = /[ً-ْٖ-ٰٟۖ-ۭ]/g;
  var ROOTS = "#card, #plural-card, #formen-card, #dual-card, #dual-list, #plural-overview";
  var show = true;
  try{ show = localStorage.getItem(KEY) !== "0"; }catch(e){}
  var orig = new WeakMap();   /* Textknoten -> Originaltext mit Haraket */

  function strip(s){ return String(s).replace(RE, ""); }
  function has(s){ RE.lastIndex = 0; var r = RE.test(s); RE.lastIndex = 0; return r; }
  /* Originaltext eines Elements (auch wenn es gerade ohne Haraket angezeigt wird) */
  function origText(el){
    if(el.dataset && el.dataset.val != null) return el.dataset.val;
    return textNodes(el).map(function(n){ return orig.has(n) ? orig.get(n) : n.nodeValue; }).join("");
  }
  /* Gleich aussehende Antworten ohne Haraket? -> Haraket in dieser Aufgabe lassen */
  function needsHarakat(root){
    var seen = {}, opts = root.querySelectorAll(".opt-btn");
    for(var i = 0; i < opts.length; i++){
      var full = origText(opts[i]);
      if(!has(full)) continue;
      var k = strip(full).replace(/\s+/g, "");
      if(!k || seen[k]) return true;
      seen[k] = 1;
    }
    return false;
  }
  function textNodes(root){
    var out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    for(var n = w.nextNode(); n; n = w.nextNode()) out.push(n);
    return out;
  }
  function stripNode(n){
    if(n.parentNode && n.parentNode.closest && n.parentNode.closest("[data-keep-harakat]")) return;
    var v = n.nodeValue;
    if(!has(v)) return;
    orig.set(n, v);
    n.nodeValue = strip(v);
  }
  function restoreNode(n){
    if(!orig.has(n)) return;
    var o = orig.get(n);
    if(n.nodeValue === strip(o)) n.nodeValue = o;   /* nur, wenn die Seite den Text nicht inzwischen geändert hat */
    orig.delete(n);
  }
  function apply(root){
    var nodes = textNodes(root);
    if(show || needsHarakat(root)) nodes.forEach(restoreNode);
    else nodes.forEach(stripNode);
  }
  function applyAll(){ document.querySelectorAll(ROOTS).forEach(apply); }

  /* Änderungen gebündelt verarbeiten */
  var dirty = new Set(), queued = false;
  function queue(root){
    dirty.add(root);
    if(queued) return;
    queued = true;
    Promise.resolve().then(function(){
      queued = false;
      var list = Array.from(dirty); dirty.clear();
      list.forEach(function(r){ if(r.isConnected) apply(r); });
    });
  }
  new MutationObserver(function(muts){
    for(var i = 0; i < muts.length; i++){
      var t = muts[i].target, el = t.nodeType === 1 ? t : t.parentNode;
      var root = el && el.closest && el.closest(ROOTS);
      if(root) queue(root);
      else if(el && el.querySelectorAll) el.querySelectorAll(ROOTS).forEach(queue);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  /* Schalter */
  function sync(){
    document.querySelectorAll("input.harakat-checkbox").forEach(function(c){ c.checked = show; });
  }
  document.addEventListener("change", function(e){
    if(!e.target.classList || !e.target.classList.contains("harakat-checkbox")) return;
    show = e.target.checked;
    try{ localStorage.setItem(KEY, show ? "1" : "0"); }catch(err){}
    sync();
    applyAll();
    try{ if(window.Sound && Sound.click) Sound.click(); }catch(err){}
  });
  function init(){ sync(); applyAll(); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.Harakat = { shown: function(){ return show; }, strip: strip };
})();
