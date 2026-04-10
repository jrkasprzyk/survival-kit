/**
 * SharedBingoPage.jsx
 *
 * Loads a shared bingo card from Supabase using the passcode
 * in the URL (e.g. /#/bingo/abc123) and renders it in play mode.
 *
 * If the passcode isn't found, shows a friendly error with
 * a link to the bingo builder.
 */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import PlayableBingoCard from "../components/PlayableBingoCard";

export default function SharedBingoPage() {
  const { passcode } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      const { data, error: fetchError } = await supabase
        .from("bingo_cards")
        .select("title, items")
        .eq("passcode", passcode)
        .single();

      if (fetchError || !data) {
        setError("Bingo card not found. The passcode may be incorrect or the card may have expired.");
      } else {
        setCard(data);
      }
      setLoading(false);
    }

    load();
  }, [passcode]);

  // Loading state
  if (loading) {
    return (
      <div style={{
        maxWidth: 480, margin: "0 auto", padding: "80px 16px", textAlign: "center",
      }}>
        <div style={{ fontSize: 40, marginBottom: 16, animation: "pulse 1s infinite" }}>🎯</div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 13,
          color: "var(--text-muted)",
        }}>
          Loading bingo card...
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{
        maxWidth: 480, margin: "0 auto", padding: "80px 16px", textAlign: "center",
      }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>😕</div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 14,
          color: "#FF6B6B", marginBottom: 24, lineHeight: 1.6,
        }}>
          {error}
        </div>
        <Link
          to="/bingo-builder"
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: 12,
            color: "#FFE66D", textDecoration: "none",
            padding: "8px 16px", border: "1px solid #FFE66D44",
            borderRadius: 20,
          }}
        >
          Build Your Own Card →
        </Link>
      </div>
    );
  }

  // Success — render the card in play mode
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "24px 16px" }}>
      <PlayableBingoCard items={card.items} title={card.title || "Bingo"} />

      {/* Footer links */}
      <div style={{
        textAlign: "center", marginTop: 24, paddingTop: 16,
        borderTop: "1px solid var(--border)",
        display: "flex", justifyContent: "center", gap: 24,
      }}>
        <Link
          to="/bingo-builder"
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: 11,
            color: "#FFE66D", textDecoration: "none",
          }}
        >
          Build Your Own →
        </Link>
        <Link
          to="/"
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: 11,
            color: "#4ECDC4", textDecoration: "none",
          }}
        >
          Survival Kit →
        </Link>
      </div>
    </div>
  );
}
