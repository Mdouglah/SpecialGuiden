// Lektionerna för årskurs 1–3. Här slås den egna texten ihop med det som gäller alla åldrar i grundlektionen.
import omraden from "./omraden.js";
import sprakMatte from "./sprak-matte.js";
import noSoPraktiska from "./no-so-praktiska.js";
import { MELLAN, rubrikMellan, lektionMellan } from "../mellan/index.js";
export const LAG = { ...omraden, ...sprakMatte, ...noSoPraktiska };

// Råd som bara gäller äldre elever tas bort. SAKERT lägger till eller ersätter det som behövs för de yngsta.
const ALDRE = /tonår|små barn|lösenord|låttext|plattång|underskrift|mobilkalender|nakenbild|tågvagn|partipolit|personnummer|begå brott|utsatt för brott|telefonnummer till en trygg|Åka ensam|får gå själv|När eleven får|barnsligt|Hota med polisen|Ropa aldrig i burk|Blås bara i eget|Tung last|Ta fram ett sätt|plåten|magneter|ättik|Massage/i;
const passande = (t) => t.filter(x => !ALDRE.test(x));
const SAKERT = {
  "sv-namn": ["Sprid inte barnens fullständiga namn på nätet.", "Lera och sand ska inte ätas."],
  "en-sanger": ["Ha fri yta och se till att ingen blir yr."],
  "so-regler": ["Peka inte ut något barn som exempel.", "Har ett barn svårt att vänta: gör väntan kort."],
  "so-kollektivt": ["Öva först inomhus. Vid en riktig väg håller varje barn en vuxen i handen.", "Lär ut att alltid hämta en vuxen innan man går över gatan."],
  "orientera": ["Inget barn går själv. En vuxen är med hela vägen.", "Öva också vägen till utrymningsplatsen."],
  "digitalt": ["En vuxen sköter kontot och väljer vem ni skickar till.", "Skicka bara bilder på barn om vårdnadshavare har sagt ja. Vissa barn får aldrig vara på bild.", "Fråga alltid barnet också."],
  "ke-former": ["Salt på is kan ge köldskador på huden. Häll saltet med sked och låt ingen hålla i den salta isen.", "Håll inte is mot huden länge, och inte alls vid nedsatt känsel.", "Isbitar och små leksaker kan fastna i halsen. Frys in stora saker.", "Bara en vuxen visar ånga, på avstånd."],
  "ke-blandningar": ["Smaka inte på det ni blandar, även om det är mat.", "Bikarbonat och citron kan svida i ögonen. En vuxen häller.", "Slut aldrig in bubblor i en flaska med lock."],
  "ke-material": ["Inga vassa kanter eller trasigt glas.", "En vuxen är alltid nära baljan med vatten."],
  "no-vatten": ["En vuxen är alltid nära baljan, även när det bara är lite vatten i den.", "Ljummet vatten räcker. Använd aldrig kokande.", "Isbitar kan fastna i halsen. Torka golvet direkt."],
  "sl-klippa": ["Räck saxen med handtaget först och sitt ner när ni klipper.", "Säkerhetsnålar sköter en vuxen."],
  "sl-sy": ["Använd trubbig plastnål. Räkna nålarna före och efter.", "Snören får aldrig läggas runt halsen."],
  "sl-tra": ["Skyddsglasögon på alla när någon hamrar. Långt hår och lösa band undan.", "En vuxen sågar i förväg och sitter bredvid den som hamrar.", "Slipdamm: ventilation, och inte alls för den som får besvär av damm."],
  "id-vatten": ["Lektionen är på land. I riktigt vatten är en vuxen inom en armlängd från varje barn, hela tiden. Att kunna simma räcker inte.", "Epilepsi, diabetes och hjärtsjukdom ökar risken. Ha en plan för anfall.", "Drunkning är ofta tyst. Saknas någon vid vatten: sök i vattnet först.", "Barnet ska aldrig gå i vattnet för att hjälpa någon."],
  "id-forsta-hjalpen": ["Ring aldrig 112 på riktigt när ni leker. Använd en låtsastelefon.", "Någon kan ha varit med om en olycka. Berätta i förväg och låt barnet gå undan.", "Gör något barn illa sig på riktigt: följ skolans rutin."],
  "fy-maskiner": ["Händer och fötter borta från backen när något rullar.", "Dra lätta saker. Inga tunga lyft."],
  "bi-organ": ["Någon kan ha sjuka i familjen eller egna erfarenheter av sjukhus. Var saklig.", "Lyssna på en docka eller på den som har sagt ja, utanpå kläderna.", "Kontrollera allergier och sväljsvårigheter före smakbiten."],
  "id-hygien": ["Mobiler och kameror är förbjudna i omklädningsrum.", "Den som hjälper barnet frågar före varje moment. Två vuxna i närheten när rutinen kräver det.", "Halt golv. Vid epilepsi: inte ensam, och ha olåst dörr.", "Blåmärken eller skador som oroar: följ rutinen för orosanmälan."],
  "id-vila": ["Rör inte vid barnet utan att fråga.", "Tyngdtäcken: följ arbetsterapeutens råd. Barnet ska själv kunna ta av det.", "Stillhet kan vara jobbig. Låt dörren vara öppen."],
  "lyssna": ["Inga höga eller plötsliga ljud. Förvarna alltid.", "Musik kan väcka starka minnen. Fråga hemmet om något ska undvikas.", "Den som vill får gå undan."],
  "har": ["Fråga innan du rör håret. För många är det privat, och det kan ha med religion att göra.", "Varje barn har sin egen borste. Dela aldrig.", "Inga kommentarer om hur någon ”borde” se ut."],
};
// Bildkort ur grundlektionen som inte används i 1–3.
const EJKORT = { "fy-ljud": ["burktelefon"], "id-vatten": ["is"] };
const MUN = "Stoppar någon saker i munnen: välj stora saker och sitt alldeles intill.";
const OMDA = [
  ["Barnet vill inte vara med", "Att titta på räknas. Lägg en sak nära barnet och fortsätt leken. Fråga igen om en stund."],
  ["Det blir för högt eller för mycket", "Gå undan till en lugn plats med en vuxen. Kom tillbaka när barnet vill, eller sluta för idag."],
  ["Barnet springer iväg", "Följ lugnt efter och ropa inte. Börja om med det som barnet tyckte om mest."],
  ["Två vill ha samma sak", "Ha dubbletter. Använd korten min tur och din tur."],
  ["Leken fungerar inte alls", "Sluta medan det är lugnt. Gör det kortare nästa gång, eller byt ut en sak."],
];

