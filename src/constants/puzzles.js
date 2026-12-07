/**
 * Metadata and configuration constants for all 9 Puzzle Wizards generators.
 * Keeping this in one module drives the navigation rail, header badges,
 * instructions, and sample presets without duplicating strings across components.
 */

export const PUZZLE_LIST = [
  {
    id: "search",
    label: "Word Search",
    icon: "🔍",
    accent: "#6366f1",
    description: "Hide custom words across a multi-directional letter grid.",
    instructions:
      "<h4>Instructions</h4><p>Find all the hidden words in the grid. Words can run horizontally, vertically, or diagonally depending on your difficulty setting.</p>",
  },
  {
    id: "cross",
    label: "Criss-Cross",
    icon: "🧩",
    accent: "#0ea5e9",
    description: "Interlocking crossword grid with Across and Down clues.",
    instructions:
      "<h4>Instructions</h4><p>Use the clues below to fill in the interlocking words across or down. Letters are shared wherever words intersect.</p>",
  },
  {
    id: "double",
    label: "Double Puzzle",
    icon: "🔀",
    accent: "#8b5cf6",
    description: "Unscramble clue words to unlock a hidden final phrase.",
    instructions:
      "<h4>Solve the anagrams to reveal the final message</h4><p>Unscramble each word at the top, then transfer the circled or numbered letters into the final phrase boxes below.</p>",
  },
  {
    id: "fallen",
    label: "Fallen Phrase",
    icon: "🏛️",
    accent: "#14b8a6",
    description: "Drop column letters back into place to rebuild a quote.",
    instructions:
      "<h4>Instructions</h4><p>The letters from each column have fallen below the grid. Rebuild the original message by placing each letter into its column.</p>",
  },
  {
    id: "math",
    label: "Math Squares",
    icon: "➕",
    accent: "#f59e0b",
    description: "Fill in missing numbers to satisfy row & column equations.",
    instructions: (upperNumber) =>
      `<h4>Instructions</h4><p>Fill in the missing whole numbers between <strong>1 and ${upperNumber}</strong> (each used once). Every row and column forms a valid equation using standard order of operations (× and ÷ before + and −).</p>`,
  },
  {
    id: "letter",
    label: "Letter Tiles",
    icon: "🔤",
    accent: "#ec4899",
    description: "Reassemble scrambled multi-letter tiles into a message.",
    instructions:
      "<h4>Unscramble the tiles to reveal a message</h4><p>Use each tile once. Look for spacing, punctuation, and common word patterns to connect adjacent tiles.</p>",
  },
  {
    id: "number",
    label: "Number Blocks",
    icon: "🔢",
    accent: "#10b981",
    description: "Deduce grid numbers from row, column, and diagonal sums.",
    instructions: (minNumber, maxNumber) =>
      `<h4>Instructions</h4><p>Fill in the missing integers between <strong>${minNumber} and ${maxNumber}</strong> so every row, column, and diagonal matches the target totals.</p>`,
  },
  {
    id: "hidden",
    label: "Hidden Message",
    icon: "🕵️",
    accent: "#f43f5e",
    description: "Find all listed words so leftover letters spell a secret phrase.",
    instructions:
      "<h4>Hidden Message Word Search</h4><p>Find and circle every word in the list. Copy the unused letters from top-left to bottom-right to reveal the secret message.</p>",
  },
  {
    id: "crypto",
    label: "Cryptogram",
    icon: "🔐",
    accent: "#eab308",
    description: "Crack a substitution cipher where each letter is encoded.",
    instructions:
      "<h4>Decode the message</h4><p>Each letter in the quote has been replaced with a consistent cipher symbol. Use letter frequency and pattern clues to decode it.</p>",
  },
];

export const PUZZLE_BY_ID = PUZZLE_LIST.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export const SAMPLE_SEARCH_WORDS =
  "Penguin Goat Panda Giraffe PolarBear Lion Tiger Elephant Meerkat Bear Toad Frog Alligator Stork Monkey";
