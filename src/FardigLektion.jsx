import { useEffect, useRef, useState } from "react";
import { BEHOV } from "./behov.js";
import Bild from "./Bilder.jsx";
import "./FardigLektion.css";
import Elevblad, { SYMBOL } from "./Elevblad.jsx";
import { ELEVBLAD } from "./elevblad.js";
import { ELEVBLAD_SVENSKA } from "./elevblad-svenska.js";
import { ELEVBLAD_MATEMATIK } from "./elevblad-matematik.js";
import { ELEVBLAD_NO } from "./elevblad-no.js";
import { ELEVBLAD_SO } from "./elevblad-so.js";
import { ELEVBLAD_ENGELSKA_TEKNIK } from "./elevblad-engelska-teknik.js";
import { ELEVBLAD_PRAKTISKA } from "./elevblad-praktiska.js";
import { ELEVBLAD_OMRADEN } from "./elevblad-omraden.js";
import { Bokmarke } from "./Startsida.jsx";
import { harEgen, egenLektion, egnaBlad } from "./lag/index.js";
import { ELEVBLAD_YNGRE } from "./elevblad-yngre.js";
import "./Elevblad.css";

const DAGAR = [["man", "måndag", "#3c8a4e"], ["tis", "tisdag", "#2f6fb0"], ["ons", "onsdag", "#ffffff"], ["tor", "torsdag", "#8a5a36"], ["fre", "fredag", "#f6d33c"], ["lor", "lördag", "#f2a7c3"], ["son", "söndag", "#c8372d"]];
const BEDOMNING = ["Visar det", "På väg", "Inte än"];

// ─── VÄLJ BEHOV ───────────────────────────────────────────────────────────────
export function BehovVal({ valda, onByt }) {
  return (
    <div className="fl-val">
      {BEHOV.map(b => (
        <button key={b.id} type="button" aria-pressed={valda.includes(b.id)} onClick={() => onByt(b.id)}>
          <span className="fl-val-ikon" aria-hidden="true">{b.ikon}</span>
          <span><strong>{b.label}</strong><small>{b.forklaring}</small></span>
          <span className="fl-val-bock" aria-hidden="true">{valda.includes(b.id) ? "✓" : ""}</span>
        </button>
      ))}
    </div>
  );
}

