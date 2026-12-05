const status = document.getElementById("status");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  const isAvailable = status.textContent === "Available";
  status.textContent = isAvailable ? "Busy" : "Available";
  status.classList.toggle("available", !isAvailable);
  status.classList.toggle("busy", isAvailable);
});
