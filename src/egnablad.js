// Elevbladen för årskurs 1–3 och 4–6. Ligger för sig, så att de laddas tillsammans med lektionsvyn och inte med startsidan.
import { LAG } from "./lag/index.js";
import { MELLAN } from "./mellan/index.js";
import { bladLag } from "./lag/blad.js";
import { bladMellan } from "./mellan/blad.js";
export const egnaBlad = (l, stadium) => stadium === "M" ? bladMellan(l.id, MELLAN[l.id].karna) : bladLag(l.id, LAG[l.id].karna);
