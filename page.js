"use strict";

const copy = document.getElementById("copy-citation");
const status = document.getElementById("copy-status");
copy.hidden = false;
copy.addEventListener("click", async () => {
  const entry = document.getElementById("bib-entry");
  let copied = false;
  try {
    await navigator.clipboard.writeText(entry.textContent.trim() + "\n");
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(entry);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try { copied = document.execCommand("copy"); } catch { copied = false; }
    if (copied) selection.removeAllRanges();
  }
  copy.textContent = copied ? "Copied" : "Selected";
  status.textContent = copied ? "BibTeX copied." : "BibTeX selected for copying.";
  window.setTimeout(() => { copy.textContent = "Copy"; }, 1800);
});
