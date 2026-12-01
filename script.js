const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const totalSpanQuestions = document.getElementById("total-questions")
const scoreSpan = document.getElementById("score");
const answersContainer = document.getElementById("answers-container");
const progressBar = document.getElementById("progress");
const resultScreen = document.getElementById("result-screen");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");


const quizQuestion = [
    {
        question: "Quel est le plus grand désert d'Afrique ?",
        answers: [
            { text: "Le désert du Kalahari", correct: false },
            { text: "Le Sahara", correct: true },
            { text: "Le désert Libyen", correct: false },
            { text: "Le désert du Namib", correct: false },
        ],
    },
    {
        question: "Lequel de ces pays a le plus grand PIB en Afrique ?",
        answers: [
            { text: "L'Afrique du Sud", correct: false },
            { text: "L'Égypte", correct: false },
            { text: "Le Nigeria", correct: true },
            { text: "L'Éthiopie", correct: false },
        ],
    },
    {
        question: "Quel est le plus long fleuve d'Afrique ?",
        answers: [
            { text: "Le fleuve Congo", correct: false },
            { text: "Le Nil", correct: true },
            { text: "Le fleuve Zambèze", correct: false },
            { text: "Le fleuve Orange", correct: false },
        ],
    },
    {
        question: "En quelle année l'Afrique du Sud a-t-elle aboli l'apartheid ?",
        answers: [
            { text: "1989", correct: false },
            { text: "1992", correct: false },
            { text: "1994", correct: true },
            { text: "1996", correct: false },
        ],
    },
    {
        question: "Quel est le pays africain avec le plus de langues officielles ?",
        answers: [
            { text: "Le Cameroun", correct: false },
            { text: "La République Démocratique du Congo", correct: false },
            { text: "L'Afrique du Sud", correct: true },
            { text: "La Tanzanie", correct: false },
        ],
    },
    {
        question: "Quel est la capitale de l'Égypte ?",
        answers: [
            { text: "Giza", correct: false },
            { text: "Le Caire", correct: true },
            { text: "Alexandrie", correct: false },
            { text: "Assouan", correct: false },
        ],
    },
    {
        question: "Quel est le plus haut sommet d'Afrique ?",
        answers: [
            { text: "Mont Kenya", correct: false },
            { text: "Mont Elgon", correct: false },
            { text: "Le Kilimandjaro", correct: true },
            { text: "Ras Dashen", correct: false },
        ],
    },
    {
        question: "En quel continent l'Afrique du Sud se trouve-t-elle ?",
        answers: [
            { text: "En Asie", correct: false },
            { text: "En Afrique", correct: true },
            { text: "En Europe", correct: false },
            { text: "En Océanie", correct: false },
        ],
    },
    {
        question: "Quel est le pays le plus peuplé d'Afrique ?",
        answers: [
            { text: "L'Éthiopie", correct: false },
            { text: "La République Démocratique du Congo", correct: false },
            { text: "Le Nigeria", correct: true },
            { text: "L'Égypte", correct: false },
        ],
    },
    {
        question: "Quel est le plus grand lac d'Afrique ?",
        answers: [
            { text: "Le lac Tanganyika", correct: false },
            { text: "Le lac Victoria", correct: true },
            { text: "Le lac Malawi", correct: false },
            { text: "Le lac Tchad", correct: false },
        ],
    },
    {
        question: "Nelson Mandela était le président de quel pays ?",
        answers: [
            { text: "Le Zimbabwe", correct: false },
            { text: "La Tanzanie", correct: false },
            { text: "L'Afrique du Sud", correct: true },
            { text: "Le Botswana", correct: false },
        ],
    },
    {
        question: "Quel pays africain n'a jamais été colonisé ?",
        answers: [
            { text: "Le Kenya", correct: false },
            { text: "L'Éthiopie", correct: true },
            { text: "La Côte d'Ivoire", correct: false },
            { text: "Le Cameroun", correct: false },
        ],
    },
    {
        question: "Quel est le capital du Kenya ?",
        answers: [
            { text: "Mombasa", correct: false },
            { text: "Nairobi", correct: true },
            { text: "Kisumu", correct: false },
            { text: "Nakuru", correct: false },
        ],
    },
    {
        question: "Le continent africain compte combien de pays indépendants ?",
        answers: [
            { text: "50", correct: false },
            { text: "52", correct: false },
            { text: "54", correct: true },
            { text: "56", correct: false },
        ],
    },
    {
        question: "Quel est le plus large fleuve d'Afrique en termes de débit ?",
        answers: [
            { text: "Le Nil", correct: false },
            { text: "Le Congo", correct: true },
            { text: "Le Niger", correct: false },
            { text: "L'Zambèze", correct: false },
        ],
    },
    {
        question: "Quel pays africain a pour capitale Addis-Abeba ?",
        answers: [
            { text: "L'Érythrée", correct: false },
            { text: "La Somalie", correct: false },
            { text: "L'Éthiopie", correct: true },
            { text: "Le Djibouti", correct: false },
        ],
    },
    {
        question: "Quel océan entoure l'Afrique au nord ?",
        answers: [
            { text: "L'océan Atlantique", correct: false },
            { text: "La mer Méditerranée", correct: true },
            { text: "L'océan Indien", correct: false },
            { text: "La mer Rouge", correct: false },
        ],
    },
    {
        question: "Quel est le pays africain le plus touristique ?",
        answers: [
            { text: "Le Maroc", correct: true },
            { text: "La Tanzanie", correct: false },
            { text: "L'Égypte", correct: false },
            { text: "Le Kenya", correct: false },
        ],
    },
    {
        question: "Quel parc national africain est célèbre pour le Serengeti ?",
        answers: [
            { text: "En Tanzanie", correct: true },
            { text: "Au Kenya", correct: false },
            { text: "En Ouganda", correct: false },
            { text: "Au Botswana", correct: false },
        ],
    },
    {
        question: "Quel pays africain a le drapeau avec des couleurs rouge, noir et vert ?",
        answers: [
            { text: "Le Ghana", correct: true },
            { text: "La Guinée", correct: false },
            { text: "Le Cameroun", correct: false },
            { text: "Le Mali", correct: false },
        ],
    },
    {
        question: "Quel est le désert du sud de l'Afrique du Sud ?",
        answers: [
            { text: "Le désert du Namib", correct: true },
            { text: "Le désert du Kalahari", correct: false },
            { text: "Le désert Libyen", correct: false },
            { text: "Le désert du Sahara", correct: false },
        ],
    },
    {
        question: "Quel est le plus long cours d'eau de l'Afrique de l'Est ?",
        answers: [
            { text: "Le Rift Valley", correct: false },
            { text: "Le Nil", correct: true },
            { text: "Le fleuve Omo", correct: false },
            { text: "Le fleuve Tana", correct: false },
        ],
    },
    {
        question: "Quel pays africain est une île ?",
        answers: [
            { text: "Le Cameroun", correct: false },
            { text: "Madagascar", correct: true },
            { text: "La Sierra Leone", correct: false },
            { text: "La Guinée équatoriale", correct: false },
        ],
    },
    {
        question: "Quel est la monnaie officielle de l'Afrique du Sud ?",
        answers: [
            { text: "Le rand", correct: true },
            { text: "Le shilling", correct: false },
            { text: "Le dalasi", correct: false },
            { text: "Le naira", correct: false },
        ],
    },
    {
        question: "Quel continent partage des frontières avec l'Afrique ?",
        answers: [
            { text: "L'Asie", correct: true },
            { text: "L'Australie", correct: false },
            { text: "L'Amérique du Nord", correct: false },
            { text: "L'Amérique du Sud", correct: false },
        ],
    },
    {
        question: "Quel est le plus vieil empire du monde en Afrique ?",
        answers: [
            { text: "L'empire du Mali", correct: false },
            { text: "L'empire Axoumite", correct: true },
            { text: "L'empire Zoulou", correct: false },
            { text: "L'empire Kanem-Bornou", correct: false },
        ],
    },
    {
        question: "Quel pays africain est connu pour ses diamants ?",
        answers: [
            { text: "La Sierra Leone", correct: false },
            { text: "La Zambie", correct: false },
            { text: "L'Afrique du Sud", correct: true },
            { text: "Le Botswana", correct: false },
        ],
    },
    {
        question: "Quel est le plus grand zoo d'Afrique ?",
        answers: [
            { text: "Au Maroc", correct: false },
            { text: "En Afrique du Sud", correct: true },
            { text: "En Tanzanie", correct: false },
            { text: "En Ouganda", correct: false },
        ],
    },
];

