// ─── ÅRSKURSER ────────────────────────────────────────────────────────────────
// Lektionerna är skrivna för årskurs 7–9. Här står hur de görs i årskurs 1–3 (L) och 4–6 (M),
// och vilket centralt innehåll de hör till där. En lektion visas bara i en årskurs om båda finns.
// KURS: sammanfattning med egna ord av Lgra22 (SKOLFS 2011:28), kontrollerad mot Skolverkets kursplaner 2027-01-01. Inte citat.
// GOR: nyckeln är lektionens id. "|" skiljer punkterna åt.
export const STADIER = [{ id: "L", namn: "Årskurs 1–3" }, { id: "M", namn: "Årskurs 4–6" }, { id: "H", namn: "Årskurs 7–9" }];

const SV = { lasa: "Läsa och skriva", tala: "Tala, lyssna och samtala", text: "Texter", sprak: "Språkbruk", sok: "Informationssökning och källkritik" };
const MA = { tal: "Taluppfattning och tals användning", alg: "Algebra", geo: "Geometri", stat: "Statistik", statM: "Sannolikhet och statistik", pro: "Problemlösning" };
const EN = { inn: "Kommunikationens innehåll", lys: "Lyssna och läsa", tala: "Tala och samtala" };
const KH = "Kropp och hälsa", NMS = "Natur, miljö och samhälle", AR = "Året runt i naturen", MO = "Material och ämnen", KR = "Kraft och rörelse";
const LT = "Att leva tillsammans", LN = "Att leva i närområdet", LV = "Att leva i världen", LS = "Att leva i Sverige";
const TM = "Teknik, människa, samhälle och miljö", TL = "Tekniska lösningar", TA = "Arbetsmetoder för utveckling av tekniska lösningar";
const RO = "Rörelse", FR = "Friluftsliv och utevistelse", HL = "Hälsa och levnadsvanor";

