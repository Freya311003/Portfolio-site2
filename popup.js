const buttons = document.querySelectorAll(".skill-title");
const closeButtons = document.querySelectorAll(".close-btn");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const modalId = button.dataset.modal;

    document.getElementById(modalId).style.display = "flex";
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".modal").style.display = "none";
  });
});
