// Kortform för lektionerna i den här mappen. "|" skiljer punkter åt och "::" skiljer delarna i en punkt.
// behov står i samma ordning som i behov.js: kommunikation, tydlighet, fokus, rörelse, syn och hörsel, sinnen, medicin, utmaning.
const d = (t) => t.split("|").map(x => x.trim());
const par = (t) => d(t).map(x => x.split("::").map(y => y.trim()));
const bilder = (t) => t.split(",").map(x => { const [id, ord] = x.trim().split("="); return [id, ord || id]; });
const BEHOVSORDNING = ["kommunikation", "tydlighet", "fokus", "rorelse", "synhorsel", "sinnen", "medicin", "utmaning"];

export const n = (mal, gor, sag, minska, visar) => ({ mal, gor: d(gor), sag, minska, visar: d(visar) });

function blad(t, lektion) {
  return d(t).map((x, i) => {
    const [typ, titel, rest = "", info = ""] = x.split("::").map(y => y.trim());
    const b = { id: `${lektion}-${i + 1}`, typ, titel };
    if (typ === "cirklar" && rest) b.info = rest;
    if (typ === "stora") b.kort = bilder(rest);
    else if (typ === "lista") b.rader = bilder(rest);
    else if (typ === "text") b.kort = rest.split("/").map(y => y.trim());
    else if (typ === "mall") b.rader = rest.split("/").map(y => y.trim());
    else if (typ === "lat") { b.antal = Number(rest); b.info = info; }
    else if (typ === "prislista") b.antal = Number(rest);
    else if (typ === "tabellrubrik") b.kolumner = rest.split("/").map(y => y.trim());
    else { b.data = rest; b.info = info; }
    return b;
  });
}

export function lektion(o) {
  const gang = par(o.gang).map(([min, rubrik, text]) => ({ min: Number(min), rubrik, text }));
  return {
    id: o.id, stadium: o.stadium, version: "1.0", datum: "2027-01-01", rubrik: o.rubrik, bild: o.bild, minuter: gang.reduce((s, g) => s + g.min, 0),
    mal: o.mal, karna: o.karna, upplagg: o.upplagg, lgra: { rubriker: d(o.lgra[0]), innehall: o.lgra[1] },
    material: d(o.material), forbered: d(o.forbered), sakerhet: d(o.sakerhet), gang, serie: d(o.serie),
    nivaer: { "Tidig utvecklingsnivå": o.T, "Grundläggande": o.G, "Utvecklad": o.U },
    akk: { ord: o.ord.split(",").map(x => x.trim()), tips: d(o.tips) }, assistent: { gor: d(o.gor), undvik: d(o.undvik) },
    schema: bilder(o.schema), kort: bilder(o.kort), blad: blad(o.blad, o.id),
    behov: Object.fromEntries(BEHOVSORDNING.map((b, i) => [b, d(o.behov[i])])),
    omda: par(o.omda), vidare: d(o.vidare),
  };
}
