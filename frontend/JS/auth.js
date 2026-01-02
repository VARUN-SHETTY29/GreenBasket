let currentToken = null;     // Stores user's auth token
let currentUser = null;      // Stores logged-in user's details

// Login function
async function login(email, password) {
  // Send login request to backend
  const data = await apiRequest("/auth/login", "POST", { email, password });

  // Save token and user details in memory
  currentToken = data.token;
  currentUser = data.user;

  // Save session in browser (so page refresh doesn’t log out)
  localStorage.setItem("gb-token", currentToken);
  localStorage.setItem("gb-user", JSON.stringify(currentUser));

  return data; // return login response
}

// Register function (same as login but for new users)
async function registerUser(payload) {
  const data = await apiRequest("/auth/register", "POST", payload);

  currentToken = data.token;
  currentUser = data.user;

  // Store new user's session
  localStorage.setItem("gb-token", currentToken);
  localStorage.setItem("gb-user", JSON.stringify(currentUser));

  return data;
}

// Load saved session when page opens
function loadSession() {
  const t = localStorage.getItem("gb-token");
  const u = localStorage.getItem("gb-user");

  // If both exist, restore login state
  if (t && u) {
    currentToken = t;
    currentUser = JSON.parse(u);
  }
}

// Logout function (frontend only)
function logoutClientSide() {
  currentToken = null;
  currentUser = null;

  // Remove session details from browser
  localStorage.removeItem("gb-token");
  localStorage.removeItem("gb-user");
}
