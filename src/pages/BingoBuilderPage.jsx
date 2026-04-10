/**
 * BingoBuilderPage.jsx
 *
 * The standalone Bingo Builder — a clean, friendly interface
 * for creating custom bingo cards. Users can:
 *
 *   1. Edit every cell in a 5x5 grid
 *   2. Shuffle or clear the defaults
 *   3. Print the card
 *   4. Share it via a Supabase-backed passcode URL
 *
 * Tone: warm and inclusive (this is for people who might
 * actually enjoy meetings, not just survive them).
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { NETWORKING_BINGO_ITEMS, shuffleArray } from "../data/defaults";
import { supabase } from "../lib/supabase";
import { generatePasscode } from "../lib/passcode";
import EditableBingoGrid from "../components/EditableBingoGrid";

/**
 * Build the initial 25-item array with a free square in the center.
 */
function makeDefaultItems() {
  const shuffled = shuffleArray(NETWORKING_BINGO_ITEMS).slice(0, 25);
  shuffled[12] = "FREE";
  return shuffled;
}

export default function BingoBuilderPage() {
  const [items, setItems] = useState(makeDefaultItems);
  const [title, setTitle] = useState("Networking Bingo");
  const [shareUrl, setShareUrl] = useState(null);
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState(null);

  // Update a single cell by index
  const handleCellChange = (index, value) => {
    const next = [...items];
    next[index] = value;
    setItems(next);
  };

  // Shuffle defaults back into the grid
  const handleShuffle = () => {
    setItems(makeDefaultItems());
    setShareUrl(null);
  };

  // Clear all cells (except the free square)
  const handleClear = () => {
    const empty = Array(25).fill("");
    empty[12] = "FREE";
    setItems(empty);
    setShareUrl(null);
  };

  // Print the card using the browser's print dialog
  const handlePrint = () => {
    window.print();
  };

  // Save to Supabase and generate a shareable URL
  const handleShare = async () => {
    setSharing(true);
    setError(null);

    // Retry up to 3 times in case of passcode collision
    for (let attempt = 0; attempt < 3; attempt++) {
      const passcode = generatePasscode();
      const { error: insertError } = await supabase
        .from("bingo_cards")
        .insert({ passcode, title, items });

      if (!insertError) {
        // Build the full shareable URL
        const base = window.location.origin + window.location.pathname;
        setShareUrl(`${base}#/bingo/${passcode}`);
        setSharing(false);
        return;
      }

      // If it's not a unique violation, don't retry
      if (!insertError.message?.includes("unique") && !insertError.message?.includes("duplicate")) {
        setError("Failed to save. Please try again.");
        setSharing(false);
        return;
      }
    }

    setError("Could not generate a unique code. Please try again.");
    setSharing(false);
  };

  // Copy the share URL to clipboard
  const handleCopy = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "24px 16px" }}>
      {/* Header — friendly, clean tone */}
      <div className="no-print" style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🎯</div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 900,
          background: "linear-gradient(135deg, #FFE66D, #FF6B6B)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1.2, marginBottom: 8,
        }}>
          Bingo Builder
        </h1>
        <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
          Customize every square, then share or print your card.
        </div>
      </div>

      {/* Title input */}
      <div className="no-print" style={{ marginBottom: 16 }}>
        <label style={{
          fontFamily: "'Space Mono', monospace", fontSize: 11,
          color: "#FFE66D", fontWeight: 700, marginBottom: 6,
          display: "block", letterSpacing: 1,
        }}>
          CARD TITLE
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setShareUrl(null); }}
          placeholder="Meeting Bingo"
          style={{
            width: "100%", padding: "10px 14px",
            background: "var(--card-bg)", border: "2px solid var(--border)",
            borderRadius: 8, color: "var(--text)",
            fontFamily: "'Space Mono', monospace", fontSize: 13,
            outline: "none",
          }}
          onFocus={(e) => e.target.style.borderColor = "#FFE66D"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />
      </div>

      {/* Print-only header (visible only when printing) */}
      <div className="print-only" style={{
        display: "none", textAlign: "center", marginBottom: 16,
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 22,
          fontWeight: 900, color: "#1a1a2e",
        }}>
          {title}
        </h2>
      </div>

      {/* Editable bingo grid */}
      <EditableBingoGrid items={items} onChange={handleCellChange} />

      {/* Action buttons */}
      <div className="no-print" style={{
        display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap",
        justifyContent: "center",
      }}>
        <button onClick={handleShuffle} style={actionBtnStyle("#4ECDC4")}>
          ↻ Shuffle Defaults
        </button>
        <button onClick={handleClear} style={actionBtnStyle("#FF6B6B")}>
          ✕ Clear All
        </button>
        <button onClick={handlePrint} style={actionBtnStyle("#95E1D3")}>
          🖨 Print
        </button>
        <button
          onClick={handleShare}
          disabled={sharing}
          style={{
            ...actionBtnStyle("#FFE66D"),
            opacity: sharing ? 0.5 : 1,
          }}
        >
          {sharing ? "Saving..." : "📤 Share"}
        </button>
      </div>

      {/* Share URL display */}
      {shareUrl && (
        <div className="no-print" style={{
          marginTop: 16, padding: 16,
          background: "var(--card-bg)", borderRadius: 10,
          border: "1px solid #FFE66D44", textAlign: "center",
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace", fontSize: 11,
            color: "#FFE66D", marginBottom: 8,
          }}>
            Share this link:
          </div>
          <div style={{
            fontFamily: "'Space Mono', monospace", fontSize: 11,
            color: "var(--text)", wordBreak: "break-all",
            padding: "8px 12px", background: "#0f0f1a",
            borderRadius: 6, marginBottom: 8,
          }}>
            {shareUrl}
          </div>
          <button onClick={handleCopy} style={{
            background: "none", border: "1px solid #FFE66D44",
            borderRadius: 6, padding: "6px 14px",
            color: "#FFE66D", cursor: "pointer",
            fontFamily: "'Space Mono', monospace", fontSize: 11,
          }}>
            Copy to Clipboard
          </button>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="no-print" style={{
          marginTop: 12, textAlign: "center",
          fontFamily: "'Space Mono', monospace", fontSize: 12,
          color: "#FF6B6B",
        }}>
          {error}
        </div>
      )}

      {/* Footer nav */}
      <div className="no-print" style={{
        textAlign: "center", marginTop: 40, paddingTop: 24,
        borderTop: "1px solid var(--border)",
      }}>
        <Link
          to="/"
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: 12,
            color: "#4ECDC4", textDecoration: "none",
          }}
        >
          ← Back to Survival Kit Setup
        </Link>
      </div>
    </div>
  );
}

/**
 * Shared styling for action buttons with a configurable accent color.
 */
function actionBtnStyle(color) {
  return {
    padding: "8px 14px",
    background: "none",
    border: `1px solid ${color}66`,
    borderRadius: 8,
    color,
    cursor: "pointer",
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    transition: "all 0.2s ease",
  };
}
