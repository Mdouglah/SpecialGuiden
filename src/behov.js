// ─── BEHOV ────────────────────────────────────────────────────────────────────
// Läraren väljer vad eleverna behöver, inte diagnoser. Förklaringen visas under namnet.
// allmant = råd som visas för moment som ännu inte har en färdig lektion.
// De färdiga lektionerna har egna råd för varje behov, se lektioner.js.
export const BEHOV = [
  { id: "kommunikation", label: "Kommunicerar med annat än tal", ikon: "💬", forklaring: "Eleven använder tecken, bilder, kroppsspråk, föremål eller ett hjälpmedel.",
    allmant: [
      "Ha elevens eget kommunikationssätt framme hela tiden, även under paus och övergångar.",
      "Peka på bilden eller gör tecknet samtidigt som du pratar. Då ser eleven hur det används.",
      "Vänta tyst i minst tio sekunder efter en fråga, innan du hjälper till.",
      "Låt eleven visa vad hen kan genom att peka, välja eller göra. Kräv inte skrivna svar.",
    ] },
  { id: "tydlighet", label: "Förutsägbarhet och tydlighet", ikon: "🗓️", forklaring: "Eleven blir trygg av att veta vad som ska hända, hur länge och vad som kommer sedan.",
    allmant: [
      "Visa stegen med bilder i ordning och vänd eller ta bort varje bild när steget är klart.",
      "Förvarna före varje övergång, med samma ord och samma bild varje gång.",
      "Ge en instruktion i taget och visa hur det ser ut när det är färdigt.",
      "Använd så lite text som möjligt. Läs upp den text som behövs, eller använd talsyntes.",
    ] },
  { id: "fokus", label: "Komma igång och hålla fokus", ikon: "🎯", forklaring: "Eleven har svårt att börja, tappar tråden eller behöver röra på sig.",
    allmant: [
      "Gör det första steget tillsammans, direkt när arbetet börjar.",
      "Arbeta 3–5 minuter i taget och lägg in rörelse mellan delarna.",
      "Visa tiden med en timer som eleven kan se.",
      "Använd ett först–sedan-kort: först uppgiften, sedan något eleven tycker om.",
    ] },
  { id: "rorelse", label: "Rörelse och kroppsställning", ikon: "🧍", forklaring: "Eleven behöver stöd för att sitta, stå, gripa, nå eller förflytta sig.",
    allmant: [
      "Kontrollera att eleven sitter eller står stabilt innan ni börjar.",
      "Lägg materialet där eleven når det utan att sträcka sig. Halkskydd håller det på plats.",
      "Ge extra tid för rörelsen. Gör inte momentet åt eleven för att det går fortare.",
      "Fråga arbetsterapeut eller fysioterapeut om hjälpmedel och ställningar.",
    ] },
  { id: "synhorsel", label: "Syn och hörsel", ikon: "👓", forklaring: "Eleven ser eller hör mindre, eller har svårt att tolka det hen ser och hör.",
    allmant: [
      "Använd stora bilder med tydliga kontraster, en i taget, mot en lugn bakgrund.",
      "Säg med ord vad du visar. Låt eleven känna på riktiga föremål.",
      "Stå vänd mot eleven med ljuset i ditt ansikte och prata en i taget.",
      "Kontrollera att glasögon, hörapparat och annan utrustning används och fungerar.",
    ] },
  { id: "sinnen", label: "Känslig för ljud, ljus och beröring", ikon: "🎧", forklaring: "Vanliga intryck kan göra ont eller ta all kraft.",
    allmant: [
      "Dämpa ljud och ljus innan eleven kommer in.",
      "Berätta innan du rör vid eleven, och låt eleven säga nej.",
      "Erbjud hörselskydd och ha en bestämd lugn plats att gå till.",
      "Låt eleven titta på nytt material först. Att känna på det är ett val.",
    ] },
  { id: "medicin", label: "Ork och medicinska behov", ikon: "🩺", forklaring: "Eleven blir fort trött, har ont, tar medicin eller har till exempel epilepsi.",
    allmant: [
      "Läs elevens egen plan innan lektionen. Alla vuxna i rummet ska veta vad som står i den.",
      "Lägg det viktigaste först och planera in vila innan eleven blir slut.",
      "Vid epilepsi: fråga vårdnadshavare och skolsköterska vad som kan utlösa anfall, till exempel blinkande ljus eller sömnbrist. Undvik det.",
      "Vid krampanfall: följ elevens plan, ta tiden, skydda huvudet och håll inte fast eleven. Stoppa inget i munnen. Ring 112 om kramperna varar i fem minuter eller om du är osäker.",
      "Efter ett anfall är eleven ofta trött. Låt eleven vila. Skriv ner vad som hände och kontakta vårdnadshavare.",
    ] },
  { id: "utmaning", label: "Mer utmaning", ikon: "🚀", forklaring: "Eleven klarar momentet och behöver tänka vidare, inte göra mer av samma sak.",
    allmant: [
      "Ta bort ett stöd i taget, så att eleven gör mer själv.",
      "Låt eleven välja, planera eller förklara hur något ska göras.",
      "Använd samma kunskap på en ny plats eller med en ny person.",
      "Låt eleven visa en kamrat hur man gör.",
    ] },
];
