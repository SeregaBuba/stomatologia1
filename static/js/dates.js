const days = document.querySelectorAll(".booking-day");
const times = document.querySelectorAll(".booking-time");

const selectedDay = document.getElementById("selectedDay");
const selectedTime = document.getElementById("selectedTime");

days.forEach(day => {
  day.addEventListener("click", () => {
    document.querySelector(".booking-day.active")
      ?.classList.remove("active");

    day.classList.add("active");

    selectedDay.textContent = day.textContent;
  });
});

times.forEach(time => {
  time.addEventListener("click", () => {
    document.querySelector(".booking-time.active")
      ?.classList.remove("active");

    time.classList.add("active");

    selectedTime.textContent = time.textContent;
  });
});

const bookingButton = document.getElementById("confirmBooking");

const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

const modalDate = document.getElementById("modalDate");
const modalTime = document.getElementById("modalTime");

bookingButton.addEventListener("click", () => {
  if (selectedTime.textContent === "—") {
    alert("Выберите время приема");
    return;
  }

  modalDate.textContent = selectedDay.textContent;
  modalTime.textContent = selectedTime.textContent;

  modal.classList.add("active");

  document.body.style.overflow = "hidden";
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");

  document.body.style.overflow = "";
});

modal.querySelector(".success-modal__overlay")
  .addEventListener("click", () => {
    modal.classList.remove("active");

    document.body.style.overflow = "";
});