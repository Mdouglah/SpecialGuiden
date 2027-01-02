// Det startsidan behöver veta om varje lektion: rubrik, bild och minuter per årskurs.
// Listan räknas fram ur lektionerna när sidan byggs (se vite.config.js), så att alla texter inte behöver laddas direkt.
import LISTA from "virtual:oversikt";
import { STADIER } from "./stadier.js";
export const finns = (nyckel, stadium) => Boolean(LISTA[nyckel]?.[stadium]);
export const arskurserFor = (nyckel) => STADIER.filter(s => finns(nyckel, s.id));
export const stadiumFor = (nyckel) => LISTA[nyckel]?.stadium; // lektionen är skriven för bara en årskurs
export const uppgift = (nyckel, stadium) => { const [rubrik, bild, minuter] = LISTA[nyckel][stadium]; return { rubrik, bild, minuter, amne: nyckel.split("/")[0], arskurs: STADIER.find(s => s.id === stadium).namn }; };
export const ANTAL = LISTA.antal;
