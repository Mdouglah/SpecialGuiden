// Moment som finns på två ställen i appen. De visar samma lektion, så att den bara behöver ändras en gång.
// Den tredje delen är centralt innehåll i det ämne där lektionen visas: rubriker och sammanfattning med egna ord.
import vardag from "./vardag.js";
import verklighet from "./verklighet.js";
import matematik from "./matematik.js";
import no from "./no.js";
import so from "./so.js";
import yngre from "./yngre.js";
import motorik from "./motorik.js";
import estetisk from "./estetisk.js";

export default function delade(forsta) {
  const alla = { ...vardag, ...verklighet, ...matematik, ...no, ...so, ...yngre, ...motorik, ...estetisk, ...forsta };
  const KOPPLINGAR = {
    "NO/Hygien i vardagen": ["Vardagsaktiviteter/Hygien – tvätta händer och tänder", ["Kropp och hälsa"], "Vanliga sjukdomar och hur de kan förebyggas."],
    "NO/Årstider": ["Verklighetsuppfattning/Natur och årstider", ["Natur, miljö och samhälle"], "Biologisk mångfald, kretslopp och människans ansvar för naturen."],
    "NO/Källsortering och miljö": ["Vardagsaktiviteter/Källsortering", ["Natur, miljö och samhälle"], "Hållbar utveckling, samt material och hur de återvinns."],
    "SO/Att handla och betala": ["Matematik/Pengar och betalning i vardagen", ["Att leva i Sverige"], "Ekonomi i vardagen och i samhället."],
    "SO/Högtider och traditioner": ["Verklighetsuppfattning/Högtider och traditioner", ["Att leva i Sverige", "Att leva i världen"], "Kristendomens betydelse i Sverige, samt berättelser och praktiker i flera religioner."],
    "SO/Demokrati på enkel nivå": ["Samhällskunskap/Demokrati – vad är det?"],
    "SO/Tid – dåtid och nutid": ["Historia/Tidslinjen – dåtid och nutid"],
    "SO/Hur levde man förr?": ["Historia/Hur levde man förr?"],
    "Biologi/Ekosystem nära oss": ["NO/Djur och natur nära oss"],
    "Biologi/Min kropp och mina gränser": ["NO/Min kropp och mina gränser"],
    "Biologi/Relationer och samtycke": ["NO/Relationer och samtycke"],
    "Biologi/Kroppen förändras i puberteten": ["NO/Kroppen förändras i puberteten"],
    "Samhällskunskap/Regler och lagar": ["SO/Regler och lagar"],
    "Samhällskunskap/Samhällsservice": ["Verklighetsuppfattning/Enkla samhällsfunktioner", ["Att leva i Sverige"], "Välfärden och det politiska systemet."],
    "Historia/Stenåldern": ["SO/Stenåldern"],
    "SO/Vikingatiden": ["Historia/Vikingatiden"],
    "Samhällskunskap/Barns rättigheter": ["SO/Barns rättigheter"],
    "Samhällskunskap/Sveriges nationella minoriteter": ["SO/Sveriges nationella minoriteter"],
    "Bild/Collage och klipp-klistra": ["Estetisk verksamhet/Collage", ["Bildframställning", "Tekniker, verktyg och material"], "Berättande bilder, tvådimensionellt arbete och vad som gäller när man använder andras bilder."],
    "Bild/Digitalt bildskapande": ["Estetisk verksamhet/Digitalt skapande", ["Bildframställning", "Tekniker, verktyg och material"], "Foto, film och digital bearbetning, samt rättigheter, skyldigheter och etik när bilder sprids."],
    "Musik/Spela enkla instrument": ["Estetisk verksamhet/Spela enkla instrument", ["Musicerande och musikskapande", "Musikens verktyg"], "Spel och improvisation, olika sorters instrument och hörselvård."],
    "Musik/Lyssna och reagera på musik": ["Estetisk verksamhet/Lyssna och uppleva", ["Musikens sammanhang och funktioner"], "Vad som utmärker musik i olika genrer och kulturer, samt musikens betydelse för identitet."],
    "Idrott och hälsa/Grundrörelser – gå, springa, hoppa": ["Motorik/Gå, springa, hoppa med stöd", ["Rörelse"], "Motoriska grundformer i lekar, spel och idrotter."],
    "Idrott och hälsa/Balans och koordination": ["Motorik/Balans och kroppskännedom", ["Rörelse"], "Träning av koordination, styrka och rörlighet, samt verktyg för att reflektera över rörelse."],
    "Idrott och hälsa/Dans och rörelse till musik": ["Motorik/Rörelse till musik", ["Rörelse"], "Dans samt rörelse- och träningsprogram till musik."],
    "Idrott och hälsa/Utomhusaktiviteter": ["Motorik/Utomhusaktiviteter", ["Friluftsliv och utevistelse"], "Friluftsliv under olika årstider, allemansrättens grunder och enkla kartor."],
    "Idrott och hälsa/Kost och välmående": ["NO/Sunda vanor – mat och sömn", ["Hälsa och levnadsvanor"], "Att kommunicera om vad som påverkar fysisk förmåga och hälsa."],
    "Slöjd/Forma med lera": ["Estetisk verksamhet/Skulptera med lera", ["Slöjdens material, verktyg och hantverkstekniker", "Slöjdens uttryck och betydelse för hållbar utveckling"], "Material och hantverkstekniker, samt hur färg, form och material blir ett personligt uttryck."],
    "Hem- och konsumentkunskap/Enkel matlagning": ["Vardagsaktiviteter/Enkel matlagning", ["Mat och matlagning"], "Recept, enkla metoder, smak och konsistens, samt säkra redskap."],
    "Hem- och konsumentkunskap/Duka och äta": ["Vardagsaktiviteter/Duka och plocka undan", ["Levnadsvanor"], "Måltidens betydelse för gemenskapen och hur arbetet i hemmet fördelas."],
    "Hem- och konsumentkunskap/Handla mat": ["Vardagsaktiviteter/Handla i butik", ["Privatekonomi och konsumtion"], "Planering och rutiner vid inköp, samt att jämföra pris och kvalitet."],
    "Hem- och konsumentkunskap/Källsortering hemma": ["Vardagsaktiviteter/Källsortering", ["Levnadsvanor"], "Resurshushållning och återvinning, och hur det påverkar miljö och ekonomi."],
    "Hem- och konsumentkunskap/Handla och betala": ["Matematik/Pengar och betalning i vardagen", ["Privatekonomi och konsumtion"], "Rutiner vid inköp, samt att bedöma om pris och mängd är rimliga."],
  };
  return Object.fromEntries(Object.entries(KOPPLINGAR).map(([hit, [fran, rubriker, innehall]]) => [hit, rubriker ? { ...alla[fran], lgra: { rubriker, innehall } } : alla[fran]]));
}
