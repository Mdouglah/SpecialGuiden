// Lektionerna för årskurs 4–6. Den egna texten slås ihop med säkerhet, behov och bildkort från grundlektionen.
import omraden from "./omraden.js";
import sprakMatte from "./sprak-matte.js";
import noSoPraktiska from "./no-so-praktiska.js";
import { bladMellan } from "./blad.js";
export const MELLAN = { ...omraden, ...sprakMatte, ...noSoPraktiska };

// Råd som bara gäller högstadiet tas bort. NYTT lägger till det som behövs för den här versionen, BYT ersätter hela listan.
const ALDRE = /tonåring|små barn|känns barnsligt|plattång|inför praktik|partipolitisk|Hota med polisen|institutioner|vilka sjukdomar|Övningen där några inte får|abonnemang/i;
const passande = (t) => t.filter(x => !ALDRE.test(x));
const BYT = {
  "orientera": ["En vuxen vet alltid vart eleven går och när hen ska vara tillbaka. De flesta går två och två.", "Eleven vet vem hen kan fråga.", "Öva också vägen till utrymningsplatsen."],
  "so-kollektivt": ["Ingen åker ensam. En vuxen är med hela resan.", "Öva på att gå över gatan: bakom bussen, när den har kört.", "Eleven har ett kort med skolans telefonnummer.", "Eleven får säga nej till okända och byta plats. Chauffören kan hjälpa."],
  "har": ["Fråga innan du rör håret. För många är det privat, och det kan ha med religion att göra.", "Inga varma redskap. Dela inte borste och kam.", "Kolla allergier innan ni använder hårprodukter.", "Inga kommentarer om hur någon ”borde” se ut."],
  "digitalt": ["Använd bara skolans konton och bestäm mottagare tillsammans med en vuxen.", "Skicka aldrig adress, lösenord, koder eller bilder på kroppen. Skicka bilder på andra bara om de har sagt ja.", "Har någon blivit hotad, lurad eller ombedd om bilder: skuldbelägg inte och följ skolans rutin samma dag."],
  "hi-handelser": ["Ungefär trettio människor dog när Vasa sjönk. Säg det lugnt om någon frågar, och skämta inte om det.", "En vuxen är alltid nära baljan med vatten. Torka golvet direkt.", "Mynt och kulor kan fastna i halsen. Välj större last om det behövs."],
  "sl-klippa": ["Räck saxen med handtaget först och sitt ner när ni klipper.", "Använd lim utan lösningsmedel. Bara en vuxen använder limpistol.", "Räkna saxarna före och efter."],
  "sl-tra": ["Skyddsglasögon när ni sågar. Långt hår och lösa band undan.", "En vuxen står bredvid den som sågar. Inga maskiner i den här lektionen.", "Slipdamm: ventilation, och mask vid astma.", "En vuxen är alltid nära vattnet när ni provar båtarna."],
  "hk-hygien": ["Inget rått kött i övningen. Använd tomma, rena förpackningar.", "Den som är magsjuk lagar inte mat till andra.", "Kolla allergier: samma kniv till nötter och annat är farligt."],
  "no-pubertet": ["Håll lektionen i en liten grupp, gärna med skolsköterskan. Berätta för hemmet i förväg vad ni ska ta upp.", "Prata om ”kroppen” och ”en del får”, aldrig om elevernas egna kroppar.", "Läs frågorna i lådan själv innan du svarar.", "Håll utgången fri, och ha en vuxen ledig.", "Vid oro för övergrepp, könsstympning eller hedersförtryck: följ skolans rutin och gör orosanmälan. Kontakta inte hemmet först."],
  "te-tjanster": ["Använd bara påhittade meddelanden och skolans platta.", "Den som blivit lurad ska inte skämmas. Hjälp eleven att berätta hemma, om det är tryggt.", "Fråga aldrig efter elevens koder."],
  "hk-pengar": ["Använd låtsaspengar, aldrig elevens egna.", "Familjer har olika ekonomi. Fråga inte om veckopeng eller vad föräldrar tjänar.", "Öva på att säga nej till den som vill låna eller ta pengar, och att berätta för en vuxen."],
  "fy-el": ["Öva aldrig på riktiga uttag med föremål, och visa inte trasiga sladdar på riktigt. Använd bild.", "Om någon får ström genom sig: rör inte personen, bryt strömmen och ring 112. Den som fått en elolycka ska undersökas.", "Klättra aldrig på tågvagnar eller stolpar. Strömmen kan hoppa."],
  "sv-namn": ["En namnteckning kan betyda att man lovar något. Skriv inte under saker du inte förstår.", "Sprid inte fullständiga namn på nätet."],
  "sa-val": ["Partierna är påhittade. Ingen vuxen berättar vad hen röstar på.", "Låt ingen påverka eller titta på någons röst.", "Rösta om saker, aldrig om personer."],
};
const NYTT = {
  "bi-organ": "Kontrollera allergi mot latex före ballonger. En vuxen skär flaskan och tejpar kanten.",
  "sl-sy": "Snören och garn får aldrig läggas runt halsen.",
  "ma-vikt": "Kolla allergier om ni ska äta det ni väger upp.",
  "id-vatten": "Lektionen är på land. Öva inte vid öppet vatten.",
  "fy-maskiner": "Lådan ska vara lagom tung. En vuxen står vid rampen.",
  "fy-ljud": "Spänn inte gummiband nära ögonen.",
  "mu-rytm": "Turas om med instrumenten så att ingen behöver spela länge i taget.",
  "ke-blandningar": "Het vätska behövs inte. Ljummet vatten från kranen räcker.",
  "re-tro": "Vid studiebesök: fråga hemmet i förväg och ha något annat att göra för den som inte ska med.",
  "te-uppfinna": "Börja med papper, kartong och tejp. Då behövs få verktyg.",
};
const EGET = { "so-forr": { rubrik: "Livet på en bondgård förr" }, // delar av grundlektionen som inte stämmer med den egna texten
  "hi-handelser": {
    rubrik: "Varför sjönk Vasa?", bild: "skepp", upplagg: "Berätta kort om skeppet som sjönk i Stockholm år 1628. Bygg sedan båtar, lasta dem högt och lågt och se vad som händer. Spela till sist upp berättelsen.",
    kort: [["skepp", "skepp"], ["vind", "vind"], ["vatten", "vatten"], ["sjunker", "sjunker"], ["flyter", "flyter"], ["sten", "tungt"], ["ett", "först"], ["tva", "sedan"], ["klar", "klar"]],
    akk: { ord: ["skepp", "blåser", "sjunker", "flyter", "tungt", "varför?"], tips: ["”Plums!” och ”En till!” på en knapp gör eleven till den som styr försöket.", "Spela upp berättelsen med tyg som vatten."] },
    assistent: { gor: ["Låt eleven bestämma när nästa last ska i.", "Stanna och fråga vad som händer."], undvik: ["Bygga båten åt eleven.", "Säga svaret innan båten har vält."] },
    behov: { kommunikation: ["Spela in vindljud och ”plums” på knappar."], tydlighet: ["Säg i förväg att båten kommer att sjunka och att det är meningen."], fokus: ["Börja med försöket och berätta sedan."], rorelse: ["Ställ baljan i rätt höjd. Använd större last som är lätt att greppa."], synhorsel: ["Känn på en modell av ett skepp. Beskriv högt vad som händer i vattnet."], sinnen: ["Den som inte vill bli blöt kan använda sked eller handskar."], medicin: ["Ett försök räcker. Fortsätt en annan dag."], utmaning: ["Undersök hur skeppet hittades och togs upp."] },
  },
};
const OMDA = [
  ["Eleven vill inte vara med", "Att titta på räknas. Ge en viktig uppgift, till exempel att ta tid eller fota. Fråga igen om en stund."],
  ["Eleven säger att det är tråkigt eller barnsligt", "Lyssna. Byt tema till något eleven gillar, eller låt eleven leda ett moment."],
  ["Det blir för högt eller för mycket", "Erbjud en paus på en lugn plats. Kom överens om hur eleven kommer tillbaka."],
  ["Det blir bråk i gruppen", "Stoppa lugnt och prata med en i taget, inte inför alla. Börja om i mindre grupper."],
  ["Eleven är klar fort", "Gå till nästa nivå, eller låt eleven visa någon annan utan att göra det åt dem."],
];
const SMATT = /kulor|mynt|pärl|ärtpås|knapp(ar)?$|frön|gummiband/i;
const sakerhet = (l, e) => {
  const t = BYT[l.id] || [...passande(l.sakerhet), ...(NYTT[l.id] ? [NYTT[l.id]] : [])];
  return !SMATT.test(e.material.join(" ")) || t.some(x => /mun|halsen|svälj|ätas/i.test(x)) ? t : [...t, "Stoppar någon saker i munnen: välj stora saker och sitt alldeles intill."];
};
export const rubrikMellan = (l) => EGET[l.id]?.rubrik || l.rubrik;
export const elevbladMellan = (l) => bladMellan(l.id, MELLAN[l.id].karna);
export function lektionMellan(l, tips) {
  const e = MELLAN[l.id], eget = EGET[l.id] || {}, egna = (x, reserv) => passande(x).length ? passande(x) : reserv;
  return {
    ...l, ...e, kort: l.kort.filter(k => !ALDRE.test(k[1])), ...eget, rubrik: rubrikMellan(l), version: "1.0", upplagg: eget.upplagg || tips.join(" "), omda: OMDA, sakerhet: sakerhet(l, e),
    akk: eget.akk || { ord: l.akk.ord, tips: egna(l.akk.tips, ["Ha orden framme under hela lektionen och peka på dem medan du pratar."]) },
    assistent: eget.assistent || { gor: egna(l.assistent.gor, ["Vänta innan du hjälper till."]), undvik: egna(l.assistent.undvik, ["Göra uppgiften åt eleven.", "Prata om eleven när eleven hör."]) },
    behov: eget.behov || Object.fromEntries(Object.entries(l.behov).map(([k, v]) => [k, k === "utmaning" ? egna(v, ["Låt eleven ta reda på mer och visa för gruppen."]) : egna(v, ["Korta pass, och avsluta medan det går bra."])])),
    forbered: ["Lägg fram allt material och prova själv en gång.", "Ha bildkorten och elevbladen nära dig.", "Bestäm vem av de vuxna som gör vad.", "Berätta för den som behöver det vad ni ska göra, gärna dagen före."],
    serie: ["Gör lektionen två eller tre gånger. Byt tema, plats eller grupp, men behåll stegen.", "Låt en elev som kan leda en del av lektionen.", "Använd det på riktigt samma vecka.", "Spara ett elevblad eller foto varje gång, så ser ni vad som har ändrats."],
  };
}
