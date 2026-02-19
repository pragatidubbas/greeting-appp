(() => {
  const ANIMATIONS = ["confetti", "popper", "glow"];
  const ANIMATION_DURATION_MS = 950;

  function clearAnimations(layer) {
    if (!layer) return;
    while (layer.firstChild) {
      layer.removeChild(layer.firstChild);
    }
    layer.removeAttribute("data-animation");
  }

  function createConfetti(layer) {
    const count = 28;
    const centerX = layer.clientWidth / 2;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece alt-" + ((i % 4) + 1);

      const spread = 120;
      const randomOffset = (Math.random() - 0.5) * spread;
      const left = centerX + randomOffset;

      piece.style.left = `${left}px`;
      piece.style.top = "0px";
      piece.style.setProperty("--drift-x", `${randomOffset * 1.1}px`);
      piece.style.animationDelay = `${Math.random() * 0.25}s`;

      layer.appendChild(piece);
    }
  }

  function createPopper(layer) {
    const count = 14;
    const centerX = layer.clientWidth / 2;
    const bottomY = layer.clientHeight - 10;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "popper-piece alt-" + ((i % 4) + 1);

      const angle = (Math.PI * (40 + Math.random() * 100)) / 180;
      const radius = 70 + Math.random() * 40;

      const dx = Math.cos(angle) * radius;
      const dy = -Math.abs(Math.sin(angle) * radius);

      piece.style.left = `${centerX}px`;
      piece.style.top = `${bottomY}px`;
      piece.style.setProperty("--burst-x", `${dx}px`);
      piece.style.setProperty("--burst-y", `${dy}px`);
      piece.style.animationDelay = `${Math.random() * 0.15}s`;

      layer.appendChild(piece);
    }
  }

  function createGlow(layer) {
    const glow = document.createElement("div");
    glow.className = "glow-burst";
    layer.appendChild(glow);
  }

  function startAnimation(type, layer) {
    if (!layer || !ANIMATIONS.includes(type)) return;

    clearAnimations(layer);
    layer.setAttribute("data-animation", type);

    if (type === "confetti") {
      createConfetti(layer);
    } else if (type === "popper") {
      createPopper(layer);
    } else if (type === "glow") {
      createGlow(layer);
    }

    window.clearTimeout(layer._clearTimeoutId);
    layer._clearTimeoutId = window.setTimeout(() => {
      clearAnimations(layer);
    }, ANIMATION_DURATION_MS);
  }

  function triggerRandomAnimation(layer) {
    const index = Math.floor(Math.random() * ANIMATIONS.length);
    const type = ANIMATIONS[index];
    startAnimation(type, layer);
    return type;
  }

  function initGreetingApp() {
    const input = document.getElementById("name-input");
    const button = document.getElementById("greet-button");
    const output = document.getElementById("greeting-output");
    const animationLayer = document.getElementById("animation-layer");

    if (!input || !button || !output || !animationLayer) {
      console.error("Greeting app elements missing in DOM.");
      return;
    }

    button.addEventListener("click", () => {
      const rawName = input.value || "";
      const trimmed = rawName.trim();
      const safeName = trimmed.length ? trimmed : "Friend";

      output.textContent = `Hello ${safeName}!`;

      triggerRandomAnimation(animationLayer);
    });

    window.__greetingApp = {
      triggerRandomAnimation: () => triggerRandomAnimation(animationLayer),
      startAnimation: (type) => startAnimation(type, animationLayer),
      clearAnimations: () => clearAnimations(animationLayer),
      getCurrentAnimationType: () => animationLayer.getAttribute("data-animation"),
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGreetingApp);
  } else {
    initGreetingApp();
  }
})();

