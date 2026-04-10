/**
 * PlayableBingoCard.jsx
 *
 * A 5x5 bingo card that can be played interactively. Tap cells
 * to mark them, and the component checks for bingo (row, column,
 * or diagonal). Celebrates with an animated banner on a win.
 *
 * Props:
 *   items  - optional array of 25 strings (defaults to BINGO_ITEMS)
 *   title  - optional heading text (defaults to "Meeting Bingo")
 *
 * This component is shared between:
 *   - The Kit's Bingo tab (with default items)
 *   - The SharedBingoPage (with custom items loaded from Supabase)
 */

import { useState, useEffect } from "react";
import { BINGO_ITEMS, shuffleArray } from "../data/defaults";

export default function PlayableBingoCard({ items, title = "Meeting Bingo" }) {
  const [board, setBoard] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [bingo, setBingo] = useState(false);

  // Initialize the board: shuffle provided items (or defaults),
  // place a free square in the center (index 12)
  useEffect(() => {
    const source = items || BINGO_ITEMS;
    const shuffled = shuffleArray(source).slice(0, 25);
    shuffled[12] = "FREE: You showed up";
    setBoard(shuffled);
    setSelected(new Set([12])); // center square is always selected
  }, [items]);

  const toggle = (i) => {
    if (i === 12) return; // can't un-select the free square
    const next = new Set(selected);
    if (next.has(i)) next.delete(i); else next.add(i);
    setSelected(next);
    checkBingo(next);
  };

  /**
   * Check all possible bingo lines (5 rows, 5 columns, 2 diagonals).
   * A line is a bingo if all 5 cells in it are selected.
   */
  const checkBingo = (sel) => {
    const lines = [];
    for (let r = 0; r < 5; r++) lines.push([0, 1, 2, 3, 4].map((c) => r * 5 + c));
    for (let c = 0; c < 5; c++) lines.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
    lines.push([0, 6, 12, 18, 24]); // top-left to bottom-right diagonal
    lines.push([4, 8, 12, 16, 20]); // top-right to bottom-left diagonal
    setBingo(lines.some((line) => line.every((i) => sel.has(i))));
  };

  // Re-shuffle and reset the board
  const resetBoard = () => {
    const source = items || BINGO_ITEMS;
    const shuffled = shuffleArray(source).slice(0, 25);
    shuffled[12] = "FREE: You showed up";
    setBoard(shuffled);
    setSelected(new Set([12]));
    setBingo(false);
  };

  return (
    <div style={{ marginBottom: 32 }}>
      {/* Header row with title and reset button */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text)", margin: 0 }}>
          {title}
        </h2>
        <button onClick={resetBoard} style={{
          background: "none", border: "1px solid var(--border)", borderRadius: 6,
          padding: "6px 14px", color: "var(--text-muted)", cursor: "pointer",
          fontFamily: "'Space Mono', monospace", fontSize: 11,
        }}>↻ New Card</button>
      </div>

      {/* Bingo celebration banner */}
      {bingo && (
        <div style={{
          background: "linear-gradient(135deg, #FFE66D, #FF6B6B)", borderRadius: 12,
          padding: 16, textAlign: "center", marginBottom: 12, animation: "pulse 1s infinite",
        }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
            🎉 BINGO! 🎉
          </div>
          <div style={{ fontSize: 13, color: "#1a1a2e", fontFamily: "'Space Mono', monospace" }}>
            You win! (Your prize is that the meeting is still going.)
          </div>
        </div>
      )}

      {/* 5x5 bingo grid */}
      <div className="bingo-grid-wrapper" style={{
        display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "var(--bingo-gap)",
      }}>
        {board.map((item, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            style={{
              aspectRatio: "1", padding: "var(--bingo-cell-padding)",
              fontSize: "var(--bingo-cell-font)", lineHeight: 1.3,
              fontFamily: "'Space Mono', monospace",
              background: selected.has(i)
                ? i === 12 ? "#4ECDC4" : "#FF6B6B"
                : "var(--card-bg)",
              color: selected.has(i) ? "#1a1a2e" : "var(--text-muted)",
              border: "1px solid var(--border)", borderRadius: 6,
              cursor: i === 12 ? "default" : "pointer",
              transition: "all 0.2s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
              textAlign: "center", fontWeight: selected.has(i) ? 700 : 400,
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
