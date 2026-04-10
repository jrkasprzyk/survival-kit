/**
 * EditableBingoGrid.jsx
 *
 * A 5x5 grid of editable text inputs for building a custom
 * bingo card. The center cell (index 12) is always the free square.
 *
 * Props:
 *   items    - array of 25 strings (the current cell values)
 *   onChange - callback(index, newValue) when a cell is edited
 */

export default function EditableBingoGrid({ items, onChange }) {
  return (
    <div className="bingo-grid-wrapper" style={{
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "var(--bingo-gap)",
    }}>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            aspectRatio: "1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {i === 12 ? (
            // Center free square — not editable
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "#4ECDC4", borderRadius: 6,
              fontFamily: "'Space Mono', monospace", fontSize: "var(--bingo-cell-font)",
              fontWeight: 700, color: "#1a1a2e", textAlign: "center",
              padding: "var(--bingo-cell-padding)",
            }}>
              FREE: You showed up
            </div>
          ) : (
            <textarea
              value={item}
              onChange={(e) => onChange(i, e.target.value)}
              style={{
                width: "100%", height: "100%",
                padding: "var(--bingo-cell-padding)",
                fontSize: "var(--bingo-cell-font)", lineHeight: 1.3,
                fontFamily: "'Space Mono', monospace",
                background: "var(--card-bg)",
                color: "var(--text)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                resize: "none",
                textAlign: "center",
                outline: "none",
                transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => e.target.style.borderColor = "#4ECDC4"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          )}
        </div>
      ))}
    </div>
  );
}
