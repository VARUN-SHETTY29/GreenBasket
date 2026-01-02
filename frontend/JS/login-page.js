// login-page.js
document.addEventListener("DOMContentLoaded", () => {
  // loadSession from auth.js (fills currentUser, currentToken)
  loadSession();

  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const loginMsg = document.getElementById("login-message");
  const registerMsg = document.getElementById("register-message");

  const loggedBanner = document.getElementById("already-logged-in");
  const loggedTitle = document.getElementById("logged-in-title");
  const loggedSub = document.getElementById("logged-in-sub");
  const goFarmerBtn = document.getElementById("go-farmer");
  const goCustomerBtn = document.getElementById("go-customer");
  const goAdminBtn = document.getElementById("go-admin");
  const logoutBtn = document.getElementById("do-logout");

  // ===== If already logged in, show banner but DON'T redirect automatically =====
  if (window.currentUser) {
    loggedBanner.style.display = "block";
    loggedTitle.textContent = `You are logged in as ${currentUser.name}`;
    loggedSub.textContent = `Role: ${currentUser.role}. You can continue to the appropriate panel or logout.`;

    // optional: pre-fill email field with current user (not required)
    const loginEmailInput = loginForm.querySelector('input[name="email"]');
    if (loginEmailInput) loginEmailInput.value = currentUser.email;
  }

  goFarmerBtn.addEventListener("click", () => {
    window.location.href = "farmer.html";
  });
  goCustomerBtn.addEventListener("click", () => {
    window.location.href = "customer.html";
  });
  goAdminBtn.addEventListener("click", () => {
    window.location.href = "admin.html";
  });
  logoutBtn.addEventListener("click", () => {
    logoutClientSide();
    window.location.href = "login.html";
  });

  // ===== LOGIN FORM =====
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent page reload
    loginMsg.textContent = "";
    loginMsg.style.color = "";

    const formData = new FormData(loginForm);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const data = await login(email, password); // from auth.js
      loginMsg.style.color = "green";
      loginMsg.textContent = "Login successful! Redirecting...";

      // Redirect based on role
      const role = data.user.role;
      setTimeout(() => {
        if (role === "farmer") {
          window.location.href = "farmer.html";
        } else if (role === "admin") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "customer.html";
        }
      }, 500);
    } catch (err) {
      loginMsg.style.color = "red";
      loginMsg.textContent = err.message || "Login failed";
    }
  });

  // ===== REGISTER FORM =====
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent reload
    registerMsg.textContent = "";
    registerMsg.style.color = "";

    const formData = new FormData(registerForm);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
      phone: formData.get("phone") || undefined,
      address: formData.get("address") || undefined,
    };

    try {
      const data = await registerUser(payload); // from auth.js
      registerMsg.style.color = "green";
      registerMsg.textContent = "Registered successfully! Redirecting...";

      const role = data.user.role;
      setTimeout(() => {
        if (role === "farmer") {
          window.location.href = "farmer.html";
        } else if (role === "admin") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "customer.html";
        }
      }, 500);
    } catch (err) {
      registerMsg.style.color = "red";
      registerMsg.textContent = err.message || "Registration failed";
    }
  });
});
