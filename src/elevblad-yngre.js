// Elevblad till lektionerna som är skrivna för årskurs 1–3 och 4–6. Samma regler som i elevblad.js.
const valj = (fraga, ...bilder) => ({ typ: "valj", fraga, bilder });
const klistra = (fraga, rutor, ...kort) => ({ typ: "klistra", fraga, rutor, kort });
const kryss = (fraga, kol, ...rader) => ({ typ: "kryss", fraga, kol, rader });
const ringa = (...rader) => ({ typ: "ringa", rader });
const tabell = (fraga, kol, ...rader) => ({ typ: "tabell", fraga, kol, rader });
const skriv = (antal, ...rader) => ({ typ: "skriv", antal, rader });
const rita = (fraga, ...rutor) => ({ typ: "rita", fraga, rutor });
const info = (text) => ({ typ: "info", text });
const T = (...delar) => ({ gor: [["titta", "Titta"], ["hand", "Visa vad du väljer"], ["lim", "Klistra"]], delar });
const SANT = ["Sant", "Falskt"], OKEJ = ["Okej", "Inte okej"];
const BRIS = info("Bris: 116 111 eller bris.se, dygnet runt. Vid fara: ring 112.");

export const ELEVBLAD_YNGRE = {
  // ── Årskurs 1–3
  "yn-leka": {
    mal: "Jag kan bjuda in någon och vara med i en lek.",
    T: T(valj("Vad vill du leka?", ["boll", "boll"], ["kub", "klossar"]), klistra("Först och sedan", ["Först", "Sedan"], ["boll", "leka"], ["hej", "kom!"])),
    G: { gor: [["lim", "Klistra i ordning"], ["lyssna", "Läs eller lyssna"], ["penna", "Kryssa"]], delar: [
      klistra("Så leker vi tillsammans", ["1", "2", "3"], ["tillsammans", "lek"], ["hejda", "säg hejdå"], ["fraga", "fråga"]),
      kryss("Är det snällt?", ["Ja", "Nej"], "Lea säger: Kom och lek!", "Sam tar bollen från Ali.", "Ali väntar på sin tur.", "Sam säger: Du får inte vara med.", "Lea säger stopp. Sam slutar.")] },
    U: { gor: [["rita", "Rita"], ["prata", "Berätta"], ["penna", "Skriv"]], delar: [
      rita("Någon är ensam på rasten", "Så ser det ut", "Så kan jag hjälpa"),
      skriv(2, "Vad kan du säga till den som är ensam?", "Två vill ha samma boll. Hur löser ni det?")] },
    facit: {
      T: ["Välj: båda valen är rätt. Lek det barnet väljer.", "Ordning: kom, sedan leka."],
      G: ["Ordning: fråga, lek, säg hejdå.", "Snällt: kom och lek, vänta på sin tur, sluta vid stopp. Inte snällt: ta bollen, du får inte vara med."],
      U: ["Till exempel: ”Vill du vara med?” eller ”Kom!”", "Bollen: turas om, leka tillsammans med den eller hämta en till.", "Räknas som Visar det: barnet säger något som går att göra på rasten."],
    },
    fakta: ["Att titta på är också ett sätt att vara med. Bjud in igen senare.", "Använd namnen på bladet, aldrig namn på barn i gruppen."],
    kalla: "Råd till dig som lärare, inga faktauppgifter",
  },
  "yn-trafik": {
    mal: "Jag vet hur man gör vid vägen.",
    T: T(valj("Så gör jag vid vägen", ["stopp", "stanna"], ["hand", "ta handen"]), klistra("Först och sedan", ["Först", "Sedan"], ["ga", "gå"], ["stopp", "stanna"])),
    G: { gor: [["lim", "Klistra i ordning"], ["lyssna", "Läs eller lyssna"], ["penna", "Kryssa"]], delar: [
      klistra("Så gör jag vid vägen", ["1", "2", "3", "4"], ["lyssna", "lyssna"], ["ga", "gå med en vuxen"], ["stopp", "stanna"], ["titta", "titta"]),
      kryss("Är det säkert?", ["Ja", "Nej"], "Jag går med en vuxen.", "Jag springer ut efter bollen.", "Jag tittar, fast det är grön gubbe.", "Jag går mellan två parkerade bilar.", "Jag har reflex när det är mörkt.")] },
    U: { gor: [["rita", "Rita"], ["titta", "Tänk på din väg"], ["penna", "Skriv"]], delar: [
      rita("Min väg", "En säker plats", "En farlig plats"),
      skriv(2, "Varför ska man titta fast det är grön gubbe?", "Bollen rullar ut på vägen. Vad gör du?")] },
    facit: {
      T: ["Välj: båda är rätt. Gör det barnet väljer.", "Ordning: stanna, sedan gå. Öva på golvet samtidigt."],
      G: ["Ordning: stanna, titta, lyssna, gå. Titta och lyssna får byta plats.", "Säkert: gå med en vuxen, titta fast det är grönt, reflex. Inte säkert: springa efter bollen, gå mellan bilar."],
      U: ["En bil kan komma ändå. Man väntar tills den har stannat.", "Bollen: stanna och hämta en vuxen. Spring aldrig efter den.", "Ett barn som kan svaren på bladet ska ändå gå med en vuxen."],
    },
    fakta: ["NTF:s grova tumregel är att barn kan gå till skolan i måttlig trafik vid 9–10 år och cykla i trafiken vid 11–12 år. Mycket beror på barnet och på vägen.", "Gå på övergångsställe, sök ögonkontakt och vänta tills bilen har stannat."],
    kalla: "NTF, kontrollerat 1 januari 2027",
  },
  "yn-sinnen": {
    mal: "Jag vet vad jag ser, hör, känner, luktar och smakar med.",
    T: T(valj("Vad vill du känna på?", ["mjuk", "mjukt"], ["sten", "hårt"]), klistra("Vad tycker du?", ["Gillar", "Gillar inte"], ["musik", "musik"], ["sno", "kall snö"], ["apple", "äpple"])),
    G: { gor: [["titta", "Titta"], ["penna", "Ringa in"], ["ja", "Kryssa"]], delar: [
      ringa(["Vad hör jag med?", [["nasa", "näsa"], ["ora", "öra"], ["hand", "hand"]]], ["Vad luktar jag med?", [["nasa", "näsa"], ["titta", "öga"], ["tunga", "tunga"]]], ["Vad smakar jag med?", [["ora", "öra"], ["hand", "hand"], ["tunga", "tunga"]]]),
      kryss("Stämmer det?", SANT, "Alla tycker om samma mat.", "En del läser med fingrarna.", "Man får smaka på allt man hittar.")] },
    U: { gor: [["mat", "Undersök något att äta"], ["penna", "Skriv eller rita"], ["fraga", "Svara"]], delar: [
      tabell("Jag undersöker", ["Sinne", "Så här var det"], "Jag ser", "Jag hör", "Jag känner", "Jag luktar", "Jag smakar"),
      skriv(2, "Du gissar vad som ligger i en påse. Vilket sinne använder du?", "Någon som inte ser ska hitta till matsalen. Vad kan hen ta hjälp av?")] },
    facit: {
      T: ["Välj: båda är rätt.", "Det barnet lägger under ”gillar inte” gäller. Bra att veta för alla vuxna."],
      G: ["Hör: öra. Luktar: näsa. Smakar: tunga.", "Sant: en del läser med fingrarna (punktskrift). Falskt: samma mat, smaka på allt."],
      U: ["Påsen: känseln. Kanske också hörseln, om man skakar.", "Matsalen: ljud, lukt, käpp, en ledstång eller en kompis som ledsagar.", "Popcorn eller äpple passar bra. Kolla allergier och sväljsvårigheter först."],
    },
    fakta: ["Syn, hörsel, känsel, lukt och smak brukar kallas de fem sinnena. Vi har också balans och känsla för var kroppen är.", "Lukten hjälper smaken. Därför smakar mat mindre när man är täppt i näsan.", "Alla har inte alla sinnen. Prata om det som något vanligt."],
    kalla: "Allmän kunskap, inte kontrollerad mot en särskild källa",
  },
  "yn-flyter": {
    mal: "Jag kan prova om en sak flyter eller sjunker.",
    T: T(valj("Vad ska vi släppa i?", ["sten", "sten"], ["boll", "boll"]), klistra("Vad hände?", ["Flyter", "Sjunker"], ["sten", "sten"], ["boll", "boll"], ["nyckelring", "nycklar"])),
    G: { gor: [["fraga", "Gissa först"], ["hand", "Släpp i"], ["penna", "Skriv eller rita"]], delar: [
      tabell("Flyter eller sjunker?", ["Sak", "Jag gissar", "Det blev"], "Sten", "Boll", "Pinne", "Sked av metall"),
      kryss("Stämmer det?", SANT, "Alla stora saker sjunker.", "En pinne av trä flyter.", "Min gissning måste vara rätt.")] },
    U: { gor: [["hand", "Bygg tre båtar"], ["fraga", "Gissa"], ["tallrik", "Prova"]], delar: [
      tabell("Hur mycket kan båten bära?", ["Båt av", "Jag gissar", "Så många kulor"], "Folie", "Lera", "Papper"),
      skriv(2, "En stor pinne flyter. En liten sten sjunker. Varför?", "Hur kan du göra din båt bättre?")] },
    facit: {
      T: ["Flyter: boll. Sjunker: sten, nycklar. Låt barnet prova varje sak före bilden."],
      G: ["Sten: sjunker. Boll med luft: flyter. Pinne: flyter. Sked av metall: sjunker.", "Sant: pinnen flyter. Falskt: alla stora saker sjunker, gissningen måste vara rätt."],
      U: ["Stenen är tung för sin storlek. Pinnen är lätt för sin storlek.", "Båten: högre kanter, bredare botten, inga hål, kulorna jämnt fördelade.", "Vanligt fel: ”för att stenen är tung”. Visa något tyngre som flyter, till exempel en stor träbit."],
    },
    fakta: ["Lera i en klump sjunker, men formad som en båt kan den flyta. Då tränger den undan mer vatten.", "Använd lera som tål vatten, till exempel modellera.", "Lämna aldrig barn ensamma med vatten. Töm baljan direkt."],
    kalla: "Prova själv före lektionen. Resultatet kan bli olika med olika saker",
  },
  "yn-rymden": {
    mal: "Jag kan berätta något om solen, månen och jorden.",
    T: T(valj("Vart ska raketen åka?", ["mane", "månen"], ["stjarna", "stjärnorna"]), klistra("Dag och natt", ["Dag", "Natt"], ["mane", "måne"], ["sol", "sol"], ["stjarna", "stjärna"])),
    G: { gor: [["titta", "Titta"], ["penna", "Ringa in"], ["ja", "Kryssa"]], delar: [
      ringa(["Var bor vi?", [["mane", "månen"], ["jordglob", "jorden"], ["sol", "solen"]]], ["Vad är varmast?", [["sol", "solen"], ["jordglob", "jorden"], ["mane", "månen"]]], ["Vad åker man med?", [["bil", "bil"], ["cykel", "cykel"], ["raket", "raket"]]]),
      kryss("Stämmer det?", SANT, "Jorden snurrar.", "Människor har gått på månen.", "Man får titta rakt mot solen.")] },
    U: { gor: [["bok", "Läs eller fråga"], ["penna", "Skriv"], ["rita", "Rita om du vill"]], delar: [
      tabell("Det här vet jag", ["I rymden", "Det här vet jag"], "Solen", "Månen", "Jorden", "En annan planet"),
      skriv(2, "Varför blir det natt?", "Min egen fråga om rymden")] },
    facit: {
      T: ["Välj: båda är rätt. Res dit i leken.", "Dag: sol. Natt: måne och stjärna. Månen syns ibland på dagen också, så det är inte fel."],
      G: ["Vi bor på jorden. Varmast: solen. Man åker med raket.", "Sant: jorden snurrar, människor har gått på månen. Falskt: titta mot solen."],
      U: ["Jorden snurrar. När vår sida är vänd bort från solen är det natt.", "Räknas som Visar det: barnet säger något som stämmer om minst tre."],
    },
    fakta: ["Det finns åtta planeter: Merkurius, Venus, jorden, Mars, Jupiter, Saturnus, Uranus och Neptunus.", "Jorden snurrar ett varv på ett dygn och går runt solen på ett år.", "Månen går ett varv runt jorden på ungefär 27 dygn. Den lyser inte själv, utan speglar solens ljus.", "Solen är en stjärna."],
    kalla: "Yle, Universitetet i Oslo, DLR och Natural History Museum, kontrollerat 1 januari 2027",
  },
  "yn-stenalder": {
    mal: "Jag kan berätta hur människor levde på stenåldern.",
    T: T(valj("Vad vill du göra?", ["rita", "måla"], ["fisk", "fiska"]), klistra("Hårt eller mjukt?", ["Hårt", "Mjukt"], ["sten", "sten"], ["tyg", "tyg"], ["stenyxa", "stenyxa"])),
    G: { gor: [["titta", "Titta"], ["penna", "Ringa in"], ["ja", "Kryssa"]], delar: [
      ringa(["Vad fanns på stenåldern?", [["lampa", "lampa"], ["eld", "eld"], ["telefon", "telefon"]]], ["Hur fick de mat?", [["fisk", "fiskade"], ["pengar", "handlade"], ["kylskap", "ur kylen"]]]),
      kryss("Stämmer det?", SANT, "Det fanns affärer.", "Människor plockade bär.", "Verktyg var av sten, trä och ben.", "Det fanns dinosaurier.")] },
    U: { gor: [["rita", "Rita"], ["titta", "Jämför"], ["penna", "Skriv"]], delar: [
      rita("Då och nu", "Så levde de då", "Så lever vi nu"),
      skriv(2, "Vad kunde man använda en sten till?", "Hur kan vi veta hur de levde?")] },
    facit: {
      T: ["Välj: båda är rätt.", "Hårt: sten och stenyxa. Mjukt: tyg."],
      G: ["Fanns: eld. Mat: fiskade.", "Sant: plockade bär, verktyg av sten, trä och ben. Falskt: affärer, dinosaurier."],
      U: ["Stenen: skära, hugga, krossa, mala, kasta.", "Vi vet det genom saker, gravar och spår efter hus och eldar som forskare har hittat i marken."],
    },
    fakta: ["Stenåldern i Norden räknas från ungefär 12 000 till 1 700 före Kristus. Sedan kom bronsåldern.", "De första var jägare, fiskare och samlare. Omkring 4 000 före Kristus började människor i Skandinavien odla.", "Dinosaurierna dog ut ungefär 66 miljoner år före vår tid, långt innan människan fanns."],
    kalla: "Historiska museet, Malmö museum och Kungl. Skogs- och Lantbruksakademien, kontrollerat 1 januari 2027. Uppgiften om dinosaurierna är allmän kunskap",
  },
  "yn-rattigheter": {
    mal: "Jag vet några saker som alla barn har rätt till.",
    T: T(valj("Vad vill du göra?", ["boll", "leka"], ["paus", "vila"]), klistra("Jag får säga vad jag tycker", ["Det här vill jag", "Det här vill jag inte"], ["musik", "musik"], ["boll", "boll"], ["starkt", "höga ljud"])),
    G: { gor: [["lyssna", "Läs eller lyssna"], ["penna", "Kryssa"], ["rita", "Rita"]], delar: [
      kryss("Gäller det alla barn?", ["Ja", "Nej"], "Jag har rätt att leka och vila.", "Jag har rätt att säga vad jag tycker.", "Bara några barn får gå i skolan.", "Jag har rätt att få hjälp.", "Vuxna får slå barn."),
      rita("Det här är viktigt för mig", "Min bild")] },
    U: { gor: [["rita", "Rita"], ["prata", "Berätta"], ["penna", "Skriv"]], delar: [
      rita("Alla barns rättigheter", "En rättighet", "Så kan skolan bli bättre"),
      skriv(2, "Vad är skillnaden på att behöva något och att vilja ha något?", "Det här vill jag föreslå för rektorn")] },
    facit: {
      T: ["Alla svar är rätt. Gör det barnet väljer, så märker barnet att valet räknas."],
      G: ["Ja: leka och vila, säga vad jag tycker, få hjälp. Nej: bara några barn, slå barn.", "Kommentera inte ett barns svar om slag inför gruppen. Prata enskilt och gör orosanmälan samma dag om du blir orolig."],
      U: ["Behöver: mat, sömn, trygghet, skola. Vill ha: godis, en viss leksak.", "Lämna förslagen till rektorn på riktigt och berätta vad svaret blev."],
    },
    fakta: ["Barnkonventionen är lag i Sverige sedan den 1 januari 2020.", "Den har 54 artiklar. Fyra är grundprinciper: alla barn är lika värda, barnets bästa, rätt till liv och utveckling, och rätt att säga vad man tycker.", "Det är förbjudet att slå barn i Sverige, också hemma."],
    kalla: "Barnombudsmannen och 1177, kontrollerat 1 januari 2027. Förbudet mot att slå barn står i föräldrabalken",
  },

  // ── Årskurs 4–6
  "yn-kar": {
    mal: "Jag kan fråga, lyssna på svaret och säga ja eller nej.",
    T: T(valj("Vad vill du göra med en kompis?", ["spela", "spela"], ["musik", "lyssna på musik"]), klistra("Vill du?", ["Vill", "Vill inte"], ["hand", "hålla handen"], ["sitta", "sitta bredvid"], ["boll", "spela boll"])),
    G: { gor: [["lim", "Klistra i ordning"], ["bok", "Läs eller lyssna"], ["penna", "Kryssa"]], delar: [
      klistra("Så frågar jag", ["1", "2", "3"], ["vanta", "vänta"], ["lyssna", "lyssna på svaret"], ["fraga", "fråga"]),
      kryss("Är det okej?", OKEJ, "Alex frågar: Vill du hålla handen? Sam säger ja.", "Sam är tyst. Alex tar handen ändå.", "Sam säger nej. Alex säger: Okej.", "Alla ropar att Kim är kär.", "Kim ändrar sig och vill inte hålla handen längre.")] },
    U: { gor: [["bok", "Läs om Alex, Sam och Kim"], ["fraga", "Hur känns det för var och en?"], ["penna", "Skriv ditt råd"]], delar: [
      skriv(3, "Vad är lika och vad är olika med att vara vänner och att vara kär?", "Alex är kär i Sam och frågar chans. Sam säger nej. Alex blir ledsen. Vad kan Alex göra?", "Kim berättar för dig: ”Jag är kär i Robin. Säg det inte till någon.” Vad gör du?"), BRIS] },
    facit: {
      T: ["Alla svar är rätt. Det eleven inte vill gäller direkt."],
      G: ["Ordning: fråga, vänta, lyssna på svaret.", "Okej: fråga och få ja, godta ett nej, ändra sig. Inte okej: ta handen när Sam är tyst, ropa att Kim är kär.", "Vanligt fel: tyst räknas som ja. Förklara att bara ett ja är ett ja."],
      U: ["Lika: man tycker om varandra, är snäll och vill vara tillsammans. Olika: när man är kär kan det pirra och man längtar ofta på ett annat sätt.", "Alex: säga okej, vara ledsen, prata med någon och göra något annat. Inte fråga om och om igen.", "Kims hemlighet stannar hos dig. Men är det något farligt ska man berätta för en vuxen.", "Räknas som Visar det: eleven tar hänsyn till båda."],
    },
    fakta: ["Man kan bli kär i vem som helst, och en del blir inte kära i någon.", "Samla in bladen. De ska inte ligga framme eller skickas hem utan eftertanke.", "Skriver en elev något oroande: lyssna, ställ inga ledande frågor och gör orosanmälan samma dag."],
    kalla: "Bris telefon och öppettider kontrollerade 1 januari 2027. Läs bladen tillsammans med kurator eller skolsköterska före lektionen",
  },
  "yn-utanfor": {
    mal: "Jag vet vad jag kan göra när någon blir retad eller är utanför.",
    T: T(valj("Så säger jag", ["stopp", "stopp"], ["hjalp", "hjälp"]), klistra("Ensam eller tillsammans?", ["Ensam", "Tillsammans"], ["tillsammans", "leka ihop"], ["ensam", "utanför"])),
    G: { gor: [["bok", "Läs eller lyssna"], ["penna", "Kryssa"], ["lim", "Klistra"]], delar: [
      kryss("Är det okej?", OKEJ, "Kim får aldrig vara med i spelet.", "Sam frågar Robin: Vill du vara med?", "Någon härmar hur Sam pratar.", "Alex vill vara ifred en stund.", "Någon skriver elakt i chatten."),
      klistra("Vad kan jag göra?", ["Om jag ser det", "Om jag blir utsatt"], ["stopp", "säg stopp"], ["tillsammans", "bjud in"], ["prata", "berätta"]),
      skriv(1, "Jag kan berätta för")] },
    U: { gor: [["bok", "Läs vad som händer"], ["titta", "Vilka är med? Vilka ser på?"], ["penna", "Skriv vad man kan göra"]], delar: [
      skriv(3, "Kim får aldrig vara med på rasten. Alla ser det, men ingen säger något. Vad kan du göra?", "Någon skriver elaka saker om Robin i klassens chatt. Vad gör du?", "Alex och Sam bråkar om en boll. En annan elev tar Kims mössa varje dag. Vad är det för skillnad?"), BRIS] },
    facit: {
      T: ["Välj: båda är rätt. Öva på att använda dem på riktigt.", "Ensam: utanför. Tillsammans: leka ihop."],
      G: ["Okej: fråga om någon vill vara med, vilja vara ifred. Inte okej: aldrig få vara med, härma, skriva elakt.", "Korten passar på flera ställen. Att berätta är alltid rätt."],
      U: ["Kim: bjuda in, sätta sig bredvid, berätta för en vuxen.", "Robin: inte skriva med, spara en bild av det som skrivits, fråga hur Robin mår och visa en vuxen.", "Skillnaden: i bråket är båda med. Kim blir utsatt om och om igen och kan inte stoppa det själv.", "Räknas som Visar det: eleven ser vad den som ser på kan göra."],
    },
    fakta: ["All personal i skolan ska uppmärksamma och motverka kränkningar.", "Anser sig en elev utsatt för allvarliga eller upprepade kränkningar ska personalen informera rektorn. Gäller det någon i personalen ska rektorn alltid informeras. Rektorn anmäler till huvudmannen, som ska utreda skyndsamt.", "Skolan kan ha en rutin som går längre. Följ den.", "Samla in bladen och läs dem samma dag."],
    kalla: "Skollagen 6 kap. 10 och 10 a §§, lydelse från 1 augusti 2026 (SFS 2026:1096), kontrollerat 1 januari 2027. Bris kontrollerat samma dag",
  },
  "yn-vikingar": {
    mal: "Jag kan berätta hur människor levde på vikingatiden.",
    T: T(valj("Vad vill du byta till dig?", ["parla", "pärla"], ["brod", "bröd"]), klistra("Byt", ["Jag ger", "Jag får"], ["tyg", "tyg"], ["parla", "pärla"], ["brod", "bröd"])),
    G: { gor: [["bok", "Läs eller lyssna"], ["leta", "Leta efter svaret"], ["penna", "Ringa in och kryssa"]], delar: [
      { typ: "text", bild: "skepp", stycken: [["När?", "Vikingatiden var för ungefär tusen år sedan."], ["Arbete", "De flesta var bönder. De odlade säd och hade djur."], ["Resor", "En del reste med skepp. De bytte varor. En del plundrade."]] },
      ringa(["Vad gjorde de flesta?", [["skepp", "reste"], ["bonde_sad", "odlade"], ["skold", "slogs"]]]),
      kryss("Stämmer det?", SANT, "Alla reste med skepp.", "De flesta var bönder.", "Man bytte varor med varandra.")] },
    U: { gor: [["bok", "Läs om vikingatiden"], ["titta", "Jämför"], ["penna", "Skriv med egna ord"]], delar: [
      tabell("Då och nu", ["Vad?", "På vikingatiden", "Nu"], "Mat", "Hus", "Resa", "Skriva"),
      skriv(2, "Varför reste en del människor med skepp?", "I en film har vikingarna horn på hjälmen. Hur kan du ta reda på om det stämmer?")] },
    facit: {
      T: ["Alla byten är rätt. Eleven ger en sak och får en sak."],
      G: ["De flesta odlade.", "Sant: bönder, bytte varor. Falskt: alla reste.", "Be eleven peka på raden i texten där svaret står."],
      U: ["Exempel: odlad mat – affär, trähus med eld – hus med el, skepp och häst – bil och tåg, runor – mobil.", "Skepp: för att handla, hitta ny mark eller plundra.", "Hornen stämmer inte. Kolla ett museum. Man har inte hittat hjälmar med horn från vikingatiden."],
    },
    fakta: ["Vikingatiden räknas från ungefär 800 till 1050 efter Kristus.", "De flesta levde på gårdar. Ordet viking gällde egentligen bara dem som gav sig ut på färd.", "Det fanns ofria människor, trälar. Säg det enkelt och sant."],
    kalla: "Historiska museet, kontrollerat 1 januari 2027. Uppgifterna om hjälmar och trälar är allmän kunskap",
  },
  "yn-minoriteter": {
    mal: "Jag känner till Sveriges fem nationella minoriteter och deras språk.",
    T: T(valj("Vill du höra sången igen?", ["musik", "igen"], ["klar", "klar"]), klistra("Vad tycker du om?", ["Gillar", "Gillar inte"], ["musik", "sång"], ["bok", "saga"], ["trumma", "trumma"])),
    G: { gor: [["lyssna", "Läs eller lyssna"], ["penna", "Skriv språket"], ["ja", "Kryssa"]], delar: [
      { typ: "fyll", fraga: "Vilket språk?", bank: ["samiska", "finska", "jiddisch", "meänkieli", "romani chib"], rader: ["Samer: ___", "Sverigefinnar: ___", "Tornedalingar: ___", "Romer: ___", "Judar: ___"] },
      kryss("Stämmer det?", SANT, "Grupperna har funnits länge i Sverige.", "Man bestämmer själv om man hör till en grupp.", "Alla i en grupp är likadana.")] },
    U: { gor: [["bok", "Läs eller lyssna"], ["penna", "Fyll i"], ["prata", "Svara på frågorna"]], delar: [
      tabell("Fem grupper", ["Grupp", "Språk", "Det här har jag lärt mig"], "Judar", "Romer", "Samer", "Sverigefinnar", "Tornedalingar"),
      skriv(2, "Varför är det viktigt att få prata sitt eget språk?", "Förr fick många barn inte prata sitt språk i skolan. Varför var det fel?")] },
    facit: {
      T: ["Alla svar är rätt. Spela det eleven väljer."],
      G: ["Samer: samiska. Sverigefinnar: finska. Tornedalingar: meänkieli. Romer: romani chib. Judar: jiddisch.", "Sant: funnits länge, bestämmer själv. Falskt: alla är likadana."],
      U: ["Språket: man kan prata med sin familj, känna sig hemma och sjunga och läsa på det.", "Det var fel för att alla har rätt till sitt språk, och barnen fick skämmas för något som var deras.", "Räknas som Visar det: eleven ger ett eget skäl."],
    },
    fakta: ["De nationella minoriteterna är judar, romer, samer, sverigefinnar och tornedalingar. Samerna är också ett urfolk.", "Alla i en grupp talar inte språket, och en del talar flera språk.", "Var och en avgör själv om hen hör till en minoritet. Fråga aldrig en elev inför gruppen."],
    kalla: "Regeringen och Socialstyrelsen, kontrollerat 1 januari 2027",
  },
  "yn-halften": {
    mal: "Jag kan visa hälften och dubbelt.",
    T: T(valj("Vad ska vi dela?", ["apple", "äpple"], ["brod", "bröd"]), klistra("Lika många till båda", ["Till mig", "Till dig"], ["apple", "äpple"], ["apple", "ett till"])),
    G: { gor: [["kub", "Lägg klossar"], ["penna", "Ringa in"], ["ja", "Kryssa"]], delar: [
      { typ: "prickar", fraga: "Ringa in hälften", rader: [4, 6, 10] },
      tabell("Gör dubbelt så många", ["Jag har", "Dubbelt"], "1", "2", "3", "5"),
      kryss("Stämmer det?", SANT, "Hälften av 8 är 4.", "Dubbelt av 4 är 6.")] },
    U: { gor: [["penna", "Räkna"], ["kub", "Kontrollera med klossar"], ["fraga", "Förklara"]], delar: [
      { ...tabell("Räkna", ["Tal", "Hälften", "Dubbelt"], "6", "10", "16", "20"), lag: true },
      { ...tabell("Receptet räcker till 2. Ni är 4.", ["Vara", "Till 2", "Till 4"], ["Ägg", "3"], ["Mjölk", "4 dl"], ["Mjöl", "2 och en halv dl"]), lag: true },
      skriv(2, "Sam har 7 kulor. Kan Sam ge bort precis hälften? Förklara.", "En tröja kostar 200 kronor. Idag är det halva priset. Vad kostar den?")] },
    facit: {
      T: ["Välj: båda är rätt. Dela på riktigt.", "Ett äpple i varje ruta."],
      G: ["Hälften: 2, 3 och 5 prickar.", "Dubbelt: 2, 4, 6 och 10.", "Sant: hälften av 8 är 4. Falskt: dubbelt av 4 är 8.", "Vanligt fel: dubbelt blir två mer. Bygg ett likadant torn bredvid."],
      U: ["Hälften: 3, 5, 8, 10. Dubbelt: 12, 20, 32, 40.", "Till 4: 6 ägg, 8 dl mjölk, 5 dl mjöl.", "Sju kulor: nej, det blir en över om kulorna ska vara hela. Hälften är tre och en halv.", "Tröjan kostar 100 kronor."],
    },
    fakta: ["Jämna tal går att dela i två lika stora hela delar. Udda tal ger en över.", "Hälften och dubbelt är varandras motsatser: dubblar man 4 får man 8, och hälften av 8 är 4."],
    kalla: "Uträkningarna är kontrollerade. Receptet och priset är påhittade",
  },
  "yn-cykel": {
    mal: "Jag vet vad cykelns delar heter och vad de gör.",
    T: T(valj("Vad ska vi prova?", ["ringklocka", "ringa"], ["hjul", "snurra"]), klistra("Snurra och stanna", ["Snurrar", "Stannar"], ["broms", "broms"], ["hjul", "hjul"])),
    G: { gor: [["cykel", "Titta på cykeln"], ["penna", "Ringa in"], ["ja", "Kryssa"]], delar: [
      ringa(["Vad stannar cykeln?", [["lampa", "lampa"], ["broms", "broms"], ["pedal", "pedal"]]], ["Vad trampar jag på?", [["pedal", "pedal"], ["ringklocka", "ringklocka"], ["reflex", "reflex"]]], ["Vad skyddar huvudet?", [["mossa", "mössa"], ["kedja", "kedja"], ["hjalm", "hjälm"]]]),
      kryss("Stämmer det?", SANT, "Kedjan drar hjulet.", "En cykel måste ha ringklocka.", "Man behöver hjälm först när man är vuxen.")] },
    U: { gor: [["cykel", "Undersök en cykel"], ["penna", "Fyll i"], ["fraga", "Förklara"]], delar: [
      tabell("Cykelns delar", ["Del", "Vad gör den?", "Om den är trasig?"], "Broms", "Kedja", "Ringklocka", "Lampa fram"),
      skriv(2, "Förklara steg för steg vad som händer från pedalen till hjulet.", "Alex ska cykla när det är mörkt. Vad måste cykeln ha?")] },
    facit: {
      T: ["Välj: båda är rätt.", "Snurrar: hjul. Stannar: broms."],
      G: ["Stannar: broms. Trampar på: pedal. Skyddar huvudet: hjälm.", "Sant: kedjan drar hjulet, ringklocka är krav. Falskt: hjälm först som vuxen."],
      U: ["Broms: stannar, annars kan man inte stanna. Kedja: drar bakhjulet, annars händer inget när man trampar. Ringklocka: varnar andra. Lampa: man syns och ser.", "Foten trycker på pedalen, kugghjulet snurrar, kedjan följer med och drar bakhjulet.", "I mörker: vit eller gul lampa fram, röd lampa bak och reflexer. Alltid: broms och ringklocka. Under 15 år: hjälm."],
    },
    fakta: ["En cykel måste alltid ha broms och ringklocka.", "I mörker: lampa fram (vit eller gul) och bak (röd), vit reflex fram, röd bak och orangegula eller vita på sidorna.", "Alla under 15 år ska ha hjälm när de cyklar eller får skjuts.", "Cykelhjälm halverar risken för huvudskador, enligt Trafikverket."],
    kalla: "Polisen, Transportstyrelsen och Trafikverket, kontrollerat 1 januari 2027",
  },
};
