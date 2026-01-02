// payment.js
document.addEventListener("DOMContentLoaded", () => {
  const methods = document.querySelectorAll(".method");
  const upi = document.getElementById("upi-box");
  const card = document.getElementById("card-box");
  const net = document.getElementById("netbanking-box");

  const payBtn = document.getElementById("pay-btn");
  const msg = document.getElementById("pay-msg");

  function hideAll() {
    upi.classList.add("hidden");
    card.classList.add("hidden");
    net.classList.add("hidden");
  }

  methods.forEach(m => {
    m.addEventListener("click", () => {
      methods.forEach(x => x.classList.remove("active"));
      m.classList.add("active");

      hideAll();
      const type = m.dataset.method;
      if (type === "upi") upi.classList.remove("hidden");
      if (type === "card") card.classList.remove("hidden");
      if (type === "netbanking") net.classList.remove("hidden");
    });
  });

  payBtn.addEventListener("click", () => {
    msg.textContent = "";
    payBtn.disabled = true;
    payBtn.classList.add("processing");
    payBtn.textContent = "Processing payment...";

    setTimeout(() => {
      payBtn.classList.remove("processing");
      msg.style.color = "green";
      msg.textContent = "✅ Payment successful (Demo)";

      // mark payment success locally
      localStorage.setItem("greenbasket_payment", "success");

      setTimeout(() => {
        window.location.href = "customer-orders.html";
      }, 1200);
    }, 2200);
  });
});
