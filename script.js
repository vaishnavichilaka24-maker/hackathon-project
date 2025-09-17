
const quizQuestions = [
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5"],
    answer: "4"
  },
  {
    question: "Sun rises in the?",
    options: ["East", "West", "North"],
    answer: "East"
  }
];

const quizDiv = document.getElementById("quiz");

if (quizDiv) {
  quizQuestions.forEach((q, index) => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${index + 1}. ${q.question}</p>` +
      q.options.map(opt =>
        `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`
      ).join("");
    quizDiv.appendChild(div);
  });
}

function submitQuiz() {
  let score = 0;
  quizQuestions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && selected.value === q.answer) {
      score++;
    }
  });
  document.getElementById("result").innerText = `You scored ${score}/${quizQuestions.length}`;
}

