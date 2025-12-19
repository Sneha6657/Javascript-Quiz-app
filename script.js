const quizData = [
    {
        question: "CSS stands for ?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
        answer: 0
    },
    {
        question: "Which language runs in a browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;

    optionBtns.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.disabled = false;
        btn.style.background = "#6c63ff";
    });
}

function checkAnswer(selected) {
    const correct = quizData[currentQuestion].answer;

    if (selected === correct) {
        score++;
        optionBtns[selected].style.background = "green";
    } else {
        optionBtns[selected].style.background = "red";
        optionBtns[correct].style.background = "green";
    }

    optionBtns.forEach(btn => btn.disabled = true);
    scoreEl.innerText = "Score: " + score;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.innerText = "Quiz Completed!";
        document.querySelector(".options").innerHTML = "";
        scoreEl.innerText = "Final Score: " + score;
        document.getElementById("nextBtn").style.display = "none";
    }
}

loadQuestion();
