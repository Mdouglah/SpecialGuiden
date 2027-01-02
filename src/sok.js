// Sökning bland de färdiga lektionerna. Allt sker i lärarens webbläsare, inget skickas.
import { LEKTIONER } from "./lektioner.js";
import { STADIER, forArskurs, passar } from "./arskurser.js";
import { harEgen, egenLektion, rubrik } from "./lag/index.js";

// Ord som lärare kan söka på men som inte står i lektionen
const EXTRA = {
  "ma-klockan": "tid analog", "ma-addition": "addition plus räkna", "ma-subtraktion": "subtraktion minus räkna", "ma-pengar": "ekonomi betala", "hk-pengar": "ekonomi budget", "ma-rum": "lägesord prepositioner", "ma-former": "geometri",
  "no-pubertet": "pubertet mens sex sexualkunskap", "no-granser": "sex samtycke integritet kroppen övergrepp", "no-kanslor": "känslor ilska oro psykisk hälsa", "re-empati": "empati vänner kompis mobbning utanför", "re-etik": "etik moral", "no-vanor": "hälsa sömn mat",
  "toalett": "wc kissa bajsa", "hygien": "tandborstning", "id-hygien": "omklädning ombyte", "pakladning": "klä på sig knappar dragkedja", "ata-dricka": "matsal lunch", "id-vatten": "simma bad sjövett drunkning", "id-forsta-hjalpen": "olycka sår ambulans hlr",
  "bildstod": "akk kommunikation pictogram widgit", "takk": "akk teckenspråk tecken", "digitala-hjalpmedel": "akk talsyntes samtalsapp", "sv-akk": "akk", "digitalt": "nätet sms chatt sociala medier", "te-internet": "wifi nätet", "te-tjanster": "bluff lösenord nätet bank",
  "orientera": "hitta väg", "samhalle": "112 polis brandkår yrken", "so-demokrati": "klassråd elevråd", "sa-val": "politik riksdag", "so-kollektivt": "trafik resa", "so-regler": "brott", "hogtider": "jul påsk eid", "re-hogtider": "jul påsk eid ramadan", "re-tro": "kristendom islam judendom",
  "sv-lasa-ord": "ljuda alfabetet bokstäver", "ordbilder": "helord", "rita-stod": "finmotorik penngrepp", "musik-mar": "lugn oro", "id-vila": "avslappning stress", "utomhus": "skog utflykt friluftsliv", "ga-springa": "grovmotorik", "balans": "grovmotorik", "klippa": "finmotorik", "parla": "finmotorik",
  "fy-el": "elektricitet", "te-lampa": "elektricitet", "fy-maskiner": "hävstång", "no-vader": "årstid klimat", "natur": "årstid", "manader": "årstid", "kallsortering": "sopor miljö", "ke-material": "miljö återvinning",
};
const AMNESORD = { Matematik: "matte", "Idrott och hälsa": "gympa idrott", "Hem- och konsumentkunskap": "hkk hemkunskap", "Svenska som andraspråk": "sva", Biologi: "no", Fysik: "no", Kemi: "no", Historia: "so", Geografi: "so", Religionskunskap: "so", Samhällskunskap: "so" };
const tvatta = (t) => t.toLowerCase().replace(/[^a-zåäöéü0-9+−-]+/g, " ").trim();
const index = {};
function lasIn(stadium) {
  if (index[stadium]) return index[stadium];
  return index[stadium] = Object.entries(LEKTIONER).filter(([n, l]) => passar(n, l, stadium)).map(([nyckel, grund]) => {
    const l = harEgen(grund.id, stadium) ? egenLektion(grund, forArskurs(nyckel, grund, stadium).gor, stadium) : grund;
    return {
      nyckel, id: grund.id, moment: ` ${tvatta(nyckel.split("/")[1])} `, rubrik: ` ${tvatta(rubrik(grund, stadium))} `, amne: ` ${tvatta(nyckel.split("/")[0])} ${AMNESORD[nyckel.split("/")[0]] || ""} ${EXTRA[grund.id] || ""} `,
      ord: ` ${tvatta([l.mal, l.karna, ...l.akk.ord, ...l.kort.map(k => k[1])].join(" "))} `, text: ` ${tvatta([...l.material, ...l.gang.map(g => `${g.rubrik} ${g.text}`)].join(" "))} `,
    };
  });
}
// "klockan" ska hitta "klocka" och "klockor"
const stam = (o) => { const s = o.replace(/(orna|arna|erna|ande|en|et|ar|or|er|na|an|n|a|t)$/, ""); return s.length >= 4 ? s : o; };
// Antal bokstäver som skiljer två ord, för att klara felstavningar
function avstand(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let rad = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const ny = [i]; for (let j = 1; j <= b.length; j++) ny[j] = Math.min(rad[j] + 1, ny[j - 1] + 1, rad[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); rad = ny; }
  return rad[b.length];
}
function poang(post, ord, grovt) {
  let summa = 0;
  for (const o of ord) {
    const nara = (t, x) => grovt && x.length > 3 && t.split(" ").some(y => avstand(x, y) < (x.length > 7 ? 3 : 2));
    const borjar = (t, x) => t.includes(x.length < 3 ? ` ${x} ` : ` ${x}`), s = stam(o);
    const p = borjar(post.rubrik, o) ? 10 : borjar(post.rubrik, s) ? 9 : o.length > 3 && post.rubrik.includes(s) ? 8 : borjar(post.moment, s) || (o.length > 3 && post.moment.includes(s)) ? 7 : borjar(post.amne, s) ? 6 : borjar(post.ord, s) ? 4 : borjar(post.text, s) ? 2 : nara(post.rubrik + post.moment + post.amne, o) ? 1 : 0;
    if (!p) return 0; // alla ord måste finnas
    summa += p;
  }
  return summa;
}
const exakta = (ord, stadium) => rangordna(ord, stadium, false);
function rangordna(ord, stadium, grovt) {
  const sett = new Set(); // samma lektion kan ligga under flera ämnen, men visas en gång
  return lasIn(stadium).map(p => [poang(p, ord, grovt), p]).filter(([p]) => p).sort((a, b) => b[0] - a[0]).filter(([, p]) => !sett.has(p.id) && sett.add(p.id)).map(([, p]) => p.nyckel);
}
// Svarar med lektionerna i vald årskurs och hur många som finns i de andra. Felstavningar provas bara när ordet inte finns någonstans.
export function sok(fraga, stadium) {
  const ord = tvatta(fraga).split(" ").filter(Boolean);
  if (!ord.length || !stadium) return { traffar: [], andra: [] };
  const grovt = !STADIER.some(s => exakta(ord, s.id).length);
  const i = (s) => grovt ? rangordna(ord, s, true) : exakta(ord, s);
  return { traffar: i(stadium), andra: STADIER.filter(s => s.id !== stadium).map(s => [s, i(s.id).length]).filter(([, n]) => n) };
}
