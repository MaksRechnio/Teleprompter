const TEXT = `As the year comes to an end,

I hope you find a moment to pause.

To step back from everything that moved fast or asked too much.

May this Christmas bring you Family time, and space to reset.

Thank you for being a part of the ILUM team in 2025,

and I hope to see you on our deck next year again.

Merry Christmas and a happy new year`;

const toggleBtn = document.getElementById("toggleBtn");
const restartBtn = document.getElementById("restartBtn");
const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const paper = document.getElementById("paper");
const textEl = document.getElementById("text");
const viewport = document.getElementById("viewport");

function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTeleprompterText(raw) {
  // Split on blank lines to create real paragraphs so we can control spacing via CSS.
  const paragraphs = raw
    .split(/\n\s*\n/g)
    .map((p) => p.trim())
    .filter(Boolean);

  textEl.innerHTML = paragraphs
    .map((p) => `<p>${escapeHtml(p).replaceAll("\n", "<br>")}</p>`)
    .join("");
}

renderTeleprompterText(TEXT);

let playing = false;
let rafId = null;
let lastTs = null;

function pxPerSecond() {
  return Number(speedInput.value);
}

function syncSpeedLabel() {
  speedValue.textContent = `${pxPerSecond()} px/s`;
}

function setPlaying(next) {
  playing = next;
  toggleBtn.textContent = playing ? "Pause" : "Play";
  toggleBtn.setAttribute("aria-pressed", String(playing));

  if (playing) {
    lastTs = null;
    rafId = requestAnimationFrame(tick);
  } else if (rafId != null) {
    cancelAnimationFrame(rafId);
    rafId = null;
    lastTs = null;
  }
}

function tick(ts) {
  if (!playing) return;

  if (lastTs == null) lastTs = ts;
  const dt = Math.max(0, ts - lastTs) / 1000;
  lastTs = ts;

  const maxTop = paper.scrollHeight - paper.clientHeight;
  if (maxTop <= 0) {
    setPlaying(false);
    return;
  }

  const nextTop = Math.min(maxTop, paper.scrollTop + pxPerSecond() * dt);
  paper.scrollTop = nextTop;

  // Auto-stop at the end so it doesn't “burn CPU” forever.
  if (paper.scrollTop >= maxTop - 0.5) {
    setPlaying(false);
    return;
  }

  rafId = requestAnimationFrame(tick);
}

function restart() {
  paper.scrollTop = 0;
}

toggleBtn.addEventListener("click", () => setPlaying(!playing));
restartBtn.addEventListener("click", () => {
  restart();
  // Keep current play state, but re-sync the animation clock.
  if (playing) {
    lastTs = null;
  }
});

speedInput.addEventListener("input", () => {
  syncSpeedLabel();
});

// Click viewport to focus for key controls
viewport.addEventListener("click", () => viewport.focus());

window.addEventListener("keydown", (e) => {
  // Don't hijack typing in inputs
  const tag = (document.activeElement?.tagName || "").toLowerCase();
  const isTyping =
    tag === "input" || tag === "textarea" || document.activeElement?.isContentEditable;
  if (isTyping) return;

  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!playing);
    return;
  }

  if (e.key === "ArrowUp") {
    e.preventDefault();
    speedInput.value = String(Math.min(240, pxPerSecond() + 5));
    syncSpeedLabel();
    return;
  }

  if (e.key === "ArrowDown") {
    e.preventDefault();
    speedInput.value = String(Math.max(10, pxPerSecond() - 5));
    syncSpeedLabel();
    return;
  }

  if (e.key.toLowerCase() === "r") {
    restart();
  }
});

// Initial state
syncSpeedLabel();
restart();
viewport.focus();


