import { useState, useRef } from "react";
import { NorvayFooter } from "./NorvayBar.jsx";
import { HjalpRad, HjalpRuta } from "./Hjalpruta.jsx";
import { BEHOV } from "./behov.js";
import { LEKTIONER } from "./lektioner.js";
import { STADIER, forArskurs, passar } from "./arskurser.js";
import { lasSparade, skrivSparade, sparId } from "./sok.js";
import { Symbol3, LektionsRad, Sokruta, Traffar, MinaSparade } from "./Startsida.jsx";
import Bild from "./Bilder.jsx";
import FardigLektion, { BehovVal } from "./FardigLektion.jsx";

// ─── LGRA22 KURSPLANKOPPLINGAR ───────────────────────────────────────────────
// kort  = sammanfattning med egna ord.
// citat = ordagrann text ur läroplanen. Ändra aldrig ett citat utan att jämföra med källan:
//         Skolverket, "Läroplan för anpassade grundskolan – Lgra22" (pdf13075), kontrollerat 2026-12-30.
// kalla = var citatet står. Sidnumret är det som är tryckt på sidan.
const LGRA22 = {
  "Svenska": { kort: "Eleven ska utveckla förmåga att kommunicera i tal och skrift och möta olika typer av texter.", citat: "Undervisningen ska stimulera elevernas intresse för att läsa och skriva.", kalla: "Kursplanen i svenska, syfte. Lgra22, s. 143." },
  "Svenska som andraspråk": { kort: "Eleven ska utveckla sitt svenska språk och tilltro till att använda det i olika sammanhang.", citat: "Undervisningen ska också bidra till att eleverna utvecklar kunskaper om olika former av sakprosa.", kalla: "Kursplanen i svenska som andraspråk, syfte. SKOLFS 2011:28." },
  "Matematik": { kort: "Eleven ska utveckla förmåga att använda matematik för att beskriva och lösa problem i vardagen.", citat: "Undervisningen ska bidra till att eleverna utvecklar tilltro till sin förmåga att använda matematik i vardagslivet.", kalla: "Kursplanen i matematik, syfte. Lgra22, s. 42." },
  "NO": { kort: "Eleven ska utveckla kunskaper om naturen och enkla naturvetenskapliga samband kopplade till vardagen.", citat: "Undervisningen ska bidra till att eleverna utvecklar kunskaper i biologi, fysik och kemi.", kalla: "Kursplanen i naturorienterande ämnen, syfte. Lgra22, s. 103." },
  "SO": { kort: "Eleven ska utveckla kunskaper om samhälle, historia och hur människor lever och samarbetar.", citat: "Eleverna ska ges möjligheter att utveckla kunskaper om olika samhällsförhållanden, demokrati och mänskliga rättigheter, religion och livsåskådning samt om geografiska och historiska förhållanden.", kalla: "Kursplanen i samhällsorienterande ämnen, syfte. Lgra22, s. 109." },
  "Biologi": { kort: "Eleven ska utveckla kunskaper om kroppen, naturen och levande organismers livsvillkor.", citat: "Några av människans organ och organsystem och deras utseende, placering och funktion.", kalla: "Kursplanen i naturorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 106." },
  "Fysik": { kort: "Eleven ska utveckla kunskaper om enkla fysikaliska fenomen och deras betydelse i vardagen.", citat: "Hur ljus och ljud breder ut sig och kan reflekteras.", kalla: "Kursplanen i naturorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 106." },
  "Kemi": { kort: "Eleven ska utveckla kunskaper om ämnen och material i vardagen och enkla kemiska samband.", citat: "Vanliga kemikalier i hemmet. Deras användning, hur de är märkta och bör hanteras.", kalla: "Kursplanen i naturorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 106." },
  "Teknik": { kort: "Eleven ska utveckla kunskaper om teknik i vardagen och pröva egna tekniska lösningar.", citat: "Undervisningen ska ge eleverna förutsättningar att genomföra teknikutvecklings- och konstruktionsarbeten.", kalla: "Kursplanen i teknik, syfte. SKOLFS 2011:28." },
  "Historia": { kort: "Eleven ska utveckla kunskaper om historiska händelser och hur de påverkar vår vardag idag.", citat: "Människors levnadsvillkor och viktiga händelser i svensk historia från cirka 1900 till nutid, däribland demokratisering och framväxten av välfärdssamhället.", kalla: "Kursplanen i samhällsorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 113." },
  "Geografi": { kort: "Eleven ska utveckla kunskaper om platser, natur och hur människor lever på olika ställen i världen.", citat: "Namn och läge på geografiska objekt i Sverige, Europa och världen.", kalla: "Kursplanen i samhällsorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 113." },
  "Religionskunskap": { kort: "Eleven ska utveckla kunskaper om religioner, traditioner och etiska frågor i vardagen.", citat: "Vad religion och livsåskådning kan betyda för människor.", kalla: "Kursplanen i samhällsorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 113." },
  "Samhällskunskap": { kort: "Eleven ska utveckla förståelse för hur samhället fungerar och vad demokrati innebär i vardagen.", citat: "Var olika beslut fattas samt individers och gruppers möjligheter att påverka beslut och samhällsutveckling.", kalla: "Kursplanen i samhällsorienterande ämnen, centralt innehåll, åk 7–9. Lgra22, s. 113." },
  "Engelska": { kort: "Eleven ska utveckla förmåga att förstå och använda enkla fraser och ord på engelska.", citat: "Undervisningen ska ge eleverna förutsättningar att utveckla sin flerspråkighet samt tilltro till sin förmåga att använda språket i olika situationer och för skilda syften.", kalla: "Kursplanen i engelska, syfte. Lgra22, s. 27." },
  "Bild": { kort: "Eleven ska utveckla förmåga att kommunicera och skapa med bild som verktyg.", citat: "Undervisningen ska bidra till att eleverna utvecklar sin kreativitet och sitt intresse för att skapa och kommunicera visuellt.", kalla: "Kursplanen i bild, syfte. Lgra22, s. 22." },
  "Musik": { kort: "Eleven ska delta i musicerande och uppleva musik som ett kommunikativt och estetiskt uttryck.", citat: "Undervisningen ska ge eleverna förutsättningar att tillägna sig musik som uttrycksform och kommunikationsmedel.", kalla: "Kursplanen i musik, syfte. Lgra22, s. 98." },
  "Idrott och hälsa": { kort: "Eleven ska röra sig, delta i lekar och förstå sambandet mellan rörelse och välmående.", citat: "Undervisningen ska ge eleverna möjligheter att utveckla kunskaper om hur rörelse påverkar den fysiska förmågan och den fysiska, psykiska och sociala hälsan.", kalla: "Kursplanen i idrott och hälsa, syfte. Lgra22, s. 37." },
  "Slöjd": { kort: "Eleven ska utveckla förmåga att framställa föremål och träna finmotorik och planering.", citat: "Undervisningen ska även väcka elevernas nyfikenhet och lust att undersöka och experimentera med olika material, hantverkstekniker och uttryck.", kalla: "Kursplanen i slöjd, syfte. Lgra22, s. 138." },
  "Hem- och konsumentkunskap": { kort: "Eleven ska utveckla förmåga att klara vardagliga uppgifter i hemmet och göra enkla val som konsument.", citat: "I en process där tanke, sinnesupplevelse och handling samverkar ska eleverna ges möjlighet att utveckla kunskaper som rör mat, måltider och praktiskt arbete i hemmet.", kalla: "Kursplanen i hem- och konsumentkunskap, syfte. Lgra22, s. 32." },
  "Kommunikation": { kort: "Eleven ska utveckla förmåga att kommunicera med omgivningen med olika verktyg och uttryckssätt.", citat: "Undervisningen ska stimulera elevernas intresse för att delta i, ta emot och tolka olika former av kommunikation.", kalla: "Ämnesområdet kommunikation, syfte. Lgra22, s. 171." },
  "Motorik": { kort: "Eleven ska utveckla grov- och finmotorik och förmåga att använda sin kropp i olika situationer.", citat: "Den ska också bidra till att eleverna utvecklar en god kroppsuppfattning och tilltro till sin egen fysiska förmåga.", kalla: "Ämnesområdet motorik, syfte. Lgra22, s. 176." },
  "Vardagsaktiviteter": { kort: "Eleven ska utveckla förmåga att klara dagliga rutiner och aktiviteter så självständigt som möjligt.", citat: "Genom en undervisning där tanke, sinnesupplevelse och handling samverkar ska eleverna ges förutsättningar att utveckla sin förmåga att ta initiativ till, planera och genomföra praktiskt arbete som förekommer i ett hem och i vardagsmiljön.", kalla: "Ämnesområdet vardagsaktiviteter, syfte. Lgra22, s. 180." },
  "Verklighetsuppfattning": { kort: "Eleven ska utveckla förståelse för tid, rum och omvärlden utifrån sina egna förutsättningar.", citat: "På så sätt får eleverna redskap för att undersöka och lösa olika typer av praktiska uppgifter och kunna ordna sina erfarenheter i tid och rum.", kalla: "Ämnesområdet verklighetsuppfattning, syfte. Lgra22, s. 185." },
  "Estetisk verksamhet": { kort: "Eleven ska delta i skapande aktiviteter och uppleva estetiska uttrycksformer som kommunikation.", citat: "Eleverna ska också ges möjligheter att musicera samt skapa och uppleva musik, för att på så sätt kunna delta i musikaliska sammanhang och uttrycka idéer i musikalisk form.", kalla: "Ämnesområdet estetisk verksamhet, syfte. Lgra22, s. 166." },
};

