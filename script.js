const TEXT = `As the year comes to an end,

I hope you find a moment to pause.

To step back from everything that moved fast or asked too much.

May this Christmas bring you Family time, and space to reset.

Thank you for being a part of the ILUM team in 2025,

and I hope to see you on our deck next year again.

Merry Christmas and a happy new year`;

const toggleBtn = document.getElementById("toggleBtn");
const restartBtn = document.getElementById("restartBtn");
const settingsBtn = document.getElementById("settingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const resetTextBtn = document.getElementById("resetTextBtn");
const setDefaultBtn = document.getElementById("setDefaultBtn");
const themeBtn = document.getElementById("themeBtn");
const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const paper = document.getElementById("paper");
const textEl = document.getElementById("text");
const viewport = document.getElementById("viewport");
const overlay = document.getElementById("overlay");
const settingsPanel = document.getElementById("settingsPanel");
const textInput = document.getElementById("textInput");
const textColor = document.getElementById("textColor");
const fontSize = document.getElementById("fontSize");
const fontSizeValue = document.getElementById("fontSizeValue");
const loader = document.getElementById("loader");
const loaderPercentage = document.getElementById("loaderPercentage");
const loaderCanvas = document.getElementById("loaderCanvas");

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

const STORAGE = {
  theme: "teleprompter_theme",
  text: "teleprompter_text",
  color: "teleprompter_text_color",
  colorMode: "teleprompter_text_color_mode", // "auto" | "custom"
  fontSize: "teleprompter_font_size",
};

const DEFAULTS = {
  text: TEXT,
  fontSize: 96,
};

function themeDefaultTextColor(theme) {
  return theme === "light" ? "#0a0e18" : "#ffffff";
}

function getTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getPreferredTheme() {
  const saved = localStorage.getItem(STORAGE.theme);
  if (saved === "light" || saved === "dark") return saved;
  return "light"; // Default to light mode
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE.theme, theme);
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  updateFavicons(theme);
}

function updateFavicons(theme) {
  const themeFolder = theme === "dark" ? "favicon_io-forDarkmode" : "favicon_io-forLightmode";
  
  // Update favicon links
  const faviconIco = document.getElementById("faviconIco");
  const favicon16 = document.getElementById("favicon16");
  const favicon32 = document.getElementById("favicon32");
  const appleTouchIcon = document.getElementById("appleTouchIcon");
  const webManifest = document.getElementById("webManifest");
  
  if (faviconIco) faviconIco.href = `./${themeFolder}/favicon.ico`;
  if (favicon16) favicon16.href = `./${themeFolder}/favicon-16x16.png`;
  if (favicon32) favicon32.href = `./${themeFolder}/favicon-32x32.png`;
  if (appleTouchIcon) appleTouchIcon.href = `./${themeFolder}/apple-touch-icon.png`;
  if (webManifest) webManifest.href = `./${themeFolder}/site.webmanifest`;
  
  // Force browser to reload favicon by adding timestamp
  const timestamp = Date.now();
  if (faviconIco) {
    faviconIco.href = `./${themeFolder}/favicon.ico?v=${timestamp}`;
  }
}

function setTextColorModeAuto() {
  localStorage.setItem(STORAGE.colorMode, "auto");
  localStorage.removeItem(STORAGE.color);
  document.documentElement.style.removeProperty("--tele-text-color");
  textColor.value = themeDefaultTextColor(getTheme());
}

function setTextColorModeCustom(hex) {
  localStorage.setItem(STORAGE.colorMode, "custom");
  localStorage.setItem(STORAGE.color, hex);
  document.documentElement.style.setProperty("--tele-text-color", hex);
  textColor.value = hex;
}

function applyFontSizePx(px) {
  const clamped = Math.max(28, Math.min(180, Number(px) || DEFAULTS.fontSize));
  document.documentElement.style.setProperty("--tele-font-size", `${clamped}px`);
  localStorage.setItem(STORAGE.fontSize, String(clamped));
  fontSize.value = String(clamped);
  fontSizeValue.textContent = `${clamped}px`;
}

function applyText(raw) {
  renderTeleprompterText(raw);
  localStorage.setItem(STORAGE.text, raw);
  textInput.value = raw;
}