// ─── UTSKRIFTSBLAD ────────────────────────────────────────────────────────────
function Blad({ b }) {
  if (b.typ === "stora") return <div className={`fl-stora fl-stora-${b.kort.length}`}>{b.kort.map(([id, ord]) => <figure key={id}><Bild id={id} /><figcaption>{ord}</figcaption></figure>)}</div>;
  if (b.typ === "text") return <div className="fl-textkort">{b.kort.map(t => <div key={t}>{t}</div>)}</div>;
  if (b.typ === "lista") return <div className="fl-lista">{b.rader.map(([id, ord]) => <div key={id}><Bild id={id} /><strong>{ord}</strong><i /></div>)}</div>;
  if (b.typ === "prislista") return (
    <table className="fl-tabell"><thead><tr><th>Jag ska köpa</th><th>Pris</th><th>Klart</th></tr></thead>
      <tbody>{Array.from({ length: b.antal }, (_, i) => <tr key={i}><td /><td /><td><i /></td></tr>)}</tbody></table>
  );
  if (b.typ === "mall") return <div className="fl-mall">{b.rader.map(t => <div key={t}><strong>{/[?!]$/.test(t) ? t : `${t}:`}</strong><span /></div>)}</div>;
  if (b.typ === "vecka") return <div className="fl-vecka">{DAGAR.map(([id, namn, farg]) => <div key={id}><strong style={{ background: farg, color: ["ons", "fre", "lor"].includes(id) ? "#16332c" : "#fff" }}>{namn}</strong><span /></div>)}</div>;
  if (b.typ === "lat" && b.antal === 1) return <><p>{b.info}</p><svg className="fl-linjer" viewBox="0 0 180 200" fill="none" stroke="#16332c" strokeWidth="1"><rect x="1" y="1" width="178" height="198" rx="4" /></svg></>;
  if (b.typ === "lat") return <><p>{b.info || `Lägg eller rita ett kort i varje ruta. Spela från 1 till ${b.antal}.`}</p><div className={`fl-lat fl-lat-${[3, 6].includes(b.antal) ? "sex" : b.antal <= 4 ? "stor" : "liten"}`}>{Array.from({ length: b.antal }, (_, i) => <div key={i}>{i + 1}</div>)}</div></>;
  if (b.typ === "linjer") return <svg className="fl-linjer" viewBox="0 0 180 200" fill="none" stroke="#16332c" strokeWidth="2.500" strokeLinecap="round">{[
    "M15 20h150", "M15 50h150", "M15 92l25-20 25 20 25-20 25 20 25-20 25 20", "M15 130c12-28 25-28 37 0s25 28 38 0 25-28 37 0 25 28 38 0", "M45 155a18 18 0 1 0 .1 0M110 155h40v36h-40z"].map(d => <path key={d} d={d} />)}</svg>;
  if (b.typ === "cirklar") return <><p>{b.info || "Färglägg mönstret. Bygg eller trä det sedan i samma ordning."}</p><svg className="fl-linjer" viewBox="0 0 180 130" fill="none" stroke="#16332c" strokeWidth="1.500">{[20, 65, 110].map(y => <g key={y}><path d={`M4 ${y}h172`} />{[0, 1, 2, 3, 4, 5, 6, 7].map(x => <circle key={x} cx={17 + x * 21} cy={y} r="9" fill="#fff" />)}</g>)}</svg></>;
  if (b.typ === "rutnat") return <><p>{b.info || "Rita rummet uppifrån. Börja med dörren. Sätt ett kryss där skatten är."}</p><svg className="fl-linjer" viewBox="0 0 180 200" fill="none" stroke="#16332c" strokeWidth=".500">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 20} 0v200`} />)}{Array.from({ length: 11 }, (_, i) => <path key={`r${i}`} d={`M0 ${i * 20}h180`} />)}<rect x="1" y="1" width="178" height="198" strokeWidth="2.500" /></svg></>;
  if (b.typ === "tioram") return <div className="fl-ramar">{[0, 1, 2].map(i => <div key={i} className="fl-tioram">{Array.from({ length: 10 }, (_, j) => <i key={j} />)}</div>)}</div>;
  if (b.typ === "tioram2") return <><p>Fyll den övre ramen med tio. Lägg resten i den undre. Skriv talet.</p><div className="fl-ramar">{[0, 1].map(i => <div key={i} className="fl-tioram">{Array.from({ length: 10 }, (_, j) => <i key={j} />)}</div>)}</div><p className="fl-stor">10 och ____ är ____</p></>;
  if (b.typ === "raknarutor") return <div className="fl-rakna">{[0, 1, 2, 3].map(i => <div key={i}><div className="fl-ritruta">Rita</div><p className="fl-stor">____ {b.data} ____ = ____</p></div>)}</div>;
  if (b.typ === "klockor") return <div className="fl-klockor">{["3.00", "6.00", "9.00", "2.30", "7.30", "11.30"].map(t => <figure key={t}><svg viewBox="0 0 64 64" fill="none" stroke="#16332c" strokeWidth="1.500">
    <circle cx="32" cy="32" r="29" />{[...Array(12)].map((_, i) => { const a = (i + 1) * Math.PI / 6; return <text key={i} x={32 + 23 * Math.sin(a)} y={34.500 - 23 * Math.cos(a)} textAnchor="middle" fontSize="7" fill="#16332c" stroke="none">{i + 1}</text>; })}<circle cx="32" cy="32" r="1.500" fill="#16332c" /></svg><figcaption>{t}</figcaption></figure>)}</div>;
  if (b.typ === "mattabell") return <table className="fl-tabell fl-matt"><thead><tr><th>Sak</th><th>Jag gissar</th><th>Jag mäter</th></tr></thead><tbody>{[1, 2, 3, 4, 5, 6].map(i => <tr key={i}><td /><td /><td /></tr>)}</tbody></table>;
  if (b.typ === "tabellrubrik") return <table className="fl-tabell fl-matt"><thead><tr>{b.kolumner.map(k => <th key={k}>{k}</th>)}</tr></thead><tbody>{[1, 2, 3, 4, 5, 6].map(i => <tr key={i}>{b.kolumner.map(k => <td key={k} />)}</tr>)}</tbody></table>;
  if (b.typ === "manad") return <><p className="fl-stor">Månad: ________________</p><table className="fl-tabell fl-manad"><thead><tr>{["må", "ti", "on", "to", "fr", "lö", "sö"].map(d => <th key={d}>{d}</th>)}</tr></thead><tbody>{[1, 2, 3, 4, 5, 6].map(i => <tr key={i}>{[1, 2, 3, 4, 5, 6, 7].map(j => <td key={j} />)}</tr>)}</tbody></table></>;
  if (b.typ === "former") return <svg className="fl-linjer" viewBox="0 0 180 210" fill="none" stroke="#16332c" strokeWidth="2">{["M35 10l28 48H7z", "M110 10h48v48h-48z", "M10 80h66v34H10z", "M104 78l66 8-58 30z", "M68 165a26 26 0 1 0-52 0 26 26 0 0 0 52 0z", "M134 138l27 20-10 32h-34l-10-32z"].map(d => <path key={d} d={d} />)}</svg>;
  if (b.typ === "diagram") return <><p>Skriv ett svar under varje stapel. Färglägg en ruta för varje röst.</p><div className="fl-diagram">{Array.from({ length: 40 }, (_, i) => <i key={i} />)}</div><div className="fl-diagram fl-etikett">{[1, 2, 3, 4].map(i => <span key={i} />)}</div></>;
  if (b.typ === "bingo") return <div className="fl-bingo">{[[3, 11, 7, 20, 14, 1], [12, 5, 18, 9, 2, 16], [8, 15, 10, 13, 4, 19], [6, 17, 20, 1, 12, 15]].map((k, i) => <div key={i}>{k.map(t => <b key={t}>{t}</b>)}</div>)}</div>;
  if (b.typ === "ordbok") return <table className="fl-tabell fl-ordbok"><thead><tr><th>Bild</th><th>På svenska</th><th>På mitt språk</th></tr></thead><tbody>{[1, 2, 3, 4, 5, 6].map(i => <tr key={i}><td /><td /><td /></tr>)}</tbody></table>;
  return null;
}

function Observation({ l, nivaer }) {
  return (
    <>
      <p>Skriv vad eleven gjorde, inte vad du tror. Skriv inte elevens namn på bladet om det kan bli liggande framme.</p>
      {nivaer.map(n => (
        <div key={n}>
          <h4>{n}: {l.nivaer[n].mal}</h4>
          <ul>{l.nivaer[n].visar.map((v, i) => <li key={v}><strong>{BEDOMNING[i]}:</strong> {v}.</li>)}</ul>
        </div>
      ))}
      <table className="fl-tabell fl-obs-tabell"><thead><tr><th>Datum</th><th>Det här gjorde eleven</th><th>Själv</th><th>Med påminnelse</th><th>Tillsammans</th></tr></thead>
        <tbody>{[1, 2, 3, 4, 5, 6].map(i => <tr key={i}><td /><td /><td /><td /><td /></tr>)}</tbody></table>
    </>
  );
}

const SPAR = ["T", "G", "U"];

// ─── TEXT ATT KOPIERA ─────────────────────────────────────────────────────────
const HOGSTADIET = { ...ELEVBLAD, ...ELEVBLAD_SVENSKA, ...ELEVBLAD_MATEMATIK, ...ELEVBLAD_NO, ...ELEVBLAD_SO, ...ELEVBLAD_ENGELSKA_TEKNIK, ...ELEVBLAD_PRAKTISKA, ...ELEVBLAD_OMRADEN };

function somText(l, amne, nivaer, behov, elev, spar, namn, anpassning) {
  const rad = (t) => t.map(x => `- ${x}`).join("\n");
  let t = `SPECIALGUIDEN – ${l.rubrik}\n${amne} · ${namn} · Lgra22 · ${l.minuter} min\n${anpassning ? `\nSÅ GÖR DU I ${namn.toUpperCase()}\n${rad(anpassning.gor)}\n` : ""}\nMÅL\n${l.mal}\n${l.karna}\n\nUPPLÄGG\n${l.upplagg}\n\nMATERIAL\n${rad(l.material)}\n\nFÖRBERED\n${rad(l.forbered)}\n\nSÄKERHET OCH ATT TÄNKA PÅ\n${rad(l.sakerhet)}\n\nLEKTIONENS GÅNG\n${l.gang.map(g => `${g.min} min – ${g.rubrik}: ${g.text}`).join("\n")}\n`;
  nivaer.forEach(n => { const v = l.nivaer[n]; t += `\n${n.toUpperCase()}\nMål: ${v.mal}\n${v.gor.map((g, i) => `${i + 1}. ${g}`).join("\n")}\nSäg: ${v.sag}\nMinska stödet: ${v.minska}\n${v.visar.map((x, i) => `${BEDOMNING[i]}: ${x}.`).join("\n")}\n`; });
  t += `\nORD, TECKEN OCH BILDER\n${l.akk.ord.join(", ")}\n${rad(l.akk.tips)}\n\nASSISTENTEN\nGör:\n${rad(l.assistent.gor)}\nUndvik:\n${rad(l.assistent.undvik)}\n`;
  if (behov.length) t += `\nANPASSNINGAR\n${behov.map(b => `${b.label}\n${rad(l.behov[b.id])}`).join("\n")}\n`;
  if (elev) t += `\nFACIT OCH FAKTA\n${rad(elev.fakta)}\nKälla: ${elev.kalla}.\n${spar.map(([s, n]) => `${n}\n${rad(elev.facit[s])}`).join("\n")}\n`;
  t += `\nOM NÅGOT HÄNDER\n${l.omda.map(([o, d]) => `${o}: ${d}`).join("\n")}\n\nPASS FÖR PASS\n${rad(l.serie)}\n\nVIDARE\n${rad(l.vidare)}\n`;
  return t;
}

// ─── FÄRDIG LEKTION ───────────────────────────────────────────────────────────
export default function FardigLektion({ l: grund, amne, lgra, nivaer, alla, beskrivning, farger, ikoner, valdaBehov, onBehov, resurser, arAmne, arskurs, onArskurs, anpassning: tips, arskurser, sparad, onSpara }) {
  const egen = harEgen(grund.id, arskurs); // lektionen finns i en egen version för årskurs 1–3 eller 4–6
  const l = egen ? egenLektion(grund, tips.gor, arskurs) : grund;
  const anpassning = egen ? null : tips;
  const [niva, setNiva] = useState(nivaer[0]);
  const [visatBlad, setVisatBlad] = useState(null);
  const [kopierad, setKopierad] = useState(false);
  const ref = useRef(null);
  const behov = BEHOV.filter(b => valdaBehov.includes(b.id));

  const namn = arskurser.find(s => s.id === arskurs).namn;
  const kurs = tips?.lgra || l.lgra;
  const elev = egen ? egnaBlad(grund, arskurs) : l.stadium ? ELEVBLAD_YNGRE[l.id] : arskurs === "H" ? HOGSTADIET[l.id] : null; // elevbladen är skrivna för en bestämd ålder
  const spar = nivaer.map(n => [SPAR[alla.indexOf(n)], n]);
  const version = elev && !egen ? "1.1" : l.version;

  const blad = [
    ...(elev ? spar.map(([s, n]) => ({ id: `elev-${s}`, titel: `Elevblad ${SYMBOL[s][1]}`, info: n, elevblad: true, innehall: <Elevblad rubrik={l.rubrik} mal={elev.mal} blad={elev[s]} s={s} /> })) : []),
    { id: "kort", titel: "Bildkort", info: `${l.kort.length} kort att klippa ut`, innehall: <div className="fl-kort">{l.kort.map(([id, ord]) => <figure key={id}><Bild id={id} /><figcaption>{ord}</figcaption></figure>)}</div> },
    { id: "schema", titel: "Bildschema", info: "Stegen i ordning", innehall: <ol className="fl-schema">{l.schema.map(([id, ord], i) => <li key={id + i}><b>{i + 1}</b><Bild id={id} /><strong>{ord}</strong></li>)}</ol> },
    ...l.blad.map(b => ({ id: b.id, titel: b.titel, info: "Ett blad", innehall: <Blad b={b} /> })),
    { id: "obs", titel: "Observationsblad", info: "Skriv ner vad eleven visar", innehall: <Observation l={l} nivaer={nivaer} /> },
  ];

  // Utskrift: bara det valda skrivs ut. Hopfällda delar öppnas först, så att inget saknas på pappret.
  function skrivUt(vad) { document.documentElement.setAttribute("data-utskrift", vad); ref.current.querySelector(`[data-blad="${vad}"]`)?.classList.add("fl-skrivs"); window.print(); }
  useEffect(() => {
    let stangda = [];
    const fore = () => { stangda = [...ref.current.querySelectorAll("details:not([open])")]; stangda.forEach(d => { d.open = true; }); };
    const efter = () => { stangda.forEach(d => { d.open = false; }); document.documentElement.removeAttribute("data-utskrift"); ref.current?.querySelectorAll(".fl-skrivs").forEach(e => e.classList.remove("fl-skrivs")); };
    window.addEventListener("beforeprint", fore); window.addEventListener("afterprint", efter);
    return () => { window.removeEventListener("beforeprint", fore); window.removeEventListener("afterprint", efter); document.documentElement.removeAttribute("data-utskrift"); };
  }, []);

  function kopiera() { navigator.clipboard.writeText(somText(l, amne, nivaer, behov, elev, spar, namn, anpassning)).then(() => { setKopierad(true); setTimeout(() => setKopierad(false), 2500); }); }
  const farg = (n) => `color-mix(in srgb, ${farger[alla.indexOf(n)]} var(--sg-niva-andel), #ece7da)`;
  const mejl = `mailto:kontakt@norvayapp.se?subject=${encodeURIComponent(`Synpunkter: ${l.rubrik} (v${version})`)}&body=${encodeURIComponent("Vad fungerade?\n\nVad behöver ändras?\n\n(Skriv inte elevers namn.)")}`;

  return (
    <div className="fl" ref={ref}>
      <div className="fl-lektion">
        <header className="fl-topp">
          <span className="fl-topp-bild"><Bild id={l.bild} storlek={72} /></span>
          <div>
            <p>{amne} · {namn} · {l.minuter} min · Lgra22</p>
            <h2>{l.rubrik}</h2>
            <p className="fl-mal">{l.mal}</p>
          </div>
        </header>
        <p className="fl-status">Version {version}. Ännu inte granskad av speciallärare. <a href={mejl}>Lämna synpunkter</a></p>

        <div className="fl-knappar fl-skarm">
          <button onClick={() => skrivUt("lektion")}>🖨️ Skriv ut lektionen</button>
          <button onClick={() => { const el = document.getElementById("fl-material"); el.scrollIntoView({ block: "start" }); }}>🖼️ Bildkort och blad</button>
          <button onClick={kopiera}>{kopierad ? "✅ Kopierat!" : "📋 Kopiera"}</button>
          <button className="fl-sparknapp" aria-pressed={sparad} onClick={onSpara}><Bokmarke /> {sparad ? "Sparad" : "Spara"}</button>
        </div>

        {arskurser.length > 1 && <div className="fl-arskurs fl-arskurs-liten fl-skarm"><span id="fl-byt">Årskurs</span>
          <div role="group" aria-labelledby="fl-byt">{arskurser.map(s => <button key={s.id} type="button" aria-pressed={arskurs === s.id} onClick={() => onArskurs(s.id)}>{s.namn.replace("Årskurs ", "")}</button>)}</div></div>}

        {anpassning && <section className="fl-ruta fl-yngre">
          <h3>Så gör du i {namn.toLowerCase()}</h3>
          <ul>{anpassning.gor.map(t => <li key={t}>{t}</li>)}</ul>
          <p className="fl-liten">Lektionen nedanför är skriven för årskurs 7–9. Råden här går före när något skiljer sig. Säkerheten gäller alla.</p>
        </section>}

        <section className="fl-ruta">
          <h3>Det viktigaste</h3>
          <p>{l.karna}</p>
          <p>{l.upplagg}</p>
        </section>

        <section className="fl-ruta">
          <h3>Innan lektionen</h3>
          <h4>Ta fram</h4><ul>{l.material.map(t => <li key={t}>{t}</li>)}</ul>
          <h4>Förbered</h4><ul>{l.forbered.map(t => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className="fl-ruta fl-varning">
          <h3>Säkerhet och att tänka på</h3>
          <ul>{l.sakerhet.map(t => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className="fl-ruta">
          <h3>Lektionens gång</h3>
          <ol className="fl-gang">{l.gang.map(g => <li key={g.rubrik}><b>{g.min} min</b><div><strong>{g.rubrik}</strong><p>{g.text}</p></div></li>)}</ol>
        </section>

        <section className="fl-ruta">
          <h3>Så arbetar eleven</h3>
          <div className="fl-flikar fl-skarm" role="group" aria-label="Välj nivå">
            {nivaer.map(n => <button key={n} aria-pressed={niva === n} onClick={() => setNiva(n)} style={niva === n ? { background: farger[alla.indexOf(n)], borderColor: farger[alla.indexOf(n)], color: "#fff" } : { color: farg(n) }}><span aria-hidden="true">{ikoner[alla.indexOf(n)]}</span> {n}</button>)}
          </div>
          {nivaer.map(n => { const v = l.nivaer[n]; return (
            <div key={n} className={`fl-niva${n === niva ? "" : " fl-dold"}`}>
              <h4 style={{ color: farg(n) }}>{n}</h4>
              <p className="fl-liten">{beskrivning[n]}</p>
              <p><strong>Mål:</strong> {v.mal}</p>
              <ol>{v.gor.map(t => <li key={t}>{t}</li>)}</ol>
              <p className="fl-sag"><strong>Du kan säga:</strong> {v.sag}</p>
              <p><strong>Minska stödet:</strong> {v.minska}</p>
              <h5>Titta efter</h5>
              <dl className="fl-visar">{v.visar.map((t, i) => <div key={t}><dt>{BEDOMNING[i]}</dt><dd>{t}</dd></div>)}</dl>
            </div>
          ); })}
        </section>

        <section className="fl-ruta fl-akk">
          <h3>Ord, tecken och bilder</h3>
          <p className="fl-ord">{l.akk.ord.map(o => <span key={o}>{o}</span>)}</p>
          <ul>{l.akk.tips.map(t => <li key={t}>{t}</li>)}</ul>
          <p>Slå upp tecknen i <a href="https://teckensprakslexikon.su.se/" target="_blank" rel="noopener noreferrer">Svenskt teckenspråkslexikon</a>.</p>
          <h4>Till assistenten</h4>
          <div className="fl-par">
            <div><strong>Gör så här</strong><ul>{l.assistent.gor.map(t => <li key={t}>{t}</li>)}</ul></div>
            <div><strong>Undvik</strong><ul>{l.assistent.undvik.map(t => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </section>

        <section className={`fl-ruta${behov.length ? "" : " fl-skarm"}`}>
          <h3>Anpassa efter behov</h3>
          <details className="fl-skarm fl-valj-behov"><summary>Välj behov{behov.length ? ` (${behov.length} valda)` : ""}</summary><BehovVal valda={valdaBehov} onByt={onBehov} /></details>
          {behov.map(b => <div key={b.id} className="fl-behov"><h4><span aria-hidden="true">{b.ikon}</span> {b.label}</h4><ul>{l.behov[b.id].map(t => <li key={t}>{t}</li>)}</ul>
            {b.id === "medicin" && <p className="fl-sag"><strong>Vid krampanfall:</strong> följ elevens plan, ta tiden, skydda huvudet och håll inte fast eleven. Stoppa inget i munnen. Ring 112 om kramperna varar i fem minuter eller om du är osäker.</p>}</div>)}
        </section>

        <details className="fl-ruta"><summary><h3>Om något händer</h3></summary>
          <dl className="fl-omda">{l.omda.map(([o, d]) => <div key={o}><dt>{o}</dt><dd>{d}</dd></div>)}</dl>
        </details>

        <details className="fl-ruta"><summary><h3>Pass för pass och vidare</h3></summary>
          <ul>{l.serie.map(t => <li key={t}>{t}</li>)}</ul>
          <h4>Använd det på riktigt</h4><ul>{l.vidare.map(t => <li key={t}>{t}</li>)}</ul>
        </details>

        {elev && <details className="fl-ruta fl-facit"><summary><h3>Facit och fakta för dig</h3></summary>
          <h4>Bra att veta</h4><ul>{elev.fakta.map(t => <li key={t}>{t}</li>)}</ul>
          <p className="fl-liten">Källa: {elev.kalla}.</p>
          {spar.map(([s, n]) => <div key={s}><h4><span aria-hidden="true">{SYMBOL[s][1]}</span> Facit, {n.toLowerCase()}</h4><ul>{elev.facit[s].map(t => <li key={t}>{t}</li>)}</ul></div>)}
        </details>}

        <details className="fl-ruta"><summary><h3>Koppling till Lgra22</h3></summary>
          <p><strong>Centralt innehåll, {namn.toLowerCase()}:</strong> {kurs.rubriker.join(" och ")}. Med egna ord: {kurs.innehall}</p>
          <p><strong>Ur kursplanen:</strong> ”{lgra.citat}” <span className="fl-liten">{lgra.kalla}</span></p>
          <p>De tre nivåerna är Specialguidens egna. {arskurs === "L" ? "" : arskurs === "M" ? (arAmne ? "I Lgra22 finns betygskriterier för ämnena i slutet av årskurs 6. Jämför med dem när du bedömer." : "") : arAmne ? "I Lgra22 finns betygskriterier för ämnena i slutet av årskurs 9. Jämför med dem när du bedömer." : "I Lgra22 bedöms ämnesområden som grundläggande eller fördjupade kunskaper i slutet av årskurs 9, efter elevens förutsättningar."}</p>
        </details>
      </div>

      <section className="fl-ruta fl-material" id="fl-material">
        <h3 className="fl-skarm">Skriv ut till eleverna</h3>
        {blad.map(b => (
          <div key={b.id} className="fl-bladrad">
            <div className="fl-bladhuvud fl-skarm">
              <span><strong>{b.titel}</strong><small>{b.info}</small></span>
              <button aria-expanded={visatBlad === b.id} aria-label={`${visatBlad === b.id ? "Dölj" : "Visa"} ${b.titel}`} onClick={() => setVisatBlad(visatBlad === b.id ? null : b.id)}>{visatBlad === b.id ? "Dölj" : "Visa"}</button>
              <button aria-label={`Skriv ut ${b.titel}`} onClick={() => skrivUt(b.id)}>Skriv ut</button>
            </div>
            <div className={`fl-blad${visatBlad === b.id ? " fl-oppen" : ""}`} data-blad={b.id}>
              {b.id !== "kort" && !b.elevblad && <h3 className="fl-bladtitel">{b.titel}</h3>}
              {b.innehall}
            </div>
          </div>
        ))}
      </section>

      <div className="fl-skarm">{resurser}</div>
    </div>
  );
}
