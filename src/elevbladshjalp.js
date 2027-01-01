// Kortskrift för elevblad. "id=ord" är en bild med text under, | skiljer delar, / skiljer celler i en tabell.
const del = (t) => t.split("|").map(x => x.trim());
const bild = (t) => t.split(",").map(x => x.split("=").map(y => y.trim()));
export const V = (fraga, t) => ({ typ: "valj", fraga, bilder: bild(t) });
export const K = (fraga, rutor, t) => ({ typ: "klistra", fraga, rutor: del(rutor), kort: bild(t) });
export const X = (fraga, kol, t) => ({ typ: "kryss", fraga, kol: del(kol), rader: del(t) });
export const R = (t) => ({ typ: "ringa", rader: del(t).map(x => { const [f, b] = x.split("::"); return [f, bild(b)]; }) });
export const Tb = (fraga, kol, t, lag) => ({ typ: "tabell", fraga, kol: del(kol), rader: del(t).map(r => r.split("/").map(c => c.trim())), lag });
export const S = (antal, t) => ({ typ: "skriv", antal, rader: del(t) });
export const F = (fraga, bank, t) => ({ typ: "fyll", fraga, bank: bank ? bank.split(",") : [], rader: t ? del(t) : [] });
export const P = (id, t) => ({ typ: "text", bild: id, stycken: del(t).map(x => x.split("::")) });
export const Ri = (fraga, t) => ({ typ: "rita", fraga, rutor: del(t) });
export const M = (fraga, t) => ({ typ: "monster", fraga, rader: del(t) }); // c cirkel, f fyrkant, t triangel, _ tom ruta
export const L = (fraga, ...rader) => ({ typ: "streck", fraga, rader }); // centimeter
export const I = (text) => ({ typ: "info", text });
export const B = (gor, ...delar) => ({ gor: del(gor).map(x => x.split("=")), delar });
export const T = (...delar) => B("titta=Titta|hand=Visa vad du väljer|lim=Klistra", ...delar);
export const o = (mal, T, G, U, fT, fG, fU, fakta, kalla) => ({ mal, T, G, U, facit: { T: del(fT), G: del(fG), U: del(fU) }, fakta: del(fakta), kalla });
export const D = (fraga, t) => ({ typ: "gora", fraga, bilder: bild(t) }); // bilder med en ruta att kryssa när det är gjort
