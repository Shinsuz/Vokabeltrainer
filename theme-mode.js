/* Heller / dunkler Modus
   - Wahl wird in localStorage gespeichert (Standard: dunkel).
   - Lädt im <head>, damit die Seite nicht erst dunkel aufblitzt.
   - Setzt <html data-theme="light">; die Farben stehen in theme.css.
   - Baut den Umschalter (☀/☾) oben rechts in die Leiste .tr-topbar ein. */
(function(){
  var KEY = "theme_mode_v1", root = document.documentElement;
  var BG = { light: "#e9dfcb", dark: "#0e0a07" };
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function current(){ return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function syncMeta(){
    var m = document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute("content", BG[current()]);
  }
  function syncBtn(){
    var b = document.getElementById("theme-toggle");
    if(!b) return;
    var light = current() === "light";
    b.textContent = light ? "☾" : "☀";
    b.title = light ? "Dunkler Modus" : "Heller Modus";
    b.setAttribute("aria-label", b.title);
  }
  function apply(mode){
    if(mode === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    syncMeta(); syncBtn();
  }
  apply(saved());

  window.ThemeMode = {
    get: current,
    set: function(mode){
      try{ localStorage.setItem(KEY, mode); }catch(e){}
      apply(mode);
      document.dispatchEvent(new CustomEvent("themechange", { detail: mode }));
    },
    toggle: function(){ this.set(current() === "light" ? "dark" : "light"); }
  };

  function addButton(){
    syncMeta();
    var bar = document.querySelector(".tr-topbar");
    if(!bar || document.getElementById("theme-toggle")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.id = "theme-toggle";
    b.className = "icon-btn theme-toggle";
    b.addEventListener("click", function(){
      /* Hell/Dunkel weich überblenden, wo der Browser das kann */
      if(document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(function(){ window.ThemeMode.toggle(); }).ready.catch(function(){});
      else window.ThemeMode.toggle();
    });
    bar.appendChild(b);
    syncBtn();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", addButton);
  else addButton();
})();
