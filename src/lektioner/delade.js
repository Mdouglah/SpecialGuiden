// Moment som finns på två ställen i appen. De visar samma lektion, så att den bara behöver ändras en gång.
import vardag from "./vardag.js";
import verklighet from "./verklighet.js";
import matematik from "./matematik.js";
import no from "./no.js";
import so from "./so.js";

const alla = { ...vardag, ...verklighet, ...matematik, ...no, ...so };
const KOPPLINGAR = {
  "NO/Hygien i vardagen": "Vardagsaktiviteter/Hygien – tvätta händer och tänder",
  "NO/Årstider": "Verklighetsuppfattning/Natur och årstider",
  "NO/Källsortering och miljö": "Vardagsaktiviteter/Källsortering",
  "SO/Att handla och betala": "Matematik/Pengar och betalning i vardagen",
  "SO/Högtider och traditioner": "Verklighetsuppfattning/Högtider och traditioner",
  "SO/Demokrati på enkel nivå": "Samhällskunskap/Demokrati – vad är det?",
  "SO/Tid – dåtid och nutid": "Historia/Tidslinjen – dåtid och nutid",
  "SO/Hur levde man förr?": "Historia/Hur levde man förr?",
  "Biologi/Ekosystem nära oss": "NO/Djur och natur nära oss",
  "Biologi/Min kropp och mina gränser": "NO/Min kropp och mina gränser",
  "Biologi/Relationer och samtycke": "NO/Relationer och samtycke",
  "Biologi/Kroppen förändras i puberteten": "NO/Kroppen förändras i puberteten",
  "Samhällskunskap/Regler och lagar": "SO/Regler och lagar",
  "Samhällskunskap/Samhällsservice": "Verklighetsuppfattning/Enkla samhällsfunktioner",
};
export default Object.fromEntries(Object.entries(KOPPLINGAR).map(([hit, fran]) => [hit, alla[fran]]));