let currentQuestion = 0;
let score = 0;


// ===== DÉMARRAGE DU QUIZ =====
startBtn.onclick = function(){
    startScreen.classList.remove("sreen-active");
    startScreen.classList.add("screen");
    quizScreen.classList.remove("screen");
    quizScreen.classList.add("sreen-active");
    loadQuestion();
};

// ===== CHARGER LA QUESTION =====
function loadQuestion() {
    const question = quizQuestion[currentQuestion];
    
    // Mettre à jour le numéro de question
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Mettre à jour le texte de la question
    questionText.textContent = question.question;
    
    // Vider le conteneur des réponses
    answersContainer.innerHTML = "";
    
    // Créer les boutons de réponse
    question.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.className = "answer-btn";
        button.onclick = () => handleAnswerClick(button, answer.correct);
        answersContainer.appendChild(button);
    });
    
    // Mettre à jour la barre de progression
    const progressPercentage = ((currentQuestion + 1) / quizQuestion.length) * 100;
    progressBar.style.width = progressPercentage + "%";
}

// ===== GÉRER LES CLICS SUR LES RÉPONSES =====
function handleAnswerClick(button, isCorrect) {
    const allButtons = document.querySelectorAll(".answer-btn");
    
    // Désactiver tous les boutons
    allButtons.forEach(btn => btn.disabled = true);
    
    if (isCorrect) {
        button.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
    } else {
        button.classList.add("incorrect");
        // Montrer la bonne réponse
        allButtons.forEach(btn => {
            if (btn.textContent === quizQuestion[currentQuestion].answers.find(a => a.correct).text) {
                btn.classList.add("correct");
            }
        });
    }
    
    // Passer à la question suivante après un délai
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestion.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

// ===== AFFICHER LES RÉSULTATS =====
function showResults() {
    quizScreen.classList.remove("sreen-active");
    quizScreen.classList.add("screen");
    resultScreen.classList.remove("screen");
    resultScreen.classList.add("sreen-active");
    
    // Afficher le score
    finalScoreSpan.textContent = score;
    maxScoreSpan.textContent = quizQuestion.length;
    
    // Déterminer le message et la couleur
    const percentage = (score / quizQuestion.length) * 100;
    let message = "";
    let messageClass = "";
    
    if (percentage === 100) {
        message = "🌟 Parfait ! Vous êtes un expert en Afrique !";
        messageClass = "excellent";
    } else if (percentage >= 80) {
        message = "🎉 Excellent ! Vous connaissez bien l'Afrique !";
        messageClass = "excellent";
    } else if (percentage >= 60) {
        message = "👍 Bien ! Vous avez de bonnes connaissances.";
        messageClass = "good";
    } else if (percentage >= 40) {
        message = "📚 Pas mal ! Il y a encore à apprendre.";
        messageClass = "average";
    } else {
        message = "💪 Continuez vos efforts ! Relancez le quiz.";
        messageClass = "poor";
    }
    
    resultMessage.textContent = message;
    resultMessage.className = messageClass;
}

// ===== REDÉMARRER LE QUIZ =====
restartBtn.onclick = function(){
    currentQuestion = 0;
    score = 0;
    scoreSpan.textContent = "0";
    
    resultScreen.classList.remove("sreen-active");
    resultScreen.classList.add("screen");
    startScreen.classList.remove("screen");
    startScreen.classList.add("sreen-active");
};