const svenska = {
  lasa: { L: [SV.lasa, "Sambandet mellan ljud och bokstav, och att avkoda och förstå ord och enkla texter."], M: [SV.lasa, "Att avkoda, förstå och tolka ord och texter, och att återge vad de handlar om."] },
  skriva: { L: [SV.lasa, "Att skriva för hand och digitalt, stora och små bokstäver och texter där ord och bild hör ihop."], M: [SV.lasa, "Enkla texter med ord, bild och ljud, meningsbyggnad, skiljetecken och digitala skrivverktyg."] },
  tala: { L: [SV.tala, "Att berätta, fråga, lyssna och följa instruktioner, med kroppsspråk, bilder och tecken som stöd."], M: [SV.tala, "Olika sorters samtal, att lyssna aktivt och fråga, och att presentera med stöd av bilder."] },
  fakta: { L: [SV.text, "Beskrivande och förklarande texter för barn, och att söka information i källor för barn."], M: [SV.text, "Faktatexter och hur de är uppbyggda, och att söka i böcker och på webbplatser."] },
  ord: { L: [SV.sprak, "Ramsor, sånger och andra sätt att minnas ord, och ord för vardagen och känslor."], M: [SV.sprak, "Strategier för att minnas ord, och ord i vardagen och i skolan."] },
  uttal: { L: [SV.tala, "Uttal, betoning och satsmelodi."], M: [SV.tala, "Uttal, betoning och satsmelodi, och att förstå snabbt talspråk."] },
};
const engelska = {
  ord: { L: [EN.inn, "Ämnen som eleverna känner till, i vardagliga situationer, och enkla ord."], M: [EN.inn, "Vardagliga situationer och elevernas intressen, med ord och enkla fraser."] },
  tala: { L: [EN.tala, "Hälsningar, artighet, korta fraser, frågor och svar."], M: [EN.tala, "Samtal för kontakt, frågor och svar, beskrivningar och presentationer."] },
  lyssna: { L: [EN.lys, "Tydligt talad engelska, sånger, ramsor och filmade berättelser för barn."], M: [EN.lys, "Tydligt talad engelska och enkla instruktioner, berättelser, sånger och ramsor."] },
};
const matematik = {
  tal: { L: [MA.tal, "Naturliga tal med ord, material, bilder och tallinje, och enkla räknesätt."], M: [MA.tal, "Naturliga tal, positionssystemet, räknesätten och överslag."] },
  pengar: { M: [MA.pro, "Att lösa problem i vardagen, och pengars värde."] },
  tid: { L: [MA.geo, "Att mäta tid och planera händelser i ordning."], M: [MA.geo, "Att mäta och uppskatta tid, och planera händelser i ordning."] },
  mata: { L: [MA.geo, "Att jämföra och mäta längd och massa med vanliga enheter."], M: [MA.geo, "Att uppskatta, jämföra och mäta med standardenheter."] },
  form: { L: [MA.geo, "Grundläggande former och ord för läge."], M: [MA.geo, "Två- och tredimensionella former och deras egenskaper."] },
  sortera: { L: [MA.stat, "Enkla tabeller och diagram i undersökningar nära eleven."], M: [MA.statM, "Tabeller och diagram för att sortera och tolka resultat."] },
  monster: { L: [MA.alg, "Enkla mönster."], M: [MA.alg, "Mönster, och steg för steg-instruktioner som grund för programmering."] },
};
const no = {
  kropp: { L: [KH, "Några organ, vad de heter och vad de gör."], M: [KH, "Några organ, hur de ser ut, var de sitter och vad de gör."] },
  halsa: { L: [KH, "Varför kost, sömn, hygien, rörelse och vänner är viktiga."], M: [KH, "Hur kost, sömn, hygien och rörelse påverkar hur man mår, i kroppen och i tankarna."] },
  relation: { L: [KH, "Sociala relationers betydelse för att må bra."], M: [KH, "Pubertet, reproduktion, sexualitet och identitet, och frågor om relationer, kärlek och ansvar."] },
  natur: { L: [AR, "Årstider, och djur, växter och svampar i närmiljön."], M: [NMS, "Enkla näringskedjor, och hur djur och växter samspelar och anpassar sig."] },
  vader: { L: [AR, "Vad som kännetecknar årstiderna."], M: [NMS, "Vanliga väderfenomen och hur de mäts, och människans påverkan på naturen."] },
  vatten: { L: [MO, "Vattnets tre former."], M: [NMS, "Vattnets former och kretslopp."] },
  material: { L: [MO, "Att sortera material efter egenskaper, och återvinning."], M: [NMS, "Ämnens egenskaper, till exempel löslighet, och naturen som resurs."] },
  kemikalier: { M: [NMS, "Vanliga kemikalier i hemmet."] },
  sinnen: { L: [KH, "Hur vi upplever ljus, ljud, värme, smak och doft."], M: ["Systematiska undersökningar och granskning av information", "Enkla observationer och experiment, och att dokumentera resultatet."] },
  kraft: { L: [KR, "Krafter som märks vid lek och rörelse, till exempel friktion."], M: ["Systematiska undersökningar och granskning av information", "Enkla experiment, och att värdera resultatet."] },
  el: { L: ["Systematiska undersökningar", "Enkla observationer. Säkerhet med el står i kursplanen i teknik för årskurs 1–3."], M: [NMS, "Energikällor och enkla elektriska kretsar med batteri."] },
};
const so = {
  familj: { L: [LT, "Livsfrågor som är viktiga för eleven, till exempel kamratskap och könsroller."], M: [LT, "Livsfrågor i vardagen, till exempel jämställdhet, och vilken hjälp barn kan få av samhället."] },
  regler: { L: [LT, "Normer och regler i skolan och på nätet."], M: [LS, "Lagar, och vad som händer om man bryter mot dem."] },
  trafik: { L: [LT, "Trafikregler och hur man är säker i trafiken."], M: [LT, "Trafikregler."] },
  demokrati: { L: [LV, "Vad demokrati är och hur beslut fattas i skolan, och barns rättigheter."], M: [LV, "Demokrati, elevråd och hur man kan påverka, och barns rättigheter."] },
  val: { M: [LS, "Riksdag och regering, val och partier."] },
  tid: { L: ["Att undersöka verkligheten", "Tidslinjer, och begreppen dåtid, nutid och framtid."], M: [LS, "Viktiga händelser i svensk historia, från omkring 800 till 1900."] },
  forr: { L: [LN, "Hemortens historia och vad föremål berättar om livet förr."], M: [LS, "Hur människor levde i Sverige, från omkring 800 till 1900."] },
  handelser: { M: [LS, "Viktiga händelser i svensk historia, från omkring 800 till 1900."] },
  intervju: { L: ["Att undersöka verkligheten", "Att ta reda på saker genom att fråga, lyssna och titta."], M: ["Metoder och verktyg", "Intervjuer och observationer."] },
  hogtider: { L: [LV, "Högtider, symboler och berättelser inom kristendom, islam och judendom."], M: [LV, "Ritualer och berättelser inom kristendom, islam och judendom, och en introduktion till hinduism och buddhism."] },
  tro: { M: [LV, "Berättelser och levnadsregler inom kristendom, islam och judendom, och en introduktion till hinduism och buddhism."] },
  etik: { L: [LT, "Moraliska frågor, till exempel kamratskap."], M: [LT, "Moraliska frågor i vardagen, till exempel utanförskap och kränkningar."] },
  kartaN: { L: ["Att undersöka verkligheten", "Kartor, och platser i närmiljön som är viktiga för eleven."], M: ["Metoder och verktyg", "Fältstudier, och hur kartor är uppbyggda."] },
  kartaS: { M: [LV, "Namn och läge på platser i Sverige, Europa och världen."] },
  glob: { L: ["Att undersöka verkligheten", "Jordgloben och kartor."], M: [LV, "Namn och läge på platser i Sverige, Europa och världen."] },
  service: { L: [LN, "Sjukvård, räddningstjänst och skola, och yrken i närområdet."], M: [LS, "Samhällets service, till exempel sjukvård och fritidsutbud, och yrken."] },
  handla: { M: [LS, "Yrken och samhällets service. Pengar och inköp står i kursplanerna i matematik och i hem- och konsumentkunskap."] },
};
const KURS = {
  "Kommunikation": {
    samspel: { L: ["Samspela, tala och samtala", "Att uttrycka sig med kroppsspråk, tecken, tal och verktyg, att turas om och att börja och avsluta samspel."], M: ["Samspela, tala och samtala", "Att fråga, svara och kommentera, hålla igång och avsluta samtal, och att kommunicera säkert på nätet."] },
    lasa: { L: ["Avläsa, läsa och skriva", "Bokstäver och ljud, och att avkoda och förstå enkla ord."], M: ["Avläsa, läsa och skriva", "Att läsa och förstå enkla ord och meningar."] },
    skriva: { L: ["Avläsa, läsa och skriva", "Att skriva enkla ord."], M: ["Avläsa, läsa och skriva", "Att skriva enkla ord och meningar, för hand och digitalt."] },
    texter: { L: ["Texter", "Rim, ramsor, sånger, bilderböcker och sagor."], M: ["Texter", "Sånger, bilderböcker, kapitelböcker, sagor och myter."] },
  },
  "Motorik": {
    grov: { L: [RO, "Grundläggande rörelser och lekar, inne och ute, med och utan redskap."], M: [RO, "Grundläggande och sammansatta rörelser i lekar, spel och idrotter, och övningar för koordination och styrka."] },
    fin: { L: [RO, "Finmotoriska rörelser."], M: [RO, "Finmotoriska rörelser."] },
    musik: { L: [RO, "Enkla danser och rörelser till musik."], M: [RO, "Danser och rörelser till musik."] },
    ute: { L: [FR, "Att vara ute i naturen och hitta i närmiljön."], M: [FR, "Utevistelser under olika årstider, allemansrättens grunder och ord för läge och riktning."] },
  },
  "Vardagsaktiviteter": {
    hygien: { L: ["Vardag i hemmet", "Rutiner för hygien och rengöring."], M: ["Vardag i hemmet", "Rutiner för hygien och rengöring."] },
    mat: { L: ["Vardag i hemmet", "Enkel matlagning, säkra redskap och att ta vara på mat."], M: ["Vardag i hemmet", "Enkel matlagning, att följa instruktioner och att sätta ihop en måltid."] },
    redskap: { M: ["Vardag i hemmet", "Redskap och utrustning i hemmet och hur de används säkert."] },
    inkop: { M: ["Vardag i hemmet", "Priser på vanliga varor, olika sätt att betala och rutiner vid inköp."] },
    sopor: { M: ["Vardag i hemmet", "Att ta vara på mat och återvinna."] },
  },
  "Verklighetsuppfattning": {
    tid: { L: ["Matematik i vardagen", "Att planera händelser i ordning och förstå hur lång tid något tar."], M: ["Matematik i vardagen", "Att planera händelser i ordning och förstå hur lång tid något tar."] },
    rum: { L: ["Matematik i vardagen", "Rum, läge, form och riktning."], M: ["Matematik i vardagen", "Att planera i ordning och att mäta längd. Ord för läge och riktning står i ämnesområdet motorik."] },
    natur: { L: [AR, "Årstider, och djur, växter och svampar i närmiljön."], M: [NMS, "Hur djur och växter anpassar sig till årstiderna."] },
    plats: { L: ["Matematik i vardagen", "Rum och läge. Platser i närmiljön står i ämnesområdet vardagsaktiviteter."], M: ["Matematik i vardagen", "Händelser i ordning. Platser som är viktiga för eleven står i ämnesområdet vardagsaktiviteter."] },
    samhalle: { L: ["Tekniska lösningar", "Teknik i vardagen. Räddningstjänst, bibliotek och yrken står i ämnesområdet vardagsaktiviteter."], M: ["Tekniska lösningar", "Enkla tekniska system. Sjukvård och fritidsutbud står i ämnesområdet vardagsaktiviteter."] },
  },
  "Estetisk verksamhet": {
    bild: { L: ["Bildframställning och bildanalys", "Teckning, måleri, modellering och berättande bilder, och vad verktygen heter."], M: ["Bildframställning och bildanalys", "Teckning, måleri, tryck och tredimensionellt arbete, och vad bilder berättar."] },
    digital: { L: ["Bildframställning och bildanalys", "Att fotografera och föra över bilder."], M: ["Bildframställning och bildanalys", "Foto, film och digitala bilder, och vad som gäller när man använder bilder."] },
    spela: { L: ["Musicerande och musikskapande", "Sång och spel, att härma och hitta på, och puls, tempo och styrka."], M: ["Musicerande och musikskapande", "Sång och spel i olika genrer, att härma och hitta på, och rytm, klang och tonhöjd."] },
    uppleva: { L: ["Musicerande och musikskapande", "Tankar, känslor och inre bilder som musiken väcker."], M: ["Musicerande och musikskapande", "Instrument, musik från olika kulturer och tankar och känslor som musiken väcker."] },
  },
  "Svenska": svenska, "Svenska som andraspråk": svenska, "Matematik": matematik, "Engelska": engelska,
  "NO": no, "Biologi": no, "Fysik": no, "Kemi": no, "SO": so, "Historia": so, "Geografi": so, "Religionskunskap": so, "Samhällskunskap": so,
  "Teknik": {
    nat: { M: [TM, "Möjligheter, risker och säkerhet med teknik, bland annat när information skickas digitalt."] },
    bygga: { L: [TL, "Material att bygga med och hur de sätts ihop, och att rita eller bygga en enkel modell."], M: [TL, "Stabila konstruktioner och material, och hur saker i vardagen kan förbättras."] },
    el: { M: [TM, "Säkerhet med el, och hur delar i vardagliga saker samverkar."] },
    kod: { L: [TA, "Att styra föremål med enkel programmering."], M: [TA, "Att styra föremål med programmering."] },
  },
  "Bild": {
    teknik: { L: ["Tekniker, verktyg och material", "Verktyg för att teckna och måla, och vad de heter."], M: ["Tekniker, verktyg och material", "Linjer, färg, förgrund och bakgrund, och verktyg för olika tekniker."] },
    collage: { L: ["Bildframställning", "Att använda bilder igen, till exempel i collage."], M: ["Bildframställning", "Att bearbeta bilder i collage och montage."] },
    digital: { L: ["Bildframställning", "Att fotografera och föra över bilder."], M: ["Bildframställning", "Foto och digitala bilder, och vad som gäller när man använder bilder."] },
    analys: { L: ["Bildanalys", "Vad bilder berättar, och ord för att prata om dem."], M: ["Bildanalys", "Reklambilder och nyhetsbilder, och vad de vill säga."] },
  },
  "Musik": {
    sjunga: { L: ["Musicerande och musikskapande", "Sång i olika former, och hur rösten kan varieras."], M: ["Musicerande och musikskapande", "Sång i olika former, och röst- och hörselvård."] },
    spela: { L: ["Musicerande och musikskapande", "Spel, att härma och hitta på, och puls, tempo och styrka."], M: ["Musicerande och musikskapande", "Spel och improvisation, rytm, klang och tonhöjd, och symboler med bildstöd."] },
    uppleva: { L: ["Musikens sammanhang och funktioner", "Tankar, känslor och inre bilder som musiken väcker."], M: ["Musikens sammanhang och funktioner", "Hur musik påverkar människor, och vad som utmärker olika sorters musik."] },
  },
  "Idrott och hälsa": {
    rorelse: { L: [RO, "Grundläggande rörelser i lekar, inne och ute, med och utan redskap."], M: [RO, "Rörelser i lekar, spel och idrotter, och övningar för puls, koordination, styrka och rörlighet."] },
    dans: { L: [RO, "Takt och rytm i enkla danser."], M: [RO, "Takt och rytm i danser och rörelser till musik."] },
    ute: { L: [FR, "Att vara ute under olika årstider, hitta i närmiljön och bete sig rätt i naturen."], M: [FR, "Utevistelser under olika årstider, enkla kartor och allemansrätten."] },
    halsa: { L: [HL, "Att berätta hur olika aktiviteter känns."], M: [HL, "Hur aktiviteter påverkar kroppen och hälsan."] },
    hygien: { L: [HL, "Säkerhet och hänsyn. Hygien står i kursplanen i NO och i ämnesområdet vardagsaktiviteter."], M: [HL, "Säkerhet och hänsyn. Hygien står i kursplanen i NO och i ämnesområdet vardagsaktiviteter."] },
    vatten: { L: [RO, "Vattenvana: att balansera, flyta och simma."], M: [FR, "Säkerhet vid vatten under olika årstider, och nödsituationer med hjälpredskap."] },
    hjalp: { L: [HL, "Säkerhet och hänsyn vid aktiviteter."], M: [HL, "Första hjälpen, och att förebygga skador."] },
  },
  "Slöjd": {
    teknik: { L: ["Slöjdens material, verktyg och hantverkstekniker", "Metall, textil och trä, enkla tekniker och verktyg som används säkert."], M: ["Slöjdens material, verktyg och hantverkstekniker", "Olika material, verktyg, enkla mönster och arbetsbeskrivningar."] },
    process: { L: ["Slöjdens arbetsprocesser", "Idé, val, att göra och att berätta hur man gjorde."], M: ["Slöjdens arbetsprocesser", "Idé, val, att göra och att tänka tillbaka, och hur delarna hör ihop."] },
  },
  "Hem- och konsumentkunskap": Object.fromEntries(Object.entries({
    mat: ["Mat och matlagning", "Enkel matlagning, recept, smak och säkra redskap. Innehållet är gemensamt för årskurs 1–6."],
    hygien: ["Mat och matlagning", "Hygien och säkerhet när mat hanteras och förvaras. Innehållet är gemensamt för årskurs 1–6."],
    duka: ["Levnadsvanor", "Måltiden som gemenskap, och olika mattraditioner. Innehållet är gemensamt för årskurs 1–6."],
    inkop: ["Privatekonomi och konsumtion", "Att planera och handla, och jämföra pris och kvalitet. Innehållet är gemensamt för årskurs 1–6."],
    pengar: ["Privatekonomi och konsumtion", "Att tjäna, spara och använda pengar, och olika sätt att betala. Innehållet är gemensamt för årskurs 1–6."],
    reklam: ["Privatekonomi och konsumtion", "Skillnaden mellan saklig information och reklam, även dold. Innehållet är gemensamt för årskurs 1–6."],
    sopor: ["Levnadsvanor", "Att hushålla och återvinna, hemma och i närområdet. Innehållet är gemensamt för årskurs 1–6."],
  }).map(([k, v]) => [k, { L: v, M: v }])),
};

