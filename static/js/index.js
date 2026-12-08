"use strict";

// The blog figures are served locally. Size the frame to its content so that
// expanding a criterion or proposal does not create a second page scrollbar.
for (const frame of document.querySelectorAll(".interactive-frame")) {
  frame.addEventListener("load", () => {
    try {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      let queued = false;
      const resize = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          const height = Math.ceil(doc.body.getBoundingClientRect().height) + 8;
          if (Math.abs(frame.clientHeight - height) > 2) frame.style.height = `${height}px`;
        });
      };
      new ResizeObserver(resize).observe(doc.body);
      resize();
    } catch {
      // Full-page links remain available when local file origins block sizing.
    }
  });
}

document.getElementById("copy-citation").addEventListener("click", async () => {
  const text = document.getElementById("citation").textContent;
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "BibTeX copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("citation"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Citation selected. Press Ctrl+C or ⌘C to copy.";
  }
});
