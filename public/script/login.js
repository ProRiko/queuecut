document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Hardcoded admin credentials
  if (user === "admin" && pass === "queuecut123") {
    localStorage.setItem("isAdmin", "true");
    window.location.href = "admin.html";
  } else {
    document.getElementById("message").innerText = "Invalid credentials!";
  }
});
