// If nobody has logged in, send them to the login page
if (!sessionStorage.getItem("role")) {
  window.location.href = "login.html";
}

const appointmentsBody = document.getElementById("appointmentsBody");
const message = document.getElementById("message");

document.getElementById("welcome").textContent =
  "Logged in as: " +
  sessionStorage.getItem("username") +
  " (" +
  sessionStorage.getItem("role") +
  ")";



function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text || "-";
  row.appendChild(cell);
  return cell;
}

function makeButton(label, appointmentId, newStatus, disabled) {
  const button = document.createElement("button");
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener("click", function () {
    updateStatus(appointmentId, newStatus);
  });
  return button;
}

function updateStatus(appointmentId, newStatus) {
  fetch(
    "http://localhost:8080/api/appointments/" +
      appointmentId +
      "/status?status=" +
      newStatus,
    {
      method: "PUT",
    },
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Server returned status " + response.status);
      }
      loadAppointments(); // reload the table to show the change
    })
    .catch((error) => {
      message.style.color = "red";
      message.textContent = "Could not update the status.";
      console.error("Error:", error);
    });
}

function loadAppointments() {
  fetch("http://localhost:8080/api/appointments")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Server returned status " + response.status);
      }
      return response.json();
    })
    .then((appointments) => {
      appointmentsBody.innerHTML = ""; // clear old rows before rebuilding
      message.textContent = "";

      if (appointments.length === 0) {
        message.textContent = "No appointments yet.";
        return;
      }

      appointments.forEach((appointment) => {
        const row = document.createElement("tr");
        const finished =
          appointment.status === "COMPLETED" ||
          appointment.status === "CANCELLED";

        addCell(row, appointment.appointmentId);
        addCell(
          row,
          appointment.patient.firstName + " " + appointment.patient.lastName,
        );
        addCell(
          row,
          "Dr. " +
            appointment.doctor.firstName +
            " " +
            appointment.doctor.lastName,
        );
        addCell(row, appointment.appointmentDate);
        addCell(row, appointment.appointmentTime);
        addCell(row, appointment.reason);
        addCell(row, appointment.status || "N/A");

        const actionsCell = document.createElement("td");
        actionsCell.appendChild(
          makeButton(
            "Completed",
            appointment.appointmentId,
            "COMPLETED",
            finished,
          ),
        );
        actionsCell.appendChild(
          makeButton(
            "Cancelled",
            appointment.appointmentId,
            "CANCELLED",
            finished,
          ),
        );
        row.appendChild(actionsCell);

        appointmentsBody.appendChild(row);
      });
    })
    .catch((error) => {
      message.style.color = "red";
      message.textContent =
        "Could not load appointments. Is the backend running?";
      console.error("Error:", error);
    });
}

loadAppointments();
