# Puzzle Wizards (9-in-1 React Puzzle Studio)

A 9-in-1 interactive puzzle generator built with React (`react-scripts`) that creates printable, copyable, and downloadable puzzles on HTML5 Canvas.

**Play Live:** https://games.industriallogicmagic.com/react-puzzle-wizards/  
**Games Portal:** https://games.industriallogicmagic.com/

## 9 Included Puzzle Modes
1. **Word Search** — Multi-directional letter grid with configurable dimensions, letter sharing, and casing.
2. **Criss-Cross** — Interlocking crossword grid with numbered Across & Down clues.
3. **Double Puzzle** — Anagram clue words that unlock a numbered or scrambled final phrase.
4. **Fallen Phrase** — Column-dropped letter stacks to reconstruct a quote.
5. **Math Squares** — `N×N` arithmetic equation grid respecting operator precedence.
6. **Letter Tiles** — Scrambled multi-letter tile puzzle with optional answer blanks.
7. **Number Blocks** — `N×N` number deduction grid with row, column, and diagonal sums.
8. **Hidden Message** — Word Search where unused cells spell out a secret message.
9. **Cryptogram** — Monoalphabetic or numeric substitution cipher with giveaway letter clues.

## Architecture
- `src/constants/puzzles.js` — Puzzle mode metadata, instructions, and sample presets.
- `src/utils/puzzleHelpers.js` — Pure string/canvas helpers, modern Clipboard API copy, PNG export, and print isolation.
- `src/engines/puzzleGenerators.js` — Singleton `createPuzzleEngine(getState)` housing all 9 puzzle generators.
- `src/App.js` & `src/App.css` — Responsive CSS Grid studio UI with dark-slate/indigo theme and printable `#ffffff` puzzle sheet.
