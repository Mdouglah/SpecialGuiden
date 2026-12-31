import { useEffect, useRef } from "react";
import "./Hjalpruta.css";

// Fast hjälp för lärare när en elev kan vara i fara. Texten är färdigskriven.
// Liknande filer finns i Modersmålsguiden, men sista stycket skiljer sig: Specialguiden har ingen chatt och ingen AI.

// Raden syns alltid. Knappen öppnar och stänger hjälprutan.
export function HjalpRad({ onVisa, oppen }) {
  return (
    <div className="hj hj-rad">
      <span>Elev i fara? Ring <a href="tel:112">112</a></span>
      <button type="button" onClick={onVisa} aria-expanded={oppen}>{oppen ? "Dölj hjälp" : "Visa hjälp"}</button>
    </div>
  );
}

export function HjalpRuta({ fokus }) {
  const rubrik = useRef(null);
  useEffect(() => { if (fokus) rubrik.current?.focus({ preventScroll: true }); }, [fokus]);
  return (
    <section className="hj hj-ruta" role="alert">
      <h2 ref={rubrik} tabIndex={-1}>Kan en elev vara i fara?</h2>
      <p><strong>Ring 112 direkt vid akut fara.</strong> Till exempel om eleven har planer på att ta sitt liv, har skadat sig allvarligt eller tagit för många tabletter, eller om någon blir slagen eller hotad.</p>
      <a className="hj-112" href="tel:112">Ring 112</a>
      <p><strong>Lämna inte eleven ensam.</strong> Stanna kvar tills ni har fått hjälp.</p>
      <p><strong>Kontakta elevhälsan eller rektor direkt, samma dag.</strong> Vänta inte till i morgon, även om eleven ber dig att inte berätta.</p>
      <p><strong>Når du ingen på skolan?</strong> Ring <a href="tel:112">112</a> vid akut fara, annars <a href="tel:1177">1177</a> för råd.</p>
      <p>Bestäm med elevhälsan eller rektor hur vårdnadshavare ska kontaktas.</p>
      <p><strong>Misstänker du att eleven far illa?</strong> Då är du skyldig att genast anmäla till socialtjänsten. Elevhälsan eller rektor kan hjälpa dig, men ansvaret är ditt.</p>
      <p><strong>Skriv inte elevens namn i verktyget.</strong> Specialguiden kan inte bedöma om en elev är i fara.</p>
    </section>
  );
}
