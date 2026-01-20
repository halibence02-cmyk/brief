let step = 0;
let answers = {};

const questions = [
  "Hi! What's your name?",
  "What's your email address?",
  "What's your company or idea name?",
  "What does your business do?",
  "What products or services do you offer?",
  "Who are your customers?",
  "Have you sold anything yet? If yes, how much?",
  "What problems are you facing?",
  "What are your goals with design?"
];

function send() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");

  chat.innerHTML += `<p><b>You:</b> ${input.value}</p>`;

  answers[questions[step]] = input.value;
  step++;

  if (step < questions.length) {
    chat.innerHTML += `<p><b>Bot:</b> ${questions[step]}</p>`;
  } else {
    chat.innerHTML += `<p><b>Bot:</b> Generating your summary...</p>`;
    generateSummary();
  }

  input.value = "";
}

document.getElementById("chat").innerHTML =
  `<p><b>Bot:</b> ${questions[0]}</p>`;