// Vilket innehåll varje moment hör till. Momenten står i samma ordning som i AMNEN.
const MOMENT = {
  "Kommunikation": { samspel: ["Använda bildstöd i kommunikation", "TAKK – tecken som stöd", "Digitala kommunikationshjälpmedel", "Initiera och avsluta samtal", "Turtagning i samtal", "Digitalt kommunicera"], lasa: ["Ordbilder", "Läsa med bildstöd"], skriva: ["Skriva med stöd"], texter: ["Böcker och berättelser"] },
  "Motorik": { grov: ["Gå, springa, hoppa med stöd", "Balans och kroppskännedom", "Kasta och fånga"], musik: ["Rörelse till musik"], ute: ["Utomhusaktiviteter"], fin: ["Klippa med sax", "Forma med lera", "Pärla och tråda", "Använda bestick", "Skriva och rita med stöd"] },
  "Vardagsaktiviteter": { hygien: ["På- och avklädning", "Hygien – tvätta händer och tänder", "Toalettbesök självständigt", "Sköta håret och utseendet"], mat: ["Äta och dricka", "Duka och plocka undan", "Enkel matlagning"], sopor: ["Källsortering"], inkop: ["Handla i butik"], redskap: ["Använda hushållsmaskiner"] },
  "Verklighetsuppfattning": { tid: ["Dygnet – dag och natt", "Veckans dagar", "Månader och årstider", "Högtider och traditioner"], rum: ["Orientera sig i skolan", "Karta och rum"], plats: ["Mitt hem och min skola"], natur: ["Natur och årstider"], samhalle: ["Enkla samhällsfunktioner"] },
  "Estetisk verksamhet": { bild: ["Rita och måla fritt", "Skulptera med lera", "Collage", "Bild och känsla"], digital: ["Digitalt skapande"], spela: ["Sjunga och rytm", "Dans och rörelselek", "Spela enkla instrument"], uppleva: ["Lyssna och uppleva", "Musik och välmående"] },
  "Svenska": { lasa: ["Läsa enkla ord och meningar", "Läsförståelse med bildstöd", "Läsa och återberätta", "Lässtrategier med stöd"], fakta: ["Faktatexter på enkel nivå"], skriva: ["Skriva sitt namn", "Skriva enkla meningar", "Digitalt skrivande", "Kommunicera med text och bild", "Använda tangentbord och surfplatta"], tala: ["Berätta om sig själv", "Lyssna och följa instruktioner", "Samtala i grupp", "Använda AKK i samtal", "Ställa och svara på frågor"] },
  "Svenska som andraspråk": { ord: ["Nya ord med bild och modersmål", "Ord i klassrummet", "Vardagsord – kläder, mat och kropp"], tala: ["Presentera sig och fråga", "Förstå instruktioner på svenska"], uttal: ["Uttal och språkljud"], lasa: ["Läsförståelse med bildstöd"], fakta: ["Faktatexter på enkel nivå"], skriva: ["Skriva enkla meningar"] },
  "Matematik": { tal: ["Räkna 1–10", "Räkna 1–20", "Addition med konkret material", "Subtraktion med konkret material"], pengar: ["Pengar och betalning i vardagen"], tid: ["Klockan – hel och halv", "Dagar och veckor", "Kalender och planering"], mata: ["Mäta längd med linjal", "Väga föremål"], form: ["Känna igen former", "Rumslig förståelse"], sortera: ["Sortera och kategorisera"], monster: ["Enkla mönster"] },
  "Engelska": { tala: ["Hälsa och presentera sig", "Vardagsfraser", "Förstå och svara på enkla frågor"], ord: ["Färger och siffror på engelska", "Kroppsdelar på engelska", "Djur på engelska", "Mat och dryck på engelska", "Kläder på engelska", "Siffror 1–20 på engelska", "Dagar och månader på engelska", "Räkna och benämna på engelska"], lyssna: ["Förstå enkla instruktioner på engelska", "Följa enkla instruktioner på engelska", "Enkla sånger och ramsor", "Titta på korta filmer på engelska"] },
  "NO": { kropp: ["Kroppens delar"], halsa: ["Sunda vanor – mat och sömn", "Hygien i vardagen", "Känslor och välmående", "Kroppen vid rörelse"], natur: ["Årstider", "Djur och natur nära oss"], vader: ["Väder och klimat"], material: ["Källsortering och miljö"], vatten: ["Vatten och naturresurser"], relation: ["Min kropp och mina gränser", "Relationer och samtycke", "Kroppen förändras i puberteten"] },
  "Biologi": { kropp: ["Kroppens organ – enkelt"], natur: ["Djur och deras ungar", "Växter och fotosyntesen enkelt", "Ekosystem nära oss"], relation: ["Min kropp och mina gränser", "Relationer och samtycke", "Kroppen förändras i puberteten"] },
  "Fysik": { sinnen: ["Ljus och mörker", "Ljud i vardagen"], el: ["Elektricitet – säkerhet"], kraft: ["Enkla maskiner"] },
  "Kemi": { vatten: ["Fast, flytande, gas"], material: ["Blandningar i köket", "Återvinning och material"], kemikalier: ["Säkerhet med kemikalier"] },
  "SO": { familj: ["Familjen och hemmet"], regler: ["Regler och lagar"], handla: ["Att handla och betala"], trafik: ["Kollektivtrafik och samhällsservice"], demokrati: ["Demokrati på enkel nivå"], hogtider: ["Högtider och traditioner", "Svenska traditioner"], tid: ["Tid – dåtid och nutid"], forr: ["Hur levde man förr?"] },
  "Historia": { tid: ["Tidslinjen – dåtid och nutid"], forr: ["Hur levde man förr?"], handelser: ["Kända historiska händelser enkelt"], intervju: ["Familjehistoria"] },
  "Geografi": { kartaS: ["Sverige på kartan", "Norden – grannländer"], glob: ["Världens kontinenter enkelt"], kartaN: ["Mitt bostadsområde"] },
  "Religionskunskap": { hogtider: ["Högtider i olika religioner"], etik: ["Etik och moral i vardagen", "Empati och medmänsklighet"], tro: ["Vad tror människor på?"] },
  "Samhällskunskap": { demokrati: ["Demokrati – vad är det?"], regler: ["Regler och lagar"], val: ["Val och röstning enkelt"], service: ["Samhällsservice"] },
  "Teknik": { nat: ["Internet och appar – så fungerar det", "Digitala tjänster och säkerhet"], bygga: ["Uppfinna något som löser ett problem"], el: ["Koppla en lampa"], kod: ["Programmera en väg"] },
  "Bild": { teknik: ["Rita med olika verktyg", "Måla med fingrar och penslar"], collage: ["Collage och klipp-klistra"], digital: ["Digitalt bildskapande"], analys: ["Bild som kommunikation"] },
  "Musik": { sjunga: ["Sjunga enkla sånger"], spela: ["Rytm och rörelse", "Spela enkla instrument"], uppleva: ["Lyssna och reagera på musik", "Musik och känslor"] },
  "Idrott och hälsa": { rorelse: ["Grundrörelser – gå, springa, hoppa", "Balans och koordination", "Enkla bollövningar"], dans: ["Dans och rörelse till musik"], ute: ["Utomhusaktiviteter"], halsa: ["Vikten av rörelse", "Kost och välmående", "Vila och återhämtning"], hygien: ["Hygien efter rörelse"], vatten: ["Trygg vid vatten"], hjalp: ["Första hjälpen"] },
  "Slöjd": { teknik: ["Klippa och forma", "Sy enkla stygn", "Forma med lera", "Enkla träarbeten"], process: ["Planera och göra ett föremål"] },
  "Hem- och konsumentkunskap": { mat: ["Enkel matlagning"], hygien: ["Hygien i köket"], duka: ["Duka och äta"], inkop: ["Handla mat", "Handla och betala"], sopor: ["Källsortering hemma"], pengar: ["Pengars värde"], reklam: ["Reklam och påverkan"] },
};