const RUBRIK = {
  "id-hygien": "Byta om till gympan", "sl-tra": "Slipa och hamra", "sl-sy": "Trä och sy", "sl-klippa": "Göra ett märke", "no-vader": "Vädret idag", "ma-klockan": "Klockan", "mu-kanslor": "Glad och lugn musik",
  "en-siffror": "Räkna på engelska", "en-dagar": "Dagarna på engelska", "so-regler": "Våra regler", "so-kollektivt": "Åka buss och gå över gatan", "so-forr": "Göra smör som förr", "no-ekosystem": "Leta småkryp", "ma-langd": "Långt och kort",
  "ma-vikt": "Tungt och lätt", "ma-subtraktion": "Minus: ta bort", "ma-sortera": "Sortera saker", "digitalt": "Skicka en bild", "samhalle": "Vuxna som hjälper till", "har": "Leka frisör", "orientera": "Hitta vägen", "fy-maskiner": "Rulla och dra", "ke-former": "Is och vatten",
};
// stadium är "L" (årskurs 1–3), "M" (4–6) eller "H" (7–9)
export const rubrik = (l, stadium) => !harEgen(l.id, stadium) ? l.rubrik : stadium === "M" ? rubrikMellan(l) : RUBRIK[l.id] || l.rubrik;
export const harEgen = (id, stadium) => Boolean({ L: LAG, M: MELLAN }[stadium]?.[id]);
export const minuter = (l, stadium) => harEgen(l.id, stadium) ? (stadium === "M" ? MELLAN : LAG)[l.id].minuter : l.minuter;
const SMATT = /kloss|pärl|ärtpås|knapp|frön|lera|leksak|sten|kula|piprens|glitter|gummi|ris på/i; // material som kan hamna i munnen
const sakerhet = (l) => { const t = SAKERT[l.id] || passande(l.sakerhet); return !SMATT.test(LAG[l.id].material.join(" ")) || t.some(x => /mun|halsen|ätas|pärl/i.test(x)) ? t : [...t, MUN]; };
export function egenLektion(l, tips, stadium) {
  if (stadium === "M") return lektionMellan(l, tips);
  const e = LAG[l.id];
  return {
    ...l, ...e, kort: l.kort.filter(k => !(EJKORT[l.id] || []).includes(k[1])), rubrik: RUBRIK[l.id] || l.rubrik, version: "1.0", upplagg: tips.join(" "), omda: OMDA,
    sakerhet: sakerhet(l),
    akk: { ord: l.akk.ord, tips: passande(l.akk.tips) }, assistent: { gor: passande(l.assistent.gor), undvik: passande(l.assistent.undvik).length ? passande(l.assistent.undvik) : ["Göra saken åt barnet.", "Fråga samma sak om och om igen."] },
    behov: Object.fromEntries(Object.entries(l.behov).map(([k, v]) => [k, passande(v).length ? passande(v) : v])),
    forbered: ["Lägg fram allt innan barnen kommer.", "Ha bildkorten till lektionen nära dig.", "Bestäm vem av de vuxna som gör vad."],
    serie: ["Gör samma lektion flera dagar i rad. Små barn lär sig av upprepning.", "Byt en enda sak i taget, till exempel ett djur, en färg eller en plats.", "När det går lätt: gå till nästa nivå eller låt barnet visa en kompis."],
    blad: l.blad.filter(b => b.typ === "stora"),
  };
}
