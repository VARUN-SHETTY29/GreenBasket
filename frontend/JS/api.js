// frontend/js/api.js

// Base URL of backend API
const API_BASE = "http://localhost:5000/api";

// Common API request function
async function apiRequest(path, method = "GET", body = null, authToken = null) {

  // Set request headers
  const headers = { "Content-Type": "application/json" };

  // Add token if user is logged in
  if (authToken) {
    headers["Authorization"] = "Bearer " + authToken;
  }

  // Send request to backend
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: "omit", // do not use cookies
    body: body ? JSON.stringify(body) : null, // send body only if provided
  });

  // Try to convert response to JSON
  let data = {};
  try {
    data = await res.json();
  } catch (e) {
    // ignore JSON errors (in case backend sends empty response)
  }

  // If request failed, throw error message
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }

  // Return final clean data
  return data;
}
