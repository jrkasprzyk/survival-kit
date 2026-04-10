/**
 * AffirmationGenerator.jsx
 *
 * Tap-to-cycle through emergency affirmations. Each tap fades
 * out the current message and fades in the next one.
 *
 * Reads the user's pet name from KitContext to personalize
 * the last affirmation ("{petName} believes in you").
 */

import { useState } from "react";
import { AFFIRMATIONS } from "../data/defaults";
import { useKit } from "../context/KitContext";

export default function AffirmationGenerator() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const { config } = useKit();

  // Replace the {petName} placeholder with the user's pet name
  const petName = config.petName || "Ponyo";
  const affirmations = AFFIRMATIONS.map((a) =>
    a.replace("{petName}", petName)
  );

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((current + 1) % affirmations.length);
      setFade(true);
    }, 200);
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Emergency Affirmation
      </h2>
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #16213e)", borderRadius: 16,
        padding: 32, textAlign: "center", border: "1px solid #4ECDC433",
        cursor: "pointer", transition: "all 0.3s ease",
      }} onClick={next}>
        <div style={{
          fontFamily: "'Playfair Display', serif", fontSize: 20,
          color: "#FFE66D", lineHeight: 1.6, opacity: fade ? 1 : 0,
          transition: "opacity 0.2s ease", minHeight: 60,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {affirmations[current]}
        </div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 10,
          color: "#4ECDC466", marginTop: 16,
        }}>
          tap for another
        </div>
      </div>
    </div>
  );
}
