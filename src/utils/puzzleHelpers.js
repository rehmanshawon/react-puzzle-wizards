/**
 * Pure utility functions and browser I/O helpers shared across all 9 puzzle engines.
 */

/**
 * Returns a Fisher-Yates shuffled copy of a string without mutating String.prototype.
 * @param {string} str
 * @returns {string}
 */
export function shuffleString(str) {
  const chars = str.split("");
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  return chars.join("");
}

/**
 * Removes duplicate characters while preserving first-seen order.
 * @param {string} str
 * @returns {string}
 */
export function removeDuplicateCharacters(str) {
  return str
    .split("")
    .filter((item, pos, self) => self.indexOf(item) === pos)
    .join("");
}

/**
 * Draws multi-line wrapped text onto a 2D canvas context.
 */
export function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = context.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      context.fillText(line, x, y);
      line = words[n] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  context.fillText(line, x, y);
}

/**
 * Returns a random integer in [min, max] inclusive.
 */
export function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export function removePunctuations(str) {
  return str.replace(/[.,/#!$%^&*;:{}=\-_`~()?']/g, "");
}

export function removeSpace(str) {
  return str.replace(/\s+/g, "");
}

export function reverseString(str) {
  let newString = "";
  for (let i = str.length - 1; i >= 0; i--) {
    newString += str[i];
  }
  return newString;
}

export function repeatStringNumTimes(str, times) {
  if (times <= 0) return "";
  return str.repeat(times);
}

export function isCharacterALetter(char) {
  return /[a-zA-Z]/.test(char);
}

/**
 * Copies a canvas element as a PNG image to the user's clipboard.
 * Uses the modern Clipboard API when available, falling back to execCommand.
 * @param {string} canvasId
 * @returns {Promise<boolean>}
 */
export async function copyCanvasToClipboard(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return false;

  if (navigator.clipboard && window.ClipboardItem) {
    try {
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (blob) {
        await navigator.clipboard.write([
          new window.ClipboardItem({ "image/png": blob }),
        ]);
        return true;
      }
    } catch {
      // Fall through to legacy selection copy if ClipboardItem is blocked
    }
  }

  try {
    const img = document.createElement("img");
    img.src = canvas.toDataURL("image/png");
    const div = document.createElement("div");
    div.contentEditable = "true";
    div.style.position = "fixed";
    div.style.opacity = "0";
    div.appendChild(img);
    document.body.appendChild(div);
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(div);
    selection.removeAllRanges();
    selection.addRange(range);
    const ok = document.execCommand("Copy");
    document.body.removeChild(div);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Downloads a canvas element as a crisp PNG file.
 */
export function downloadCanvasPng(canvasId, filename) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/**
 * Renders the current puzzle canvas + instructions into a print-only container
 * and invokes window.print().
 */
export function printPuzzleCanvas(instructionsHtml, canvasId = "puzzle-canvas") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  let printSection = document.getElementById("printSection");
  if (!printSection) {
    printSection = document.createElement("div");
    printSection.id = "printSection";
    const root = document.getElementById("app") || document.body;
    root.appendChild(printSection);
  }

  const dataUrl = canvas.toDataURL("image/png");
  printSection.innerHTML = `
    <div style="font-family: system-ui, sans-serif; color: #111827;">
      ${instructionsHtml || ""}
      <img src="${dataUrl}" alt="Printable Puzzle" style="max-width: 100%; height: auto;" />
    </div>
  `;
  window.print();
  printSection.innerHTML = "";
}
