/**
 * SurvivalTips.jsx
 *
 * Accordion-style list of tongue-in-cheek survival techniques
 * for getting through meetings. Tap a tip to expand its detail.
 */

import { useState } from "react";
import { SURVIVAL_TIPS } from "../data/defaults";

export default function SurvivalTips() {
  // Track which tip (by index) is currently expanded; null = all collapsed
  const [open, setOpen] = useState(null);

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Survival Techniques
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {SURVIVAL_TIPS.map((t, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "14px 18px", cursor: "pointer", textAlign: "left", transition: "all 0.2s ease",
            }}
          >
            <div style={{
              fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
              color: "#4ECDC4", display: "flex", justifyContent: "space-between",
            }}>
              <span>🛡️ {t.tip}</span>
              <span style={{ transform: open === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▾</span>
            </div>
            {open === i && (
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: 12,
                color: "var(--text-muted)", marginTop: 10, lineHeight: 1.6,
              }}>
                {t.detail}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