// ─── ÄMNESDATA ────────────────────────────────────────────────────────────────
const AMNEN = {
  "Ämnen (Lgra22)": {
    "Svenska": { "Läsning och förståelse": ["Läsa enkla ord och meningar","Läsförståelse med bildstöd","Läsa och återberätta","Faktatexter på enkel nivå","Lässtrategier med stöd"], "Skrivning och kommunikation": ["Skriva sitt namn","Skriva enkla meningar","Digitalt skrivande","Kommunicera med text och bild","Använda tangentbord och surfplatta"], "Tala och lyssna": ["Berätta om sig själv","Lyssna och följa instruktioner","Samtala i grupp","Använda AKK i samtal","Ställa och svara på frågor"] },
    "Svenska som andraspråk": { "Ord och begrepp": ["Nya ord med bild och modersmål","Ord i klassrummet","Vardagsord – kläder, mat och kropp"], "Tala och lyssna": ["Presentera sig och fråga","Förstå instruktioner på svenska","Uttal och språkljud"], "Läsa och skriva": ["Läsförståelse med bildstöd","Faktatexter på enkel nivå","Skriva enkla meningar"] },
    "Matematik": { "Tal och räkning": ["Räkna 1–10","Räkna 1–20","Addition med konkret material","Subtraktion med konkret material","Hälften och dubbelt","Pengar och betalning i vardagen"], "Mätning och tid": ["Klockan – hel och halv","Dagar och veckor","Mäta längd med linjal","Väga föremål","Kalender och planering"], "Geometri och mönster": ["Känna igen former","Sortera och kategorisera","Enkla mönster","Rumslig förståelse"] },
    "NO": { "Kropp och hälsa": ["Kroppens delar","Sunda vanor – mat och sömn","Hygien i vardagen","Känslor och välmående","Kroppen vid rörelse","Våra sinnen"], "Natur och miljö": ["Årstider","Djur och natur nära oss","Väder och klimat","Källsortering och miljö","Vatten och naturresurser","Flyter eller sjunker","Rymden"], "Kropp, gränser och relationer": ["Min kropp och mina gränser","Kompisar, kär och att säga nej","Relationer och samtycke","Kroppen förändras i puberteten"] },
    "SO": { "Samhälle och vardag": ["Familjen och hemmet","Leka och vara en bra kompis","Utanför och retad","Säker i trafiken","Barns rättigheter","Sveriges nationella minoriteter","Regler och lagar","Att handla och betala","Kollektivtrafik och samhällsservice","Demokrati på enkel nivå"], "Historia och traditioner": ["Högtider och traditioner","Tid – dåtid och nutid","Stenåldern","Vikingatiden","Hur levde man förr?","Svenska traditioner"] },
    "Engelska": { "Kommunikation": ["Hälsa och presentera sig","Färger och siffror på engelska","Kroppsdelar på engelska","Vardagsfraser","Förstå enkla instruktioner på engelska"], "Ord och fraser": ["Djur på engelska","Mat och dryck på engelska","Kläder på engelska","Siffror 1–20 på engelska","Dagar och månader på engelska"], "Lyssna och förstå": ["Följa enkla instruktioner på engelska","Enkla sånger och ramsor","Titta på korta filmer på engelska","Räkna och benämna på engelska","Förstå och svara på enkla frågor"] },
    "Bild": { "Skapande": ["Rita med olika verktyg","Måla med fingrar och penslar","Collage och klipp-klistra","Digitalt bildskapande","Bild som kommunikation"] },
    "Musik": { "Musicerande": ["Sjunga enkla sånger","Rytm och rörelse","Spela enkla instrument","Lyssna och reagera på musik","Musik och känslor"] },
    "Idrott och hälsa": { "Rörelse och lek": ["Grundrörelser – gå, springa, hoppa","Balans och koordination","Enkla bollövningar","Dans och rörelse till musik","Utomhusaktiviteter"], "Hälsa": ["Vikten av rörelse","Kost och välmående","Vila och återhämtning","Hygien efter rörelse"], "Säkerhet": ["Trygg vid vatten","Första hjälpen"] },
    "Slöjd": { "Skapande och hantverk": ["Klippa och forma","Sy enkla stygn","Forma med lera","Enkla träarbeten","Planera och göra ett föremål"] },
    "Hem- och konsumentkunskap": { "Mat och hushåll": ["Enkel matlagning","Hygien i köket","Duka och äta","Handla mat","Källsortering hemma"], "Konsument": ["Pengars värde","Handla och betala","Reklam och påverkan"] },
    "Biologi": { "Kropp och natur": ["Kroppens organ – enkelt","Djur och deras ungar","Växter och fotosyntesen enkelt","Ekosystem nära oss"], "Kropp, gränser och relationer": ["Min kropp och mina gränser","Relationer och samtycke","Kroppen förändras i puberteten"] },
    "Fysik": { "Vardagsfysik": ["Ljus och mörker","Ljud i vardagen","Elektricitet – säkerhet","Enkla maskiner"] },
    "Kemi": { "Ämnen i vardagen": ["Fast, flytande, gas","Blandningar i köket","Säkerhet med kemikalier","Återvinning och material"] },
    "Teknik": { "Teknik i vardagen": ["Så fungerar en cykel","Internet och appar – så fungerar det","Digitala tjänster och säkerhet"], "Bygga och pröva": ["Uppfinna något som löser ett problem","Koppla en lampa","Programmera en väg"] },
    "Historia": { "Tid och historia": ["Tidslinjen – dåtid och nutid","Stenåldern","Vikingatiden","Hur levde man förr?","Kända historiska händelser enkelt","Familjehistoria"] },
    "Geografi": { "Platser och kartor": ["Sverige på kartan","Norden – grannländer","Världens kontinenter enkelt","Mitt bostadsområde"] },
    "Religionskunskap": { "Traditioner och etik": ["Högtider i olika religioner","Etik och moral i vardagen","Vad tror människor på?","Empati och medmänsklighet"] },
    "Samhällskunskap": { "Samhälle": ["Demokrati – vad är det?","Barns rättigheter","Sveriges nationella minoriteter","Regler och lagar","Val och röstning enkelt","Samhällsservice"] },
  },
  "Ämnesområden (Lgra22)": {
    "Kommunikation": { "AKK och samtal": ["Använda bildstöd i kommunikation","TAKK – tecken som stöd","Digitala kommunikationshjälpmedel","Initiera och avsluta samtal","Turtagning i samtal"], "Läsa och skriva": ["Ordbilder","Läsa med bildstöd","Skriva med stöd","Digitalt kommunicera","Böcker och berättelser"] },
    "Motorik": { "Grovmotorik": ["Gå, springa, hoppa med stöd","Balans och kroppskännedom","Kasta och fånga","Rörelse till musik","Utomhusaktiviteter"], "Finmotorik": ["Klippa med sax","Forma med lera","Pärla och tråda","Använda bestick","Skriva och rita med stöd"] },
    "Vardagsaktiviteter": { "Personlig omsorg": ["På- och avklädning","Hygien – tvätta händer och tänder","Toalettbesök självständigt","Äta och dricka","Sköta håret och utseendet"], "Hem och hushåll": ["Duka och plocka undan","Enkel matlagning","Källsortering","Handla i butik","Använda hushållsmaskiner"] },
    "Verklighetsuppfattning": { "Tid och rum": ["Dygnet – dag och natt","Veckans dagar","Månader och årstider","Orientera sig i skolan","Karta och rum"], "Omvärlden": ["Mitt hem och min skola","Natur och årstider","Högtider och traditioner","Enkla samhällsfunktioner"] },
    "Estetisk verksamhet": { "Bild och form": ["Rita och måla fritt","Skulptera med lera","Collage","Digitalt skapande","Bild och känsla"], "Musik och rörelse": ["Sjunga och rytm","Dans och rörelselek","Spela enkla instrument","Lyssna och uppleva","Musik och välmående"] },
  },
};

