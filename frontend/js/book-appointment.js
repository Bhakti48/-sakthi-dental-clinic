const patientInput = document.getElementById("patient");
const patientList = document.getElementById("patientList");
const doctorSelect = document.getElementById("doctor");
const message = document.getElementById("message");

// Remembers which typed text belongs to which patient ID
const patientIdByLabel = new Map();

// Don't let the calendar pick a date in the past
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
document.getElementById("appointmentDate").min = yyyy + "-" + mm + "-" + dd;

// Throw an error if the server says something went wrong, otherwise return the JSON
function checkResponse(response) {
  if (!response.ok) {
    throw new Error("Server returned status " + response.status);
  }
  return response.json();
}

function showListError(error) {
  message.style.color = "red";
  message.textContent = "Could not load the lists. Is the backend running?";
  console.error("Error:", error);
}

// Fill the patient suggestions
function loadPatients() {
  fetch("http://localhost:8080/api/patients")
    .then(checkResponse)
    .then((patients) => {
      patients.forEach((patient) => {
        let label = patient.firstName + " " + patient.lastName;
        if (patient.phone) {
          label += " (" + patient.phone + ")";
        }
        // if two patients would get the same label, add the ID so each one stays unique
        if (patientIdByLabel.has(label)) {
          label += " #" + patient.patientId;
        }
        patientIdByLabel.set(label, patient.patientId);

        const option = document.createElement("option");
        option.value = label;
        patientList.appendChild(option);
      });

      // NEW: if we arrived from the registration page, fill in that patient
      const wantedId = new URLSearchParams(window.location.search).get(
        "patientId",
      );
      if (wantedId) {
        patientIdByLabel.forEach(function (id, label) {
          if (String(id) === wantedId) {
            patientInput.value = label;
          }
        });
      }
    })
    .catch(showListError);
}

// Fill the doctor dropdown
function loadDoctors() {
  fetch("http://localhost:8080/api/doctors")
    .then(checkResponse)
    .then((doctors) => {
      doctors.forEach((doctor) => {
        const option = document.createElement("option");
        option.value = doctor.doctorId;
        option.textContent =
          "Dr. " +
          doctor.firstName +
          " " +
          doctor.lastName +
          " (" +
          doctor.specialization +
          ")";
        doctorSelect.appendChild(option);
      });
    })
    .catch(showListError);
}

loadPatients();
loadDoctors();

// Send the booking to the backend
document
  .getElementById("bookingForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from refreshing

    // Find the patient ID for whatever was typed or picked
    const patientId = patientIdByLabel.get(patientInput.value.trim());
    if (patientId === undefined) {
      message.style.color = "red";
      message.textContent = "Please pick a patient from the suggestions list.";
      return;
    }

    const doctorId = doctorSelect.value;

    const appointmentData = {
      appointmentDate: document.getElementById("appointmentDate").value,
      appointmentTime: document.getElementById("appointmentTime").value,
      reason: document.getElementById("reason").value,
    };

    fetch(
      "http://localhost:8080/api/appointments?patientId=" +
        patientId +
        "&doctorId=" +
        doctorId,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
      },
    )
      .then(checkResponse)
      .then((appointment) => {
        message.style.color = "green";
        message.textContent =
          "Appointment booked! ID: " +
          appointment.appointmentId +
          " for " +
          appointment.patient.firstName +
          " " +
          appointment.patient.lastName +
          " with Dr. " +
          appointment.doctor.firstName +
          " " +
          appointment.doctor.lastName +
          " on " +
          appointment.appointmentDate +
          " at " +
          appointment.appointmentTime;
        document.getElementById("bookingForm").reset();
      })
      .catch((error) => {
        message.style.color = "red";
        message.textContent =
          "Could not book the appointment. Please try again.";
        console.error("Error:", error);
      });
  });
