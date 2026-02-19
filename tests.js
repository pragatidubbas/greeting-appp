(() => {
  const logContainer = document.getElementById("test-log");
  const summaryEl = document.getElementById("test-summary");

  function log(message, status = "info") {
    if (!logContainer) return;
    const line = document.createElement("div");
    line.className = "test-log-entry " + (status === "ok" ? "ok" : status === "fail" ? "fail" : "");
    line.textContent = message;
    logContainer.appendChild(line);
  }

  function assertEqual(actual, expected, label) {
    if (actual === expected) {
      log(`✔ ${label}`, "ok");
      return true;
    } else {
      log(`✖ ${label} (expected "${expected}", got "${actual}")`, "fail");
      return false;
    }
  }

  function assert(condition, label) {
    if (condition) {
      log(`✔ ${label}`, "ok");
      return true;
    } else {
      log(`✖ ${label}`, "fail");
      return false;
    }
  }

  function countChildrenWithClass(root, classPrefix) {
    if (!root) return 0;
    let count = 0;
    root.querySelectorAll("*").forEach((node) => {
      if (node.className && String(node.className).indexOf(classPrefix) !== -1) {
        count++;
      }
    });
    return count;
  }

  function runTests() {
    const label = document.querySelector("label[for='name-input']");
    const input = document.getElementById("name-input");
    const button = document.getElementById("greet-button");
    const output = document.getElementById("greeting-output");
    const animationLayer = document.getElementById("animation-layer");

    if (!window.__greetingApp) {
      log("Greeting app did not initialise correctly.", "fail");
      return;
    }

    let passed = 0;
    let total = 0;

    function record(result) {
      total += 1;
      if (result) passed += 1;
    }

    record(assertEqual(label?.textContent?.trim(), "enter your name here", "Label text is correct"));
    record(assertEqual(button?.textContent?.trim(), "greet", "Button label is correct"));

    if (input && button && output) {
      input.value = "Alice";
      button.click();
      record(
        assertEqual(
          output.textContent,
          "Hello Alice!",
          "Greeting text uses the entered name when button is clicked",
        ),
      );
    } else {
      log("Core UI elements are missing, skipping interaction tests.", "fail");
    }

    const appApi = window.__greetingApp;

    appApi.clearAnimations();
    appApi.startAnimation("confetti");
    const hasConfetti = countChildrenWithClass(animationLayer, "confetti-piece") > 0;
    const typeConfetti = appApi.getCurrentAnimationType();
    record(
      assert(
        hasConfetti && typeConfetti === "confetti",
        "Confetti animation renders pieces and sets type correctly",
      ),
    );

    appApi.startAnimation("popper");
    const hasPopper = countChildrenWithClass(animationLayer, "popper-piece") > 0;
    const hasOldConfetti = countChildrenWithClass(animationLayer, "confetti-piece") > 0;
    const typePopper = appApi.getCurrentAnimationType();
    record(
      assert(
        hasPopper && !hasOldConfetti && typePopper === "popper",
        "Popper animation replaces confetti and sets type correctly",
      ),
    );

    appApi.startAnimation("glow");
    const glowCount = countChildrenWithClass(animationLayer, "glow-burst");
    const typeGlow = appApi.getCurrentAnimationType();
    record(
      assert(
        glowCount === 1 && typeGlow === "glow",
        "Glow animation shows exactly one glow burst and sets type correctly",
      ),
    );

    const seenTypes = new Set();
    for (let i = 0; i < 20; i++) {
      const type = appApi.triggerRandomAnimation();
      seenTypes.add(type);
    }
    record(
      assert(seenTypes.size === 3, "Random animation triggers all three animation types over time"),
    );

    if (summaryEl) {
      summaryEl.textContent = `Passed ${passed} of ${total} checks.`;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runTests);
  } else {
    runTests();
  }
})();

