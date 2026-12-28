document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from refreshing

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    fetch(
      "http://localhost:8080/api/auth/login?username=" +
        encodeURIComponent(username) +
        "&password=" +
        encodeURIComponent(password),
      {
        method: "POST",
      },
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Invalid username or password");
        }
        return response.json();
      })
      .then((user) => {
        // remember who logged in (cleared when the browser tab is closed)
        sessionStorage.setItem("username", user.username);
        sessionStorage.setItem("role", user.role);

        message.style.color = "green";
        message.innerText = "Login successful! Redirecting...";

        // go to the dashboard
        window.location.href = "admin-dashboard.html";
      })
      .catch((error) => {
        message.style.color = "red";
        message.innerText = "Login failed: " + error.message;
        console.error("Error:", error);
      });
  });
