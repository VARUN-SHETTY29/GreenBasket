// ui-effects.js
document.addEventListener("DOMContentLoaded", () => {

  // ---- CURSOR BLOB EFFECT ----
  // Creates a glowing circle that follows the mouse
  const blob = document.createElement("div");
  blob.className = "cursor-blob";
  document.body.appendChild(blob);

  let mouseX = 0, mouseY = 0;

  // Track mouse movement and move blob accordingly
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    blob.style.transform = `translate(${mouseX - 15}px, ${mouseY - 15}px)`;
  });

  // ---- AI CARD "BREATHING" GLOW ----
  // Adds a staggered animation delay to each .ai-card
  const aiCards = document.querySelectorAll(".ai-card");
  aiCards.forEach((card, idx) => {
    card.style.setProperty("--ai-delay", `${idx * 0.4}s`);
  });

  // ---- TYPEWRITER EFFECT ----
  // For elements with attribute data-ai-typing="text1 | text2 | text3"
  document.querySelectorAll("[data-ai-typing]").forEach((el) => {

    const phrases = (el.getAttribute("data-ai-typing") || "")
      .split("|")       // split into multiple phrases
      .map(s => s.trim())
      .filter(Boolean); // remove empty strings

    let phraseIndex = 0;
    let charIndex = 0;
    let current = "";
    let deleting = false;

    // Typewriter loop
    function tick() {
      const phrase = phrases[phraseIndex] || "";

      if (!deleting) {
        // typing forward
        current = phrase.slice(0, charIndex++);
        if (charIndex > phrase.length + 8) deleting = true; // pause before delete
      } else {
        // deleting backward
        current = phrase.slice(0, charIndex--);
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length; // next phrase
        }
      }

      el.textContent = current;
      setTimeout(tick, deleting ? 40 : 60); // different speeds
    }

    if (phrases.length > 0) tick(); // start animation
  });

});
