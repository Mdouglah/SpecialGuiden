// ─── FÄRDIGA LEKTIONER ────────────────────────────────────────────────────────
// Samma mall i varje lektion. Nyckeln är "Ämnesområde/Moment" och ska stämma med AMNEN i App.jsx.
// lgra.innehall = sammanfattning med egna ord av centralt innehåll åk 7–9, kontrollerad mot
//   Skolverkets kursplaner (SKOLFS 2011:28) 2027-01-01. Det är inte citat.
// gang: minuterna ska tillsammans bli lika med "minuter".
// niva-nycklarna är Tidig utvecklingsnivå, Grundläggande och Utvecklad, som i App.jsx.
// kort: [bild i Bilder.jsx, ord]. schema: samma, i ordning.

import vardag from "./lektioner/vardag.js";
import kommunikation from "./lektioner/kommunikation.js";
import motorik from "./lektioner/motorik.js";
import verklighet from "./lektioner/verklighet.js";
import estetisk from "./lektioner/estetisk.js";
import svenska from "./lektioner/svenska.js";
import matematik from "./lektioner/matematik.js";
import engelska from "./lektioner/engelska.js";
import sva from "./lektioner/sva.js";
import no from "./lektioner/no.js";
import so from "./lektioner/so.js";
import teknik from "./lektioner/teknik.js";
import praktiska from "./lektioner/praktiska.js";
import yngre from "./lektioner/yngre.js";
import delade from "./lektioner/delade.js";

const TIDIG = "Tidig utvecklingsnivå", GRUND = "Grundläggande", UTV = "Utvecklad";

