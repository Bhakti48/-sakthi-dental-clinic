document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from refreshing

    const message = document.getElementById("message");

    const patientData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      gender: document.getElementById("gender").value,
      dob: document.getElementById("dob").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value,
    };

    fetch("http://localhost:8080/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patientData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server returned status " + response.status);
        }
        return response.json();
      })
      .then((patient) => {
        message.style.color = "green";
        message.textContent =
          "Registered successfully! Patient ID: " + patient.patientId;

        // A button that opens the booking page with this patient already chosen
        const bookLink = document.createElement("a");
        bookLink.href = "book-appointment.html?patientId=" + patient.patientId;
        bookLink.className = "book-now";
        bookLink.textContent = "Book an appointment now";
        message.appendChild(bookLink);

        document.getElementById("registerForm").reset();
      })
      .catch((error) => {
        message.style.color = "red";
        message.textContent = "Error registering patient. Please try again.";
        console.error("Error:", error);
      });
  });
