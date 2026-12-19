const answerOptions = document.querySelectorAll(".answer-option");
const feedback = document.querySelector(".answer-feedback");
const resetButton = document.querySelector(".reset-challenge");

answerOptions.forEach((option) => {
  option.addEventListener("click", () => {
    answerOptions.forEach((item) => item.classList.remove("is-right", "is-wrong"));
    const correct = option.dataset.answer === "right";
    option.classList.add(correct ? "is-right" : "is-wrong");
    feedback.textContent = correct
      ? "That's it! Each term is half the one before it. Nice catch."
      : "Not quite. Halve ⅛ one more time and give it another go.";
    feedback.classList.toggle("is-right", correct);
    feedback.classList.toggle("is-wrong", !correct);
  });
});

resetButton.addEventListener("click", () => {
  answerOptions.forEach((option) => option.classList.remove("is-right", "is-wrong"));
  feedback.textContent = "One tap. No pressure. (Okay, a tiny bit.)";
  feedback.classList.remove("is-right", "is-wrong");
});

document.querySelector("#year").textContent = new Date().getFullYear();
