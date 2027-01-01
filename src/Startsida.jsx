import Bild from "./Bilder.jsx";
import { sok, andraArskurser, uppgift, sparId, delaId } from "./sok.js";

// Specialguidens symbol: samma tre former som på elevbladen
export const Symbol3 = ({ storlek = 52 }) => (
  <svg className="sg-symbol" width={storlek} height={storlek * .46} viewBox="0 0 104 48" aria-hidden="true">
    <circle cx="16" cy="24" r="15" /><rect x="38" y="9" width="30" height="30" rx="4" /><path d="M88 8l15 31H73z" strokeLinejoin="round" />
  </svg>
);
export const Bokmarke = () => <svg className="sg-bokmarke" width="18" height="22" viewBox="0 0 20 24" aria-hidden="true"><path d="M3 2h14v20l-7-6-7 6z" strokeWidth="2.2" strokeLinejoin="round" /></svg>;

export function LektionsRad({ nyckel, stadium, onOppna, sparade, onSpara, visaArskurs }) {
  const u = uppgift(nyckel, stadium), id = sparId(nyckel, stadium), ar = sparade.includes(id);
  return (
    <div className="fl-rad">
      <button type="button" className="fl-oppna" onClick={() => onOppna(nyckel, stadium)}>
        <span className="fl-start-bild"><Bild id={u.bild} storlek={36} /></span>
        <span><strong>{u.rubrik}</strong><small>{visaArskurs === "amne" ? `${u.amne} · ` : visaArskurs ? `${u.arskurs} · ` : ""}{u.minuter} min</small></span>
      </button>
      <button type="button" className="fl-spara" aria-pressed={ar} aria-label={`Spara ${u.rubrik}`} title={ar ? "Ta bort från sparade" : "Spara"} onClick={() => onSpara(id)}><Bokmarke /></button>
    </div>
  );
}

export function Sokruta({ text, onText }) {
  return (
    <form className="fl-sok" role="search" onSubmit={e => { e.preventDefault(); document.activeElement?.blur?.(); }}>
      <label htmlFor="fl-sokfalt" className="fl-dold">Sök lektion</label>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" /><path d="M15 15l6 6" /></svg>
      <input id="fl-sokfalt" type="text" inputMode="search" enterKeyHint="search" autoComplete="off" value={text} onChange={e => onText(e.target.value)} placeholder="Sök lektion, till exempel klockan" />
      {text && <button type="button" onClick={() => { onText(""); document.getElementById("fl-sokfalt")?.focus(); }}>Rensa</button>}
    </form>
  );
}

export function Traffar({ text, arskurs, arskursNamn, onArskurs, ...rad }) {
  const traffar = sok(text, arskurs), andra = !traffar.length ? andraArskurser(text, arskurs) : [];
  return (
    <section className="fl-start" aria-label="Sökresultat">
      <p role="status">{!arskurs ? "Välj årskurs här ovanför, så söker du bland lektionerna som passar." : traffar.length ? `${traffar.length} ${traffar.length === 1 ? "lektion" : "lektioner"} i ${arskursNamn.toLowerCase()}` : `Ingen lektion i ${arskursNamn.toLowerCase()} passar sökningen. Prova ett kortare eller annat ord.`}</p>
      {traffar.map(n => <LektionsRad key={n} nyckel={n} stadium={arskurs} visaArskurs="amne" {...rad} />)}
      {arskurs && andra.map(([s, n]) => <button key={s.id} type="button" onClick={() => onArskurs(s.id)}><span><strong>Visa {s.namn.toLowerCase()}</strong><small>{n} {n === 1 ? "lektion" : "lektioner"}</small></span></button>)}
    </section>
  );
}

export function MinaSparade({ borttagen, onAngra, kanSpara, ...rad }) {
  if (!rad.sparade.length && !borttagen) return null;
  return (
    <section className="fl-start" aria-labelledby="fl-sparade-rubrik">
      <h2 id="fl-sparade-rubrik">Mina sparade</h2>
      {rad.sparade.map(id => { const [n, s] = delaId(id); return <LektionsRad key={id} nyckel={n} stadium={s} visaArskurs {...rad} />; })}
      <p role="status">{borttagen && <>{uppgift(...delaId(borttagen)).rubrik} är borttagen. <button type="button" className="fl-angra" onClick={onAngra}>Ångra</button></>}</p>
      <p className="fl-sparinfo">{kanSpara ? "Listan sparas bara i den här webbläsaren. Den följer inte med till en annan dator, och den försvinner om du rensar webbläsaren." : "Din webbläsare låter inte sidan spara. Listan försvinner när du stänger sidan."}</p>
    </section>
  );
}
