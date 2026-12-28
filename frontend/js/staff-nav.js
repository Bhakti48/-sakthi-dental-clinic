// Makes the Logout button in the staff menu work on every staff page
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href = "login.html";
  });
}
