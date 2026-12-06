// Baut aus lang/src/<teil>.js die Wörterbücher lang/tr-<teil>.js und lang/en-<teil>.js
// Aufruf: node lang/build.js
const fs = require("fs"), path = require("path");
const PARTS = ["ui", "vocab", "grammatik", "plural", "seiten"];
for (const part of PARTS) {
  /* Quelle: src/<teil>.js und optional src/<teil>-*.js (bei großen Teilen aufgeteilt) */
  const files = fs.readdirSync(path.join(__dirname, "src")).filter(f => f === part + ".js" || (f.startsWith(part + "-") && f.endsWith(".js"))).sort();
  const rows = [].concat(...files.map(f => require(path.join(__dirname, "src", f))));
  const tr = {}, en = {};
  for (const r of rows) {
    if (!Array.isArray(r) || r.length < 3) throw new Error(part + ": Zeile kaputt: " + JSON.stringify(r));
    if (r[1]) tr[r[0]] = r[1];
    if (r[2]) en[r[0]] = r[2];
  }
  const head = "/* automatisch erzeugt aus lang/src/" + part + ".js – nicht von Hand ändern (node lang/build.js) */\n";
  fs.writeFileSync(path.join(__dirname, "tr-" + part + ".js"), head + "I18N.add(\"tr\", " + JSON.stringify(tr, null, 0) + ");\n");
  fs.writeFileSync(path.join(__dirname, "en-" + part + ".js"), head + "I18N.add(\"en\", " + JSON.stringify(en, null, 0) + ");\n");
  console.log(part, rows.length);
}
