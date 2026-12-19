/* Übersetzt die Lerninhalte (vocab.js, main.js, plural-saetze.js) direkt in
   den Daten, bevor das Seitenskript sie benutzt. Nur bei TR/EN aktiv.
   Wird NACH den Datendateien und VOR dem Seitenskript geladen.
   - Ersetzt nur Texte, die im Wörterbuch stehen (I18N.t); Rest bleibt Deutsch.
   - Schlüssel, die die Logik steuert (tags, role, categories, Arabisch …),
     werden nie angefasst.
   - Der deutsche Originaltext von Fragen/Aussagen bleibt in _key erhalten,
     damit der Lernfortschritt beim Sprachwechsel nicht verloren geht.
   - Das deutsche Original von Vokabeln bleibt in _de (für die
     Nomen-Erkennung ein/der/die/das). */
(function(){
  if(!window.I18N || I18N.lang === "de") return;
  var SKIP = { arabic: 1, text: 1, tags: 1, role: 1, roles: 1, categories: 1, key: 1, id: 1,
               type: 1, kind: 1, plural: 1, satz: 1, options: 1, blank: 1, stem: 1, ar: 1,
               lesson: 1, lektion: 1, gruppe: 1, _key: 1, _de: 1, color: 1, icon: 1,
               levels: 1, pluralType: 1, art: 1, regel: 1, derived: 1, src: 1 };   /* Steuerwerte, keine Anzeige-Texte */
  function hasLatin(s){ return /[A-Za-zÄÖÜäöüß]/.test(s); }
  function walk(o, depth){
    if(!o || typeof o !== "object" || depth > 12) return;
    if(Array.isArray(o)){
      for(var i = 0; i < o.length; i++){
        if(typeof o[i] === "string"){ if(hasLatin(o[i])) o[i] = I18N.t(o[i]); }
        else walk(o[i], depth + 1);
      }
      return;
    }
    if(typeof o.question === "string" && !o._key) o._key = o.question;
    else if(typeof o.statement === "string" && !o._key) o._key = o.statement;
    if(typeof o.german === "string" && !o._de) o._de = o.german;
    for(var k in o){
      if(!Object.prototype.hasOwnProperty.call(o, k) || SKIP[k]) continue;
      var v = o[k];
      if(typeof v === "string"){ if(hasLatin(v)) o[k] = I18N.t(v); }
      else if(v && typeof v === "object") walk(v, depth + 1);
    }
  }
  function tryWalk(name){ try{ var v = window[name] || eval(name); walk(v, 0); }catch(e){} }
  ["LESSONS", "SATZANALYSE", "SATZANALYSE_LABELS", "GRAMMATIK_THEMEN", "PLURAL_SAETZE",
   "PERSONEN_FORMEN", "VERB_FORMEN", "DUAL_SAETZE", "DUAL_FORMEN"].forEach(tryWalk);
})();
