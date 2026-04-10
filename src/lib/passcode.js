/**
 * passcode.js
 *
 * Generates short, human-friendly passcodes for sharing bingo
 * cards and survival kit configs. Uses an alphabet that excludes
 * ambiguous characters (0/O, 1/l/I) to avoid confusion when
 * reading codes aloud or from a URL.
 *
 * 6 characters from a 30-char alphabet = ~729 million combinations.
 */

const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export function generatePasscode(length = 6) {
  return Array.from(
    { length },
    () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  ).join("");
}
