// If nobody has logged in, send them to the login page
if (!sessionStorage.getItem("role")) {
  window.location.href = "login.html";
}

const API = "http://localhost:8080/api";

const appointmentSelect = document.getElementById("appointmentSelect");
const billingSection = document.getElementById("billingSection");
const treatmentsBody = document.getElementById("treatmentsBody");
const treatmentsTotal = document.getElementById("treatmentsTotal");
const treatmentForm = document.getElementById("treatmentForm");
const invoiceInfo = document.getElementById("invoiceInfo");
const generateBtn = document.getElementById("generateBtn");
const payControls = document.getElementById("payControls");
const message = document.getElementById("message");

let currentInvoiceId = null;

function showMessage(text, color) {
  message.style.color = color;
  message.textContent = text;
}

// Throw an error if the server says something went wrong, otherwise return the JSON
function checkResponse(response) {
  if (!response.ok) {
    throw new Error("Server returned status " + response.status);
  }
  return response.json();
}

function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text || "-";
  row.appendChild(cell);
}

function addLine(text) {
  const line = document.createElement("p");
  line.textContent = text;
  invoiceInfo.appendChild(line);
}

// Turn the "add treatment" form on or off
function setTreatmentFormEnabled(enabled) {
  treatmentForm.querySelectorAll("input, button").forEach((element) => {
    element.disabled = !enabled;
  });
}

// Fill the appointment dropdown
fetch(API + "/appointments")
  .then(checkResponse)
  .then((appointments) => {
    appointments.forEach((appointment) => {
      const option = document.createElement("option");
      option.value = appointment.appointmentId;
      option.textContent =
        "#" +
        appointment.appointmentId +
        " - " +
        appointment.patient.firstName +
        " " +
        appointment.patient.lastName +
        " - " +
        appointment.appointmentDate;
      appointmentSelect.appendChild(option);
    });
  })
  .catch((error) => {
    showMessage("Could not load appointments. Is the backend running?", "red");
    console.error("Error:", error);
  });

appointmentSelect.addEventListener("change", function () {
  showMessage("", "black");

  if (!appointmentSelect.value) {
    billingSection.style.display = "none";
    return;
  }

  billingSection.style.display = "block";
  loadTreatments();
  loadInvoice();
});

function loadTreatments() {
  fetch(API + "/appointments/" + appointmentSelect.value + "/treatments")
    .then(checkResponse)
    .then((treatments) => {
      treatmentsBody.innerHTML = "";
      let total = 0;

      treatments.forEach((treatment) => {
        const row = document.createElement("tr");
        addCell(row, treatment.treatmentName);
        addCell(row, Number(treatment.cost).toFixed(2));
        addCell(row, treatment.notes);
        treatmentsBody.appendChild(row);
        total += Number(treatment.cost);
      });

      treatmentsTotal.textContent = total.toFixed(2);
    })
    .catch((error) => {
      showMessage("Could not load treatments.", "red");
      console.error("Error:", error);
    });
}

function loadInvoice() {
  fetch(API + "/appointments/" + appointmentSelect.value + "/invoice")
    .then((response) => {
      if (response.status === 404) {
        return null; // no invoice generated yet
      }
      return checkResponse(response);
    })
    .then((invoice) => {
      invoiceInfo.innerHTML = "";

      if (invoice === null) {
        currentInvoiceId = null;
        addLine("No invoice generated yet.");
        generateBtn.style.display = "inline-block";
        payControls.style.display = "none";
        setTreatmentFormEnabled(true);
        return;
      }

      currentInvoiceId = invoice.invoiceId;
      generateBtn.style.display = "none";
      // the invoice total is fixed when it's generated, so no more treatments after that
      setTreatmentFormEnabled(false);

      addLine("Invoice #" + invoice.invoiceId);
      addLine("Total amount: ₹" + Number(invoice.totalAmount).toFixed(2));
      addLine("Status: " + invoice.paymentStatus);

      if (invoice.paymentStatus === "PAID") {
        addLine(
          "Paid by " + invoice.paymentMethod + " on " + invoice.paymentDate,
        );
        payControls.style.display = "none";
      } else {
        payControls.style.display = "block";
      }
    })
    .catch((error) => {
      showMessage("Could not load the invoice.", "red");
      console.error("Error:", error);
    });
}

// Add a treatment to the selected appointment
treatmentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from refreshing

  const treatment = {
    treatmentName: document.getElementById("treatmentName").value,
    cost: parseFloat(document.getElementById("cost").value),
    notes: document.getElementById("notes").value,
  };

  fetch(API + "/appointments/" + appointmentSelect.value + "/treatments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(treatment),
  })
    .then(checkResponse)
    .then(() => {
      treatmentForm.reset();
      showMessage("Treatment added.", "green");
      loadTreatments();
    })
    .catch((error) => {
      showMessage("Could not add the treatment.", "red");
      console.error("Error:", error);
    });
});

// Generate the invoice
generateBtn.addEventListener("click", function () {
  if (treatmentsBody.children.length === 0) {
    showMessage(
      "Add at least one treatment before generating the invoice.",
      "red",
    );
    return;
  }

  fetch(API + "/appointments/" + appointmentSelect.value + "/invoice", {
    method: "POST",
  })
    .then(checkResponse)
    .then(() => {
      showMessage("Invoice generated.", "green");
      loadInvoice();
    })
    .catch((error) => {
      showMessage("Could not generate the invoice.", "red");
      console.error("Error:", error);
    });
});

// Mark the invoice as paid
document.getElementById("payBtn").addEventListener("click", function () {
  const method = document.getElementById("paymentMethod").value;

  fetch(
    API +
      "/invoices/" +
      currentInvoiceId +
      "/pay?paymentMethod=" +
      encodeURIComponent(method),
    {
      method: "PUT",
    },
  )
    .then(checkResponse)
    .then(() => {
      showMessage("Payment recorded.", "green");
      loadInvoice();
    })
    .catch((error) => {
      showMessage("Could not record the payment.", "red");
      console.error("Error:", error);
    });
});
