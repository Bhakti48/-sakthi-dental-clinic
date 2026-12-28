const doctorsBody = document.getElementById("doctorsBody");
const message = document.getElementById("message");

function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text || "-";
  row.appendChild(cell);
}

fetch("http://localhost:8080/api/doctors")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Server returned status " + response.status);
    }
    return response.json();
  })
  .then((doctors) => {
    if (doctors.length === 0) {
      message.textContent = "No doctors found yet.";
      return;
    }

    doctors.forEach((doctor) => {
      const row = document.createElement("tr");
      addCell(row, "Dr. " + doctor.firstName + " " + doctor.lastName);
      addCell(row, doctor.specialization);
      addCell(row, doctor.phone);
      addCell(row, doctor.email);
      doctorsBody.appendChild(row);
    });
  })
  .catch((error) => {
    message.style.color = "red";
    message.textContent = "Could not load doctors. Is the backend running?";
    console.error("Error:", error);
  });
