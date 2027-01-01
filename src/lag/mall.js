// Lektionerna skrivna om för årskurs 1–3. "|" skiljer punkter, "::" delar i en punkt och ";;" delar i en nivå.
// y(mål, kärna, material, gång, tidig, grundläggande, utvecklad, använd det på riktigt). Gången: min::rubrik::text::bild=ord.
// Säkerhet, behov, ord och råd till assistenten hämtas från grundlektionen, eftersom de gäller alla åldrar.
const d = (t) => t.split("|").map(x => x.trim());
const VISAR = {
  T: ["Söker sig till saken eller börjar själv", "Är med när du väntar", "Vänder sig bort. Byt sak eller plats, eller gör det kortare"],
  G: ["Gör det själv", "Gör det när du visar eller väntar", "Fastnar. Ta bort ett steg och gör det tillsammans"],
  U: ["Gör det på egen hand och hjälper andra", "Gör det med en påminnelse", "Tröttnar. Gör det kortare eller låt barnet välja"],
};
const MINSKA = { T: "Vänta lite längre innan du hjälper till.", G: "Visa bara bilden och säg inget.", U: "Gå ett steg bort och låt barnet pröva." };
const niva = (k, t) => { const [mal, gor, sag] = t.split(";;").map(x => x.trim()); return { mal, gor: d(gor), sag, minska: MINSKA[k], visar: VISAR[k] }; };

export function y(mal, karna, material, gang, T, G, U, vidare) {
  const steg = d(gang).map(x => x.split("::").map(z => z.trim()));
  return {
    mal: `Idag ska vi ${mal}`, karna, material: d(material),
    gang: steg.map(([min, rubrik, text]) => ({ min: Number(min), rubrik, text })), minuter: steg.reduce((s, g) => s + Number(g[0]), 0),
    schema: [...steg.map(g => g[3].split("=")), ["klar", "Klar"]],
    nivaer: { "Tidig utvecklingsnivå": niva("T", T), "Grundläggande": niva("G", G), "Utvecklad": niva("U", U) },
    vidare: d(vidare),
  };
}