// ─── KONSTANTER ───────────────────────────────────────────────────────────────
const OMRADESBILD = { "Svenska": "bok", "Svenska som andraspråk": "ord", "Matematik": "t:123", "Engelska": "t:ABC", "NO": "planta", "SO": "familj", "Biologi": "hjarta", "Fysik": "lampa", "Kemi": "bubblor", "Teknik": "kugghjul", "Historia": "tidslinje", "Geografi": "jordglob", "Religionskunskap": "ljus", "Samhällskunskap": "rosta", "Bild": "foto", "Musik": "musik", "Idrott och hälsa": "springa", "Slöjd": "sag", "Hem- och konsumentkunskap": "kylskap", "Kommunikation": "prata", "Motorik": "boll", "Vardagsaktiviteter": "hus", "Verklighetsuppfattning": "klocka", "Estetisk verksamhet": "pensel" };
const OMRADEN = "Ämnesområden (Lgra22)";
const NIVA_LABELS = ["Tidig utvecklingsnivå", "Grundläggande", "Utvecklad"];
const NIVA_FARG = ["#6f5f8f", "#a4533c", "#2f6b5a"]; // Norvays lila, terrakotta och gröna (kontrast minst 4,5:1)
const NIVA_IKONER = ["🌱", "🌿", "🌳"];

const NIVA_BESKRIVNING = {
  "Tidig utvecklingsnivå": "Eleven kommunicerar med kropp, ljud och enkla tecken. Behöver mycket konkret stöd, bildstöd och strukturerade rutiner.",
  "Grundläggande": "Eleven förstår enkla instruktioner och kan delta med stöd. Arbetar med konkret material och korta uppgifter.",
  "Utvecklad": "Eleven kan följa längre instruktioner och genomföra enklare uppgifter mer självständigt med viss stöttning.",
};

const AKK_TIPS = [
  "Använd bildstöd och TAKK (tecken som stöd) för alla instruktioner",
  "Presentera en sak i taget – undvik flera steg simultant",
  "Ge eleven tid att bearbeta – vänta minst 10 sekunder efter en fråga",
  "Använd konkreta föremål och visuella scheman",
  "Bekräfta varje litet steg – positiv förstärkning är avgörande",
];

const FORBEREDELSE_SPECIAL = [
  ["Förbered visuellt schema för lektionen – sätt upp det synligt","Kontrollera att hjälpmedel (surfplatta, kommunikationshjälpmedel) är laddade","Berätta för eleven vad som ska hända: 'Idag ska vi...'"],
  ["Gör en kort inledningsaktivitet som eleven känner igen – skapar trygghet","Visa bildstöd för dagens moment","Säkerställ att eleven är i rätt position och har fokus innan start"],
  ["Koppla lektionen till något eleven känner igen från vardagen","Visa ett konkret föremål eller bild kopplat till momentet","Fråga: 'Har du sett/gjort detta förr?'"],
];

const AVSLUTNING_SPECIAL = [
  ["Sammanfatta lektionen med bildstöd: 'Idag har vi...'","Ge eleven möjlighet att visa/berätta vad de gjort","Förbered övergången: 'Nu är lektionen slut, sedan ska vi...'"],
  ["Dokumentera kort vad eleven klarat – för åtgärdsprogrammet","Exit-signal: eleven ger tumme upp/ner för hur det gick","Positiv avslutning – lyft fram något eleven lyckades med"],
  ["Parvis sammanfattning med stöd: 'Vad minns du?'","Koppla till nästa lektion: 'Nästa gång ska vi fortsätta med...'","Ge eleven möjlighet att välja en avslutningsaktivitet"],
];

const TIPS_SPECIAL = [
  ["Håll lektionen korta och varierade – max 10–15 min per aktivitet","Använd First-Then-schema: 'Först gör vi X, sen får du Y'","Dokumentera framsteg direkt – små steg är stora framgångar"],
  ["Använd alltid konkret material – undvik abstrakta förklaringar","Ge valmöjligheter: 'Vill du göra A eller B?' – ökar delaktighet","Samarbeta med elevens assistent om hur stödet ska ges under lektionen"],
  ["Bygg in rörelsepauser – korta och strukturerade","Använd elevens intressen som ingång till momentet","Fotografera elevens arbete – bra grund för dokumentation och IUP"],
];