function loadInitialSettings() {
  const theme = getPreferredTheme();
  setTheme(theme); // This will call updateFavicons via setTheme
  
  const themeKey = theme === "light" ? "light" : "dark";

  // Check for theme-specific defaults first, then general defaults, then saved text, then use DEFAULTS
  const themeDefaultText = localStorage.getItem(`teleprompter_default_text_${themeKey}`);
  const defaultText = localStorage.getItem("teleprompter_default_text");
  const savedText = localStorage.getItem(STORAGE.text);
  applyText(savedText ?? themeDefaultText ?? defaultText ?? DEFAULTS.text);

  // Text color defaults to AUTO (follows theme). If a user picks a color, it becomes CUSTOM.
  // Migration: older versions always stored "#ffffff". Treat that as AUTO unless explicitly set.
  const savedMode = localStorage.getItem(STORAGE.colorMode);
  const savedColor = localStorage.getItem(STORAGE.color);
  
  // Check for theme-specific color defaults
  const themeColorMode = localStorage.getItem(`teleprompter_default_colorMode_${themeKey}`);
  const themeColor = localStorage.getItem(`teleprompter_default_color_${themeKey}`);

  if (savedMode === "custom" && savedColor) {
    setTextColorModeCustom(savedColor);
  } else if (themeColorMode === "custom" && themeColor) {
    setTextColorModeCustom(themeColor);
  } else if (savedMode === "auto") {
    setTextColorModeAuto();
  } else if (savedColor && savedColor.toLowerCase() !== "#ffffff") {
    setTextColorModeCustom(savedColor);
  } else {
    setTextColorModeAuto();
  }

  // Check for theme-specific font size defaults first
  const themeDefaultFontSize = localStorage.getItem(`teleprompter_default_fontSize_${themeKey}`);
  const defaultFontSize = localStorage.getItem("teleprompter_default_fontSize");
  const savedSize = Number(
    localStorage.getItem(STORAGE.fontSize) || 
    themeDefaultFontSize || 
    defaultFontSize || 
    DEFAULTS.fontSize
  );
  applyFontSizePx(savedSize);
  
  // Update DEFAULTS if defaults exist
  const finalDefaultText = themeDefaultText || defaultText;
  const finalDefaultFontSize = themeDefaultFontSize || defaultFontSize;
  if (finalDefaultText) DEFAULTS.text = finalDefaultText;
  if (finalDefaultFontSize) DEFAULTS.fontSize = Number(finalDefaultFontSize);
}

function openSettings() {
  overlay.hidden = false;
  settingsPanel.hidden = false;
  settingsPanel.setAttribute("aria-hidden", "false");

  requestAnimationFrame(() => {
    document.body.classList.add("settings-open");
    textInput.focus();
    textInput.setSelectionRange(textInput.value.length, textInput.value.length);
  });
}

function closeSettings() {
  document.body.classList.remove("settings-open");
  settingsPanel.setAttribute("aria-hidden", "true");

  // Wait for CSS transition to finish before hiding (so the animation plays).
  window.setTimeout(() => {
    if (document.body.classList.contains("settings-open")) return;
    overlay.hidden = true;
    settingsPanel.hidden = true;
  }, 280);
}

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

  // Hide/show navbar based on play state
  if (playing) {
    document.body.classList.add("playing");
    lastTs = null;
    rafId = requestAnimationFrame(tick);
  } else {
    document.body.classList.remove("playing");
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      lastTs = null;
    }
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

settingsBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);
overlay.addEventListener("click", closeSettings);

textInput.addEventListener("input", () => applyText(textInput.value));
textColor.addEventListener("input", () => setTextColorModeCustom(textColor.value));
fontSize.addEventListener("input", () => applyFontSizePx(fontSize.value));
resetTextBtn.addEventListener("click", () => {
  // Reset to theme-specific defaults if they exist, otherwise use general defaults or DEFAULTS
  const currentTheme = getTheme();
  const themeKey = currentTheme === "light" ? "light" : "dark";
  
  const themeDefaultText = localStorage.getItem(`teleprompter_default_text_${themeKey}`);
  const defaultText = localStorage.getItem("teleprompter_default_text") || DEFAULTS.text;
  
  const themeDefaultFontSize = localStorage.getItem(`teleprompter_default_fontSize_${themeKey}`);
  const defaultFontSize = Number(
    themeDefaultFontSize || 
    localStorage.getItem("teleprompter_default_fontSize") || 
    DEFAULTS.fontSize
  );
  
  const themeColorMode = localStorage.getItem(`teleprompter_default_colorMode_${themeKey}`);
  const themeColor = localStorage.getItem(`teleprompter_default_color_${themeKey}`);
  const defaultColorMode = localStorage.getItem("teleprompter_default_colorMode");
  const defaultColor = localStorage.getItem("teleprompter_default_color");
  
  applyText(themeDefaultText || defaultText);
  applyFontSizePx(defaultFontSize);
  
  if (themeColorMode === "custom" && themeColor) {
    setTextColorModeCustom(themeColor);
  } else if (defaultColorMode === "custom" && defaultColor) {
    setTextColorModeCustom(defaultColor);
  } else {
    setTextColorModeAuto();
  }
});

