const grid = document.getElementById("treatmentGrid");
const message = document.getElementById("message");

function formatPrice(cost) {
  return "₹" + Number(cost).toLocaleString("en-IN");
}

// The photo area of a card: the photo, plus the price badge on top of it
function buildImageArea(procedure) {
  const wrapper = document.createElement("div");
  wrapper.className = "card-image";

  const img = document.createElement("img");
  img.src = "images/" + procedure.imageFile;
  img.alt = procedure.name;
  img.loading = "lazy";

  // If the photo file is missing, show a tooth icon instead
  img.addEventListener("error", function () {
    img.remove();
    wrapper.classList.add("no-photo");
    const icon = document.createElement("span");
    icon.className = "placeholder-icon";
    icon.textContent = "🦷";
    wrapper.appendChild(icon);
  });

  const badge = document.createElement("span");
  badge.className = "price-badge";
  badge.textContent = formatPrice(procedure.cost);

  wrapper.appendChild(img);
  wrapper.appendChild(badge);
  return wrapper;
}

function buildCard(procedure) {
  const card = document.createElement("div");
  card.className = "card";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = procedure.name;

  const description = document.createElement("p");
  description.textContent = procedure.description;

  const specialist = document.createElement("span");
  specialist.className = "specialist-tag";
  specialist.textContent = procedure.specialist;

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(specialist);

  card.appendChild(buildImageArea(procedure));
  card.appendChild(body);
  return card;
}

fetch("http://localhost:8080/api/procedures")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Server returned status " + response.status);
    }
    return response.json();
  })
  .then((procedures) => {
    if (procedures.length === 0) {
      message.textContent = "Our treatment list will be available soon.";
      return;
    }
    message.textContent = "";
    procedures.forEach((procedure) => {
      grid.appendChild(buildCard(procedure));
    });
  })
  .catch((error) => {
    message.style.color = "red";
    message.textContent = "Could not load treatments. Is the backend running?";
    console.error("Error:", error);
  });