const GOR = {
  // ── Vardagsaktiviteter
  pakladning: { L: "Ta ett plagg i taget, i hallen när ni ändå ska ut. Börja bakifrån: du gör nästan allt och eleven gör det sista själv.|Lek klädaffär eller klä en docka i samma ordning som på bildschemat.", M: "Låt eleven själv välja kläder efter vädret kvällen före eller före rasten.|Öva på ett svårt moment i taget: knappar, dragkedja eller skosnören." },
  hygien: { L: "Sjung en kort ramsa medan ni gnider, så att det räcker länge. Använd en pall om eleven inte når.|Dela upp det: händerna en vecka, tänderna en annan. En vuxen hjälper till med tänderna.", M: "Låt eleven bocka av på en egen lista vid handfatet.|Gör glitterövningen: glitter på händerna visar var smutsen sitter." },
  toalett: { L: "Gå vid fasta tider, till exempel efter frukost och före rast. Följ samma bilder varje gång.|Stäng dörren så mycket det går. Också yngre elever har rätt att vara ifred.", M: "Låt eleven själv säga till, med kort, tecken eller klocka.|Öva på dörrlås och på att knacka innan man går in." },
  "ata-dricka": { L: "Låt eleven hälla och ta mat själv i små mängder, från små kannor och skålar.|Smaka utan krav: titta, lukta, röra och slicka räknas.", M: "Låt eleven välja mellan två saker på buffén och säga till när det räcker.|Gör eleven till den som frågar andra vid bordet om de vill ha mer." },
  har: { L: "Lek frisör med docka, spegel och borste. Eleven kammar dig eller dockan först.|Håll det kort och låt eleven hålla i borsten.", M: "Låt eleven prova olika sätt att ha håret och välja själv.|Prata om att alla bestämmer över sitt eget utseende." },
  duka: { L: "Använd ett underlägg där tallrik, glas och bestick är ritade.|Duka till dockor eller mjukisar först och sedan till gruppen.", M: "Låt eleven räkna hur många som kommer och hämta rätt antal.|Ge eleven ansvaret för ett bord under en vecka." },
  matlagning: { L: "Välj mat utan spis: smörgås, fruktspett eller yoghurt med topping.|Ge varje elev ett enda moment och låt dem följa ett recept med tre bilder.", M: "Välj ett recept med fyra till sex bilder. Spisen används bara tillsammans med en vuxen.|Låt eleven mäta själv med mått i olika färg." },
  kallsortering: { L: "Börja med två lådor, till exempel papper och plast, med en riktig sak fastsatt på varje.|Gör det till en lek: kasta rätt sak i rätt låda.", M: "Använd tre eller fyra lådor och gå till skolans riktiga kärl.|Räkna hur mycket klassen sorterar på en vecka." },
  "handla-i-butik": { L: "Lek affär i klassrummet med tomma förpackningar och en lista på två bilder.|Gå till en riktig affär och köp en enda sak. En vuxen håller eleven nära i trafiken.", M: "Öva i klassrummet först och handla sedan tre saker på riktigt.|Låt eleven lämna varorna och ta emot kvittot, med en vuxen bredvid." },
  maskiner: { M: "Välj en ofarlig maskin: dammsugare, mixer med lock eller tvättmaskin.|En vuxen sätter i kontakten och står bredvid hela tiden." },
  // ── Kommunikation
  turtagning: { L: "Gör det i lek: rulla en boll, bygg torn eller lägg pussel varannan gång.|Säg och visa ”min tur, din tur” varje gång, också vid gungan och kön.", M: "Använd brädspel och korta frågor om saker eleverna gillar.|Låt eleverna själva hålla reda på turen med ett kort eller föremål." },
  bildstod: { L: "Börja med två bilder av saker eleven älskar. Ge saken direkt när bilden används.|Ha bilderna med i leken, på gården och vid maten.", M: "Låt eleverna göra egna kartor för rasten, spel och kompisar.|Öva på att be om hjälp, säga nej och kommentera, inte bara att be om saker." },
  takk: { L: "Välj tecken från en sång eller saga ni ändå använder. Ett till två i taget.|Alla vuxna och barn i gruppen gör tecknen.", M: "Låt eleverna välja fyra tecken som de har nytta av på rasten.|Lek gissa tecknet, och lär ut dem till en annan klass." },
  "digitala-hjalpmedel": { L: "En knapp med ett roligt meddelande räcker: ”En gång till!”|Visa själv hur den används i leken. Kräv inte att eleven härmar.", M: "Låt eleven vara med och välja ord, röst och bilder.|Öva i riktiga situationer: köa, beställa och fråga en kompis." },
  "starta-samtal": { L: "Öva på hej, kom och hejdå i lek med dockor.|Visa hur man frågar om man får vara med.", M: "Öva på tre sätt att börja på rasten: fråga, visa något eller erbjuda sig att hjälpa.|Gör ett eget kort för ”får jag vara med?”." },
  ordbilder: { L: "Börja med elevens namn, kompisars namn och saker i rummet.|Sätt orden på riktiga saker och lek ordjakt.", M: "Välj ord från elevens intressen: spel, djur, lag eller maträtter.|Samla orden i en egen ordlåda och läs dem i korta meningar." },
  "lasa-bild": { L: "Läs samma korta text med bilder varje dag i en vecka. Eleven pekar.|Använd en text om gruppen själv, med foton om alla får vara med.", M: "Välj en serieruta, ett recept eller en spelregel.|Låt eleven läsa för en yngre elev." },
  "skriva-stod": { L: "Skriv i sand, rakskum eller med stämplar före penna. Kluddar räknas som skrift.|Skriv något kort som används direkt: en namnlapp eller en skylt.", M: "Skriv till någon på riktigt: ett kort, en lista eller en lapp.|Låt eleven välja mellan penna, stämpel och tangentbord." },
  digitalt: { L: "Skicka en bild eller ett röstmeddelande till en annan grupp, från lärarens platta.|Säg enkelt: fråga en vuxen innan du skickar något.", M: "Använd lärarens eller skolans konto. Många tjänster har en åldersgräns.|Prata om snälla och elaka meddelanden, och om att visa en vuxen när något känns fel." },
  berattelser: { L: "Välj en saga med upprepning, och ha saker eller dockor som hör till.|Läs samma bok många gånger och låt eleven fylla i det som upprepas.", M: "Välj en berättelse om spänning, humor eller djur, gärna en kapitelbok i korta bitar.|Låt eleven välja slut eller spela en roll." },
  // ── Motorik
  "ga-springa": { L: "Gör en djurbana: smyg som en katt, hoppa som en groda, stampa som en elefant.|Spring korta sträckor till en tydlig matta eller ring.", M: "Gör en hinderbana som eleverna själva får bygga om.|Låt eleven jämföra med sitt eget senaste varv, inte med andra." },
  balans: { L: "Gå på rep på golvet, stå som en flamingo och rulla i mattor.|Sjung om kroppens delar och rör dem samtidigt.", M: "Använd balansbräda, låg bänk och enkla kamratövningar där alla har sagt ja.|Låt eleven hitta på en egen balans som de andra provar." },
  "kasta-fanga": { L: "Använd ballong, ärtpåse eller mjuk stor boll. Rulla först, kasta sedan.|Kasta i en stor korg på nära håll.", M: "Öka avståndet lite i taget och byt till mindre bollar.|Gör det till ett spel där gruppen räknar tillsammans." },
  "rorelse-musik": { L: "Använd rörelsesånger och lek stoppdans.|Gör en rörelse per del av sången, samma varje gång.", M: "Låt eleverna hitta på varsin rörelse och sätt ihop dem till en dans.|Välj låtar som gruppen röstar fram." },
  utomhus: { L: "Gå till samma plats varje gång och leta efter en sak: en kotte, en pinne, ett löv.|Sätt en tydlig gräns med band, och räkna gruppen ofta.", M: "Gör en skattjakt med bilder eller en enkel karta.|Låt eleverna bygga koja eller undersöka småkryp." },
  klippa: { L: "Börja med att riva. Klipp sedan av remsor med ett enda klipp.|Använd självöppnande sax och tjockt papper.", M: "Klipp längs tjocka linjer och runda former till något som används, till exempel ett kort.|Låt eleven rita formen själv." },
  "lera-motorik": { L: "Rulla, banka och platta ut med händerna. Modellera eller trolldeg är mjukare än lera.|Göm små, säkra saker i leran och leta. Håll koll om eleven stoppar saker i munnen.", M: "Gör bokstäver, djur eller figurer till ett spel.|Prova verktyg: kavel, gaffel och vitlökspress." },
  parla: { L: "Använd stora träpärlor och styvt snöre eller piprensare. Undvik små pärlor om eleven stoppar saker i munnen.|Trä två färger varannan gång.", M: "Gör ett armband eller en nyckelring efter ett eget mönster.|Låt eleven rita mönstret först." },
  bestick: { L: "Öva med lera eller mjuk frukt före maten. Börja med sked och gaffel.|Använd bestick med tjockt skaft.", M: "Öva på att skära mjuk mat med bordskniv: pannkaka, banan eller potatis.|Låt eleven bre sin egen smörgås." },
  "rita-stod": { L: "Rita stort: på golvet, på tavlan eller med vatten på asfalten.|Följ banor för bilar och djur före bokstäver.", M: "Gör labyrinter, skattkartor och serierutor.|Låt eleven prova olika pennor, grepp och lutning på bordet." },
  // ── Verklighetsuppfattning
  "veckans-dagar": { L: "Sjung om veckans dagar på samlingen och flytta en klädnypa varje morgon.|Koppla varje dag till en enda sak: på tisdag är det gympa.", M: "Låt eleven sköta veckotavlan och berätta för gruppen vad som händer.|Fråga om igår, idag och i morgon." },
  dygnet: { L: "Använd en docka som vaknar, äter, leker och sover.|Lek dag och natt genom att tända och släcka, efter förvarning.", M: "Låt eleven lägga sin egen skoldag med bilder och klocka.|Jämför vardag och helg." },
  manader: { L: "Jobba med årstiderna och elevernas födelsedagar, en månad i taget.|Klä en pappfigur efter årstiden.", M: "Gör ett årshjul med klassens händelser.|Låt eleven ta reda på hur många månader det är till något roligt." },
  orientera: { L: "Gå samma väg till en viktig plats och leta efter tre saker på vägen.|Lek följa John, där eleven leder.", M: "Låt två elever lämna ett meddelande till expeditionen.|Öva på vad man gör om man går fel: stanna och fråga." },
  karta: { L: "Bygg rummet med klossar och dockmöbler och titta uppifrån.|Göm en sak i modellen och leta på samma plats i rummet.", M: "Rita klassrummet eller skolgården och göm en skatt.|Jämför med en riktig karta över skolan." },
  "hem-skola": { L: "Sortera saker: tandborste, skolväska, kastrull. Var hör de hemma?|Använd en påhittad figurs hem. Fråga inte hur eleven själv bor.", M: "Jämför skolan, fritids och biblioteket: vad gör man, och vilka regler gäller?|Låt eleverna göra en guide till skolan för nya elever." },
  natur: { L: "Följ ett träd. Krama det, samla löv och ta ett foto varje månad.|Lek med löv, snö och vatten med alla sinnen.", M: "Undersök hur djur gör på vintern: flyttar, sover eller byter päls.|Låt eleven föra dagbok med foto och ett ord." },
  hogtider: { L: "Välj en högtid i taget och gör en enda sak: pynta, baka eller sjunga.|Upprepa samma sak några dagar i rad före dagen.", M: "Låt eleverna planera en liten fest med en lista.|Jämför två högtider: vad är lika?" },
  samhalle: { L: "Lek med utklädning: brandkår, doktor och bibliotek.|Öva på att säga sitt namn och på att hämta en vuxen.", M: "Besök biblioteket eller brandstationen och förbered en fråga.|Öva på att ringa 112 på låtsas." },
  // ── Estetisk verksamhet
  "spela-instrument": { L: "Spela starkt och svagt, snabbt och långsamt efter dina händer.|Välj ett instrument till varje djur i en saga.", M: "Låt eleverna turas om att dirigera och hitta på egna tecken.|Spela ett enkelt komp till en låt ni gillar." },
  mala: { L: "Måla stort och stående, med händer, svampar och breda penslar.|Namnge färgerna medan ni målar.", M: "Låt eleven prova två tekniker och välja en till sin bild.|Måla till musik och jämför bilderna." },
  skulptera: { L: "Gör djur av kulor och ormar. Trolldeg går också bra.|Lek med figurerna när de är klara.", M: "Gör en figur till en gemensam miljö, till exempel en stad eller ett djurland.|Visa hur man fogar ihop delar så att de håller." },
  collage: { L: "Riv färgat papper och klistra på ett färdigt djur eller hus.|Använd löv, tyg och garn så att det känns olika.", M: "Gör ett collage om ett tema: djur, rymden eller det jag gillar.|Prata om vilka bilder man får använda." },
  "digitalt-skapande": { L: "Låt eleven fotografera tre saker i rummet och bläddra tillsammans.|Fråga alltid innan ni tar kort på någon.", M: "Gör en kort animerad film med leksaker och en bild i taget.|Låt eleverna lägga på eget ljud." },
  "bild-kansla": { L: "Visa glad och ledsen med ansiktet och titta i spegel. Rita sedan.|Välj färg till känslan, utan rätt och fel.", M: "Jämför två bilder och låt eleverna rösta på hur de känns.|Gör en serieruta där känslan ändras." },
  sjunga: { L: "Sjung samma tre sånger hela terminen, med rörelser och saker till.|Stanna före sista ordet och vänta.", M: "Gör om texten på en sång ni kan, till exempel om klassen.|Klappa rytmen på elevernas namn." },
  danslek: { L: "Dansa som djur, väder eller maskiner. Använd sjalar och band.|Använd en ring på golvet så att alla vet var de är.", M: "Dansa en kort berättelse i tre delar: början, problem och slut.|Låt halva gruppen dansa och halva gissa." },
  lyssna: { L: "Lyssna i en minut i taget, gärna på djurläten och instrument.|Visa med kroppen: liten när det är svagt, stor när det är starkt.", M: "Jämför två sorters musik och låt eleverna rösta.|Lär er känna igen tre instrument." },
  "musik-mar": { L: "Ha en lugn sång för vila och en glad för städning, samma varje dag.|Låt eleven välja mellan två bilder: lugn eller sprallig.", M: "Gör klassens två spellistor: en för fart och en för lugn.|Prata om hur kroppen känns före och efter." },
  // ── Svenska
  "sv-lasa-ord": { L: "Börja med få ljud, till exempel s, o, l och m, och läs riktiga små ord.|Arbeta tio minuter varje dag hellre än ett långt pass.", M: "Öva på samma sätt, men välj ord och texter som passar åldern: spel, djur eller sport.|Låt eleven läsa samma text flera gånger och höra hur det blir lättare." },
  "sv-lasforstaelse": { L: "Läs högt ur en bilderbok och stanna vid en bild: vem, var och vad?|Låt eleven peka eller visa med dockor.", M: "Läs ett kort kapitel och ställ två frågor: en där svaret står i texten och en där man får tänka.|Låt eleven rita hur det kändes." },
  "sv-aterberatta": { L: "Använd tre bilder ur en saga: först, sedan och sist.|Spela upp sagan med saker före ni berättar.", M: "Låt eleven göra en serie med fyra rutor.|Berätta för en kompis som inte har hört historien." },
  "sv-fakta": { L: "Välj ett djur eller fordon och titta på riktiga bilder eller film.|Gör en gemensam affisch med tre fakta.", M: "Låt eleven välja ämne och hitta svar på en egen fråga i en faktabok.|Gör ett quiz till klassen." },
  "sv-strategier": { L: "Låna en figur till varje knep: spågumman gissar och detektiven letar.|Använd ett knep i taget, i högläsning.", M: "Låt eleverna välja vilket knep de behöver och visa kortet.|Öva i en spännande text, inte i övningsblad." },
  "sv-namn": { L: "Bygg namnet med magneter, lera och stämplar. Skriv första bokstaven först.|Använd namnet på riktigt varje dag: krok, teckning och närvaro.", M: "Skriv för- och efternamn och prova en egen namnteckning.|Skriv namnet på blanketter och lånekort på låtsas." },
  "sv-meningar": { L: "Eleven berättar, du skriver och ni läser. Sedan skriver eleven ett ord själv.|Skriv till en bild eller en egen teckning.", M: "Skriv meningar till en serie, ett recept eller en spelinstruktion.|Låt eleven kontrollera stor bokstav och punkt med en lista." },
  "sv-digitalt": { L: "Låt eleven trycka, lyssna på bokstaven och hitta ett ord om taget.|Skriv sms på låtsas till en mjukisfigur.", M: "Visa talsyntes och ordförslag, och låt eleven välja vad som hjälper.|Skriv ett kort inlägg till klassens egen anslagstavla." },
  "sv-text-bild": { L: "Gör en skylt till något i rummet, med en bild och ett ord.|Prova den direkt: förstår kompisen?", M: "Gör en affisch till skolbiblioteket eller en klassaktivitet.|Jämför två affischer: vilken syns bäst?" },
  "sv-tangentbord": { L: "Leta efter bokstäverna i det egna namnet.|Använd en app med få, stora knappar och håll passet kort.", M: "Öva på mellanslag, radera, stor bokstav och punkt.|Låt eleven skriva en önskelista eller en inköpslista." },
  "sv-beratta": { L: "Ta med en sak i en påse och visa den: ”Det här gillar jag.”|Säg en enda sak, med bild eller knapp.", M: "Gör en presentation med tre bilder om ett intresse.|Påminn om att eleven själv väljer vad som berättas." },
  "sv-instruktioner": { L: "Lek Simon säger med en sak i taget.|Ge instruktioner i leken: hämta den röda bollen.", M: "Låt eleverna ge varandra instruktioner för att rita eller bygga.|Öva på att säga: ”En gång till, tack.”" },
  "sv-grupp": { L: "Håll gruppen till två eller tre elever och ha ett föremål som visar vems tur det är.|Prata om något som ligger på bordet.", M: "Låt gruppen bestämma något på riktigt, till exempel en lek.|Ge roller: den som frågar och den som håller tiden." },
  "sv-akk": { L: "Välj en lek där alla använder samma fyra bilder, också de som pratar.|De vuxna pekar på bilderna hela tiden.", M: "Spela ett spel utan att prata: bara tecken, bilder eller platta.|Låt eleven som använder AKK lära ut till gruppen." },
  "sv-fragor": { L: "Lek gissa vad som finns i lådan med ja- och nejfrågor.|Öva på vad och vem med bilder.", M: "Gör en intervju med en kompis eller en vuxen på skolan.|Öva på vem, vad, var, när och varför." },
  // ── Svenska som andraspråk
  "sva-ord": { L: "Välj sex ord från leken eller sagan och ha de riktiga sakerna framme.|Låt eleven höra orden på sitt eget språk, av modersmålslärare eller inspelat.", M: "Välj ord som behövs i andra ämnen den veckan.|Låt eleven lära ut ett ord på sitt språk till gruppen." },
  "sva-klassrum": { L: "Gå runt och rör vid sakerna medan ni säger orden. Sätt bilder på dem.|Gör en sång eller ramsa av fyra ord.", M: "Gör en ordjakt i hela skolan, inte bara i klassrummet.|Öva på frågor: ”Var är …?” och ”Får jag låna …?”" },
  "sva-vardag": { L: "Klä en docka, lek affär och sjung om kroppen.|Ta ett område i taget under flera veckor.", M: "Spela upp situationer: i matsalen, i omklädningsrummet och hos skolsköterskan.|Låt eleven göra en egen bildordbok." },
  "sva-presentera": { L: "Öva på ”hej” och ”jag heter” med dockor och i ringen.|Kasta en boll till den som ska säga sitt namn.", M: "Lägg till ”jag gillar” och ”vad gillar du?”.|Fråga inte om flykt, familj eller varför man har flyttat." },
  "sva-instruktioner": { L: "Lek Simon säger med fyra ord: kom, sitt, titta, vänta.|Visa alltid med kroppen samtidigt.", M: "Låt eleverna ge instruktionerna till varandra och till dig.|Öva på att visa när man inte förstår." },
  "sva-uttal": { L: "Lek med ljud, djurläten och rim, och titta i spegel.|Klappa orden så att melodin hörs.", M: "Jämför med ljud i elevens eget språk.|Spela in, lyssna och välj det eleven är nöjdast med." },
  // ── Matematik
  "ma-rakna10": { L: "Räkna saker ni kan hålla i, i leken och vid maten. Börja med 1–3 och gå vidare till 5.|Sjung räkneramsor och hoppa talen.", M: "Räkna sådant som spelar roll: poäng, spelkort och kulor.|Öva på att se antal upp till fem utan att räkna." },
  "ma-rakna20": { L: "Vänta tills 1–10 sitter. Bygg sedan tio i en stapel och lägg några bredvid.|Hoppa på en tallinje på golvet.", M: "Spela spel med två tärningar eller en bana till 20.|Låt eleven växla tio enkronor mot en tia." },
  "ma-addition": { L: "Lek buss: två sitter på bussen, en till kliver på.|Använd saker eleven får röra och högst fem från början.", M: "Räkna poäng i ett spel och skriv talen på en tavla.|Låt eleven hitta på egna räkneberättelser." },
  "ma-subtraktion": { L: "Sjung om något som försvinner och ta bort riktiga saker.|Ät upp en russinhög och räkna hur många som är kvar, om eleven får äta det.", M: "Spela ett spel där man börjar med tio och ger bort.|Låt eleven visa både med saker och med tal." },
  "ma-pengar": { M: "Öva med mynt och sedlar upp till 50 kronor i en låtsaskiosk.|Hoppa över koder och kort. Visa bara att pengarna minskar när man blippar." },
  "ma-klockan": { L: "Koppla hel timme till en enda händelse: klockan elva äter vi.|Vänta med halv. Använd en timer för ”lite till” och ”nu är det slut”.", M: "Börja med hel och ta sedan halv. Säg att halv tre är före tre.|Låt eleven säga till gruppen när det är rast." },
  "ma-veckor": { L: "Räkna nätter till något roligt med en pappersremsa: riv en bit varje dag.|Räkna högst fem dagar.", M: "Räkna till en utflykt och skriv på tavlan varje dag.|Jämför en vecka och en månad med kalendern." },
  "ma-langd": { L: "Jämför utan linjal: längre, kortare och lika lång.|Mät med klossar, fötter och snören.", M: "Gissa först och mät sedan i centimeter.|Mät hur långt ett pappersflygplan flyger." },
  "ma-vikt": { L: "Var en våg: en sak i varje hand, vilken är tyngst?|Använd en enkel balansvåg och lek med den.", M: "Väg ingredienser till ett recept.|Väg aldrig elever. Välj saker i stället." },
  "ma-kalender": { L: "Ha en stor bildkalender och fyll i en enda sak varje morgon.|Kryssa över dagen tillsammans innan ni går hem.", M: "Låt eleven skriva in klassens händelser och födelsedagar.|Fråga: ”Vad händer först?”" },
  "ma-former": { L: "Leta cirklar och fyrkanter i rummet och hoppa på former på golvet.|Ta två former i taget.", M: "Bygg former med pinnar och lera, också kub och pyramid.|Låt eleven beskriva en form medan en kompis gissar." },
  "ma-sortera": { L: "Sortera leksaker och knappar efter färg eller storlek, i två skålar.|Låt eleven hitta på en egen sortering.", M: "Gör en undersökning i klassen och ett stapeldiagram av klossar.|Låt eleverna välja frågan." },
  "ma-monster": { L: "Gör mönster med kroppen: klapp, stamp, klapp, stamp.|Trä två färger varannan gång.", M: "Låt eleven göra ett mönster med tre delar som en kompis fortsätter.|Leta mönster på kläder, golv och i naturen." },
  "ma-rum": { L: "Lek kurragömma med en mjukis: under, på, i och bakom.|Kryp igenom en bana medan du säger orden.", M: "Låt en elev ge instruktioner och en annan bygga likadant.|Hitta en gömd sak med lägesord." },
  // ── Engelska
  "en-hej": { L: "Vinka, säg hello och goodbye och sjung en hejsång varje gång.|Använd en docka som bara kan engelska.", M: "Gå runt och hälsa på fem kompisar.|Spela in en hälsning till en annan klass." },
  "en-farger": { L: "Lek spring till färgen: ”Touch something red!”|Börja med tre färger och tal 1–3.", M: "Spela ett kort- eller tärningsspel på engelska.|Låt eleven beskriva en sak med färg och tal." },
  "en-kropp": { L: "Sjung en rörelsesång där ni rör vid kroppens delar.|Ta fyra ord: head, hands, feet, tummy.", M: "Rita ett monster efter instruktion: ”Three eyes, two arms.”|Låt eleven ge instruktionen." },
  "en-fraser": { L: "Välj please, thank you och help, och använd dem i leken varje dag.|Visa med gester.", M: "Spela upp korta scener: låna en sak eller be om hjälp.|Låt eleverna välja en fras för veckan." },
  "en-forsta": { L: "Lek stop and go, jump och sit down.|Visa först och säg sedan utan att visa.", M: "Låt eleverna leda leken.|Lägg ihop två ord: ”Stand up and clap.”" },
  "en-djur": { L: "Sjung om bondgårdens djur och härma dem.|Ta fyra djur med mjukisar eller bilder.", M: "Gör gissningslekar: ”It is big and grey.”|Låt eleven berätta om ett favoritdjur med tre ord." },
  "en-mat": { L: "Lek kafé med leksaksmat.|Öva på yes please och no thank you.", M: "Gör en meny och låt eleverna beställa av varandra.|Smaka något och säg ”I like” eller ”I don’t like”." },
  "en-klader": { L: "Klä en docka eller en pappfigur.|Ta tre plagg som ni har på er.", M: "Packa en väska till stranden eller snön på engelska.|Beskriv en kompis, om kompisen vill, och låt gruppen gissa." },
  "en-siffror": { L: "Håll er till 1–5, sedan 1–10. Räkna när ni hoppar.|Sjung räkneramsor.", M: "Spela bingo eller räkna ner till en raket.|Kasta boll och räkna högt tillsammans." },
  "en-dagar": { L: "Sjung veckodagarna på samlingen. Det räcker att känna igen dem.|Säg bara dagens namn på engelska.", M: "Lägg dagarna i ordning och säg vad ni gör: ”On Monday we swim.”|Lär er månaden då man fyller år, om eleven vill säga den." },
  "en-folja": { L: "Gör en enkel dans eller fruktsallad i tre steg med bilder.|Säg samma ord varje gång.", M: "Gör en pyssel- eller ritinstruktion i fem steg.|Låt eleven läsa upp eller spela upp stegen för en kompis." },
  "en-sanger": { L: "Välj en ramsa med rörelser och gör den varje dag i två veckor.|Stanna före sista ordet.", M: "Gör en egen vers med klassens ord.|Säg ramsan viskande, starkt, snabbt och långsamt." },
  "en-film": { L: "Välj en film på högst två minuter med få ord och tydliga bilder.|Titta tre gånger och leta efter en enda sak.", M: "Välj en kort tecknad film och stanna: ”What happens next?”|Skriv ner tre ord ni hörde." },
  "en-rakna": { L: "Räkna leksaker: ”One car, two cars.”|Stoppa i en låda och räkna när ni tar upp.", M: "Gör en skattjakt: ”Find five pencils.”|Låt eleven fråga ”How many?”." },
  "en-fragor": { L: "Börja med ja- och nejfrågor om saker ni ser.|Låt dockan fråga.", M: "Gå runt med tre frågor och samla svar i en tabell.|Låt eleverna hitta på en egen fråga." },
  // ── NO, biologi, fysik och kemi
  "no-kroppsdelar": { L: "Rita runt en elev som vill, och sätt på ansikte och händer tillsammans.|Sjung och rör er. Ta tre till fem ord i taget.", M: "Lägg till ord som armbåge, axel och vrist.|Öva på att visa skolsköterskan var det gör ont." },
  "no-vanor": { L: "Låt en nalle sova, äta och leka, och prata om vad som gör nallen pigg.|Prata aldrig om nyttigt och onyttigt.", M: "Låt eleven välja en sak som ger kraft och prova den i en vecka.|Prata om sömn och skärmar utan att fråga hur eleven har det hemma." },
  "no-kanslor": { L: "Ta glad, ledsen och arg, med spegel, dockor och sagor.|Gör en lugn plats med kudde och mjukis.", M: "Gör en känslotermometer med tre steg och vad som hjälper på varje.|Använd påhittade personer i exemplen." },
  "no-rorelse": { L: "Spring, stanna och lägg handen på hjärtat. Säg ”dunk, dunk”.|Jämför att vila och att hoppa.", M: "Gissa, prova och fyll i en enkel tabell.|Låt eleverna välja två aktiviteter att jämföra." },
  "no-ekosystem": { L: "Leta småkryp under stenar och titta i burk med lupp.|Lägg två bilder: vem äter vad?", M: "Bygg en näringskedja av djur som ni faktiskt har hittat.|Gör något för djuren, till exempel en fågelmatare." },
  "no-vader": { L: "Känn på vädret och klä en figur efter det varje morgon.|Hoppa över klimatet. Prata om årstiderna i stället.", M: "Mät temperatur och regn i två veckor.|Prata kort om klimatet, och avsluta med vad människor gör för att hjälpa till." },
  "no-vatten": { L: "Lek med vatten, is och ånga på säkert avstånd.|Måla med vatten på marken och se vart det tar vägen.", M: "Gör vattnets resa i en påse på fönstret och följ den i en vecka.|Låt eleverna vara droppar som reser." },
  "no-pubertet": { M: "Ta det som kommer först: kroppen växer, hår, svett, mens och humör. Gör det i liten grupp, med skolsköterskan.|Gå igenom mensskydd innan någon behöver det. Berätta för hemmet i förväg." },
  "no-granser": { L: "Öva på ja, nej och stopp i lek, till exempel vid kittling på en docka och när man vill krama någon.|Säg enkelt: det som är under badkläderna är ditt, och du får alltid berätta för en vuxen. Öva på rätt ord för kroppen.", M: "Öva på vardagliga situationer: kramar, brottning på rasten och bilder i mobilen.|Skilj på roliga hemligheter, som en present, och hemligheter som känns fel." },
  "no-samtycke": {}, // bara 7–9: texten tar upp sex, lagen och pornografi. 4–6 behöver en egen lektion
  "bi-organ": { L: "Ta hjärtat och magen. Lyssna på hjärtat med ett papprör.|Klä på ett förkläde med organ i tyg eller papper.", M: "Ta hjärta, lungor, mage och hjärna, och bygg en lungmodell.|Följ en smörgås genom kroppen." },
  "bi-ungar": { L: "Para ihop mamma-djur och unge med leksaksdjur och läten.|Säg ”det stora djuret” om det finns elever som saknar en förälder.", M: "Följ en livscykel, till exempel grodans, med bilder i en ring.|Jämför djur som lägger ägg och djur som föder ungar." },
  "bi-vaxter": { L: "Så krasse och titta varje dag. Smaka när den har växt, om eleven får.|Lek att ni är frön som växer.", M: "Gör försöket med ljus, mörker och utan vatten. Mät och rita.|Prata om varför vi behöver växter." },
  "fy-ljus": { L: "Lek med ficklampa och skuggdjur. Låt dörren stå på glänt.|Låt eleven tända och släcka själv.", M: "Undersök vad som släpper igenom ljus och fyll i en tabell.|Gör en skuggteater." },
  "fy-ljud": { L: "Gör en ljudpromenad och leta efter starka och svaga ljud.|Känn vibrationen på en trumma.", M: "Bygg en burktelefon och undersök när den fungerar.|Gör instrument av burkar och gummiband." },
  "fy-el": { L: "En enda regel: stoppa aldrig något i uttaget, och hämta en vuxen om något är trasigt.|Leta efter saker med sladd, utan att röra dem.", M: "Gör el-jakten och tre regler på en affisch.|Jämför saker med batteri och saker med sladd." },
  "fy-maskiner": { L: "Lek med backar, bilar och vagnar. Vad rullar längst?|Dra en låda på olika underlag och känn skillnaden.", M: "Lös ett riktigt problem: flytta en tung låda med ramp och hjul.|Låt eleverna bygga en egen rutschbana för bilar." },
  "ke-former": { L: "Smält is i handen genom en duk och titta på pölen.|Frys in en leksak och rädda den.", M: "Tävla om var isen smälter först, och ta tid.|Måla med vatten och prata om vart det tog vägen." },
  "ke-blandningar": { L: "Blanda vatten med sand, socker och karamellfärg. Vad försvinner?|En vuxen häller i bikarbonat och citron.", M: "Gissa, prova och sortera: löser sig eller inte.|Låt eleven mäta upp själv och följa ett recept på experimentet." },
  "ke-sakerhet": { M: "Ta två märken och en regel: rör inte, säg till.|Använd bara bilder och tomma, rena förpackningar. Skolans medel ska vara inlåsta." },
  "ke-material": { L: "Känn i en påse: hårt, mjukt, kallt. Sortera i två högar.|Prova vad som flyter i en balja.", M: "Testa saker med en stor magnet och fyll i en tabell.|Bygg något nytt av gamla förpackningar." },
  // ── SO-ämnena
  "so-familj": { L: "Bygg påhittade familjer med dockor eller djur.|Säg ”de du bor med”. Eleven behöver inte berätta om sin egen.", M: "Jämför familjer i böcker och filmer: vad är lika?|Prata om att dela på arbetet hemma." },
  "so-regler": { L: "Spela ett spel utan regler och sedan med. Vad blev bäst?|Gör tre regler för klassen med bilder.", M: "Sortera: regel i skolan eller lag i Sverige?|Öva på att säga nej när någon vill att man gör fel. Hoppa över straff och åldrar." },
  "so-kollektivt": { L: "Lek buss med stolar och biljett. Öva på att hålla en vuxens hand vid vägen.|Träna på röd och grön gubbe i lek och sedan på riktigt.", M: "Öva resan i klassrummet och åk sedan en kort sträcka tillsammans.|Gå alltid över gatan när bussen har kört. Ingen åker ensam." },
  "so-demokrati": { L: "Rösta om en lek eller en saga med en kula i en burk.|Gör direkt det som vann.", M: "Ha klassråd med två förslag och ett skäl för varje.|Lämna ett förslag till elevrådet." },
  "so-tidslinje": { L: "Jämför bebis, barn och vuxen med bilder på en påhittad person.|Häng upp igår, idag och i morgon.", M: "Lägg fem saker i ordning och låt eleverna förklara hur de tänkte.|Sätt in tiden för vikingar eller riddare." },
  "so-forr": { L: "Prova en sak från förr: skaka smör, leka en gammal lek eller tvätta i balja.|Titta på ett föremål och gissa vad det är.", M: "Välj en tid före 1900, till exempel vikingatiden eller livet på en bondgård på 1800-talet.|Jämför mat, hus och skola då och nu." },
  "so-traditioner": { L: "Gör en enda sak: baka, pynta eller dansa.|Upprepa sången flera dagar före.", M: "Låt eleverna ta reda på varför man firar.|Jämför med en tradition från ett annat land." },
  "hi-handelser": { M: "Byt händelse: ta skeppet Vasa, som sjönk 1628, i stället för rösträtten.|Bygg en båt, lasta den fel och se vad som händer. Spela sedan upp berättelsen." },
  "hi-familj": { L: "Låt en äldre person visa en enda sak från när hen var barn.|Eleverna ställer en fråga med bildkort.", M: "Förbered tre frågor tillsammans och rita svaren efteråt.|Gästen behöver inte vara en släkting." },
  "ge-sverige": { M: "Gå på en golvkarta mellan fyra platser.|Lägg till vad som finns där: fjäll, hav, stor stad och er egen ort." },
  "ge-norden": { M: "Ta ett land i taget med flagga, hälsning och musik.|Låt eleverna välja ett land och göra en affisch." },
  "ge-varlden": { L: "Snurra jordgloben: blått är hav och resten är land. Hitta Sverige.|Lek att ni flyger någonstans och hälsar på ett djur.", M: "Hitta världsdelarna och ett djur eller en maträtt från varje.|Visa flera bilder från samma plats, så att det inte blir en stereotyp." },
  "ge-omrade": { L: "Gå runt skolan och leta efter tre platser på foto.|Bygg området med klossar efteråt.", M: "Gör en karta med foton över rundan.|Föreslå en förbättring på skolgården." },
  "re-hogtider": { L: "Ta jul, påsk, id al-fitr eller chanukka när den är aktuell, med ett föremål och en sång.|Eleverna ber inte, och ingen behöver berätta vad som firas hemma.", M: "Jämför två högtider med samma frågor: vem, när och vad gör man?|Visa kort att det också finns hinduism och buddhism." },
  "re-etik": { L: "Spela upp med dockor: en tar den andras leksak. Hur känns det? Vad kan man göra?|Ta en situation i taget.", M: "Ställ er på en linje: okej eller inte okej?|Ta frågor om att vara utanför, retas och dela med sig, utan exempel från gruppen." },
  "re-tro": { M: "Ta en byggnad och en berättelse från kristendom, islam eller judendom.|Öva på att säga ”många tror att …”." },
  "re-empati": { L: "Låt en nalle slå sig och fråga vad nallen behöver.|Öva på att fråga: ”Vill du ha en kram?”", M: "Gör något snällt för någon på skolan, till exempel ett kort.|Öva på tre sätt att hjälpa en kompis som är ensam." },
  "sa-val": { M: "Rösta mellan påhittade partier, till exempel Djurpartiet och Lekpartiet.|Berätta kort att vuxna röstar om vem som ska bestämma i landet och i kommunen." },
  // ── Teknik
  "te-internet": { M: "Spela internet med snören och lappar på skolgården.|Prata om att det man skickar kan sparas av andra." },
  "te-tjanster": { M: "Välj bibliotekets sida, vädret eller en kartapp.|Öva på bluffar i spel: gratis pengar, skynda dig och säg ditt lösenord. Regeln är: visa en vuxen." },
  "te-uppfinna": { L: "Lös ett problem åt en leksak: bygg en bro till bilen eller ett hus till djuret.|Bygg med klossar och kartong, prova och bygg om.", M: "Leta efter ett problem i klassrummet och bygg en lösning.|Rita före och fotografera efter." },
  "te-lampa": { M: "Använd batteri, färdiga klämmor och en stor bild av kopplingen.|En vuxen räknar batterierna före och efter." },
  "te-programmera": { L: "Var robot själv och låt eleverna säga framåt och stopp.|Använd två pilar på golvet.", M: "Lägg fem pilar till ett mål och rätta det som blir fel.|Prova en golvrobot om skolan har en." },
  // ── Bild och musik
  "bi-verktyg": { L: "Prova kritor, pinnar och fingrar på stort papper.|Lek att linjen är en orm, en blixt och en våg.", M: "Fyll ett provark och rita sedan en figur med två verktyg.|Gör samma djur med fyra olika verktyg." },
  "bi-mala": { L: "Blanda två färger i en påse eller med fingrarna.|Måla stort och låt färgen vara huvudsaken.", M: "Gör en egen färgkarta med påhittade namn.|Måla en himmel med ljust och mörkt." },
  "bi-kommunikation": { L: "Titta på tre skyltar och gör det som skylten säger.|Gör en skylt till ett rum i skolan.", M: "Jämför en reklambild och en varningsskylt: vad vill de?|Gör en affisch om något ni bryr er om." },
  "mu-sjunga": { L: "Välj en sång med få ord och rörelser, och sjung den varje dag.|Viska, sjung starkt och sjung som en mus.", M: "Låt klassen rösta fram en låt och öva på refrängen.|Prova att rappa klassens namn." },
  "mu-rytm": { L: "Gå, smyg och stampa i takt med trumman. Stanna när den tystnar.|Klappa elevernas namn.", M: "Lägg fyra rytmkort och spela två och två.|Gör ett komp till en sång." },
  "mu-kanslor": { L: "Spela glad och sorglig musik och rör er till den.|Välj känslokort. Alla svar är rätt.", M: "Gör ljud till en saga eller bilderbok.|Spela samma melodi snabbt och långsamt och jämför." },
  // ── Idrott och hälsa
  "id-boll": { L: "Rulla, sparka och studsa med stora, mjuka bollar. En boll var.|Lek i stället för match.", M: "Spela på liten plan med få regler, där alla ska röra bollen.|Byt lag ofta och räkna gemensamma poäng." },
  "id-rorelse": { L: "Gör stationer som en lekpark: hoppa, krypa, rulla och klättra lågt.|Låt eleven visa med ett ansiktskort vad som var roligast.", M: "Prova fyra stationer och välj en favorit att göra på rasten.|Prata om vad kroppen kan, aldrig om hur den ser ut." },
  "id-vila": { L: "Lägg en mjukis på magen och se den åka upp och ner när ni andas.|Håll vilan till ett par minuter.", M: "Prova tre sätt att vila och välj ett till klassrummet.|Gör en lugn vrå tillsammans." },
  "id-hygien": { L: "Öva på att byta om med få plagg och egen krok. Hoppa över duschen om den är för svår.|En vuxen finns i närheten, frågar först och hjälper bara med det som behövs.", M: "Gå igenom ordningen före idrotten och låt eleven packa väskan själv.|Börja prata om svett och rena kläder. Erbjud alltid ett eget bås." },
  "id-vatten": { L: "Gör vattenlekar: blåsa bubblor, plaska och flyta med stöd. En vuxen håller sig inom en armlängd från varje elev.|Öva på en enda regel: aldrig till vattnet utan en vuxen.", M: "Öva på land med livboj och flytväst och sedan i bassäng med simlärare.|Lär er att ropa, hämta en vuxen och räcka något. Hoppa aldrig i." },
  "id-forsta-hjalpen": { L: "Lek doktor med nalle och plåster.|Öva på att hämta en vuxen när någon har gjort sig illa.", M: "Öva på att ringa 112 på låtsas, sätta på plåster och kyla en brännskada på en docka.|Hoppa över hjärt-lungräddning, eller visa den bara på docka tillsammans med en instruktör." },
  // ── Slöjd
  "sl-klippa": { L: "Klipp och riv i filt och papper. En vuxen hanterar metall och läder.|Gör ett enkelt märke eller en figur.", M: "Välj mellan filt och kartong och gör en nyckelring.|Låt eleven rita runt en mall." },
  "sl-sy": { L: "Trä ett tjockt snöre genom hål i kartong, upp och ner.|Använd trubbig plastnål i glest tyg.", M: "Sy förstygn på stramalj och gör ett bokmärke eller en liten väska.|Sy i en stor knapp." },
  "sl-tra": { L: "Slipa, hamra i mjukt material och limma ihop bitar. En vuxen sågar.|Gör en båt eller ett djur av färdiga träbitar.", M: "Såga i inspänt, mjukt trä med en vuxen bredvid.|Gör något enkelt, till exempel en båt eller ett underlägg." },
  "sl-planera": { L: "Låt eleven välja mellan två färdiga exempel och två färger.|Gör det klart på ett eller två pass.", M: "Rita en enkel skiss, välj material och lägg stegen i ordning med bilder.|Välj något som blir klart på två till tre pass." },
  // ── Hem- och konsumentkunskap
  "hk-hygien": { L: "Gör glitterövningen på händerna och tvätta bort det.|En regel: först händerna, sedan maten.", M: "Lär er tre regler och sortera mat till kyl, frys och skafferi.|Rått kött hanteras bara av vuxna." },
  "hk-pengar": { M: "Ge 100 låtsaskronor och låt eleven välja vad de räcker till.|Spara till något gemensamt, till exempel en glass. Hoppa över lån och abonnemang." },
  "hk-reklam": { M: "Leta efter reklam på förpackningar, i barnprogram och i spel.|Gör reklam för en sten och avslöja knepen." },
};

const INDEX = {};
for (const [amne, koder] of Object.entries(MOMENT)) for (const [kod, moment] of Object.entries(koder)) for (const m of moment) INDEX[`${amne}/${m}`] = KURS[amne][kod];

// Ger { gor, lgra } för en lektion i en årskurs, null för 7–9 (lektionen visas som den är) och undefined om den inte passar.
export function forArskurs(nyckel, lektion, stadium) {
  if (!lektion) return undefined;
  if (lektion.stadium) return lektion.stadium === stadium ? null : undefined; // skriven direkt för den årskursen
  if (stadium === "H" || !stadium) return null;
  const gor = GOR[lektion.id]?.[stadium], kurs = INDEX[nyckel]?.[stadium];
  return gor && kurs ? { gor: gor.split("|"), lgra: { rubriker: [kurs[0]], innehall: kurs[1] } } : undefined;
}
export const passar = (nyckel, lektion, stadium) => forArskurs(nyckel, lektion, stadium) !== undefined;
export const KONTROLL = { GOR, INDEX };
