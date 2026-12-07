/*
 * MIT License
 * Copyright (c) 2021 Mahfujur Rahman Shawon
 *
 * Refactored & UI-modernized 9-in-1 Puzzle Wizards Studio.
 * All 9 puzzle-generation algorithms live in src/engines/puzzleGenerators.js,
 * pure utilities in src/utils/puzzleHelpers.js, and metadata in src/constants/puzzles.js.
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import "./App.css";
import logo from "./logo.png";
import {
  PUZZLE_LIST,
  PUZZLE_BY_ID,
  SAMPLE_SEARCH_WORDS,
} from "./constants/puzzles";
import {
  copyCanvasToClipboard,
  downloadCanvasPng,
  printPuzzleCanvas,
} from "./utils/puzzleHelpers";
import { createPuzzleEngine } from "./engines/puzzleGenerators";

function App() {
  // Active puzzle studio tab & UI state
  const [activePuzzle, setActivePuzzle] = useState("search");
  const [puzzleReady, setPuzzleReady] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [putInstructions, setPutInstructions] = useState(true);
  const [toast, setToast] = useState("");

  // 1. Word Search state
  const [searchTitle, setSearchTitle] = useState("New Word Search Puzzle");
  const [letterAcross, setAcross] = useState(15);
  const [letterDown, setDown] = useState(15);
  const [searchOption, setSearchOption] = useState(2);
  const [caseOption, setCaseOption] = useState(1);
  const [searchWords, setSearchWords] = useState(SAMPLE_SEARCH_WORDS);

  // 2. Hidden Message state
  const [hiddenTitle, setHideenTitle] = useState("Hidden Animal Message");
  const [hiddenMessage, setHiddenMessage] = useState("PUZZLE WIZARDS");
  const [hiddenSearchWords, setHiddenSearchWords] = useState(
    "LION TIGER BEAR WOLF FOX DEER"
  );

  // 3. Criss-Cross state
  const [crossTitle, setCrossTitle] = useState("New Criss-Cross Puzzle");
  const [crossWords, setCrossWords] = useState("");

  // 4. Double Puzzle state
  const [doubleTitle, setDoubleTitle] = useState("New Double Puzzle");
  const [doubleWords, setDoubleWords] = useState("");
  const [finalWord, setFinalWord] = useState("Enter Final Word or Phrase");
  const [doubleOption, setDoubeOption] = useState(2);

  // 5. Fallen Phrase state
  const [fallenTitle, setFallenTitle] = useState("New Fallen Phrase Puzzle");
  const [fallenWords, setFallenWords] = useState("");
  const [fallenClueNo, setFallenClueNo] = useState(10);

  // 6. Math Squares state
  const [mathTitle, setMathTitle] = useState("New Math Squares Title");
  const [squireSize, setSquireSize] = useState(3);
  const [mathClueNo, setMathClueNo] = useState(2);
  const [opAddition, setOpAddition] = useState(true);
  const [opSubtraction, setOpSubtraction] = useState(true);
  const [opMultiiplication, setOpMultiiplication] = useState(true);
  const [opDivision, setOpDivision] = useState(true);
  const [upperNumber, setUpperNumber] = useState(9);

  // 7. Letter Tiles state
  const [letterTitle, setLetterTitle] = useState("New Letter Tiles Puzzle");
  const [letterPhrase, setLetterPhrase] = useState("");
  const [numberOfLetter, setNumberOfLetter] = useState(3);
  const [showLetterAnswerArea, setShowLetterAnswerArea] = useState(true);

  // 8. Number Blocks state
  const [numberBlocksTitle, setNumberBlocksTitle] = useState(
    "New Number Blocks Title"
  );
  const [blockSize, setBlockSize] = useState(4);
  const [minNumber, setMinNumber] = useState(0);
  const [maxNumber, setMaxNumber] = useState(5);
  const [numberBlockClueNo, setNumberBlockClueNo] = useState(2);

  // 9. Cryptogram state
  const [cryptoTitle, setCryptoTitle] = useState("New Cryptogram Puzzle");
  const [cryptoPhrase, setCryptoPhrase] = useState("");
  const [cryptoOption, setCryptoOption] = useState(1);
  const [cryptoClues, setCryptoClues] = useState("");

  // Mutable engine refs shared with puzzleGenerators.js
  const cryptoPhraseNoSpace = useRef("");
  const searchGrid = useRef([]);
  const crosslines = useRef([]);
  const hiddenAnswerPoints = useRef([]);

  // Always-fresh state snapshot for the singleton puzzle engine
  const latestStateRef = useRef({});
  latestStateRef.current = {
    blockSize,
    caseOption,
    crossTitle,
    crosslines,
    cryptoClues,
    cryptoOption,
    cryptoPhrase,
    cryptoPhraseNoSpace,
    doubleOption,
    fallenClueNo,
    finalWord,
    hiddenAnswerPoints,
    hiddenMessage,
    hiddenSearchWords,
    letterAcross,
    letterDown,
    letterPhrase,
    mathClueNo,
    maxNumber,
    minNumber,
    numberBlockClueNo,
    numberOfLetter,
    opAddition,
    opDivision,
    opMultiiplication,
    opSubtraction,
    searchGrid,
    searchWords,
    setCrossWords,
    setCryptoPhrase,
    setDoubleWords,
    setFallenWords,
    setFinalWord,
    setHiddenMessage,
    setHiddenSearchWords,
    setLetterPhrase,
    setSearchWords,
    showLetterAnswerArea,
    squireSize,
    upperNumber,
  };

  // Instantiate the 9-puzzle engine once for the lifetime of the component
  const engineRef = useRef(null);
  if (!engineRef.current) {
    engineRef.current = createPuzzleEngine(() => latestStateRef.current);
  }
  const engine = engineRef.current;

  const showToastMessage = useCallback((message) => {
    setToast(message);
    window.clearTimeout(showToastMessage._timer);
    showToastMessage._timer = window.setTimeout(() => setToast(""), 2400);
  }, []);

  /** Clears both puzzle & answer canvases and resets answer visibility. */
  const clearCanvases = useCallback(() => {
    const answerCanvas = document.getElementById("answer-canvas");
    const puzzleCanvas = document.getElementById("puzzle-canvas");
    const cluesEl = document.getElementById("puzzle-clues");
    if (answerCanvas) {
      answerCanvas.style.visibility = "hidden";
      answerCanvas
        .getContext("2d")
        .clearRect(0, 0, answerCanvas.width, answerCanvas.height);
    }
    if (puzzleCanvas) {
      puzzleCanvas.style.visibility = "visible";
      puzzleCanvas
        .getContext("2d")
        .clearRect(0, 0, puzzleCanvas.width, puzzleCanvas.height);
    }
    if (cluesEl) {
      cluesEl.style.display = "none";
      cluesEl.innerHTML = "";
    }
    setShowAnswer(false);
    setPuzzleReady(false);
  }, []);

  /** Resets answer overlay back to puzzle-only view after generation. */
  const resetAnswerVisibility = useCallback(() => {
    const answerCanvas = document.getElementById("answer-canvas");
    const puzzleCanvas = document.getElementById("puzzle-canvas");
    if (answerCanvas) answerCanvas.style.visibility = "hidden";
    if (puzzleCanvas) puzzleCanvas.style.visibility = "visible";
    setShowAnswer(false);
    setPuzzleReady(true);
  }, []);

  /**
   * Generates the selected puzzle onto #puzzle-canvas and #answer-canvas.
   * For Criss-Cross, builds the Across/Down clue container before placing words.
   */
  const generatePuzzle = useCallback(
    (puzzleId, isReload = false) => {
      const cluesEl = document.getElementById("puzzle-clues");
      if (cluesEl && puzzleId !== "cross") {
        cluesEl.style.display = "none";
      }

      if (puzzleId === "search") {
        if (isReload || engine.processSearchWords()) {
          engine.makeWordSearch();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "hidden") {
        if (engine.processHiddenMessage()) {
          engine.makeHiddenMessage();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "cross") {
        if (!isReload && !engine.processCrossWords()) return;
        if (cluesEl) {
          cluesEl.innerHTML =
            '<p class="pmedium">Across</p><div id="across"></div>' +
            '<p class="pmedium">Down</p><div id="down"></div>';
          cluesEl.style.display = "block";
        }
        engine.resetCrossWordState();
        let guard = 0;
        while (guard < 40) {
          guard++;
          const st = engine.getCrossWordState();
          engine.resetCrossWordState();
          let innerGuard = 0;
          while (
            engine.getCrossWordState().wordPlaced.length !== st.words.length &&
            innerGuard < 40
          ) {
            innerGuard++;
            engine.makeCrossWords();
          }
          if (
            engine.getCrossWordState().downCount ===
            Math.floor(st.words.length / 2)
          ) {
            break;
          }
        }
        resetAnswerVisibility();
        return;
      }

      if (puzzleId === "double") {
        if (isReload || engine.processDoubleWords()) {
          engine.makeDoublePuzzle();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "fallen") {
        if (engine.processFallenWords()) {
          engine.makeFallenPuzzle();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "math") {
        if (engine.processMathSquares()) {
          engine.makeMathPuzzle();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "letter") {
        if (engine.processLetterTiles()) {
          engine.makeLetterPuzzle();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "number") {
        if (engine.processNumberBlocks()) {
          engine.makeNumberBlockPuzzle();
          resetAnswerVisibility();
        }
        return;
      }

      if (puzzleId === "crypto") {
        if (engine.processCryptoWords()) {
          engine.makeCryptogram();
          resetAnswerVisibility();
        }
      }
    },
    [engine, resetAnswerVisibility]
  );

  /** Toggles the answer overlay canvas for the active puzzle. */
  const handleToggleAnswer = useCallback(() => {
    if (!puzzleReady) return;
    if (activePuzzle === "cross") engine.showCrossAnswer();
    if (activePuzzle === "search") engine.showSearchAnswer();
    if (activePuzzle === "double") engine.showDoubleAnswer();
    if (activePuzzle === "fallen") engine.showFallenAnswer();
    if (activePuzzle === "math") engine.showMathAnswer();
    if (activePuzzle === "letter") engine.showLetterAnswer();
    if (activePuzzle === "number") engine.showNumberAnswer();
    if (activePuzzle === "crypto") engine.showCryptoAnswer();
    if (activePuzzle === "hidden") engine.showHiddenAnswer();
    setShowAnswer((prev) => !prev);
  }, [activePuzzle, engine, puzzleReady]);

  // Generate an initial Word Search puzzle on first mount so the stage is never blank
  useEffect(() => {
    generatePuzzle("search");
  }, [generatePuzzle]);

  const handleSelectPuzzle = (puzzleId) => {
    if (puzzleId === activePuzzle) return;
    clearCanvases();
    setActivePuzzle(puzzleId);
  };

  const activeMeta = PUZZLE_BY_ID[activePuzzle] || PUZZLE_LIST[0];
  const instructionsHtml =
    typeof activeMeta.instructions === "function"
      ? activePuzzle === "math"
        ? activeMeta.instructions(upperNumber)
        : activeMeta.instructions(minNumber, maxNumber)
      : activeMeta.instructions;

  return (
    <div className="studio-shell" id="app">
      {/* Top Branding & Navigation Header */}
      <header className="studio-header">
        <div className="brand-wrap">
          <img src={logo} alt="Puzzle Wizards Logo" className="brand-logo" />
          <div>
            <h1 className="brand-title">Puzzle Wizards</h1>
            <p className="brand-subtitle">
              9-in-1 Interactive Puzzle Studio · Industrial Logic &amp; Magic
            </p>
          </div>
        </div>
        <div className="header-actions">
          <span className="active-pill">
            <span>{activeMeta.icon}</span>
            <span>{activeMeta.label}</span>
          </span>
          <a className="portal-link" href="https://games.industriallogicmagic.com/">
            ← Back to Games
          </a>
        </div>
      </header>

      {/* Main 3-Column Studio Workspace */}
      <main className="studio-workspace">
        {/* Left Navigation Rail: 9 Puzzle Modes */}
        <aside className="puzzle-rail" aria-label="Puzzle Types">
          <h2 className="rail-heading">9 Puzzle Modes</h2>
          <div className="puzzle-nav-list">
            {PUZZLE_LIST.map((item) => {
              const isActive = item.id === activePuzzle;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={item.id}
                  aria-pressed={isActive}
                  style={{ "--puzzle-accent": item.accent }}
                  className={`puzzle-nav-btn${isActive ? " is-active" : ""}`}
                  onClick={() => handleSelectPuzzle(item.id)}
                >
                  <span className="puzzle-nav-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Middle Configuration Form */}
        <section className="config-panel" aria-label="Puzzle Settings">
          <div className="config-header">
            <h2>
              {activeMeta.icon} {activeMeta.label}
            </h2>
            <p>{activeMeta.description}</p>
          </div>

          {/* 1. WORD SEARCH SETTINGS */}
          {activePuzzle === "search" && (
            <div className="form-section" id="search-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="search-title">
                  1. Puzzle Title
                </label>
                <input
                  id="search-title"
                  type="text"
                  className="text-input"
                  value={searchTitle}
                  onChange={(e) => setSearchTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <span className="field-label">2. Grid Size (5–40)</span>
                <div className="field-row">
                  <div>
                    <input
                      type="number"
                      min="5"
                      max="40"
                      className="text-input"
                      value={letterAcross}
                      onChange={(e) => setAcross(Number(e.target.value) || 15)}
                    />
                    <p className="field-hint">Letters across</p>
                  </div>
                  <div>
                    <input
                      type="number"
                      min="5"
                      max="40"
                      className="text-input"
                      value={letterDown}
                      onChange={(e) => setDown(Number(e.target.value) || 15)}
                    />
                    <p className="field-hint">Letters down</p>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">3. Letter Sharing</span>
                <div className="option-list">
                  <label className="option-item">
                    <input
                      type="radio"
                      name="searchOption"
                      checked={searchOption === 1}
                      onChange={() => setSearchOption(1)}
                    />
                    Use each letter only once
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="searchOption"
                      checked={searchOption === 2}
                      onChange={() => setSearchOption(2)}
                    />
                    Share letters occasionally
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="searchOption"
                      checked={searchOption === 3}
                      onChange={() => setSearchOption(3)}
                    />
                    Share letters as much as possible
                  </label>
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">4. Letter Case</span>
                <div className="option-list">
                  <label className="option-item">
                    <input
                      type="radio"
                      name="caseoption"
                      checked={caseOption === 1}
                      onChange={() => setCaseOption(1)}
                    />
                    All Uppercase Letters
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="caseoption"
                      checked={caseOption === 2}
                      onChange={() => setCaseOption(2)}
                    />
                    Mixed Uppercase &amp; Lowercase
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="caseoption"
                      checked={caseOption === 3}
                      onChange={() => setCaseOption(3)}
                    />
                    All Lowercase Letters
                  </label>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="search-words">
                  5. Puzzle Words (space-separated)
                </label>
                <textarea
                  id="search-words"
                  className="text-area"
                  value={searchWords}
                  spellCheck="false"
                  onChange={(e) => setSearchWords(e.target.value)}
                />
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setSearchWords(SAMPLE_SEARCH_WORDS)}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("search")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 2. CRISS-CROSS SETTINGS */}
          {activePuzzle === "cross" && (
            <div className="form-section" id="cross-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="cross-title">
                  1. Puzzle Title
                </label>
                <input
                  id="cross-title"
                  type="text"
                  className="text-input"
                  value={crossTitle}
                  onChange={(e) => setCrossTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="cross-words">
                  2. Words &amp; Clues (word, clue per line)
                </label>
                <textarea
                  id="cross-words"
                  className="text-area"
                  rows="6"
                  value={crossWords}
                  spellCheck="false"
                  placeholder="elephant, Largest land mammal"
                  onChange={(e) => setCrossWords(e.target.value)}
                />
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => engine.fillCrossData()}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  id="createCross"
                  className="btn-primary"
                  onClick={() => generatePuzzle("cross")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 3. DOUBLE PUZZLE SETTINGS */}
          {activePuzzle === "double" && (
            <div className="form-section" id="double-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="double-title">
                  1. Puzzle Title
                </label>
                <input
                  id="double-title"
                  type="text"
                  className="text-input"
                  value={doubleTitle}
                  onChange={(e) => setDoubleTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="double-words">
                  2. Clue Words (space-separated)
                </label>
                <textarea
                  id="double-words"
                  className="text-area"
                  value={doubleWords}
                  spellCheck="false"
                  onChange={(e) => setDoubleWords(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="final-word">
                  3. Final Word or Phrase
                </label>
                <input
                  id="final-word"
                  type="text"
                  className="text-input"
                  value={finalWord}
                  onChange={(e) => setFinalWord(e.target.value)}
                />
              </div>

              <div className="field-group">
                <span className="field-label">4. Final Phrase Style</span>
                <div className="option-list">
                  <label className="option-item">
                    <input
                      type="radio"
                      name="doubleOption"
                      checked={doubleOption === 1}
                      onChange={() => setDoubeOption(1)}
                    />
                    Numbered letters
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="doubleOption"
                      checked={doubleOption === 2}
                      onChange={() => setDoubeOption(2)}
                    />
                    Scrambled / circled letters
                  </label>
                </div>
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    engine.fillDoubleData();
                    engine.fillFinalWord();
                  }}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("double")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 4. FALLEN PHRASE SETTINGS */}
          {activePuzzle === "fallen" && (
            <div className="form-section" id="fallen-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="fallen-title">
                  1. Puzzle Title
                </label>
                <input
                  id="fallen-title"
                  type="text"
                  className="text-input"
                  value={fallenTitle}
                  onChange={(e) => setFallenTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="fallen-words">
                  2. Quote or Phrase
                </label>
                <textarea
                  id="fallen-words"
                  className="text-area"
                  value={fallenWords}
                  spellCheck="false"
                  onChange={(e) => setFallenWords(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="fallen-clues">
                  3. Giveaway Clue Letters
                </label>
                <input
                  id="fallen-clues"
                  type="number"
                  min="0"
                  max="50"
                  className="text-input"
                  value={fallenClueNo}
                  onChange={(e) => setFallenClueNo(e.target.value)}
                />
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => engine.fillFallenData()}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("fallen")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 5. MATH SQUARES SETTINGS */}
          {activePuzzle === "math" && (
            <div className="form-section" id="math-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="math-title">
                  1. Puzzle Title
                </label>
                <input
                  id="math-title"
                  type="text"
                  className="text-input"
                  value={mathTitle}
                  onChange={(e) => setMathTitle(e.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label" htmlFor="math-size">
                    2. Grid Size (3–6)
                  </label>
                  <input
                    id="math-size"
                    type="number"
                    min="3"
                    max="6"
                    className="text-input"
                    value={squireSize}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 3;
                      setSquireSize(val);
                      setUpperNumber(val * val);
                    }}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="math-clues">
                    3. Giveaway Clues
                  </label>
                  <input
                    id="math-clues"
                    type="number"
                    min="0"
                    max="12"
                    className="text-input"
                    value={mathClueNo}
                    onChange={(e) => setMathClueNo(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">4. Operators</span>
                <div className="operator-grid">
                  <label className="option-item">
                    <input
                      type="checkbox"
                      checked={opAddition}
                      onChange={(e) => setOpAddition(e.target.checked)}
                    />
                    Addition (+)
                  </label>
                  <label className="option-item">
                    <input
                      type="checkbox"
                      checked={opSubtraction}
                      onChange={(e) => setOpSubtraction(e.target.checked)}
                    />
                    Subtraction (−)
                  </label>
                  <label className="option-item">
                    <input
                      type="checkbox"
                      checked={opMultiiplication}
                      onChange={(e) => setOpMultiiplication(e.target.checked)}
                    />
                    Multiply (×)
                  </label>
                  <label className="option-item">
                    <input
                      type="checkbox"
                      checked={opDivision}
                      onChange={(e) => setOpDivision(e.target.checked)}
                    />
                    Divide (÷)
                  </label>
                </div>
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("math")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 6. LETTER TILES SETTINGS */}
          {activePuzzle === "letter" && (
            <div className="form-section" id="letter-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="letter-title">
                  1. Puzzle Title
                </label>
                <input
                  id="letter-title"
                  type="text"
                  className="text-input"
                  value={letterTitle}
                  onChange={(e) => setLetterTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="letter-phrase">
                  2. Phrase to Scramble
                </label>
                <textarea
                  id="letter-phrase"
                  className="text-area"
                  value={letterPhrase}
                  spellCheck="false"
                  onChange={(e) => setLetterPhrase(e.target.value)}
                />
              </div>

              <div className="field-group">
                <span className="field-label">3. Letters per Tile</span>
                <div className="option-list">
                  {[2, 3, 4].map((count) => (
                    <label className="option-item" key={count}>
                      <input
                        type="radio"
                        name="letterOption"
                        checked={numberOfLetter === count}
                        onChange={() => setNumberOfLetter(count)}
                      />
                      {count} Letters per Tile
                    </label>
                  ))}
                </div>
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={showLetterAnswerArea}
                  onChange={(e) => setShowLetterAnswerArea(e.target.checked)}
                />
                Show answer blanks area
              </label>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => engine.fillLetterData()}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("letter")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 7. NUMBER BLOCKS SETTINGS */}
          {activePuzzle === "number" && (
            <div className="form-section" id="numberblock-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="nb-title">
                  1. Puzzle Title
                </label>
                <input
                  id="nb-title"
                  type="text"
                  className="text-input"
                  value={numberBlocksTitle}
                  onChange={(e) => setNumberBlocksTitle(e.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label" htmlFor="nb-size">
                    2. Block Size (3–10)
                  </label>
                  <input
                    id="nb-size"
                    type="number"
                    min="3"
                    max="10"
                    className="text-input"
                    value={blockSize}
                    onChange={(e) => setBlockSize(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="nb-clues">
                    3. Giveaway Clues
                  </label>
                  <input
                    id="nb-clues"
                    type="number"
                    min="0"
                    max="25"
                    className="text-input"
                    value={numberBlockClueNo}
                    onChange={(e) => setNumberBlockClueNo(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label" htmlFor="nb-min">
                    Min Value
                  </label>
                  <input
                    id="nb-min"
                    type="number"
                    className="text-input"
                    value={minNumber}
                    onChange={(e) => setMinNumber(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="nb-max">
                    Max Value
                  </label>
                  <input
                    id="nb-max"
                    type="number"
                    className="text-input"
                    value={maxNumber}
                    onChange={(e) => setMaxNumber(e.target.value)}
                  />
                </div>
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("number")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 8. HIDDEN MESSAGE SETTINGS */}
          {activePuzzle === "hidden" && (
            <div className="form-section" id="hidden-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="hidden-title">
                  1. Puzzle Title
                </label>
                <input
                  id="hidden-title"
                  type="text"
                  className="text-input"
                  value={hiddenTitle}
                  onChange={(e) => setHideenTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="hidden-msg">
                  2. Secret Hidden Message
                </label>
                <input
                  id="hidden-msg"
                  type="text"
                  className="text-input"
                  value={hiddenMessage}
                  onChange={(e) => setHiddenMessage(e.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label" htmlFor="hidden-across">
                    Letters Across
                  </label>
                  <input
                    id="hidden-across"
                    type="number"
                    min="8"
                    max="40"
                    className="text-input"
                    value={letterAcross}
                    onChange={(e) => setAcross(Number(e.target.value) || 15)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="hidden-down">
                    Letters Down
                  </label>
                  <input
                    id="hidden-down"
                    type="number"
                    min="8"
                    max="40"
                    className="text-input"
                    value={letterDown}
                    onChange={(e) => setDown(Number(e.target.value) || 15)}
                  />
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">4. Letter Case</span>
                <div className="option-list">
                  <label className="option-item">
                    <input
                      type="radio"
                      name="hiddenCase"
                      checked={caseOption === 1}
                      onChange={() => setCaseOption(1)}
                    />
                    All Uppercase Letters
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="hiddenCase"
                      checked={caseOption === 2}
                      onChange={() => setCaseOption(2)}
                    />
                    Mixed Uppercase &amp; Lowercase
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="hiddenCase"
                      checked={caseOption === 3}
                      onChange={() => setCaseOption(3)}
                    />
                    All Lowercase Letters
                  </label>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="hidden-search-words">
                  5. Search Words (space-separated)
                </label>
                <textarea
                  id="hidden-search-words"
                  className="text-area"
                  value={hiddenSearchWords}
                  spellCheck="false"
                  onChange={(e) => setHiddenSearchWords(e.target.value)}
                />
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("hidden")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}

          {/* 9. CRYPTOGRAM SETTINGS */}
          {activePuzzle === "crypto" && (
            <div className="form-section" id="crypto-settings">
              <div className="field-group">
                <label className="field-label" htmlFor="crypto-title">
                  1. Puzzle Title
                </label>
                <input
                  id="crypto-title"
                  type="text"
                  className="text-input"
                  value={cryptoTitle}
                  onChange={(e) => setCryptoTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="crypto-phrase">
                  2. Phrase to Encrypt
                </label>
                <textarea
                  id="crypto-phrase"
                  className="text-area"
                  value={cryptoPhrase}
                  spellCheck="false"
                  onChange={(e) => setCryptoPhrase(e.target.value)}
                />
              </div>

              <div className="field-group">
                <span className="field-label">3. Cipher Style</span>
                <div className="option-list">
                  <label className="option-item">
                    <input
                      type="radio"
                      name="cryptoOption"
                      checked={cryptoOption === 1}
                      onChange={() => setCryptoOption(1)}
                    />
                    Numbers (1–26 substitution)
                  </label>
                  <label className="option-item">
                    <input
                      type="radio"
                      name="cryptoOption"
                      checked={cryptoOption === 2}
                      onChange={() => setCryptoOption(2)}
                    />
                    Letters (shuffled A–Z cipher)
                  </label>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="crypto-clues">
                  4. Giveaway Clue Letters (e.g. AET)
                </label>
                <input
                  id="crypto-clues"
                  type="text"
                  className="text-input"
                  value={cryptoClues}
                  onChange={(e) => setCryptoClues(e.target.value)}
                />
              </div>

              <label className="option-item">
                <input
                  type="checkbox"
                  checked={putInstructions}
                  onChange={(e) => setPutInstructions(e.target.checked)}
                />
                Show puzzle instructions
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => engine.fillCryptoData()}
                >
                  Fill Sample Data
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => generatePuzzle("crypto")}
                >
                  Create My Puzzle
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right Preview & Operations Stage */}
        <section className="stage-panel" id="div-puzzle-output" aria-label="Puzzle Preview">
          <div className="stage-toolbar" id="puzzle-operations">
            <button
              type="button"
              id="btnReload"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={() => generatePuzzle(activePuzzle, true)}
            >
              ↻ Reload Puzzle
            </button>
            <button
              type="button"
              id="btnAnswer"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={handleToggleAnswer}
            >
              {showAnswer ? "HIDE ANSWER" : "SHOW ANSWER"}
            </button>
            <button
              type="button"
              id="btnPrint"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={() => printPuzzleCanvas(instructionsHtml, "puzzle-canvas")}
            >
              🖨 Print
            </button>
            <button
              type="button"
              id="btnCopyPuzzle"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={async () => {
                const ok = await copyCanvasToClipboard("puzzle-canvas");
                showToastMessage(
                  ok ? "Puzzle image copied!" : "Copy blocked by browser"
                );
              }}
            >
              📋 Copy Puzzle
            </button>
            <button
              type="button"
              id="btnCopyAnswer"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={async () => {
                const ok = await copyCanvasToClipboard("answer-canvas");
                showToastMessage(
                  ok ? "Answer key copied!" : "Copy blocked by browser"
                );
              }}
            >
              ✅ Copy Answer
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={!puzzleReady}
              onClick={() => {
                downloadCanvasPng(
                  showAnswer ? "answer-canvas" : "puzzle-canvas",
                  `${activePuzzle}-${showAnswer ? "answer" : "puzzle"}.png`
                );
                showToastMessage("PNG downloaded!");
              }}
            >
              ⬇ PNG
            </button>
            {toast && <span className="toast-badge toolbar-spacer">{toast}</span>}
          </div>

          {putInstructions && (
            <div
              id="puzzle-instructions"
              className="puzzle-instructions-box"
              dangerouslySetInnerHTML={{ __html: instructionsHtml }}
            />
          )}

          <div className="paper-sheet">
            <div id="puzzle-container">
              <canvas id="puzzle-canvas" width={910} height={800}></canvas>
              <canvas id="answer-canvas" width={910} height={800}></canvas>
            </div>
          </div>

          <div id="puzzle-clues"></div>
        </section>
      </main>
    </div>
  );
}

export default App;
