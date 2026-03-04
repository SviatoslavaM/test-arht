const mainPage = document.getElementById("hero");
const startButton = document.getElementById("startButton");
const quizContainer = document.getElementById("quiz");
const quizWrapp = document.getElementById("quizContainer");
const resultContainer = document.getElementById("result");
const submitButton = document.getElementById("submit");
startButton.addEventListener("click", () => {
  mainPage.style.display = "none";
  quizWrapp.style.display = "block";
});

const questions = [
  {
    question: "Як ти реагуєш, коли щось несподівано змінюється?",
    answers: [
      { text: "Хочу спробувати щось нове і цікаве!", archetype: "Шукач" },
      { text: "Вірю, що все буде добре.", archetype: "Невинний" },
      { text: "Думаю, як найрозумніше вчинити.", archetype: "Мудрець" },
      { text: "Хочу все контролювати та впорядкувати.", archetype: "Правитель" },
    ],
  },
  {
    question: "Що для тебе важливіше у друзях?",
    answers: [
      { text: "Щоб мене підтримували.", archetype: "Сирота" },
      { text: "Щоб ми разом робили цікаві ідеї.", archetype: "Маг" },
      { text: "Щоб були щирі та дружні.", archetype: "Люблячий" },
      { text: "Щоб я міг допомогти їм стати кращими.", archetype: "Наставник" },
    ],
  },
  {
    question: "Як ти поводишся, коли отримуєш складне завдання?",
    answers: [
      { text: "Беруся сміливо і не здаюся.", archetype: "Герой" },
      { text: "Хочу зробити його оригінальним і креативним.", archetype: "Творець" },
      { text: "Придумую свій особливий спосіб.", archetype: "Бунтар" },
      { text: "Жартую, щоб не боятися.", archetype: "Блазень" },
    ],
  },
  {
    question: "Уяви свій ідеальний день. Що обереш?",
    answers: [
      { text: "Подорож у нове місце.", archetype: "Шукач" },
      { text: "Робота над своїм малюнком чи проєктом.", archetype: "Творець" },
      { text: "Гуляти та спілкуватися з друзями.", archetype: "Сирота" },
      { text: "Читати чи роздумувати у спокої.", archetype: "Мудрець" },
    ],
  },
  {
    question: "Як ти ставишся до ризику?",
    answers: [
      { text: "Готовий ризикувати, щоб досягти мети.", archetype: "Герой" },
      { text: "Уникаю, якщо може бути небезпечно.", archetype: "Невинний" },
      { text: "Ризикувати, щоб змінити правила.", archetype: "Бунтар" },
      { text: "Використовую як шанс спробувати нове.", archetype: "Маг" },
    ],
  },
  {
    question: "Що тебе мотивує робити складні речі?",
    answers: [
      { text: "Допомога іншим.", archetype: "Наставник" },
      { text: "Щоб все було організовано й правильно.", archetype: "Правитель" },
      { text: "Створити щось нове.", archetype: "Творець" },
      { text: "Зрозуміти сенс та знайти рішення.", archetype: "Мудрець" },
    ],
  },
  {
    question: "Як ти зазвичай справляєшся зі стресом?",
    answers: [
      { text: "Жартую і сміюся.", archetype: "Блазень" },
      { text: "Спілкуюся з друзями, які підтримують.", archetype: "Сирота" },
      { text: "Придумую нові ідеї або рішення.", archetype: "Маг" },
      { text: "Ставлю мету і рухаюся вперед.", archetype: "Герой" },
    ],
  },
  {
    question: "Що тебе надихає?",
    answers: [
      { text: "Подорожі та нові пригоди.", archetype: "Шукач" },
      { text: "Любов та турбота про інших.", archetype: "Люблячий" },
      { text: "Люди, які змінюють світ.", archetype: "Маг" },
      { text: "Великі ідеї та знання.", archetype: "Мудрець" },
    ],
  },
  {
    question: "Як ти поводишся в команді?",
    answers: [
      { text: "Беру на себе організацію.", archetype: "Правитель" },
      { text: "Веселю команду і роблю легше працювати.", archetype: "Блазень" },
      { text: "Підтримую і слухаю інших.", archetype: "Наставник" },
      { text: "Пропоную нові ідеї.", archetype: "Творець" },
    ],
  },
  {
    question: "Як би ти описав своє життя?",
    answers: [
      { text: "Пригоди та відкриття!", archetype: "Шукач" },
      { text: "Любов і турбота про інших.", archetype: "Люблячий" },
      { text: "Боротьба за справедливість.", archetype: "Герой" },
      { text: "Весела гра, важливо сміятися.", archetype: "Блазень" },
    ],
  },
];
function displayQuiz() {
  questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question");

    const questionText = document.createElement("p");
    questionText.textContent = `${index + 1}. ${q.question}`;
    questionDiv.appendChild(questionText);

    q.answers.forEach((answer, answerIndex) => {
      const label = document.createElement("label");
      label.style.display = "block";

      const input = document.createElement("input");
      input.type = q.multipleChoice ? "checkbox" : "radio";
      input.name = `question-${index}`;
      input.value = answer.archetype;

      label.appendChild(input);
      label.appendChild(document.createTextNode(answer.text));

      questionDiv.appendChild(label);
    });

    quizContainer.appendChild(questionDiv);
  });
}

function calculateResult() {
  const answers = document.querySelectorAll(
    "input[type=checkbox]:checked, input[type=radio]:checked"
  );
  if (answers.length < questions.length) {
    resultContainer.textContent = "Будь ласка, відповідайте на всі питання!";
    return;
  }

  const archetypeCounts = {};

  answers.forEach((answer) => {
    const archetype = answer.value;
    archetypeCounts[archetype] = (archetypeCounts[archetype] || 0) + 1;
  });

  const sortedArchetypes = Object.keys(archetypeCounts)
    .sort((a, b) => archetypeCounts[b] - archetypeCounts[a])
    .slice(0, 3);
  const resultText = sortedArchetypes
    .map((archetype) => {
      return `${archetype}`;
    })
    .join(", ");

  resultContainer.textContent = `Ваші три домінуючі архетипи: ${resultText}`;
  localStorage.setItem("archetypeResults", JSON.stringify(sortedArchetypes));
  window.location.href = "result.html";
}

displayQuiz();
submitButton.addEventListener("click", calculateResult);