// ─── BEHOVSKORT (moment som ännu inte har en färdig lektion) ──────────────────
function BehovKort({ valda, kapitel }) {
  const aktiva = BEHOV.filter(b => valda.includes(b.id));
  if (aktiva.length === 0) return null;
  return (
    <section className="fl-ruta">
      <h3>Anpassningar efter behov</h3>
      <p className="fl-liten">{kapitel}</p>
      {aktiva.map(b => (
        <div key={b.id} className="fl-behov">
          <h4><span aria-hidden="true">{b.ikon}</span> {b.label}</h4>
          <ul>{b.allmant.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}

// ─── BYGG RESURSER ────────────────────────────────────────────────────────────
function buildResurser(amne, kapitel) {
  const q = encodeURIComponent(kapitel || amne);
  const qAmne = encodeURIComponent(amne);
  const resurser = [
    {
      kategori: "🎬 Film & video",
      links: [
        { label: `UR Play – "${kapitel}"`, url: `https://urplay.se/search#query=${q}` },
        { label: `YouTube – "${kapitel} grundsärskola"`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(kapitel + " grundsärskola IF")}` },
      ]
    },
    {
      kategori: "🖼️ Bildstöd & AKK",
      links: [
        { label: `Symbolstöd – Widgit Online`, url: `https://widgitonline.com/` },
        { label: `Bildstöd.se`, url: `https://www.bildstod.se/` },
        { label: `Google Bilder – "${kapitel}"`, url: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(kapitel + " bildstöd")}` },
      ]
    },
    {
      kategori: "📖 Specialpedagogik & läromedel",
      links: [
        { label: `SPSM – Specialpedagogiska skolmyndigheten`, url: `https://www.spsm.se/` },
        { label: `Skolverket – Lgra22`, url: `https://www.skolverket.se/undervisning/anpassade-grundskolan` },
        { label: `Anpassade läromedel – Inläsningstjänst`, url: `https://www.inlasningstjanst.se/` },
      ]
    },
  ];

  if (["Kommunikation", "Svenska"].includes(amne)) {
    resurser.push({
      kategori: "💬 AKK & kommunikationshjälpmedel",
      links: [
        { label: `DART – kommunikation och AKK`, url: `https://www.dart-gbg.org/` },
        { label: `Alternativ kommunikation – SPSM`, url: `https://www.spsm.se/stod/specialpedagogiskt-stod/rad-inom-olika-omraden/alternativ-och-kompletterande-kommunikation/` },
        { label: `LetMeTalk – kommunikationsapp`, url: `https://www.letmetalk.info/` },
      ]
    });
  }

  if (["Motorik", "Idrott och hälsa", "Vardagsaktiviteter"].includes(amne)) {
    resurser.push({
      kategori: "🏃 Rörelse & motorik",
      links: [
        { label: `Rörelsekort – SPSM`, url: `https://www.spsm.se/` },
        { label: `YouTube – rörelselekar grundsärskola`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent("rörelselek grundsärskola IF")}` },
      ]
    });
  }

  if (["Matematik"].includes(amne)) {
    resurser.push({
      kategori: "🔢 Matematik & konkret material",
      links: [
        { label: `Konkret matematik – Nämnarens förlag`, url: `https://www.naemnaren.ncm.se/` },
        { label: `Matematik med bildstöd – YouTube`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent("matematik bildstöd särskola")}` },
      ]
    });
  }

  if (["Hem- och konsumentkunskap", "Vardagsaktiviteter"].includes(amne)) {
    resurser.push({
      kategori: "🏠 Vardagsträning",
      links: [
        { label: `Vardagsträning – SPSM material`, url: `https://www.spsm.se/` },
        { label: `YouTube – vardagsaktiviteter IF`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent("vardagsaktiviteter intellektuell funktionsnedsättning")}` },
      ]
    });
  }

  return resurser;
}

// ─── RESURSER-KORT ────────────────────────────────────────────────────────────
export function ResurserKort({ amne, kapitel }) {
  const [open, setOpen] = useState(false);
  const resurser = buildResurser(amne, kapitel);
  const totalLinks = resurser.reduce((s, r) => s + r.links.length, 0);
  return (
    <div style={{ background: "var(--sg-kort)", borderRadius: 10, marginBottom: ".55rem", boxShadow: "0 2px 8px var(--sg-gron-a07)", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: ".85rem .9rem", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sg-font)", textAlign: "left" }}>
        <span style={{ display: "flex", alignItems: "center", gap: ".5rem", fontWeight: 700, color: "var(--sg-text)", fontSize: ".85rem" }}>
          🔍 Visa resurser
          <span style={{ background: "var(--sg-gron-yta)", borderRadius: 50, padding: ".1rem .55rem", fontSize: ".7rem", color: "var(--sg-t-gron)", fontWeight: 700 }}>{totalLinks} länkar</span>
        </span>
        <span style={{ color: "var(--sg-t-gron)", fontSize: "1rem", transition: "transform .2s", transform: open ? "rotate(180deg)" : "rotate(0deg)", display: "inline-block" }}>▾</span>
      </button>
      {open && (
        <div style={{ borderTop: "1px solid var(--sg-gron-yta-2)", padding: ".85rem .9rem" }}>
          <p style={{ margin: "0 0 .8rem", fontSize: ".75rem", color: "var(--sg-text-dampad)", fontStyle: "italic" }}>Länkar öppnas i ny flik. Kontrollera att materialet passar eleven.</p>
          {resurser.map((kategori, ki) => (
            <div key={ki} style={{ marginBottom: ki < resurser.length - 1 ? ".85rem" : 0 }}>
              <div style={{ fontSize: ".75rem", fontWeight: 700, color: "var(--sg-t-gron)", marginBottom: ".35rem" }}>{kategori.kategori}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".3rem" }}>
                {kategori.links.map((link, li) => (
                  <a key={li} href={link.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: ".4rem", background: "var(--sg-gron-yta-3)", border: "1px solid var(--sg-gron-ljus)", borderRadius: 8, padding: ".4rem .7rem", textDecoration: "none", color: "var(--sg-text)", fontSize: ".78rem", transition: "all .15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--sg-gron-yta)"; e.currentTarget.style.borderColor = "var(--sg-gron)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "var(--sg-gron-yta-3)"; e.currentTarget.style.borderColor = "var(--sg-gron-ljus)"; }}>
                    <span style={{ color: "var(--sg-t-gron)", fontSize: ".8rem" }}>↗</span>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── BYGG GENOMGÅNG ───────────────────────────────────────────────────────────
function buildLektion(amnesgrupp, amne, omrade, kapitel, nivaer, v = 0) {
  if (!kapitel || kapitel.trim() === "") kapitel = amne + " – centralt moment";
  const lgraObj = LGRA22[amne] || { kort: `Eleven ska utveckla kunskaper inom ${amne}.`, citat: "", kalla: "Läs kursplanen i Lgra22 hos Skolverket." };
  const valdaNivaer = NIVA_LABELS.filter(n => nivaer.includes(n));

  const steg = valdaNivaer.map((niva, i) => {
    const moment = niva === "Tidig utvecklingsnivå"
      ? [`Visa ${kapitel} med ett konkret föremål eller tydlig bild – låt eleven titta och känna`, `Namnge det ni ser/gör högt och tydligt – använd TAKK om möjligt`, `Ge eleven möjlighet att reagera på sitt sätt – leende, blick, ljud eller rörelse`]
      : niva === "Grundläggande"
      ? [`Förklara ${kapitel} med enkla ord och visa med konkret material`, `Låt eleven delta aktivt – peka, välj eller gör något konkret kopplat till ${kapitel}`, `Ställ enkla val-frågor: 'Är det här A eller B?' – bekräfta varje svar positivt`]
      : [`Introducera ${kapitel} och koppla till elevens egen erfarenhet`, `Ge eleven en kort uppgift att lösa med stöd – bygg gradvis självständighet`, `Låt eleven berätta eller visa vad de förstår – på sitt sätt`];

    const fraga = niva === "Tidig utvecklingsnivå"
      ? `Kan eleven visa att de uppmärksammar ${kapitel.split(" ")[0]}? (blick, rörelse, ljud)`
      : niva === "Grundläggande"
      ? `"Kan du peka på/visa mig ${kapitel.split(" ")[0]}?"`
      : `"Kan du berätta eller visa vad ${kapitel.split(" ")[0]} är?"`;

    const stod = niva === "Tidig utvecklingsnivå"
      ? "Fysisk guidning, hand-over-hand och tydlig positiv bekräftelse vid minsta reaktion."
      : niva === "Grundläggande"
      ? "Bildstöd, konkret material och enkel-stegs-instruktioner. Ge alltid ett svar att välja bland."
      : "Gradvis minska stödet – börja med mycket och ta bort ett steg i taget när eleven klarar det.";

    return { niva, ikon: NIVA_IKONER[NIVA_LABELS.indexOf(niva)], farg: NIVA_FARG[NIVA_LABELS.indexOf(niva)], moment, fraga, stod };
  });

  return {
    meta: { amnesgrupp, amne, omrade, kapitel, nivaer: valdaNivaer },
    lgraKort: lgraObj.kort,
    lgraCitat: lgraObj.citat,
    lgraKalla: lgraObj.kalla,
    forberedelse: FORBEREDELSE_SPECIAL[v % 3],
    steg,
    avslutning: AVSLUTNING_SPECIAL[v % 3],
    tips: TIPS_SPECIAL[v % 3],
    akkTips: AKK_TIPS.slice(0, 3),
  };
}

// ─── LEKTION-KORT ─────────────────────────────────────────────────────────────
function LektionKort({ l, onKopiera, onPrint, kopieradT }) {
  const [aktivSteg, setAktivSteg] = useState(null);

  function exportText() {
    let t = `SPECIALGUIDEN – Lgra22\n${"=".repeat(38)}\nÄmne: ${l.meta.amne} | Moment: ${l.meta.kapitel} | Nivåer: ${l.meta.nivaer.join(", ")}\n\n`;
    t += `📌 LGRA22\nMed egna ord: ${l.lgraKort}\n${l.lgraCitat ? `Ur läroplanen: ”${l.lgraCitat}”\n` : ""}${l.lgraKalla}\n\n📋 FÖRBEREDELSE\n${l.forberedelse.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n`;
    t += `💬 AKK-TIPS\n${l.akkTips.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n📈 GENOMGÅNG\n`;
    l.steg.forEach(s => { t += `\n${s.niva}\n${"─".repeat(20)}\n`; s.moment.forEach((m, i) => t += `${i + 1}. ${m}\n`); t += `❓ ${s.fraga}\n🤝 Stöd: ${s.stod}\n`; });
    t += `\n🔄 AVSLUTNING\n${l.avslutning.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n💡 TIPS\n${l.tips.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n`;
    return t;
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,var(--sg-gron-mork),var(--sg-gron))", borderRadius: 14, padding: "1.2rem", color: "var(--sg-vit)", marginBottom: ".7rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -15, right: -15, width: 70, height: 70, borderRadius: "50%", background: "var(--sg-vit-a07)" }} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".3rem", marginBottom: ".5rem" }}>
          <span style={{ background: "var(--sg-vit-a18)", borderRadius: 50, padding: ".2rem .65rem", fontSize: ".73rem" }}>Anpassad grundskola</span>
          <span style={{ background: "var(--sg-vit-a18)", borderRadius: 50, padding: ".2rem .65rem", fontSize: ".73rem" }}>{l.meta.amne}</span>
          <span style={{ background: "var(--sg-vit-a22)", borderRadius: 50, padding: ".2rem .65rem", fontSize: ".73rem", fontWeight: 700 }}>Lgra22</span>
        </div>
        <h2 style={{ margin: "0 0 .35rem", fontSize: "1.15rem", fontFamily: "var(--sg-font)" }}>{l.meta.kapitel}</h2>
        <p style={{ margin: 0, fontSize: ".78rem", opacity: .85, lineHeight: 1.5 }}>Med egna ord: {l.lgraKort}</p>
      </div>

      {/* Lgra22 */}
      <div style={{ background: "var(--sg-bla-yta)", borderRadius: 12, padding: "1rem 1.1rem", marginBottom: ".7rem", borderLeft: "4px solid var(--sg-bla)" }}>
        <p style={{ margin: "0 0 .25rem", color: "var(--sg-t-bla)", fontWeight: 700, fontSize: ".78rem" }}>📌 Ur läroplanen, Lgra22</p>
        <p style={{ margin: 0, color: "var(--sg-bla-text)", fontSize: ".82rem", lineHeight: 1.6 }}>{l.lgraCitat && <q lang="sv" style={{ quotes: `"”" "”"` }}>{l.lgraCitat}</q>}</p>
        <p style={{ margin: ".35rem 0 0", color: "var(--sg-bla-text)", fontSize: ".74rem", lineHeight: 1.5 }}>{l.lgraKalla}</p>
      </div>

      {/* Statistik */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".45rem", marginBottom: ".65rem" }}>
        {[["Nivåer", l.meta.nivaer.length], ["Moment", l.steg.length], ["Lgra22", "✓"]].map(([lb, v]) => (
          <div key={lb} style={{ background: "var(--sg-kort)", borderRadius: 10, padding: ".6rem", textAlign: "center", boxShadow: "0 2px 8px var(--sg-gron-a07)" }}>
            <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--sg-t-gron)" }}>{v}</div>
            <div style={{ fontSize: ".68rem", color: "var(--sg-text-dampad)" }}>{lb}</div>
          </div>
        ))}
      </div>

      {/* AKK-tips */}
      <div style={{ background: "var(--sg-lila-yta-2)", borderRadius: 10, padding: ".9rem", marginBottom: ".55rem", border: "1px solid var(--sg-lila-ljus)" }}>
        <h4 style={{ margin: "0 0 .4rem", color: "var(--sg-t-lila)", fontSize: ".85rem" }}>💬 AKK & kommunikationsstöd</h4>
        <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
          {l.akkTips.map((t, i) => <li key={i} style={{ fontSize: ".8rem", marginBottom: ".2rem", color: "var(--sg-text-2)" }}>{t}</li>)}
        </ul>
      </div>

      {/* Förberedelse */}
      <div style={{ background: "var(--sg-kort)", borderRadius: 10, padding: ".9rem", marginBottom: ".55rem", boxShadow: "0 2px 8px var(--sg-gron-a07)" }}>
        <h4 style={{ margin: "0 0 .4rem", color: "var(--sg-text)", fontSize: ".85rem" }}>📋 Förberedelse <span style={{ fontWeight: 400, color: "var(--sg-text-dampad)", fontSize: ".72rem" }}>(5 min)</span></h4>
        <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>{l.forberedelse.map((p, i) => <li key={i} style={{ fontSize: ".8rem", marginBottom: ".2rem", color: "var(--sg-text-2)" }}>{p}</li>)}</ul>
      </div>

      {/* Genomgång per nivå */}
      <div style={{ background: "var(--sg-kort)", borderRadius: 10, padding: ".9rem", marginBottom: ".55rem", boxShadow: "0 2px 8px var(--sg-gron-a07)" }}>
        <h4 style={{ margin: "0 0 .6rem", color: "var(--sg-text)", fontSize: ".85rem" }}>📈 Genomgång per nivå</h4>
        <div style={{ display: "flex", gap: ".35rem", flexWrap: "wrap", marginBottom: ".6rem" }}>
          {l.steg.map((s, i) => (
            <button key={i} onClick={() => setAktivSteg(aktivSteg === i ? null : i)}
              style={{ border: "none", borderRadius: 50, padding: ".3rem .75rem", cursor: "pointer", fontFamily: "var(--sg-font)", fontSize: ".73rem", fontWeight: 700, background: aktivSteg === i ? s.farg : "var(--sg-gron-yta-2)", color: aktivSteg === i ? "var(--sg-vit)" : `color-mix(in srgb, ${s.farg} var(--sg-niva-andel), #ece7da)` }}>
              {s.ikon} {s.niva}
            </button>
          ))}
        </div>
        {l.steg.map((s, i) => (
          <div key={i} style={{ display: aktivSteg === i || aktivSteg === null ? "block" : "none", borderLeft: `4px solid ${s.farg}`, paddingLeft: ".8rem", marginBottom: aktivSteg === null ? ".9rem" : 0 }}>
            <strong style={{ color: `color-mix(in srgb, ${s.farg} var(--sg-niva-andel), #ece7da)`, fontSize: ".82rem" }}>{s.ikon} {s.niva}</strong>
            <div style={{ fontSize: ".73rem", color: "var(--sg-text-dampad)", fontStyle: "italic", margin: ".2rem 0 .35rem" }}>{NIVA_BESKRIVNING[s.niva]}</div>
            <ul style={{ margin: "0 0 .45rem", paddingLeft: "1.1rem" }}>{s.moment.map((m, j) => <li key={j} style={{ fontSize: ".78rem", marginBottom: ".18rem", color: "var(--sg-text-2)" }}>{m}</li>)}</ul>
            <div style={{ background: "var(--sg-gron-yta-2)", borderRadius: 7, padding: ".35rem .65rem", marginBottom: ".28rem" }}>
              <span style={{ fontSize: ".68rem", color: "var(--sg-t-gron)", fontWeight: 700 }}>❓ </span>
              <span style={{ fontSize: ".76rem", color: "var(--sg-text-2)", fontStyle: "italic" }}>{s.fraga}</span>
            </div>
            <div style={{ background: "var(--sg-lila-yta)", borderRadius: 7, padding: ".35rem .65rem" }}>
              <span style={{ fontSize: ".68rem", color: "var(--sg-t-indigo)", fontWeight: 700 }}>🤝 Stöd: </span>
              <span style={{ fontSize: ".76rem", color: "var(--sg-text-2)" }}>{s.stod}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Avslutning */}
      <div style={{ background: "var(--sg-kort)", borderRadius: 10, padding: ".9rem", marginBottom: ".55rem", boxShadow: "0 2px 8px var(--sg-gron-a07)" }}>
        <h4 style={{ margin: "0 0 .4rem", color: "var(--sg-text)", fontSize: ".85rem" }}>🔄 Avslutning <span style={{ fontWeight: 400, color: "var(--sg-text-dampad)", fontSize: ".72rem" }}>(5 min)</span></h4>
        <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>{l.avslutning.map((p, i) => <li key={i} style={{ fontSize: ".8rem", marginBottom: ".18rem", color: "var(--sg-text-2)" }}>{p}</li>)}</ul>
      </div>

      {/* Tips */}
      <div style={{ background: "var(--sg-gron-yta)", borderRadius: 10, padding: ".9rem", marginBottom: ".55rem", border: "1px solid var(--sg-gron-ljus)" }}>
        <h4 style={{ margin: "0 0 .4rem", color: "var(--sg-text)", fontSize: ".85rem" }}>💡 Tips till specialläraren</h4>
        <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>{l.tips.map((t, i) => <li key={i} style={{ fontSize: ".8rem", marginBottom: ".18rem", color: "var(--sg-text-2)" }}>{t}</li>)}</ul>
      </div>

      {/* Resurser */}
      <ResurserKort amne={l.meta.amne} kapitel={l.meta.kapitel} />

      {/* Knappar */}
      <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
        <button onClick={() => onKopiera(exportText())} style={{ background: "linear-gradient(135deg,var(--sg-bla),var(--sg-bla-mork))", color: "var(--sg-vit)", border: "none", borderRadius: 50, padding: ".55rem 1.1rem", fontSize: ".78rem", fontFamily: "var(--sg-font)", fontWeight: 700, cursor: "pointer" }}>{kopieradT ? "✅ Kopierat!" : "📋 Kopiera"}</button>
        <button onClick={onPrint} style={{ background: "linear-gradient(135deg,var(--sg-lila),var(--sg-lila-mork))", color: "var(--sg-vit)", border: "none", borderRadius: 50, padding: ".55rem 1.1rem", fontSize: ".78rem", fontFamily: "var(--sg-font)", fontWeight: 700, cursor: "pointer" }}>🖨️ Skriv ut</button>
      </div>
    </div>
  );
}

// ─── VÄLJ ÅRSKURS ─────────────────────────────────────────────────────────────
// Valet styr vilka färdiga lektioner som visas. Det sparas bara i lärarens egen webbläsare.
function ArskursVal({ vald, onVal, rubrik }) {
  return (
    <div className="fl-arskurs">
      <h2 id="fl-arskurs-rubrik">{rubrik}</h2>
      <div role="group" aria-labelledby="fl-arskurs-rubrik">
        {STADIER.map(s => <button key={s.id} type="button" aria-pressed={vald === s.id} onClick={() => onVal(s.id)}>{s.namn.replace("Årskurs ", "")}</button>)}
      </div>
    </div>
  );
}
const SPARAD_ARSKURS = "specialguiden-arskurs";
function lasArskurs() { try { const v = localStorage.getItem(SPARAD_ARSKURS); return STADIER.some(s => s.id === v) ? v : null; } catch { return null; } }

// ─── GUIDAT LÄGE ──────────────────────────────────────────────────────────────
// Moment som inte visas i de här årskurserna
const DOLDA = { "Relationer och samtycke": "LM", "Kroppen förändras i puberteten": "L" };

function GuidatLage({ onBack, start, arskurs, onArskurs, sparade, onSpara }) {
  const [amnesgrupp, setAmnesgrupp] = useState(start ? Object.keys(AMNEN).find(g => AMNEN[g][start.split("/")[0]]) : null);
  const [amne, setAmne] = useState(start ? start.split("/")[0] : null);
  const [omrade, setOmrade] = useState(null);
  const [kapitel, setKapitel] = useState(null);
  const [egetKapitel, setEgetKapitel] = useState("");
  const [anvandEget, setAnvandEget] = useState(false);
  const [valdaNivaer, setValdaNivaer] = useState(start ? NIVA_LABELS : []);
  const [behovSteg, setBehovSteg] = useState(false);
  const [valdaBehov, setValdaBehov] = useState([]);
  const [fardig, setFardig] = useState(start || null); // nyckel i LEKTIONER
  const [lektion, setLektion] = useState(null);
  const [variant, setVariant] = useState(0);
  const [kopieradT, setKopieradT] = useState(false);

  const grupper = Object.keys(AMNEN);
  const amnen = amnesgrupp ? Object.keys(AMNEN[amnesgrupp]) : [];
  const omraden = amnesgrupp && amne ? Object.keys(AMNEN[amnesgrupp]?.[amne] || {}) : [];
  const kapitel_lista = amnesgrupp && amne && omrade ? AMNEN[amnesgrupp]?.[amne]?.[omrade] || [] : [];
  const aktivtKapitel = anvandEget ? egetKapitel.trim() : kapitel;

  const harLektion = (nyckel) => passar(nyckel, LEKTIONER[nyckel], arskurs);
  const fardigtAmne = fardig?.split("/")[0];
  // Biologi, fysik och kemi hör till NO i Lgra22, och historia med flera till SO. Citatet för 7–9 står under respektive ämne.
  const lgraAmne = arskurs === "H" ? fardigtAmne : ["Biologi", "Fysik", "Kemi"].includes(fardigtAmne) ? "NO" : ["Historia", "Geografi", "Religionskunskap", "Samhällskunskap"].includes(fardigtAmne) ? "SO" : fardigtAmne;

  function toggleNiva(n) { setValdaNivaer(prev => prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]); }
  function toggleBehov(id) { setValdaBehov(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]); }

  function genereraLektion(v = 0, behov = valdaBehov) {
    setValdaBehov(behov);
    const nyckel = `${amne}/${aktivtKapitel}`;
    if (harLektion(nyckel)) { setFardig(nyckel); window.scrollTo(0, 0); return; }
    setLektion(buildLektion(amnesgrupp, amne, omrade, aktivtKapitel, valdaNivaer, v));
    setVariant(v);
    window.scrollTo(0, 0);
  }

  function reset() {
    setAmnesgrupp(null); setAmne(null); setOmrade(null); setKapitel(null);
    setEgetKapitel(""); setAnvandEget(false); setValdaNivaer([]);
    setBehovSteg(false); setValdaBehov([]); setLektion(null); setFardig(null);
    window.scrollTo(0, 0);
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--sg-sida)", fontFamily: "var(--sg-font)", padding: "1rem" }}>
      <style>{`
        .cbtn{transition:all .18s;border:2px solid var(--sg-gron-kant);background:var(--sg-kort);border-radius:10px;padding:.55rem .8rem;cursor:pointer;font-family:var(--sg-font);font-size:.83rem;color:var(--sg-text);text-align:left;width:100%}
        .cbtn:hover{border-color:var(--sg-gron);background:var(--sg-gron-yta-2)}
        .cbtn.on{border-color:var(--sg-gron);background:var(--sg-gron-yta);font-weight:700}
        .gbtn{background:linear-gradient(135deg,var(--sg-gron),var(--sg-gron-mork));color:var(--sg-vit);border:none;border-radius:50px;padding:.75rem 1.8rem;font-size:.9rem;font-family:var(--sg-font);font-weight:700;cursor:pointer}
        .gbtn.sec{background:linear-gradient(135deg,var(--sg-gra-2),var(--sg-gra))}
        ul{padding-left:1.2rem;margin:.3rem 0}
        li{margin-bottom:.3rem;line-height:1.55;color:var(--sg-text-2)}
        @keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .fi{animation:fi .35s ease}
      `}</style>
      <div style={{ maxWidth: 660, margin: "0 auto" }}>
        <div className="sg-skarmhuvud" style={{ display: "flex", alignItems: "center", gap: ".7rem", marginBottom: "1.2rem" }}>
          <button onClick={onBack} style={{ background: "var(--sg-gron)", color: "var(--sg-vit)", border: "none", borderRadius: 8, padding: ".4rem .85rem", cursor: "pointer", fontFamily: "var(--sg-font)", fontSize: ".8rem", whiteSpace: "nowrap" }}>← Hem</button>
          <Symbol3 storlek={44} />
          <div>
            <div style={{ color: "var(--sg-t-gron-mork)", fontWeight: 700, fontSize: ".95rem" }}>Specialguiden</div>
            <div style={{ color: "var(--sg-text-dampad)", fontSize: ".72rem" }}>Guidat läge · Lgra22 · Anpassad grundskola</div>
          </div>
        </div>

        <ElevIFara />

        {/* BEHOV */}
        {!lektion && !fardig && behovSteg && (
          <div className="fi" style={{ background: "var(--sg-kort)", borderRadius: 18, padding: "1.5rem", boxShadow: "0 4px 20px var(--sg-gron-a08)" }}>
            <h2 style={{ color: "var(--sg-text)", margin: "0 0 .3rem", fontSize: "1.1rem" }}>Vad behöver eleverna?</h2>
            <p style={{ color: "var(--sg-text-dampad)", fontSize: ".83rem", marginBottom: "1.2rem", lineHeight: 1.6 }}>
              Välj det som stämmer, så får du anpassningar för just det. Det är behovet som styr, inte diagnosen. Steget är frivilligt.
            </p>
            <BehovVal valda={valdaBehov} onByt={toggleBehov} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap", marginTop: "1.3rem" }}>
              <button onClick={() => genereraLektion(0, [])} style={{ background: "none", border: "2px solid var(--sg-gron-ljus)", borderRadius: 50, padding: ".6rem 1.3rem", cursor: "pointer", fontFamily: "var(--sg-font)", fontSize: ".83rem", color: "var(--sg-text-dampad)" }}>Hoppa över</button>
              <button className="gbtn" onClick={() => genereraLektion(0, valdaBehov)}>
                {harLektion(`${amne}/${aktivtKapitel}`) ? "Visa lektionen" : "✨ Skapa genomgång"}
              </button>
            </div>
          </div>
        )}

        {/* VÄLJ-FORMULÄR */}
        {!lektion && !fardig && !behovSteg && (
          <div className="fi" style={{ background: "var(--sg-kort)", borderRadius: 18, padding: "1.5rem", boxShadow: "0 4px 20px var(--sg-gron-a08)" }}>

            <ArskursVal vald={arskurs} onVal={onArskurs} rubrik="Välj årskurs" />

            {/* Ämnesgrupp */}
            {arskurs && <>
            <h2 style={{ color: "var(--sg-text)", marginTop: 0, fontSize: "1.1rem" }}>Välj ämnesgrupp</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".45rem", marginBottom: "1rem" }}>
              {grupper.map(g => (
                <button key={g} className={`cbtn${amnesgrupp === g ? " on" : ""}`} onClick={() => { setAmnesgrupp(g); setAmne(null); setOmrade(null); setKapitel(null); }}>
                  {g === "Ämnen (Lgra22)" ? "📚 Ämnen" : "🌟 Ämnesområden"}
                  <div style={{ fontSize: ".7rem", color: "var(--sg-text-dampad)", fontWeight: 400, marginTop: "2px" }}>{g.includes("Ämnesområden") ? "Kommunikation, Motorik m.fl." : "Svenska, Matte, NO m.fl."}</div>
                </button>
              ))}
            </div>

            </>}

            {/* Ämne */}
            {arskurs && amnesgrupp && <>
              <h2 style={{ color: "var(--sg-text)", fontSize: "1rem", marginTop: "1rem" }}>{amnesgrupp === OMRADEN ? "Välj ämnesområde" : "Välj ämne"}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: ".45rem", marginBottom: "1rem" }}>
                {amnen.map(a => <button key={a} className={`cbtn${amne === a ? " on" : ""}`} onClick={() => { setAmne(a); setOmrade(null); setKapitel(null); }}>{a}</button>)}
              </div>
            </>}

            {/* Område */}
            {amne && <>
              <h2 style={{ color: "var(--sg-text)", fontSize: "1rem", marginTop: "1rem" }}>Välj område</h2>
              <div style={{ display: "grid", gap: ".4rem", marginBottom: "1rem" }}>
                {omraden.map(o => <button key={o} className={`cbtn${omrade === o ? " on" : ""}`} onClick={() => { setOmrade(o); setKapitel(null); }}>{o}</button>)}
              </div>
            </>}

            {/* Kapitel */}
            {omrade && <>
              <h2 style={{ color: "var(--sg-text)", fontSize: "1rem", marginTop: "1rem" }}>Välj moment</h2>
              {!anvandEget && <>
                <div style={{ display: "grid", gap: ".35rem", maxHeight: 240, overflowY: "auto", paddingRight: 4, marginBottom: ".7rem" }}>
                  {kapitel_lista.filter(c => { const s = LEKTIONER[`${amne}/${c}`]?.stadium; return (!s || s === arskurs) && !(DOLDA[c] || "").includes(arskurs || "-"); }).map(c => <button key={c} className={`cbtn${kapitel === c && !anvandEget ? " on" : ""}`} onClick={() => { setKapitel(c); setEgetKapitel(""); }}>📖 {c}{harLektion(`${amne}/${c}`) && <span className="fl-marke">Färdig lektion</span>}</button>)}
                </div>
                <button onClick={() => { setAnvandEget(true); setKapitel(null); }} style={{ background: "none", border: "2px dashed var(--sg-gron-kant)", borderRadius: 10, padding: ".6rem 1rem", cursor: "pointer", fontFamily: "var(--sg-font)", fontSize: ".85rem", color: "var(--sg-text-dampad)", width: "100%", textAlign: "center" }}>✏️ Skriv in eget moment</button>
              </>}
              {anvandEget && <div style={{ marginTop: ".5rem" }}>
                <input placeholder="T.ex. 'Tvätta händer med stöd' eller 'Räkna pengar i affären'" value={egetKapitel} onChange={e => setEgetKapitel(e.target.value)} autoFocus style={{ width: "100%", padding: ".8rem 1rem", border: "2px solid var(--sg-gron-kant)", borderRadius: 10, fontFamily: "var(--sg-font)", fontSize: ".88rem", outline: "none", boxSizing: "border-box", marginBottom: ".5rem" }} />
                <button onClick={() => { setAnvandEget(false); setEgetKapitel(""); }} style={{ background: "none", border: "2px dashed var(--sg-gron-kant)", borderRadius: 10, padding: ".5rem 1rem", cursor: "pointer", fontFamily: "var(--sg-font)", fontSize: ".83rem", color: "var(--sg-text-dampad)" }}>← Tillbaka till listan</button>
              </div>}
            </>}

            {/* Nivåval */}
            {aktivtKapitel && <>
              <h2 style={{ color: "var(--sg-text)", fontSize: "1rem", marginTop: "1.2rem" }}>Elevernas nivåer</h2>
              <p style={{ color: "var(--sg-text-dampad)", fontSize: ".83rem", marginBottom: ".8rem" }}>Välj de nivåer som finns i gruppen.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: ".55rem", marginBottom: "1.2rem" }}>
                {NIVA_LABELS.map((n, i) => (
                  <div key={n} onClick={() => toggleNiva(n)} style={{ border: `2px solid ${valdaNivaer.includes(n) ? NIVA_FARG[i] : "var(--sg-gron-kant)"}`, background: valdaNivaer.includes(n) ? "var(--sg-gron-yta-2)" : "var(--sg-kort)", borderRadius: 10, padding: ".7rem 1rem", cursor: "pointer", display: "flex", alignItems: "center", gap: ".8rem" }}>
                    <span style={{ fontSize: "1.1rem" }}>{NIVA_IKONER[i]}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: ".88rem", color: `color-mix(in srgb, ${NIVA_FARG[i]} var(--sg-niva-andel), #ece7da)` }}>{n}</div>
                      <div style={{ fontSize: ".73rem", color: "var(--sg-text-dampad)" }}>{NIVA_BESKRIVNING[n].slice(0, 60)}...</div>
                    </div>
                    {valdaNivaer.includes(n) && <span style={{ marginLeft: "auto", color: `color-mix(in srgb, ${NIVA_FARG[i]} var(--sg-niva-andel), #ece7da)`, fontSize: "1.1rem" }}>✓</span>}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="gbtn" disabled={valdaNivaer.length === 0} onClick={() => { setBehovSteg(true); window.scrollTo(0, 0); }} style={{ opacity: valdaNivaer.length > 0 ? 1 : .4 }}>Nästa →</button>
              </div>
            </>}
          </div>
        )}

        {/* FÄRDIG LEKTION */}
        {fardig && (
          <div className="fi">
            <FardigLektion key={fardig} l={LEKTIONER[fardig]} amne={fardig.split("/")[0]} lgra={LGRA22[lgraAmne]}
              sparad={sparade.includes(sparId(fardig, arskurs))} onSpara={() => onSpara(sparId(fardig, arskurs))}
              arskurs={arskurs} onArskurs={onArskurs} anpassning={forArskurs(fardig, LEKTIONER[fardig], arskurs)} arskurser={STADIER.filter(s => passar(fardig, LEKTIONER[fardig], s.id))}
              nivaer={NIVA_LABELS.filter(n => valdaNivaer.includes(n))} beskrivning={NIVA_BESKRIVNING} farger={NIVA_FARG} ikoner={NIVA_IKONER} alla={NIVA_LABELS}
              valdaBehov={valdaBehov} onBehov={toggleBehov} arAmne={!AMNEN[OMRADEN][fardig.split("/")[0]]}
              resurser={<ResurserKort amne={fardig.split("/")[0]} kapitel={LEKTIONER[fardig].rubrik} />} />
            <div className="fl-skarm" style={{ textAlign: "center", margin: "1rem 0 2rem" }}>
              <button className="gbtn sec" onClick={reset}>🔄 Ny genomgång</button>
            </div>
          </div>
        )}

        {/* RESULTAT */}
        {lektion && (
          <div className="fi">
            <LektionKort l={lektion} kopieradT={kopieradT}
              onKopiera={text => { navigator.clipboard.writeText(text).then(() => { setKopieradT(true); setTimeout(() => setKopieradT(false), 2500); }); }}
              onPrint={() => window.print()} />
            <BehovKort valda={valdaBehov} kapitel={lektion.meta.kapitel} />
            <div style={{ display: "flex", gap: ".5rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1rem", paddingBottom: "2rem" }}>
              <button className="gbtn sec" onClick={reset}>🔄 Ny genomgång</button>
              <button className="gbtn" onClick={() => genereraLektion(variant + 1, valdaBehov)}>✨ Variera</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── HJÄLP NÄR EN ELEV KAN VARA I FARA ────────────────────────────────────────
// Raden syns alltid, på startsidan och i alla steg i guidat läge. Hjälprutan öppnas direkt under den.
function ElevIFara() {
  const [oppen, setOppen] = useState(false);
  const ref = useRef(null);
  function vaxla() {
    setOppen(!oppen);
    if (!oppen) requestAnimationFrame(() => ref.current?.scrollIntoView({ block: "start" }));
  }
  return (
    <div className="sg-hjalp" ref={ref}>
      <HjalpRad onVisa={vaxla} oppen={oppen} />
      {oppen && <HjalpRuta fokus={1} />}
    </div>
  );
}

// ─── STARTSIDA ────────────────────────────────────────────────────────────────
export default function SpecialGuiden() {
  const [mode, setMode] = useState(null);
  const [arskurs, setArskurs] = useState(lasArskurs);
  function valjArskurs(v) { setArskurs(v); try { localStorage.setItem(SPARAD_ARSKURS, v); } catch { /* valet gäller ändå tills sidan stängs */ } }
  const [start, setStart] = useState(null); // färdig lektion som öppnas direkt från startsidan
  const [sokt, setSokt] = useState("");
  const [sparade, setSparade] = useState(lasSparade);
  const [borttagen, setBorttagen] = useState(null); // det senast borttagna, så att det går att ångra
  const [kanSpara, setKanSpara] = useState(true);
  function onSpara(id) {
    const bort = sparade.includes(id), ny = bort ? sparade.filter(x => x !== id) : [id, ...sparade];
    setSparade(ny); setBorttagen(bort ? id : null); setKanSpara(skrivSparade(ny));
  }
  function oppna(nyckel, stadium) { if (stadium !== arskurs) valjArskurs(stadium); setBorttagen(null); setStart(nyckel); setMode("guide"); window.scrollTo(0, 0); }
  const rad = { sparade, onSpara, onOppna: oppna };
  const soker = sokt.trim().length > 1;
  if (mode === "guide") return <GuidatLage sparade={sparade} onSpara={onSpara} start={start} arskurs={arskurs} onArskurs={valjArskurs} onBack={() => { setMode(null); setStart(null); window.scrollTo(0, 0); }} />;

  return (
    <div style={{ minHeight: "100vh", background: "var(--sg-sida)", fontFamily: "var(--sg-font)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <style>{`@keyframes fi{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.fi{animation:fi .4s ease}`}</style>
      <div className="fi" style={{ textAlign: "center", maxWidth: 480, width: "100%" }}>
        {/* Norvay-tema: layout "split" med formen "quarter" */}
        <div className="sg-hero">
          <div>
            <Symbol3 storlek={66} />
            <h1 style={{ fontSize: "clamp(2.2rem,8vw,3rem)", color: "var(--sg-text)", margin: ".2rem 0 .3rem", lineHeight: 1.05 }}>Special<em>guiden</em></h1>
            <p style={{ color: "var(--sg-text-dampad)", margin: 0, fontSize: ".92rem" }}>Anpassad undervisning · Lgra22 · Anpassad grundskola</p>
          </div>
          <div className="n-motif n-motif--quarter" aria-hidden="true"></div>
        </div>
        <p style={{ color: "var(--sg-t-gron)", fontSize: ".8rem", background: "var(--sg-gron-yta)", border: "1px solid var(--sg-gron-ljus)", borderRadius: 20, padding: "4px 14px", display: "inline-block", marginBottom: "2rem", fontWeight: 600 }}>
          För dig som undervisar i anpassad grundskola
        </p>

        <ArskursVal vald={arskurs} onVal={valjArskurs} rubrik="Vilken årskurs undervisar du?" />
        <Sokruta text={sokt} onText={setSokt} />
        {soker ? <Traffar text={sokt} arskurs={arskurs} arskursNamn={STADIER.find(s => s.id === arskurs)?.namn} onArskurs={valjArskurs} {...rad} /> : <>

        <div style={{ display: "grid", marginBottom: "1rem" }}>
          <button onClick={() => setMode("guide")} style={{ background: "linear-gradient(135deg,var(--sg-gron-mork),var(--sg-gron))", color: "var(--sg-vit)", border: "none", borderRadius: 16, padding: "1.5rem .9rem", cursor: "pointer", fontFamily: "var(--sg-font)", boxShadow: "0 4px 20px var(--sg-gronmork-a25)" }}>
            <div style={{ fontSize: "1.7rem", marginBottom: ".35rem" }}>📋</div>
            <div style={{ fontSize: ".95rem", fontWeight: 700, marginBottom: ".2rem" }}>Guidat läge</div>
            <div style={{ fontSize: ".72rem" }}>Välj ämne, moment och nivåer steg för steg</div>
          </button>
        </div>

        <MinaSparade borttagen={borttagen} onAngra={() => onSpara(borttagen)} kanSpara={kanSpara} {...rad} />

        <section className="fl-start" aria-labelledby="fl-start-rubrik">
          <h2 id="fl-start-rubrik">Färdiga lektioner</h2>
          {!arskurs && <p>Välj årskurs här ovanför, så visas lektionerna som passar.</p>}
          {arskurs && [OMRADEN, "Ämnen (Lgra22)"].map(grupp => <div key={grupp}><h3>{grupp === OMRADEN ? "Ämnesområden" : "Ämnen"}</h3>
          {Object.keys(AMNEN[grupp]).map(omr => {
            const lista = Object.values(AMNEN[grupp][omr]).flat().filter(m => passar(`${omr}/${m}`, LEKTIONER[`${omr}/${m}`], arskurs));
            if (!lista.length) return null;
            return (
              <details key={omr} name="fl-omraden">
                <summary><span className="fl-start-bild"><Bild id={OMRADESBILD[omr]} storlek={44} /></span><span><strong>{omr}</strong><small>{lista.length} lektioner</small></span></summary>
                {lista.map(m => <LektionsRad key={m} nyckel={`${omr}/${m}`} stadium={arskurs} {...rad} />)}
              </details>
            );
          })}
          </div>)}
        </section>
        </>}

        <ElevIFara />

        <div style={{ background: "var(--sg-kort)", borderRadius: 12, padding: ".9rem 1rem", border: "1px solid var(--sg-gron-ljus)", marginBottom: "1.2rem", textAlign: "left" }}>
          <p style={{ margin: "0 0 .4rem", color: "var(--sg-t-gron)", fontSize: ".78rem", fontWeight: 700 }}>🌟 Vad Specialguiden ger dig:</p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
            {[`${new Set(Object.values(LEKTIONER).map(l => l.id)).size} färdiga lektioner med bildkort att skriva ut`, "Anpassade för årskurs 1–3, 4–6 och 7–9", "Genomgångar anpassade till Lgra22", "Tre nivåer: Tidig, Grundläggande, Utvecklad", "AKK-tips och bildstödstrategier", "Anpassningar efter elevernas behov", "Resurser från SPSM, Widgit och Dart"].map((item, i) => (
              <li key={i} style={{ fontSize: ".78rem", color: "var(--sg-text)", marginBottom: ".2rem", lineHeight: 1.5 }}>{item}</li>
            ))}
          </ul>
        </div>

        <p style={{ color: "var(--sg-text-dampad)", fontSize: ".7rem" }}>av MD · Anpassad grundskola · Lgra22</p>
        <NorvayFooter />
      </div>
    </div>
  );
}
