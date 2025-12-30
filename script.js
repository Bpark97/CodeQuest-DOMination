const quizData = [
    {
        question: "What is the index of the first object in an array?",
        options: ["0", "1", "2", "3"],
        answer: 0
    },
    {
        question: "What method do you use to create a reaction from a click in JavaScript?",
        options: ["addClickLister()", "addEventListener()", "addClickReaction", "createClickReaction"],
        answer: 1
    },
    {
        question: "What is a use for the .appendChild() method",
        options: ["To create a new div", "To clear the container's inner content", "To add a new node to the end of the list of a parent node", "To apply a random color"],
        answer: 2
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Document Object Manipulator", "Data Organization Module", "Domain Object Manipulator"],
        answer: 0
    },
    {
        question: "What does the logical operator || mean?",
        options: ["And", "Not", "If", "Or"],
        answer: 3
    }
];

let currentQuestionIndex = 0;
let score = 0;  

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const scoreContainer = document.getElementById("score-container");
const restartButton = document.getElementById("restart-button");

function loadQuestion() {
    questionContainer.innerHTML = "";
    optionsContainer.innerHTML = "";

    const currentQuestion = quizData[currentQuestionIndex];
    const questionElement = document.createElement("h2");
    questionElement.classList.add("questions");
    questionElement.textContent = currentQuestion.question;
    questionContainer.appendChild(questionElement);

    currentQuestion.options.forEach((option, index) => {
        const optionButton = document.createElement("button");
        optionButton.classList.add("options");
        optionButton.textContent = option;
        optionButton.setAttribute("data-index", index);
        optionButton.addEventListener("click", function () {
            checkAnswer(index);
        });

        optionsContainer.appendChild(optionButton);
    });
}

function checkAnswer(selectedIndex) {
    const correctAnswer = quizData[currentQuestionIndex].answer;
    const allButtons = optionsContainer.querySelectorAll(".options");

    
    if (selectedIndex === correctAnswer) {
        score++;
    }

    allButtons.forEach((button, index) => {
        if (index === correctAnswer) {
            button.style.backgroundColor = "green"; 
        } else if (index === selectedIndex) {
            button.style.backgroundColor = "red"; 
        }
        button.disabled = true; 
    });

    nextButton.style.display = "block"; 
}

function nextQuestion() {
    currentQuestionIndex++;

    
    if (currentQuestionIndex >= quizData.length) {
        showResults(); 
        return;
    }

    loadQuestion(); 
    nextButton.style.display = "none"; 
}

function showResults() {
    nextButton.style.display = "none"; 
    questionContainer.style.display = "none";
    optionsContainer.style.display = "none";
    scoreContainer.style.display = "block";
    const resultElement = document.createElement("h2");
    resultElement.innerText= `Your score: ${score}/${quizData.length}`;
    scoreContainer.appendChild(resultElement);
    restartButton.style.display = "block";
}


function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainer.style.display = "block";
    optionsContainer.style.display = "block";
    scoreContainer.innerHTML = "";
    restartButton.style.display = "none";

    loadQuestion();
}

loadQuestion();

nextButton.addEventListener("click", nextQuestion);
nextButton.style.display = "none";

restartButton.addEventListener("click", restartQuiz);
restartButton.style.display = "none";






