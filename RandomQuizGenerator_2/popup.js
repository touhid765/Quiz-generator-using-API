const generateBtn = document.getElementById("generateBtn");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

// Free API
const API_URL =
  "https://opentdb.com/api.php?amount=1&category=18&type=multiple";

generateBtn.addEventListener("click", loadQuestion);

async function loadQuestion() {

  resultEl.textContent = "";
  optionsEl.innerHTML = "";

  questionEl.textContent = "Loading Question...";

  try {

    const response = await fetch(API_URL);
    const data = await response.json();

    const quiz = data.results[0];

    const question = decodeHTML(quiz.question);

    const correctAnswer = decodeHTML(quiz.correct_answer);

    const options = [
      ...quiz.incorrect_answers.map(ans => decodeHTML(ans)),
      correctAnswer
    ];

    // Shuffle options
    options.sort(() => Math.random() - 0.5);

    questionEl.textContent = question;

    options.forEach(option => {

      const btn = document.createElement("button");

      btn.textContent = option;

      btn.classList.add("option-btn");

      btn.addEventListener("click", () => {

        const allButtons =
          document.querySelectorAll(".option-btn");

        allButtons.forEach(button => {
          button.disabled = true;

          if (button.textContent === correctAnswer) {
            button.classList.add("correct");
          }
        });

        if (option === correctAnswer) {

          btn.classList.add("correct");

          resultEl.textContent = "✅ Correct Answer";

        } else {

          btn.classList.add("wrong");

          resultEl.textContent =
            "❌ Wrong Answer";

        }

      });

      optionsEl.appendChild(btn);

    });

  } catch (error) {

    questionEl.textContent =
      "Failed to load question.";

    console.log(error);

  }

}

// Decode HTML entities
function decodeHTML(text) {

  const txt = document.createElement("textarea");

  txt.innerHTML = text;

  return txt.value;

}
