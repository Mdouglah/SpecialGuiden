import { BEHOV } from "./behov.js";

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
