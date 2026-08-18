document.addEventListener("DOMContentLoaded", () => {
  const doctor = document.getElementById("doctor");
  const date = document.getElementById("date");
  const timeSlots = document.getElementById("timeSlots");
  const typeButtons = document.querySelectorAll("#consultationTypes button");
  const name = document.getElementById("patientName");
  const mobile = document.getElementById("patientMobile");
  const confirm = document.getElementById("continueBtn");
  const message = document.getElementById("bookingMessage");

  if (!doctor || !date || !timeSlots) return;

  const slots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"
  ];

  let selectedTime = "";
  let selectedType = "Offline Consultation";

  // Demo-only occupied slots. The real version will get availability from Google Calendar.
  const occupiedSlots = new Set(["11:00 AM", "05:00 PM"]);

  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);
  date.min = tomorrow.toISOString().split("T")[0];
  date.value = date.min;

  function renderSlots() {
    timeSlots.innerHTML = "";
    selectedTime = "";

    slots.forEach(time => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "time-slot";
      button.textContent = time;

      if (occupiedSlots.has(time)) {
        button.classList.add("unavailable");
        button.disabled = true;
        button.title = "Already booked";
      } else {
        button.addEventListener("click", () => {
          document.querySelectorAll(".time-slot").forEach(b => b.classList.remove("selected"));
          button.classList.add("selected");
          selectedTime = time;
          clearMessage();
        });
      }

      timeSlots.appendChild(button);
    });
  }

  typeButtons.forEach(button => {
    button.addEventListener("click", () => {
      typeButtons.forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      selectedType = button.dataset.type;
      clearMessage();
    });
  });

  date.addEventListener("change", () => {
    // Demo: every date uses the same sample slots.
    // Production: fetch the selected doctor's real availability here.
    renderSlots();
    clearMessage();
  });

  doctor.addEventListener("change", () => {
    renderSlots();
    clearMessage();
  });

  confirm.addEventListener("click", () => {
    const patientName = name.value.trim();
    const patientMobile = mobile.value.trim();

    if (!selectedTime) {
      showMessage("Please choose an available time.");
      return;
    }

    if (!patientName) {
      showMessage("Please enter your name.");
      name.focus();
      return;
    }

    if (!/^[+]?[0-9\\s()-]{10,15}$/.test(patientMobile)) {
      showMessage("Please enter a valid mobile number.");
      mobile.focus();
      return;
    }

    const formattedDate = new Date(date.value + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric", month: "long", year: "numeric"
    });

    showMessage(
      `Sample booking confirmed: ${patientName} · Dr. ${doctor.value} · ${formattedDate} · ${selectedTime} · ${selectedType}.`
    );
  });

  function showMessage(text) {
    message.textContent = text;
  }

  function clearMessage() {
    message.textContent = "";
  }

  renderSlots();
});