const EGNA = {
  // ══════════════════════════════════════════════════════════════════════════
  "Vardagsaktiviteter/Handla i butik": {
    id: "handla-i-butik", version: "1.0", datum: "2027-01-01",
    rubrik: "Handla i butik", bild: "korg", minuter: 20,
    mal: "Idag ska vi handla saker från en lista.",
    karna: "Jag vet vad jag ska köpa, jag hittar det och jag betalar.",
    upplagg: "Öva i en liten butik i klassrummet först. Gå till en riktig butik när eleverna känner igen stegen.",
    lgra: { rubriker: ["Vardag i hemmet"], innehall: "Inköp till hemmet, där pris och kvalitet kan jämföras, och enkla recept och måltider." },
    material: ["6–8 riktiga varor eller tomma förpackningar, till exempel mjölk, bröd, äpple och banan", "En korg eller tygkasse per elev", "Bildkorten och inköpslistan (skriv ut här nedanför)", "Något att betala med: ett låtsaskort och en låda som kortläsare, eller mynt och sedlar"],
    forbered: ["Ställ varorna på en hylla eller ett bord, med tomt utrymme mellan dem.", "Gör ett bord till kassa. Bestäm vilken vuxen som sitter där.", "Inför riktig butik: välj en lugn tid, gå dit själv först och fotografera hyllorna (utan människor i bild). Berätta gärna för personalen att ni kommer."],
    sakerhet: ["Fråga om allergier om ni ska äta det ni handlar.", "Räkna med trafiken på väg till butiken. Bestäm vem som går med vem.", "Eleven ska inte behöva säga sin egen kod högt. Öva med låtsaskort."],
    gang: [
      { min: 2, rubrik: "Start", text: "Visa bildschemat. Peka på varje steg och säg: ”Först listan, sedan handla, sist betala.”" },
      { min: 3, rubrik: "Jag visar", text: "Handla en vara själv medan alla tittar. Säg högt vad du gör: ”Mjölk står på listan. Här är mjölken. I korgen.”" },
      { min: 9, rubrik: "Eleverna handlar", text: "En eller två elever i taget handlar från sin lista. De andra sitter i kassan, packar eller plockar upp varor på hyllan." },
      { min: 4, rubrik: "Betala och packa", text: "Eleven lägger upp varorna, betalar och packar. Den i kassan hälsar och säger hej då." },
      { min: 2, rubrik: "Avslut", text: "Titta i kassen och jämför med listan. ”Fick vi allt?” Visa bilden Klar." },
    ],
    serie: ["Pass 1–2: en vara, i klassrummet.", "Pass 3–4: fler varor och betalning, i klassrummet.", "Pass 5: gå till butiken, titta och köp en enda sak.", "Pass 6 och framåt: handla på riktigt till något ni ska göra, till exempel fika."],
    nivaer: {
      [TIDIG]: { mal: "Eleven är med i att välja en vara och lägga den i korgen.", gor: ["Håll fram två varor, en i varje hand. Låt eleven titta, känna och lukta på dem.", "Vänta. En blick, en rörelse eller ett ljud mot en av dem räknas som ett val.", "Säg vad eleven valde: ”Du valde banan!” Låt eleven släppa den i korgen.", "Låt eleven hålla kortet mot kortläsaren. Gör samma ljud varje gång, till exempel ett pip."], sag: "”Banan … eller mjölk?” (Vänta.) ”Du tittar på bananen. Banan!”", minska: "Håll varorna längre isär, så att valet blir tydligare. Vänta lite längre innan du hjälper till.", visar: ["Väljer tydligt mellan två varor och släpper varan i korgen", "Reagerar på varorna, men valet är svårt att tolka", "Visar ännu inte intresse. Prova varor med starkare doft, känsla eller ljud"] },
      [GRUND]: { mal: "Eleven hittar två eller tre varor med hjälp av en bildlista.", gor: ["Ge eleven en lista med två eller tre bilder.", "Eleven pekar på första bilden, hittar varan och lägger den i korgen.", "Eleven kryssar eller tar bort bilden när varan ligger i korgen.", "Eleven lägger varorna i kassan, betalar och packar."], sag: "”Vad står på listan?” (Vänta.) ”Var är den?”", minska: "Peka på listan i stället för på varan. När det fungerar säger du bara ”Titta på listan”. Till sist väntar du.", visar: ["Hittar alla varor på listan med högst en påminnelse", "Hittar varorna när du pekar på listan eller hyllan", "Tar andra varor eller stannar upp. Börja med en enda bild"] },
      [UTV]: { mal: "Eleven skriver en egen lista, handlar och jämför priser.", gor: ["Bestäm tillsammans vad ni ska göra, till exempel smörgåsar till tre personer.", "Eleven gör en lista med ord eller bilder på det som behövs.", "Eleven jämför två liknande varor: ”Vilken är billigast? Vilken vill du ha, och varför?”", "Eleven betalar, tar emot kvittot och kontrollerar det mot listan."], sag: "”Hur vet du vilken som är billigast?” ”Vad gör du om varan är slut?”", minska: "Låt eleven fråga personalen själv. Gå några steg bakom i stället för bredvid.", visar: ["Gör listan, handlar och kan säga vilken vara som är billigast", "Handlar själv, men behöver stöd med listan eller priset", "Behöver stöd i varje steg. Gå tillbaka till bildlistan"] },
    },
    akk: { ord: ["lista", "mjölk", "bröd", "betala", "hjälp", "klar"], tips: ["Ha samma bilder på listan som på hyllan i början.", "Lägg in ”Kan du hjälpa mig?” och ”Hej då” i elevens hjälpmedel före butiksbesöket."] },
    assistent: { gor: ["Stå snett bakom eleven och vänta.", "Peka på listan, inte på varan."], undvik: ["Plocka varan åt eleven.", "Prata med kassören i elevens ställe."] },
    schema: [["lista", "Ta listan"], ["korg", "Ta korgen"], ["leta", "Hitta varan"], ["ikorg", "Lägg i korgen"], ["betala", "Betala"], ["pase", "Packa"], ["klar", "Klar"]],
    kort: [["mjolk", "mjölk"], ["brod", "bröd"], ["apple", "äpple"], ["banan", "banan"], ["ost", "ost"], ["juice", "juice"], ["lista", "lista"], ["korg", "korg"], ["betala", "betala"], ["hjalp", "hjälp"], ["vanta", "vänta"], ["klar", "klar"]],
    blad: [
      { id: "bildlista", typ: "lista", titel: "Inköpslista med bilder", rader: [["mjolk", "mjölk"], ["brod", "bröd"], ["banan", "banan"]] },
      { id: "tomlista", typ: "prislista", titel: "Min egen inköpslista", antal: 6 },
    ],
    behov: {
      kommunikation: ["Gör ett litet kort som eleven kan visa i kassan: ”Hej! Jag handlar själv. Ge mig gärna lite tid.”", "Låt eleven välja vara med blick, pekning eller hjälpmedel innan hen tar den."],
      tydlighet: ["Visa foton på just er butik innan ni går: ingången, hyllan och kassan.", "Ha en reservplan i bild: ”Om varan är slut tar vi den här.”"],
      fokus: ["Ge eleven korgen direkt, så att händerna har något att göra.", "Ge en bild i taget i stället för hela listan. Hämta nästa bild hos dig."],
      rorelse: ["Ställ varorna mellan midjehöjd och axelhöjd. I butiken: välj en gång där rullstol eller rullator får plats.", "Använd en korg som hänger på rullstolen eller en kasse med långa handtag."],
      synhorsel: ["Börja med varor som skiljer sig i form och känsla, som en banan och ett mjölkpaket.", "Stå stilla och vänd mot eleven när du pratar i butiken. Bakgrundsljud gör det svårt att höra."],
      sinnen: ["Gå till butiken när den är som lugnast. Ta med hörselskydd och keps mot starkt ljus.", "Kom överens om ett stopptecken som betyder att ni går ut direkt."],
      medicin: ["Lägg betalningen tidigt om orken tar slut. Det viktigaste är att eleven får göra klart.", "Ta med elevens plan, medicin och en laddad telefon till butiken. Bestäm vem som stannar hos eleven om något händer."],
      utmaning: ["Ge en budget: ”Vi har 60 kronor. Vad räcker det till?”", "Låt eleven planera en måltid och räkna ut hur mycket som behövs till fyra personer."],
    },
    omda: [["Eleven tar en vara som inte står på listan", "Säg inte nej direkt. Peka på listan: ”Finns den här?” Lägg tillbaka varan tillsammans."], ["Eleven vill inte släppa varan i kassan", "Visa bilden Betala och sedan bilden Packa: ”Först pip, sedan får du den.”"], ["Eleven blir stressad i butiken", "Gå ut med det ni har. Att ha varit där räcker för idag. Gör nästa besök kortare."], ["Övriga elever väntar för länge", "Ge alla en roll: kassa, packare eller påfyllare. Byt roller halvvägs."]],
    vidare: ["Låt eleven hämta en sak till matlagningen eller fikat varje vecka.", "Skicka hem samma bildlista om vårdnadshavare vill. Då kan eleven handla på samma sätt där.", "Nästa steg: läsa prisskyltar, hitta i en ny butik eller handla från ett recept."],
  },

  // ══════════════════════════════════════════════════════════════════════════
  "Kommunikation/Turtagning i samtal": {
    id: "turtagning", version: "1.0", datum: "2027-01-01",
    rubrik: "Turtagning i samtal", bild: "mintur", minuter: 15,
    mal: "Idag ska vi turas om när vi pratar med varandra.",
    karna: "Först min tur, sedan din tur. När det är din tur lyssnar jag.",
    upplagg: "Arbeta två och två med en vuxen, eller i en grupp på högst fyra. Prata om något eleverna verkligen bryr sig om.",
    lgra: { rubriker: ["Samspela, tala och samtala"], innehall: "Turtagning och att börja, hålla igång och avsluta samtal. Frågor, svar och kommentarer med tal, tecken, kroppsspråk eller kommunikationsverktyg." },
    material: ["Kortet Min tur/Din tur (skriv ut här nedanför)", "Ämneskort: musik, djur, mat och spel", "Ett föremål som visar vems tur det är, till exempel en mikrofon eller en boll", "Elevernas egna kommunikationshjälpmedel"],
    forbered: ["Ta reda på vad varje elev tycker om. Lägg in de orden i hjälpmedlet.", "Sitt så att alla ser varandras ansikten och händer.", "Ladda hjälpmedlen och kontrollera volymen."],
    sakerhet: ["Prata inte om hem och familj som första ämne. Det kan väcka sådant som är svårt.", "Berättar en elev något som gör dig orolig: lyssna, lova inte att hålla det hemligt och följ skolans rutin."],
    gang: [
      { min: 2, rubrik: "Start", text: "Hälsa på var och en och vänta in en hälsning tillbaka. Det är den första turen." },
      { min: 2, rubrik: "Vi visar", text: "Två vuxna pratar kort om ett ämneskort och skickar mikrofonen mellan sig. Gör ett tydligt avbrott: ”Hoppsan, det var din tur.”" },
      { min: 8, rubrik: "Eleverna turas om", text: "Eleven väljer ämneskort. Ni skickar mikrofonen. Alla får säga, visa eller trycka fram något när de har den." },
      { min: 3, rubrik: "Avslut", text: "Visa bilden Klar och avsluta samtalet på riktigt: ”Tack för pratstunden. Hej då.”" },
    ],
    serie: ["Pass 1–2: bara turer, ett ämne.", "Pass 3–4: eleven väljer ämne och ställer en fråga.", "Pass 5–6: byt samtalspartner och ta bort mikrofonen.", "Varje dag: använd samma kort vid morgonsamling och lunch."],
    nivaer: {
      [TIDIG]: { mal: "Eleven är med i ett samspel där du och eleven gör något varannan gång.", gor: ["Sitt nära och i ögonhöjd. Börja med det eleven redan gör, till exempel ett ljud eller en knackning.", "Härma eleven en gång. Stanna sedan och titta förväntansfullt.", "Vänta på elevens nästa ljud, blick eller rörelse. Svara på den som om det vore en replik.", "Fortsätt så länge eleven är med. Sluta när eleven vänder sig bort."], sag: "Säg nästan ingenting. Elevens ljud är orden. Avsluta med: ”Nu slutar vi. Tack!”", minska: "Gör pausen lite längre, så att eleven får börja om leken själv.", visar: ["Svarar i minst två turer och startar själv igen efter en paus", "Svarar ibland när du väntar länge", "Visar ännu inget svar. Prova en annan tid på dagen, en annan plats eller ett annat ljud"] },
      [GRUND]: { mal: "Eleven väntar på sin tur och säger eller visar en sak.", gor: ["Eleven väljer mellan två ämneskort.", "Du börjar: ”Jag gillar hundar.” Skicka mikrofonen och vänd kortet till Din tur.", "Eleven säger, tecknar, pekar eller trycker fram en sak och skickar tillbaka.", "Gör två eller tre turer var. Avsluta med bilden Klar."], sag: "”Min tur: Jag gillar hundar.” (Vänd kortet.) ”Din tur.” (Vänta.)", minska: "Sluta säga ”din tur” och vänd bara kortet. Ta sedan bort kortet och använd bara blicken.", visar: ["Väntar och tar sin tur i minst två omgångar utan påminnelse", "Tar sin tur när du visar kortet", "Pratar hela tiden eller inte alls. Korta ner till en tur var"] },
      [UTV]: { mal: "Eleven håller igång ett samtal med en följdfråga och avslutar det.", gor: ["Eleven väljer ämne och börjar samtalet.", "Kamraten svarar. Eleven säger något som hör ihop med svaret, eller ställer en fråga.", "Öva på frågorna ”Vad tycker du?”, ”Varför då?” och ”Och du?”.", "Eleven avslutar: ”Det var kul att prata. Vi ses!”"], sag: "”Vad sa Alex nyss? Vad vill du veta mer om?”", minska: "Lägg frågekorten upp och ner på bordet. Eleven tittar bara när det behövs.", visar: ["Håller igång minst tre turer, ställer en följdfråga och avslutar", "Svarar bra, men ställer frågor bara med hjälp av kort", "Byter ämne hela tiden. Låt eleven upprepa det kamraten sa först"] },
    },
    akk: { ord: ["min tur", "din tur", "jag gillar", "fråga", "mer", "klar"], tips: ["Den som använder hjälpmedel behöver mer tid. Säg till gruppen: ”Nu skriver Sam. Vi väntar.”", "Använd elevens hjälpmedel själv när det är din tur. Be om lov först."] },
    assistent: { gor: ["Håll koll på att tystnaden får vara kvar.", "Var gärna elevens samtalspartner i första passet och dra dig sedan undan."], undvik: ["Svara i elevens ställe.", "Tolka elevens svar högt utan att fråga: ”Menade du så?”"] },
    schema: [["hej", "Säg hej"], ["valj", "Välj ämne"], ["mintur", "Min tur"], ["dintur", "Din tur"], ["lyssna", "Lyssna"], ["klar", "Klar"]],
    kort: [["mintur", "min tur"], ["dintur", "din tur"], ["lyssna", "lyssna"], ["fraga", "fråga"], ["gillar", "jag gillar"], ["gillarinte", "jag gillar inte"], ["musik", "musik"], ["djur", "djur"], ["mat", "mat"], ["spel", "spel"], ["mer", "mer"], ["klar", "klar"]],
    blad: [
      { id: "turkort", typ: "stora", titel: "Min tur / Din tur", kort: [["mintur", "Min tur"], ["dintur", "Din tur"]] },
      { id: "fragekort", typ: "text", titel: "Frågekort", kort: ["Vad tycker du?", "Varför då?", "Och du?", "Berätta mer!", "Vad hände sedan?", "Det var kul att prata. Vi ses!"] },
    ],
    behov: {
      kommunikation: ["Räkna en blick, ett tecken och ett knapptryck som en tur. De är lika mycket värda som tal.", "Lägg in något kort som alltid fungerar i hjälpmedlet: ”Berätta mer”, ”Håller med” och ”Byt ämne”."],
      tydlighet: ["Säg hur många turer det blir och visa med lika många klossar. Ta bort en kloss per tur.", "Gör slutet tydligt. Många tycker att det svåraste är att veta när ett samtal är över."],
      fokus: ["Låt eleven hålla mikrofonen eller bollen. Då syns det vems tur det är, och händerna får något att göra.", "Kasta bollen mellan er i stället för att sitta stilla."],
      rorelse: ["Byt mikrofonen mot en lampa eller ett stort kort som eleven inte behöver hålla.", "Placera hjälpmedlet så att eleven kan se både det och kamraten."],
      synhorsel: ["Säg namnet på den som har turen, så att alla vet vem som pratar: ”Nu är det Lea.”", "Sitt i halvcirkel med fönstret bakom eleven, inte bakom den som pratar."],
      sinnen: ["Kräv inte ögonkontakt. Att sitta bredvid varandra och titta på kortet är också att lyssna.", "Arbeta två och två i ett tyst rum. Låt inte alla prata samtidigt."],
      medicin: ["Ta ett kortare samtal med två turer när orken är låg.", "Blir eleven frånvarande mitt i samtalet kan det vara ett anfall och inte ointresse. Notera tiden och följ elevens plan."],
      utmaning: ["Samtala tre personer. Eleven ser till att alla får en tur.", "Öva i en chatt: vänta på svar, och prata om vad man ska tänka på innan man skickar något."],
    },
    omda: [["En elev pratar hela tiden", "Visa kortet Din tur och lämna över mikrofonen. Säg: ”Du får turen igen strax.”"], ["En elev säger ingenting", "Låt eleven passa genom att skicka mikrofonen vidare. Det är också en tur."], ["Eleverna pratar om sitt eget ämne hela tiden", "Bestäm två ämnen på kort: ditt och mitt. Ta varannan gång."], ["Någon blir avbruten och arg", "Stoppa lugnt, backa och låt eleven göra klart sin tur."]],
    vidare: ["Använd samma kort i spel, vid matbordet och på rasten.", "Berätta för alla vuxna runt eleven hur länge ni väntar på svar. Då gör alla lika.", "Nästa steg: ringa ett samtal, beställa på kafé eller prata med någon ny."],
  },

  // ══════════════════════════════════════════════════════════════════════════
  "Motorik/Kasta och fånga": {
    id: "kasta-fanga", version: "1.0", datum: "2027-01-01",
    rubrik: "Kasta och fånga", bild: "kasta", minuter: 20,
    mal: "Idag ska vi kasta och fånga bollar.",
    karna: "Jag tittar, jag kastar och jag är redo när bollen kommer.",
    upplagg: "Tre stationer i en hall, korridor eller på en gräsmatta. Alla arbetar på sitt sätt med samma sak.",
    lgra: { rubriker: ["Rörelse", "Hälsa och levnadsvanor"], innehall: "Motoriska rörelser med redskap i lekar, spel och idrotter, träning av koordination, samt uppvärmning och säkerhet." },
    material: ["Ärtpåsar eller mjuka tygbollar", "En badboll (den rör sig långsamt och är lätt att fånga)", "En större mjuk boll, ungefär som en fotboll", "Hinkar, rockringar eller tejpade rutor att kasta i"],
    forbered: ["Markera med tejp eller konor var man står och vart man kastar.", "Kasta bara åt ett håll och aldrig mot en dörr.", "Lägg fram en sorts boll per station."],
    sakerhet: ["Ta bort hårda saker runt kastområdet. Glasögon kan behöva sitta med band.", "Undvik latexballonger. De kan ge allergi, och trasiga bitar kan fastna i halsen.", "Fråga fysioterapeut eller vårdnadshavare innan ni börjar om eleven har shunt, skört skelett eller skador i axlar eller nacke.", "Kasta inte på någon som inte är redo."],
    gang: [
      { min: 2, rubrik: "Start", text: "Visa bildschemat och stationerna. Låt eleverna känna på bollarna." },
      { min: 3, rubrik: "Värm upp", text: "Rulla axlarna, sträck armarna uppåt och skaka händerna. Gör samma uppvärmning varje gång." },
      { min: 2, rubrik: "Jag visar", text: "Visa utan att prata: titta på målet, kasta, hämta. Säg sedan orden: ”Titta – kasta – hämta.”" },
      { min: 10, rubrik: "Stationer", text: "Eleverna övar cirka tre minuter per station. Visa bilden Stopp, byt och börja igen." },
      { min: 3, rubrik: "Avslut", text: "Samla in bollarna som en sista kastlek i hinken. Andas lugnt och visa bilden Klar." },
    ],
    serie: ["Pass 1–2: kasta och rulla mot ett mål.", "Pass 3–4: fånga en boll som studsar eller svävar.", "Pass 5–6: kasta och fånga med en kamrat.", "Sedan: använd kasten i ett spel som eleverna väljer."],
    nivaer: {
      [TIDIG]: { mal: "Eleven är med och släpper, puttar eller rullar en boll.", gor: ["Lägg en mjuk boll i elevens knä eller hand. Låt eleven känna på den i lugn och ro.", "Lägg bollen på ett lutande bord eller en ränna framför eleven.", "Säg ”Klara, färdiga …” och vänta. Elevens rörelse, blick eller ljud betyder kör.", "Eleven puttar. Låt bollen välta något som låter, till exempel tomma flaskor."], sag: "”Klara … färdiga …” (Vänta på eleven.) ”Kör!”", minska: "Håll din hand under elevens hand, så att eleven kan dra sig undan. Ta sedan bort handen när rörelsen har börjat.", visar: ["Puttar eller släpper bollen själv när du väntar", "Gör rörelsen när du stödjer under handen", "Drar sig undan från bollen. Prova en annan yta eller storlek"] },
      [GRUND]: { mal: "Eleven kastar mot ett mål och fångar en stor boll på nära håll.", gor: ["Eleven står på märket, en meter från en rockring eller hink.", "Eleven kastar tre ärtpåsar och hämtar dem.", "Stå två steg från eleven. Säg ”Redo?” och vänta på händerna framför magen.", "Studsa eller kasta badbollen mjukt underifrån. Eleven fångar den mot kroppen."], sag: "”Händerna fram. Titta på bollen. Nu kommer den.”", minska: "Visa bara händerna i stället för att säga det. Ta sedan ett steg bakåt.", visar: ["Träffar målet minst två gånger av tre och fångar bollen mot kroppen", "Kastar åt rätt håll, men behöver hjälp att vara redo", "Vänder bort huvudet när bollen kommer. Rulla bollen i stället"] },
      [UTV]: { mal: "Eleven kastar till och fångar från en kamrat, och väljer själv avstånd.", gor: ["Två elever står mitt emot varandra, två meter isär.", "De ropar varandras namn före varje kast.", "Efter fem lyckade kast tar båda ett steg bakåt.", "De hittar på ett eget spel med två regler och lär ut det till gruppen."], sag: "”Vad gjorde att det kastet gick fram?” ”Vilket avstånd passar er?”", minska: "Låt eleverna räkna och hålla koll på reglerna själva.", visar: ["Kastar så att kamraten kan fånga, och fångar med händerna", "Kastar och fångar på nära håll", "Kastar för hårt eller utan att titta. Använd badbollen och säg namnet först"] },
    },
    akk: { ord: ["boll", "kasta", "fånga", "redo", "stopp", "mer"], tips: ["Häng korten på en ring runt halsen. I rörelse behöver du ha dem nära.", "Bestäm en stoppsignal som både syns och hörs."] },
    assistent: { gor: ["Hämta bollar, så att eleven hinner kasta många gånger.", "Stå bakom eleven vid fångst, om eleven behöver trygghet."], undvik: ["Styra elevens arm genom hela kastet.", "Jämföra hur långt eleverna kastar."] },
    schema: [["varmupp", "Värm upp"], ["titta", "Titta"], ["kasta", "Kasta"], ["hamta", "Hämta"], ["byt", "Byt plats"], ["klar", "Klar"]],
    kort: [["boll", "boll"], ["kasta", "kasta"], ["fanga", "fånga"], ["rulla", "rulla"], ["titta", "titta"], ["redo", "redo"], ["stopp", "stopp"], ["byt", "byt"], ["paus", "paus"], ["mer", "mer"], ["hjalp", "hjälp"], ["klar", "klar"]],
    blad: [
      { id: "spelregler", typ: "mall", titel: "Vårt spel", rader: ["Spelet heter", "Vi kastar med", "Vi står så här långt isär", "Regel 1", "Regel 2", "Spelet är slut när"] },
    ],
    behov: {
      kommunikation: ["Låt eleven styra med Kasta, Mer och Stopp. Gör det eleven säger direkt, så märker hen att det fungerar.", "Vänta på elevens tecken för ”redo” före varje boll."],
      tydlighet: ["Säg antalet: ”Tre kast, sedan byter vi.” Lägg fram exakt tre ärtpåsar.", "Ha stationerna på samma plats varje gång."],
      fokus: ["Låt eleven börja kasta direkt efter uppvärmningen. Köer gör det svårt.", "Byt mål ofta: hink, ring och kägla. Själva rörelsen är densamma."],
      rorelse: ["Låt eleven sitta stadigt och kasta från stolen. Använd ränna eller ramp om handen inte kan kasta.", "Välj boll efter greppet: ärtpåse, boll med flikar eller en boll i ett nät."],
      synhorsel: ["Använd en boll i stark färg mot bakgrunden, eller en boll med bjällra i.", "Ge signalen Stopp med uppsträckt arm och färgat kort, inte bara med rösten."],
      sinnen: ["Börja med att rulla. En boll som kommer genom luften kan kännas hotfull.", "Hallar ekar. Använd tygbollar som inte studsar, och färre personer åt gången."],
      medicin: ["Lägg vila mellan stationerna och ha vatten nära. Titta efter trötthet innan eleven säger till.", "Vid epilepsi: ha ett fritt och mjukt golv runt eleven och en vuxen nära. Följ elevens plan."],
      utmaning: ["Kasta med den andra handen, eller medan ni går.", "Låt eleven leda uppvärmningen och förklara varför den behövs."],
    },
    omda: [["Eleven kastar bollen åt fel håll om och om igen", "Ge eleven en egen kastplats med vägg framför. Kastandet är ofta roligare än målet."], ["Eleven är rädd för bollen", "Backa till rulla. Låt eleven vara den som skickar bollen första gångerna."], ["Det blir vilt", "Visa Stopp och samla in bollarna. Börja om med ärtpåsar och en elev per station."], ["Eleven missar och ger upp", "Flytta målet närmare utan att säga något. Avsluta med ett kast som lyckas."]],
    vidare: ["Kasta papper i papperskorgen, tvätt i tvättkorgen eller bollar till en hund.", "Ta med en ärtpåse till rasten. Två minuter varje dag ger mer än en lång lektion.", "Nästa steg: boccia, basket mot låg korg eller frisbee ute."],
  },

  // ══════════════════════════════════════════════════════════════════════════
  "Verklighetsuppfattning/Veckans dagar": {
    id: "veckans-dagar", version: "1.0", datum: "2027-01-01",
    rubrik: "Veckans dagar", bild: "vecka", minuter: 15,
    mal: "Idag ska vi ta reda på vilken dag det är och vad som händer i veckan.",
    karna: "Veckan har sju dagar som kommer i samma ordning. Jag vet vad som händer idag.",
    upplagg: "En kort stund vid samma tid varje dag. Koppla dagarna till det eleven faktiskt gör, inte till en ramsa.",
    lgra: { rubriker: ["Matematik i vardagen"], innehall: "Tid och vanliga måttenheter för tid, samt planering av händelser och aktiviteter med och utan digitala verktyg." },
    material: ["Dagkorten (skriv ut i färg här nedanför)", "Aktivitetskort eller foton på det ni gör varje vecka", "En pil eller klämma som visar idag", "Ett föremål för dagens viktigaste aktivitet, till exempel en handduk för badet"],
    forbered: ["Häng upp dagkorten i en rad från vänster till höger, i elevernas ögonhöjd.", "Kontrollera färgerna. Korten följer de dagfärger som är vanliga i Sverige: grön, blå, vit, brun, gul, rosa och röd. Har skolan eller hemmet andra färger använder du dem.", "Välj en sak per skoldag som är lätt att känna igen."],
    sakerhet: ["Helgen ser olika ut. Elever kan bo växelvis, vara på korttids eller ha det svårt hemma. Fråga ”Vad händer på lördag?” bara om du vet att det är en trygg fråga.", "Visa inte en elevs privata schema för hela gruppen."],
    gang: [
      { min: 2, rubrik: "Start", text: "Samlas vid veckoraden. Peka på gårdagens kort: ”Igår var det …” Vänta på eleverna." },
      { min: 3, rubrik: "Idag", text: "En elev flyttar pilen till dagens kort. Alla säger eller visar dagen." },
      { min: 7, rubrik: "Vad händer?", text: "Eleverna arbetar på sin nivå med dagens och veckans aktiviteter." },
      { min: 3, rubrik: "Avslut", text: "Peka på morgondagen: ”Imorgon är det … Då ska vi …” Gå direkt till dagens första aktivitet." },
    ],
    serie: ["Vecka 1: bara idag. En dag, en färg, en aktivitet.", "Vecka 2: idag och imorgon.", "Vecka 3: igår, idag och imorgon.", "Vecka 4 och framåt: hela veckan och en egen planering."],
    nivaer: {
      [TIDIG]: { mal: "Eleven är med och känner igen dagens aktivitet genom ett föremål.", gor: ["Låt eleven känna på dagens föremål, till exempel handduken.", "Säg dagen och aktiviteten med få ord: ”Tisdag. Bada.”", "Lägg föremålet vid dagens färgkort tillsammans.", "Gå till aktiviteten direkt, med föremålet i handen. Då hör de ihop."], sag: "”Tisdag.” (Visa färgen.) ”Bada!” (Ge handduken och vänta.)", minska: "Håll fram föremålet och vänta på att eleven tar det eller rör sig mot dörren.", visar: ["Visar förväntan eller går mot rätt plats när hen får föremålet", "Känner på föremålet, men kopplar det inte till aktiviteten än", "Reagerar ännu inte. Använd samma föremål varje gång, precis innan aktiviteten"] },
      [GRUND]: { mal: "Eleven hittar dagens kort och sätter en aktivitet på rätt dag.", gor: ["Eleven hittar idag på veckoraden med hjälp av pilen och färgen.", "Eleven väljer mellan två aktivitetskort: ”Vad gör vi idag?”", "Eleven sätter kortet under rätt dag.", "Eleven pekar på nästa dag: ”Imorgon.”"], sag: "”Idag är det blått. Blått är … tisdag.” (Vänta före ordet.)", minska: "Säg bara ”Idag är det …” och vänta. Byt sedan färgkorten mot kort där färgen är mindre.", visar: ["Hittar idag och sätter aktiviteten rätt utan hjälp", "Hittar idag med pilen, men behöver stöd med imorgon", "Blandar ihop dagarna. Visa bara två kort: idag och imorgon"] },
      [UTV]: { mal: "Eleven planerar sin egen vecka och förbereder sig för en dag.", gor: ["Eleven fyller i veckan med ord, bilder eller i en kalender i mobilen.", "Eleven svarar på frågor: ”Vilken dag är det gympa? Hur många dagar är det kvar?”", "Eleven väljer en dag och skriver vad som behöver packas.", "Eleven ställer in en påminnelse kvällen före."], sag: "”Det är onsdag. Gympan är på fredag. Hur många gånger ska du sova?”", minska: "Låt eleven titta i sin egen kalender innan du svarar på ”Vad ska vi göra?”.", visar: ["Hittar i sin vecka, räknar dagar och förbereder sig själv", "Fyller i veckan, men behöver stöd med att räkna dagar", "Kan säga dagarna i ordning, men inte använda dem. Gå tillbaka till idag och imorgon"] },
    },
    akk: { ord: ["idag", "igår", "imorgon", "måndag–söndag", "skola", "ledig"], tips: ["Visa igår genom att peka bakåt på raden och imorgon genom att peka framåt. Gör alltid likadant.", "Ta bort eller vänd dagen när den är slut. Då syns det att tiden går."] },
    assistent: { gor: ["Använd samma dagord och färger resten av dagen.", "Gå till veckoraden när eleven frågar, i stället för att bara svara."], undvik: ["Rätta inför gruppen. Peka på pilen i stället.", "Lova något på en dag som kan ändras."] },
    schema: [["igar", "Igår"], ["idag", "Idag"], ["aktivitet", "Vad händer?"], ["imorgon", "Imorgon"], ["klar", "Klar"]],
    kort: [["man", "måndag"], ["tis", "tisdag"], ["ons", "onsdag"], ["tor", "torsdag"], ["fre", "fredag"], ["lor", "lördag"], ["son", "söndag"], ["idag", "idag"], ["igar", "igår"], ["imorgon", "imorgon"], ["skola", "skola"], ["ledig", "ledig"]],
    blad: [
      { id: "minvecka", typ: "vecka", titel: "Min vecka" },
      { id: "packlista", typ: "mall", titel: "Jag förbereder en dag", rader: ["Dagen är", "Då ska jag", "Tiden är", "Jag behöver packa", "Jag ställer in en påminnelse klockan"] },
    ],
    behov: {
      kommunikation: ["Lägg dagarna och elevens egna aktiviteter i hjälpmedlet, så att eleven själv kan fråga ”Vad händer imorgon?”.", "Ge två kort att välja på i stället för en öppen fråga."],
      tydlighet: ["Ha ett särskilt kort för ändringar. Sätt det på raden så fort du vet att något blir annorlunda, och visa vad som händer i stället.", "Säg hellre ”på fredag” och peka än ”snart” eller ”senare”."],
      fokus: ["Ge eleven uppdraget att flytta pilen varje dag.", "Håll stunden kort. Fem minuter varje dag är bättre än femton minuter ibland."],
      rorelse: ["Häng raden så att eleven når från stol eller rullstol. Kort med kardborre är lättare att flytta än magneter.", "Gör en golvvecka med färgade rutor att gå eller rulla fram på."],
      synhorsel: ["Låt varje dag ha en egen yta att känna på, till exempel sammet, sandpapper eller kartong. Färgen räcker inte för alla.", "Alla dagar slutar på -dag och kan låta lika. Säg början tydligt och visa kortet."],
      sinnen: ["Visa en dag i taget om hela raden ger för många färger och bilder.", "Byt föremål som känns eller luktar obehagligt mot ett foto."],
      medicin: ["Markera tunga dagar på raden och lägg vila dagen efter. Då kan eleven se att vilan kommer.", "Medicintider och vårdbesök är privata. Ha dem i elevens egen kalender och inte på väggen."],
      utmaning: ["Jämför två veckor: vad är lika och vad är olika?", "Låt eleven planera en aktivitet för gruppen: dag, tid, plats och vad alla ska ta med."],
    },
    omda: [["Planen ändras samma dag", "Gå till raden direkt. Ta bort det gamla kortet, sätt dit det nya och säg vad som är som vanligt."], ["Eleven frågar samma sak många gånger", "Svara genom att gå till raden tillsammans. Frågan handlar ofta om oro och inte om dagen."], ["Eleven rabblar dagarna utan att förstå", "Fråga ”Vad gör vi på tisdagar?” i stället för ”Vilka dagar finns det?”."], ["Det är måndag eller efter ett lov", "Börja om från idag. Räkna med att det tar några dagar."]],
    vidare: ["Ge eleven en egen liten vecka att ha i väskan, samma färger som i klassrummet.", "Stäm av färger och ord med hemmet, fritids och korttids, om vårdnadshavare vill.", "Nästa steg: månader, datum eller att hålla koll på en egen tid."],
  },

  // ══════════════════════════════════════════════════════════════════════════
  "Estetisk verksamhet/Spela enkla instrument": {
    id: "spela-instrument", version: "1.0", datum: "2027-01-01",
    rubrik: "Spela enkla instrument", bild: "trumma", minuter: 20,
    mal: "Idag ska vi spela tillsammans och följa en dirigent.",
    karna: "Jag spelar när det är dags att spela, och jag är tyst när det är dags att vara tyst.",
    upplagg: "Sitt i ring. En dirigent visar kort och alla svarar med sitt instrument. Tystnaden är lika viktig som ljudet.",
    lgra: { rubriker: ["Musicerande och musikskapande"], innehall: "Spel i olika former, improvisation och komposition med röst, rörelse, instrument och digitala verktyg, samt hörselvård." },
    material: ["Ett instrument per elev: trumma, maracas, triangel eller klockspel", "Egna instrument går bra: en hink som trumma eller en väl igenlimmad burk med ris", "Dirigentkorten: spela, tyst, starkt och svagt", "Hörselskydd till dem som vill ha"],
    forbered: ["Lägg instrumenten under en filt eller i en låda, så att de inte låter innan ni börjar.", "Prova ljudnivån själv i rummet.", "Ta fram en app eller knapp med ljud till den som inte kan hålla ett instrument."],
    sakerhet: ["Skydda hörseln: starka ljud bara korta stunder, och aldrig nära någons öra.", "Kontrollera att egna skakinstrument är täta. Små delar kan sättas i halsen.", "Torka av instrument som hålls mot munnen, och låt ingen dela dem."],
    gang: [
      { min: 2, rubrik: "Start", text: "Visa bildschemat. Lyssna på tystnaden tillsammans i tio sekunder." },
      { min: 4, rubrik: "Lär känna instrumenten", text: "Ta fram ett instrument i taget och spela på det. Eleverna väljer sitt." },
      { min: 3, rubrik: "Jag dirigerar", text: "Visa korten Spela och Tyst. Gör tydliga rörelser. Öva tills alla hinner sluta." },
      { min: 8, rubrik: "Eleverna spelar", text: "Lägg till Starkt och Svagt. Låt eleverna turas om att vara dirigent." },
      { min: 3, rubrik: "Avslut", text: "Spela svagare och svagare tills det är tyst. Lägg tillbaka instrumenten i lådan. Visa bilden Klar." },
    ],
    serie: ["Pass 1–2: spela och tyst.", "Pass 3–4: starkt och svagt, och eleverna dirigerar.", "Pass 5–6: lägg korten i en rad och spela er egen låt.", "Sedan: spela upp för en annan grupp eller gör en inspelning med ljud."],
    nivaer: {
      [TIDIG]: { mal: "Eleven är med och gör ljud, och märker skillnaden mellan ljud och tystnad.", gor: ["Låt instrumentet vila mot elevens hand eller kropp, så att eleven känner vibrationen.", "Spela en kort stund. Sluta tvärt och vänta.", "När eleven rör sig, tittar eller låter spelar du igen. Eleven styr musiken.", "Lägg instrumentet så att elevens egen rörelse ger ljud, till exempel bjällror vid handleden eller foten."], sag: "Spela … sluta … vänta. Viska: ”Mer?”", minska: "Gör pausen längre, så att eleven får be om mer på sitt eget sätt.", visar: ["Gör ljud själv eller ber om mer när det blir tyst", "Reagerar tydligt när musiken börjar eller slutar", "Visar obehag eller ingen reaktion. Prova ett svagare eller mörkare ljud"] },
      [GRUND]: { mal: "Eleven börjar och slutar spela när dirigenten visar kortet.", gor: ["Eleven väljer mellan två instrument.", "Dirigenten visar Spela. Alla spelar.", "Dirigenten visar Tyst. Alla lägger handen på instrumentet.", "Eleven är dirigent och visar korten för gruppen."], sag: "”Titta på kortet. Spela!” (Kort paus.) ”Tyst – handen på trumman.”", minska: "Visa bara kortet, utan att säga något. Byt sedan kortet mot en handrörelse.", visar: ["Börjar och slutar på signal minst tre gånger i rad", "Börjar på signal, men slutar lite efter de andra", "Spelar hela tiden. Öva med ett enda slag och sedan tyst"] },
      [UTV]: { mal: "Eleven gör en egen låt med kort och leder gruppen.", gor: ["Eleven lägger fyra till åtta kort i en rad: spela, tyst, starkt eller svagt.", "Eleven bestämmer vilket instrument som spelar vid varje kort.", "Gruppen spelar låten två gånger, medan eleven pekar.", "Eleven ändrar en sak och lyssnar på skillnaden."], sag: "”Hur vill du att låten ska kännas?” ”Vad hände när du bytte plats på korten?”", minska: "Låt eleven dirigera utan att peka på korten, eller spela låten utantill.", visar: ["Gör en egen låt, leder gruppen och berättar om ett val", "Gör en låt, men behöver stöd med att leda", "Lägger korten slumpvis. Börja med två kort: spela och tyst"] },
    },
    akk: { ord: ["spela", "tyst", "starkt", "svagt", "jag väljer", "mer"], tips: ["Dirigentkorten är kommunikation. En elev som inte talar kan leda hela gruppen.", "Spela in ett trumslag eller ett ord i en talknapp, så att den blir ett instrument."] },
    assistent: { gor: ["Spela själv och följ dirigenten. Eleven härmar lättare dig än en instruktion.", "Håll instrumentet stadigt, så att eleven kan göra slaget."], undvik: ["Spela med elevens hand.", "Fylla tystnaden med prat."] },
    schema: [["valj", "Välj instrument"], ["titta", "Titta på kortet"], ["spela", "Spela"], ["tyst", "Tyst"], ["byt", "Byt dirigent"], ["klar", "Klar"]],
    kort: [["spela", "spela"], ["tyst", "tyst"], ["starkt", "starkt"], ["svagt", "svagt"], ["trumma", "trumma"], ["maracas", "maracas"], ["triangel", "triangel"], ["klockspel", "klockspel"], ["tillsammans", "tillsammans"], ["mintur", "min tur"], ["mer", "mer"], ["klar", "klar"]],
    blad: [
      { id: "dirigentkort", typ: "stora", titel: "Dirigentkort", kort: [["spela", "Spela"], ["tyst", "Tyst"], ["starkt", "Starkt"], ["svagt", "Svagt"]] },
      { id: "varlat", typ: "lat", titel: "Vår låt", antal: 8 },
    ],
    behov: {
      kommunikation: ["Gör eleven till dirigent tidigt. Ett kort räcker för att styra hela gruppen.", "Svara på elevens ljud med samma ljud på ditt instrument. Det är ett samtal."],
      tydlighet: ["Börja och sluta med samma korta ljud varje gång, till exempel tre slag på triangeln.", "Visa hur många gånger ni ska spela. Ta bort en prick på tavlan för varje gång."],
      fokus: ["Dela ut instrumenten först när alla har sett hur man gör. Ett instrument i handen vill låta.", "Låt eleven stå och spela på en golvtrumma i stället för att sitta."],
      rorelse: ["Fäst instrumentet med halkskydd eller stativ. Gör klubban tjockare med skumgummi.", "Prova bjällror på handled eller fot, eller en app som svarar på en lätt beröring."],
      synhorsel: ["Låt eleven känna vibrationerna genom att hålla handen mot trumman eller sitta på ett trägolv.", "Förstora dirigentkorten och visa dem mot en enfärgad tröja. Säg ordet samtidigt till den som inte ser."],
      sinnen: ["Börja svagt. Säg till före varje starkt ljud, och låt eleven välja hörselskydd eller sitta längre bort.", "Välj mörka och mjuka ljud i stället för triangel och klockspel."],
      medicin: ["Låt eleven spela liggande eller halvsittande om det är skönare.", "Undvik appar med blinkande ljus om de kan utlösa anfall. Följ elevens plan."],
      utmaning: ["Rita egna tecken för ljud och skriv ner låten, så att någon annan kan spela den.", "Lägg en fast puls på trumman medan en annan elev improviserar ovanpå."],
    },
    omda: [["Det blir för högt", "Visa Tyst och vänta. Börja om med bara ett instrument och bygg på."], ["Eleven håller för öronen", "Sluta direkt. Erbjud hörselskydd, en plats längre bort eller rollen som dirigent."], ["Eleven stoppar instrumentet i munnen", "Byt till ett instrument som är stort och helt. Ha något annat att tugga på om eleven behöver det."], ["Alla vill ha samma instrument", "Lägg instrumenten i mitten och byt ett steg åt höger efter varje omgång."]],
    vidare: ["Använd Spela och Tyst som signal i andra lektioner, till exempel när ni ska samlas.", "Låt eleven visa sin låt för hemmet genom att ta med korten.", "Nästa steg: följa en enkel takt, spela till en låt som eleven valt eller göra musik digitalt."],
  },
  ...vardag, ...kommunikation, ...motorik, ...verklighet, ...estetisk,
  ...svenska, ...sva, ...matematik, ...engelska,
  ...no, ...so, ...teknik, ...praktiska, ...yngre,
};

export const LEKTIONER = { ...EGNA, ...delade(EGNA) };