setDefaultBtn.addEventListener("click", () => {
  // Save current settings as defaults
  const currentText = textInput.value;
  const currentColorMode = localStorage.getItem(STORAGE.colorMode);
  const currentColor = localStorage.getItem(STORAGE.color);
  const currentFontSize = Number(fontSize.value);
  const currentTheme = getTheme();
  
  // Update DEFAULTS object
  DEFAULTS.text = currentText;
  DEFAULTS.fontSize = currentFontSize;
  
  // Helper function to convert hex to RGB
  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }
  
  // Helper function to convert RGB to hex
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => {
      const hex = Math.round(x).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  }
  
  // Helper function to invert color for contrast
  function invertColor(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    // Invert: light becomes dark, dark becomes light
    const invertedR = 255 - rgb.r;
    const invertedG = 255 - rgb.g;
    const invertedB = 255 - rgb.b;
    return rgbToHex(invertedR, invertedG, invertedB);
  }
  
  // Save defaults for current theme
  const themeKey = currentTheme === "light" ? "light" : "dark";
  const oppositeThemeKey = currentTheme === "light" ? "dark" : "light";
  
  localStorage.setItem(`teleprompter_default_text_${themeKey}`, currentText);
  localStorage.setItem(`teleprompter_default_fontSize_${themeKey}`, String(currentFontSize));
  
  // Also save as general defaults (for backward compatibility)
  localStorage.setItem("teleprompter_default_text", currentText);
  localStorage.setItem("teleprompter_default_fontSize", String(currentFontSize));
  
  if (currentColorMode === "custom" && currentColor) {
    // Save current theme color
    localStorage.setItem(`teleprompter_default_colorMode_${themeKey}`, "custom");
    localStorage.setItem(`teleprompter_default_color_${themeKey}`, currentColor);
    
    // Create contrasting color for opposite theme
    const contrastingColor = invertColor(currentColor);
    localStorage.setItem(`teleprompter_default_colorMode_${oppositeThemeKey}`, "custom");
    localStorage.setItem(`teleprompter_default_color_${oppositeThemeKey}`, contrastingColor);
    
    // Save general defaults
    localStorage.setItem("teleprompter_default_colorMode", "custom");
    localStorage.setItem("teleprompter_default_color", currentColor);
  } else {
    // Auto mode - same for both themes
    localStorage.setItem(`teleprompter_default_colorMode_${themeKey}`, "auto");
    localStorage.setItem(`teleprompter_default_colorMode_${oppositeThemeKey}`, "auto");
    localStorage.removeItem(`teleprompter_default_color_${themeKey}`);
    localStorage.removeItem(`teleprompter_default_color_${oppositeThemeKey}`);
    
    // Save general defaults
    localStorage.setItem("teleprompter_default_colorMode", "auto");
    localStorage.removeItem("teleprompter_default_color");
  }
  
  // Show feedback
  const originalText = setDefaultBtn.textContent;
  setDefaultBtn.textContent = "✓ Saved!";
  setDefaultBtn.style.opacity = "0.7";
  setTimeout(() => {
    setDefaultBtn.textContent = originalText;
    setDefaultBtn.style.opacity = "1";
  }, 1500);
});

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  setTheme(next);

  // Load theme-specific defaults when switching themes
  const nextThemeKey = next === "light" ? "light" : "dark";
  const themeDefaultText = localStorage.getItem(`teleprompter_default_text_${nextThemeKey}`);
  const themeDefaultFontSize = localStorage.getItem(`teleprompter_default_fontSize_${nextThemeKey}`);
  const themeColorMode = localStorage.getItem(`teleprompter_default_colorMode_${nextThemeKey}`);
  const themeColor = localStorage.getItem(`teleprompter_default_color_${nextThemeKey}`);

  if (themeDefaultText) {
    applyText(themeDefaultText);
  }
  
  if (themeDefaultFontSize) {
    applyFontSizePx(Number(themeDefaultFontSize));
  }

  // If color mode is AUTO or theme-specific custom, update accordingly
  if (themeColorMode === "custom" && themeColor) {
    setTextColorModeCustom(themeColor);
  } else if (localStorage.getItem(STORAGE.colorMode) !== "custom") {
    setTextColorModeAuto();
    textColor.value = themeDefaultTextColor(next);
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

  if (e.key === "Escape") {
    if (document.body.classList.contains("settings-open")) {
      e.preventDefault();
      closeSettings();
    }
    return;
  }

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

// Loading screen animation with Three.js fluid
function initLoader() {
  // Only show loader if page is still loading
  if (document.readyState === 'complete') {
    loader.classList.add("hidden");
    setTimeout(() => loader.remove(), 100);
    return;
  }

  // Wait for Three.js to load, but don't wait too long
  let threeJsCheckCount = 0;
  const checkThreeJs = setInterval(() => {
    threeJsCheckCount++;
    if (window.THREE || threeJsCheckCount > 20) {
      clearInterval(checkThreeJs);
      if (!window.THREE) {
        // Fallback if Three.js didn't load
        setTimeout(() => {
          loader.classList.add("hidden");
          setTimeout(() => loader.remove(), 400);
        }, 400);
        return;
      }
      startLoader();
    }
  }, 50);

  function startLoader() {
    let progress = 0;
    const targetProgress = 100;
    const duration = 300; // Much faster loading
    const startTime = performance.now();

    // Three.js setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: loaderCanvas,
      alpha: true,
      antialias: true,
    });
    
    const size = 400;
    renderer.setSize(size, size);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    camera.position.z = 5;

    // Create fluid-like particles
    const particleCount = 2000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Forest green color for loading animation
    const baseColor = [0.13, 0.55, 0.13]; // Forest green RGB normalized

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      const colorIntensity = 0.6 + Math.random() * 0.4;
      colors[i3] = baseColor[0] * colorIntensity;
      colors[i3 + 1] = baseColor[1] * colorIntensity;
      colors[i3 + 2] = baseColor[2] * colorIntensity;

      sizes[i] = Math.random() * 0.04 + 0.02; // Larger particles for better visibility
    }

    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particles.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    particles.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const vertexShader = `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform float opacity;
      varying vec3 vColor;
      void main() {
        float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
        float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
        gl_FragColor = vec4(vColor, alpha * opacity);
      }
    `;

      const material = new THREE.ShaderMaterial({
        uniforms: {
          opacity: { value: 0.9 },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
      });

    const particleSystem = new THREE.Points(particles, material);
    scene.add(particleSystem);

    // Animation loop
    const clock = new THREE.Clock();
    let animationId;

    function animate() {
      animationId = requestAnimationFrame(animate);
      
      const elapsed = (performance.now() - startTime) / 1000;
      progress = Math.min(targetProgress, (elapsed / duration) * targetProgress * 100);
      
      const time = clock.getElapsedTime();
      const positions = particles.attributes.position.array;
      
      // Fluid-like movement
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const radius = Math.sqrt(
          positions[i3] ** 2 + positions[i3 + 1] ** 2 + positions[i3 + 2] ** 2
        );
        
        const angle1 = Math.atan2(positions[i3 + 1], positions[i3]) + time * 0.8;
        const angle2 = Math.acos(positions[i3 + 2] / radius) + time * 0.6;
        
        const wave = Math.sin(time * 4 + radius * 3) * 0.25;
        const wave2 = Math.cos(time * 3 + radius * 2) * 0.15;
        const newRadius = radius + (wave + wave2) * (progress / 100);
        
        positions[i3] = newRadius * Math.sin(angle2) * Math.cos(angle1);
        positions[i3 + 1] = newRadius * Math.sin(angle2) * Math.sin(angle1);
        positions[i3 + 2] = newRadius * Math.cos(angle2);
      }
      
      particles.attributes.position.needsUpdate = true;
      
      // Rotate entire system - faster and more dynamic
      particleSystem.rotation.y = time * 1.2;
      particleSystem.rotation.x = Math.sin(time * 0.8) * 0.4;
      particleSystem.rotation.z = Math.cos(time * 0.6) * 0.2;
      
      // Update opacity based on progress
      material.uniforms.opacity.value = Math.min(1, progress / 100);
      
      renderer.render(scene, camera);
      
      loaderPercentage.textContent = `${Math.round(progress)}%`;

      if (progress >= targetProgress) {
        cancelAnimationFrame(animationId);
        setTimeout(() => {
          loader.classList.add("hidden");
          setTimeout(() => {
            renderer.dispose();
            particles.dispose();
            material.dispose();
            loader.remove();
          }, 400);
        }, 200);
      }
    }

    animate();
  }
}

// Initial state - only show loader during actual page load
if (document.readyState === 'loading') {
  // Start loader immediately
  initLoader();
  
  // Hide loader when page fully loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      setTimeout(() => loader.remove(), 200);
    }, 100);
  });
} else {
  // Page already loaded, hide loader immediately
  loader.classList.add("hidden");
  setTimeout(() => loader.remove(), 100);
}

syncSpeedLabel();
restart();
loadInitialSettings();
viewport.focus();


