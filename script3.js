// Handle Login
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === "admin" && password === "1234") {
        localStorage.setItem("loggedIn", "true"); // Save login
        window.location.href = "homepage.html";
      } else {
        alert("Invalid Username or Password");
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedIn"); // Remove login
      window.location.href = "index3.html";
    });
  }

  // Redirect to login if not logged in
  if (window.location.pathname.includes("homepage.html") && !localStorage.getItem("loggedIn")) {
    window.location.href = "index3.html";
  }
});
