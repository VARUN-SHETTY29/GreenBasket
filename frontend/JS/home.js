// home.js
document.addEventListener("DOMContentLoaded", () => {
  // Simple scroll reveal using IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Demo contact form (no backend)
  const contactForm = document.getElementById("contact-form");
  const contactMsg = document.getElementById("contact-msg");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactMsg.style.color = "green";
      contactMsg.textContent =
        "Thanks for your message! (In this project demo, this is not sent to a server.)";
      setTimeout(() => {
        contactMsg.textContent = "";
        contactForm.reset();
      }, 2000);
    });
  }
});
